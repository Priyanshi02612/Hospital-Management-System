const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');

process.env.NODE_ENV = 'test';
process.env.ENV = 'test';

const app = require('../index');
const { stripDangerousKeys, escapeRegex } = require('../utils/sanitize');
const { toDateKey } = require('../services/availability.service');
const { assertEmail, assertPasswordStrength, parsePagination } = require('../validators');
const { requireRole, requireSelfOrAdmin } = require('../middleware/auth.middleware');
const { createRateLimiter } = require('../middleware/rateLimit.middleware');
const { buildDoctorFilter } = require('../controllers/userController');

const startTestServer = () =>
  new Promise((resolve) => {
    const server = http.createServer(app);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });

test('Sanitizer strips MongoDB operator keys and script tags', () => {
  const dirty = {
    email: '  <script>alert(1)</script>patient@example.com  ',
    $where: 'malicious',
    nested: { 'a.b': 1, safe: 'ok' },
  };
  const clean = stripDangerousKeys(dirty);
  assert.equal(clean.email, 'patient@example.com');
  assert.equal(clean.$where, undefined);
  assert.equal(clean.nested['a.b'], undefined);
  assert.equal(clean.nested.safe, 'ok');
  assert.equal(escapeRegex('a+b(c)'), 'a\\+b\\(c\\)');
});

test('Validators enforce email, password length, and pagination bounds', () => {
  assert.throws(() => assertEmail('not-an-email'), /valid email/i);
  assert.doesNotThrow(() => assertEmail('user@example.com'));
  assert.throws(() => assertPasswordStrength('123'), /at least 6/i);
  assert.doesNotThrow(() => assertPasswordStrength('secret123'));

  const p = parsePagination({ page: '-5', limit: '999' }, 9, 50);
  assert.equal(p.page, 1);
  assert.equal(p.limit, 50);
  assert.equal(p.skip, 0);
});

test('Date normalization toDateKey preserves YYYY-MM-DD and ISO timestamps without timezone shift', () => {
  assert.equal(toDateKey('2027-03-15'), '2027-03-15');
  assert.equal(toDateKey('2026-12-30T00:00:00.000Z'), '2026-12-30');
  assert.equal(toDateKey('2026-12-30T12:00:00.000Z'), '2026-12-30');
  assert.equal(toDateKey('invalid-date'), null);
});

test('Role & self-ownership authorization middlewares block unauthorized access', () => {
  const mockRes = () => {
    const out = { statusCode: 200, body: null };
    return {
      out,
      status(code) {
        out.statusCode = code;
        return this;
      },
      json(payload) {
        out.body = payload;
        return this;
      },
    };
  };

  let nextCalled = false;
  const res1 = mockRes();
  requireRole('mainadmin')({ user: { id: 'u1', role: 'patient' } }, res1, () => {
    nextCalled = true;
  });
  assert.equal(nextCalled, false);
  assert.equal(res1.out.statusCode, 403);

  const res2 = mockRes();
  requireSelfOrAdmin('id')(
    { user: { id: 'u1', isAdmin: false }, params: { id: 'u2' } },
    res2,
    () => {
      nextCalled = true;
    }
  );
  assert.equal(nextCalled, false);
  assert.equal(res2.out.statusCode, 403);

  let allowed = false;
  requireSelfOrAdmin('id')(
    { user: { id: 'u1', isAdmin: false }, params: { id: 'u1' } },
    mockRes(),
    () => {
      allowed = true;
    }
  );
  assert.equal(allowed, true);
});

test('Rate limiter blocks after max attempts', () => {
  const limiter = createRateLimiter({ windowMs: 60000, max: 2, message: 'Rate limited' });
  const req = { ip: '127.0.0.1', baseUrl: '/api/auth', path: '/login' };
  let passCount = 0;
  let blockedStatus = 0;

  for (let i = 0; i < 3; i += 1) {
    limiter(
      req,
      {
        status(code) {
          blockedStatus = code;
          return this;
        },
        json() {
          return this;
        },
      },
      () => {
        passCount += 1;
      }
    );
  }
  assert.equal(passCount, 2);
  assert.equal(blockedStatus, 429);
});

test('buildDoctorFilter supports case-insensitive department, multi-word search, specialization, and fee range without $or collision', () => {
  const filter = buildDoctorFilter({
    department: 'Cardiology',
    specialization: 'Heart',
    search: 'Dr. John Doe',
    gender: 'male',
    available: 'true',
    minFee: '500',
    maxFee: '1000',
  });

  assert.ok(Array.isArray(filter.$and), 'Expected $and conditions array');
  // Must contain role, isActive, isPublic, department regex, specialization $or, gender regex, available, fee $or, and 2 search token $or clauses
  const deptCond = filter.$and.find((c) => c.doctorDepartment instanceof RegExp);
  assert.ok(deptCond, 'Department filter should use case-insensitive RegExp');
  assert.equal(deptCond.doctorDepartment.test('cardiology'), true);
  assert.equal(deptCond.doctorDepartment.test('Cardiology'), true);

  const orClauses = filter.$and.filter((c) => Array.isArray(c.$or));
  // specialization + fee range (includes default 500) + 2 search tokens ("John", "Doe")
  assert.equal(orClauses.length, 4);
});

test('HTTP API health check, 404, auth protection, and input validation', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const healthRes = await fetch(`${baseUrl}/health_check`);
    assert.equal(healthRes.status, 200);
    const healthJson = await healthRes.json();
    assert.equal(healthJson.success, true);

    const notFoundRes = await fetch(`${baseUrl}/api/non-existent-endpoint`);
    assert.equal(notFoundRes.status, 404);

    // Protected patient routes must reject unauthenticated requests
    const overviewRes = await fetch(`${baseUrl}/api/patient/overview`);
    assert.equal(overviewRes.status, 401);

    const apptsRes = await fetch(`${baseUrl}/api/appointments/patient/12345`);
    assert.equal(apptsRes.status, 401);

    const pkgBookRes = await fetch(`${baseUrl}/api/packages/bookings`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    assert.equal(pkgBookRes.status, 401);

    // Validation on public newsletter & register
    const newsRes = await fetch(`${baseUrl}/api/content/newsletter/subscribe`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: 'bad-email' }),
    });
    assert.equal(newsRes.status, 400);

    const regRes = await fetch(`${baseUrl}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: { firstname: 'Test' } }),
    });
    assert.equal(regRes.status, 400);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});
