# Hospital Management System

A full-stack hospital management application for patients, doctors, and administrators. The project is split into three apps:

- `api`: Express and MongoDB backend
- `client`: Patient-facing React/Vite app
- `admin`: Admin dashboard React/Vite app

The app supports patient registration and login, Google login, doctor discovery, appointment booking, Stripe checkout, receipt email delivery, admin doctor management, admin creation, appointment tracking, and contact messages.

## Tech Stack

- Frontend: React 18, Vite, Chakra UI, React Router, Axios
- Backend: Node.js, Express, MongoDB, Mongoose
- Auth and security: JWT, bcrypt
- Integrations: Cloudinary, Stripe, Nodemailer/Gmail, PDFKit
- Tooling: ESLint, Nodemon

## Project Structure

```text
Hospital-Management-System/
  api/       Express API, MongoDB models, controllers, routes
  client/    Patient web app
  admin/     Admin dashboard
```

## Prerequisites

- Node.js and npm
- MongoDB database
- Cloudinary account for image uploads
- Stripe account for payments
- Gmail app passwords for outgoing email

## Environment Variables

Create an `.env` file inside `api/`:

```env
PORT=4000
MongoURI=your_mongodb_connection_string
JWT_SECRET_KEY=your_jwt_secret
JWTExpires=7d

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

STRIPE_SECRET_KEY=your_stripe_secret_key
ENV=development

USER=your_admin_notification_gmail
APP_PASSWORD=your_admin_notification_gmail_app_password

PAYMENT_USER=your_receipt_gmail
APP_PASSWORD_PAYMENT=your_receipt_gmail_app_password
```

Create an `.env` file inside `client/`:

```env
VITE_API_BASE_URL=http://localhost:4000
VITE_CLIENT_ID=your_google_oauth_client_id
VITE_PUBLIC_KEY=your_stripe_publishable_key
```

Create an `.env` file inside `admin/`:

```env
VITE_API_BASE_URL=http://localhost:4000
```

## Installation

Install dependencies for each app:

```bash
cd api
npm install

cd ../client
npm install

cd ../admin
npm install
```

## Run Locally

Start the backend:

```bash
cd api
npm run server
```

Start the patient app:

```bash
cd client
npm run dev
```

Start the admin app in another terminal:

```bash
cd admin
npm run dev
```

Vite will print the local URLs for the frontend apps. If both frontend apps are running at the same time, the second app may use the next available port.

## Available Scripts

Backend, from `api/`:

- `npm start`: run the Express server with Node
- `npm run server`: run the Express server with Nodemon
- `npm run build`: bundle the API with esbuild
- `npm run deploy`: deploy with Netlify CLI

Frontend apps, from `client/` or `admin/`:

- `npm run dev`: start the Vite dev server
- `npm run build`: create a production build
- `npm run preview`: preview the production build
- `npm run lint`: run ESLint

## Main API Routes

- `GET /health_check`: backend health check
- `/api/auth`: register, login, Google login, forgot password
- `/api/users`: doctors, admins, patient updates, profile photos
- `/api/appointments`: create, update, list, delete, and manage appointment status
- `/api/messages`: send and list contact messages
- `/api/payments`: Stripe checkout, payment status, receipt emails

## Notes

- The backend stores data in the `HMS` MongoDB database.
- Doctor and profile images are uploaded through Cloudinary.
- Payment receipts are generated as PDFs and sent by email.
- In development, Stripe checkout success and cancel URLs point to `http://localhost:5173`.
