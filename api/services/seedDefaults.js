const HospitalSettings = require('../models/hospitalSettings.model');
const Department = require('../models/department.model');
const Service = require('../models/service.model');
const HealthPackage = require('../models/healthPackage.model');
const FAQ = require('../models/faq.model');
const InsurancePartner = require('../models/insurancePartner.model');
const Article = require('../models/article.model');
const Testimonial = require('../models/testimonial.model');

const DEFAULT_DEPARTMENTS = [
  {
    name: 'Cardiology',
    slug: 'cardiology',
    shortDescription: 'Comprehensive heart care, diagnostics, interventional cardiology, and preventive cardiac screening.',
    description: 'Our Cardiology Department delivers advanced diagnostics, non-invasive imaging, interventional cardiac care, and long-term heart health management led by senior cardiologists.',
    icon: 'HeartPulse',
    imageKey: 'cardio',
    conditionsTreated: ['Hypertension', 'Coronary Artery Disease', 'Arrhythmia', 'Heart Failure'],
    facilities: ['2D/3D Echocardiography', 'TMT & Holter Monitoring', 'Cardiac Catheterization Lab'],
    emergencySupport: true,
    displayOrder: 1,
  },
  {
    name: 'Neurology',
    slug: 'neurology',
    shortDescription: 'Specialized evaluation and treatment for stroke, epilepsy, migraine, and neurodegenerative disorders.',
    description: 'Equipped with neuroimaging and neurophysiology labs, our Neurology team provides precision diagnostics and multidisciplinary rehabilitation for complex brain and nerve conditions.',
    icon: 'Brain',
    imageKey: 'neuro',
    conditionsTreated: ['Stroke & TIA', 'Epilepsy', 'Migraine & Chronic Headache', 'Neuropathy'],
    facilities: ['Digital EEG & EMG', '24/7 Stroke Unit', '3T MRI Neuroimaging'],
    emergencySupport: true,
    displayOrder: 2,
  },
  {
    name: 'Orthopedics',
    slug: 'orthopedics',
    shortDescription: 'Joint replacement, sports injury management, fracture trauma care, and spine rehabilitation.',
    description: 'From minimally invasive arthroscopy to total joint replacement and trauma recovery, our Orthopedics specialists help restore mobility and pain-free movement.',
    icon: 'Bone',
    imageKey: 'ortho',
    conditionsTreated: ['Osteoarthritis', 'Sports Ligament Tears', 'Fractures', 'Spinal Disc Disorders'],
    facilities: ['Digital X-Ray & DEXA', 'Modular Ortho OT', 'Physiotherapy & Rehab Gym'],
    emergencySupport: true,
    displayOrder: 3,
  },
  {
    name: 'Pediatrics',
    slug: 'pediatrics',
    shortDescription: 'Compassionate newborn, infant, child, and adolescent healthcare including immunization clinics.',
    description: 'Our Pediatrics center provides developmental monitoring, pediatric acute care, vaccination programs, and family-centered support in a comforting environment.',
    icon: 'Baby',
    imageKey: 'pedia',
    conditionsTreated: ['Pediatric Infections', 'Childhood Asthma', 'Growth & Nutrition', 'Immunizations'],
    facilities: ['NICU & PICU', 'Well-Baby Clinic', 'Child-Friendly OPD'],
    emergencySupport: true,
    displayOrder: 4,
  },
  {
    name: 'Dermatology',
    slug: 'dermatology',
    shortDescription: 'Clinical dermatology, allergy testing, pediatric skin care, and evidence-based skin treatments.',
    description: 'Expert diagnosis and management of chronic and acute skin, hair, and nail conditions using dermoscopy and targeted clinical therapies.',
    icon: 'Sparkles',
    imageKey: 'derma',
    conditionsTreated: ['Eczema & Psoriasis', 'Acne & Rosacea', 'Allergic Dermatitis', 'Hair & Scalp Disorders'],
    facilities: ['Digital Dermoscopy', 'Patch Allergy Testing', 'Phototherapy Suite'],
    emergencySupport: false,
    displayOrder: 5,
  },
  {
    name: 'Oncology',
    slug: 'oncology',
    shortDescription: 'Multidisciplinary cancer screening, medical oncology, and supportive survivorship care.',
    description: 'Integrated cancer care combining early detection, tumor board case reviews, medical oncology protocols, and compassionate palliative support.',
    icon: 'ShieldPlus',
    imageKey: 'onco',
    conditionsTreated: ['Solid Tumors', 'Hematologic Malignancies', 'Preventive Cancer Screening'],
    facilities: ['Daycare Infusion Unit', 'Molecular Diagnostics', 'Pain & Palliative Clinic'],
    emergencySupport: false,
    displayOrder: 6,
  },
  {
    name: 'Radiology',
    slug: 'radiology',
    shortDescription: 'High-resolution diagnostic imaging including MRI, CT, Ultrasound, and Digital Radiography.',
    description: 'Precision diagnostic imaging supporting rapid clinical decision-making across emergency, inpatient, and outpatient departments.',
    icon: 'Scan',
    imageKey: 'radio',
    conditionsTreated: ['Diagnostic MRI & CT', 'Doppler Ultrasound', 'Mammography', 'Guided Biopsies'],
    facilities: ['3T MRI Scanner', '128-Slice CT', '4D Ultrasound & Doppler'],
    emergencySupport: true,
    displayOrder: 7,
  },
  {
    name: 'Physical Therapy',
    slug: 'physical therapy',
    shortDescription: 'Post-operative rehabilitation, pain management, neurological physiotherapy, and mobility recovery.',
    description: 'Personalized rehabilitation plans guided by licensed physiotherapists to restore strength, balance, and functional independence.',
    icon: 'Activity',
    imageKey: 'therapy',
    conditionsTreated: ['Post-Surgical Rehab', 'Stroke Recovery', 'Chronic Back Pain', 'Sports Conditioning'],
    facilities: ['Electrotherapy & Ultrasound', 'Gait Training Lab', 'Exercise Therapy Studio'],
    emergencySupport: false,
    displayOrder: 8,
  },
  {
    name: 'ENT',
    slug: 'ent',
    shortDescription: 'Ear, nose, throat, sinus, hearing evaluation, and microsurgical care for adults and children.',
    description: 'Complete diagnostic and surgical care for sinusitis, hearing disorders, vertigo, tonsillitis, and voice conditions.',
    icon: 'Ear',
    imageKey: 'ent',
    conditionsTreated: ['Chronic Sinusitis', 'Hearing Loss', 'Vertigo & Balance', 'Tonsil & Voice Disorders'],
    facilities: ['Video Endoscopy', 'Pure Tone Audiometry', 'ENT Microsurgery Suite'],
    emergencySupport: false,
    displayOrder: 9,
  },
];

const DEFAULT_SERVICES = [
  {
    title: 'Cardiology & Heart Care',
    slug: 'cardiology-heart-care',
    departmentSlug: 'cardiology',
    departmentName: 'Cardiology',
    icon: 'HeartPulse',
    shortDescription: 'ECG, Echocardiography, stress testing, and preventive heart consultations.',
    description: 'Comprehensive cardiovascular evaluation including 12-lead ECG, 2D Echo with Doppler, lipid risk profiling, hypertension clinics, and interventional specialist consultations.',
    features: ['Same-day ECG & Echo reports', 'Hypertension & lipid management', 'Preventive cardiac risk assessment'],
    estimatedDuration: '45 mins',
    displayOrder: 1,
  },
  {
    title: 'Neurology & Brain Health',
    slug: 'neurology-brain-health',
    departmentSlug: 'neurology',
    departmentName: 'Neurology',
    icon: 'Brain',
    shortDescription: 'Specialized care for migraines, epilepsy, stroke recovery, and nerve conditions.',
    description: 'Dedicated neurological assessment supported by EEG, nerve conduction studies, and rapid stroke triage protocols.',
    features: ['Digital EEG diagnostics', 'Migraine & headache clinic', 'Post-stroke neurorehabilitation'],
    estimatedDuration: '45 mins',
    displayOrder: 2,
  },
  {
    title: 'Orthopedics & Joint Care',
    slug: 'orthopedics-joint-care',
    departmentSlug: 'orthopedics',
    departmentName: 'Orthopedics',
    icon: 'Bone',
    shortDescription: 'Bone, joint, spine, and sports injury consultations with digital imaging.',
    description: 'Expert evaluation for arthritis, fractures, ligament injuries, and chronic joint pain with integrated physiotherapy planning.',
    features: ['Digital X-Ray on site', 'Sports injury rehabilitation', 'Minimally invasive joint care'],
    estimatedDuration: '30 - 45 mins',
    displayOrder: 3,
  },
  {
    title: 'Pediatrics & Child Care',
    slug: 'pediatrics-child-care',
    departmentSlug: 'pediatrics',
    departmentName: 'Pediatrics',
    icon: 'Baby',
    shortDescription: 'Routine child wellness, vaccinations, and pediatric acute illness care.',
    description: 'Gentle, attentive pediatric care covering growth milestones, immunization schedules, nutrition guidance, and acute pediatric visits.',
    features: ['Complete immunization clinic', 'Developmental screening', '24/7 pediatric urgent support'],
    estimatedDuration: '30 mins',
    displayOrder: 4,
  },
  {
    title: 'Dental & Oral Care',
    slug: 'dental-oral-care',
    departmentSlug: 'ent',
    departmentName: 'ENT',
    icon: 'Smile',
    shortDescription: 'Preventive dentistry, restorative procedures, and oral health checkups.',
    description: 'Modern oral healthcare focused on preventive hygiene, digital dental imaging, painless restorative treatments, and family dental checkups.',
    features: ['Digital dental radiography', 'Preventive scaling & exams', 'Restorative & pediatric dentistry'],
    estimatedDuration: '40 mins',
    displayOrder: 5,
  },
  {
    title: 'Diagnostic Laboratory',
    slug: 'diagnostic-laboratory',
    departmentSlug: 'radiology',
    departmentName: 'Radiology',
    icon: 'FlaskConical',
    shortDescription: 'Automated pathology, hematology, biochemistry, and preventive health panels.',
    description: 'NABL-aligned clinical laboratory delivering accurate blood panels, hormone assays, microbiology cultures, and digital imaging with online report access.',
    features: ['Rapid sample collection', 'Digital report verification', 'Home collection support'],
    estimatedDuration: '20 - 30 mins',
    displayOrder: 6,
  },
  {
    title: 'Dermatology & Skin Clinic',
    slug: 'dermatology-skin-clinic',
    departmentSlug: 'dermatology',
    departmentName: 'Dermatology',
    icon: 'Sparkles',
    shortDescription: 'Clinical treatment for skin allergies, eczema, acne, and hair disorders.',
    description: 'Evidence-based dermatological care combining digital dermoscopy, allergy patch testing, and individualized treatment regimens.',
    features: ['Digital dermoscopy', 'Allergy & patch testing', 'Pediatric & adult dermatology'],
    estimatedDuration: '30 mins',
    displayOrder: 7,
  },
  {
    title: 'General Medicine & Primary Care',
    slug: 'general-medicine-primary-care',
    departmentSlug: 'physical therapy',
    departmentName: 'Physical Therapy',
    icon: 'Stethoscope',
    shortDescription: 'Internal medicine consultations, fever clinics, diabetes, and chronic disease care.',
    description: 'Holistic adult primary and internal medicine services for acute illnesses, diabetes, thyroid care, and coordinated specialist referrals.',
    features: ['Same-day acute care slots', 'Diabetes & hypertension clinics', 'Coordinated specialist referrals'],
    estimatedDuration: '30 mins',
    displayOrder: 8,
  },
];

const DEFAULT_PACKAGES = [
  {
    name: 'Basic Health Checkup',
    slug: 'basic-health-checkup',
    category: 'Essential Screening',
    recommendedFor: 'Young Adults (18 - 35 yrs)',
    description: 'Essential annual preventive screening covering blood counts, blood sugar, kidney, and liver baseline markers.',
    price: 1499,
    originalPrice: 1999,
    includedTests: [
      'Complete Blood Count (CBC)',
      'Fasting Blood Glucose',
      'Lipid Profile (Total Cholesterol, HDL, LDL)',
      'Liver Function Test (LFT)',
      'Kidney Function Test (KFT)',
      'Routine Urine Examination',
      'Physician Consultation',
    ],
    duration: '90 mins',
    fastingRequired: true,
    reportDelivery: 'Same day evening',
    isRecommended: false,
    displayOrder: 1,
  },
  {
    name: 'Premium Health Checkup',
    slug: 'premium-health-checkup',
    category: 'Comprehensive Care',
    recommendedFor: 'Adults & Working Professionals (30+ yrs)',
    description: 'Our most popular preventive package combining cardiac, metabolic, thyroid, and vitamin screening with specialist review.',
    price: 3499,
    originalPrice: 4499,
    includedTests: [
      'All Basic Health Checkup Tests',
      'HbA1c (3-Month Diabetes Average)',
      'Thyroid Profile (T3, T4, TSH)',
      'Vitamin D & Vitamin B12',
      '12-Lead Resting ECG',
      'Chest X-Ray (PA View)',
      'Ultrasound Abdomen & Pelvis',
      'Senior Physician & Diet Consultation',
    ],
    duration: '2.5 hours',
    fastingRequired: true,
    reportDelivery: 'Within 24 hours',
    isRecommended: true,
    displayOrder: 2,
  },
  {
    name: 'Advanced Full Body Checkup',
    slug: 'advanced-full-body-checkup',
    category: 'Executive & Senior Care',
    recommendedFor: 'Seniors & Executive Screening (40+ yrs)',
    description: 'Thorough multi-organ preventive assessment including cardiac stress/echo evaluation, cancer markers, and bone density.',
    price: 6499,
    originalPrice: 7999,
    includedTests: [
      'All Premium Health Checkup Tests',
      '2D Echocardiography with Doppler',
      'Treadmill Stress Test (TMT)',
      'Iron Studies & Ferritin',
      'High-Sensitivity CRP Cardiac Marker',
      'Pulmonary Function Test (Spirometry)',
      'Bone Mineral Density Screening',
      'Cardiologist & Internal Medicine Review',
    ],
    duration: '3.5 - 4 hours',
    fastingRequired: true,
    reportDelivery: 'Within 24 - 36 hours',
    isRecommended: false,
    displayOrder: 3,
  },
];

const DEFAULT_FAQS = [
  {
    question: 'How do I book an appointment with a specialist?',
    answer: 'You can book an appointment online in under a minute by selecting your preferred department, choosing a doctor, picking an available date and time slot, and confirming your visit details.',
    category: 'Appointments',
    displayOrder: 1,
  },
  {
    question: 'What are the hospital outpatient and emergency timings?',
    answer: 'Outpatient consultations run Monday to Friday from 9:00 AM to 8:00 PM and Saturday from 9:00 AM to 5:00 PM. Our Emergency & Trauma department operates 24/7, including Sundays and public holidays.',
    category: 'Timings',
    displayOrder: 2,
  },
  {
    question: 'Which health insurance providers do you accept?',
    answer: 'ZeeCare Medical Center partners with leading national and corporate health insurers for both cashless hospitalization and reimbursement claims. Visit our Insurance section or contact the insurance desk before admission.',
    category: 'Insurance',
    displayOrder: 3,
  },
  {
    question: 'Can I cancel or reschedule a booked appointment?',
    answer: 'Yes. You can cancel or reschedule eligible appointments directly from your Patient Dashboard under My Appointments. Confirmed slots should be modified at least 4 hours prior to the consultation time.',
    category: 'Cancellations',
    displayOrder: 4,
  },
  {
    question: 'How are consultation charges structured?',
    answer: 'Each doctor profile clearly displays their consultation fee before you confirm booking. A standard hospital registration & service charge applies per appointment and is itemized transparently on your digital receipt.',
    category: 'Billing',
    displayOrder: 5,
  },
  {
    question: 'Do you provide 24/7 emergency and ambulance support?',
    answer: 'Yes, our Emergency Medicine unit and cardiac-equipped ambulances are available round-the-clock. Call our emergency hotline directly for immediate triage and dispatch.',
    category: 'Emergency',
    displayOrder: 6,
  },
];

const DEFAULT_INSURANCE = [
  {
    name: 'Star Health Insurance',
    code: 'STARHEALTH',
    description: 'Cashless inpatient care and senior citizen wellness coverage.',
    coverageTypes: ['Cashless Hospitalization', 'Daycare Procedures'],
    helpline: '1800-425-2255',
    displayOrder: 1,
  },
  {
    name: 'HDFC ERGO Health',
    code: 'HDFCERGO',
    description: 'Comprehensive family floater and critical illness coverage.',
    coverageTypes: ['Cashless Hospitalization', 'Pre & Post Hospitalization'],
    helpline: '1800-266-0700',
    displayOrder: 2,
  },
  {
    name: 'ICICI Lombard Healthcare',
    code: 'ICICILOMBARD',
    description: 'Corporate group health plans and emergency trauma cover.',
    coverageTypes: ['Cashless Hospitalization', 'OPD Rider'],
    helpline: '1800-266-7766',
    displayOrder: 3,
  },
  {
    name: 'Niva Bupa Health',
    code: 'NIVABUPA',
    description: 'Individual, maternity, and preventive diagnostic checkup plans.',
    coverageTypes: ['Cashless Hospitalization', 'Preventive Checkups'],
    helpline: '1800-309-3333',
    displayOrder: 4,
  },
  {
    name: 'Care Health Insurance',
    code: 'CAREHEALTH',
    description: 'Specialized cardiac, oncology, and surgical coverage options.',
    coverageTypes: ['Cashless Hospitalization', 'Critical Care'],
    helpline: '1800-102-4488',
    displayOrder: 5,
  },
];

const DEFAULT_ARTICLES = [
  {
    title: 'Recognizing Early Signs of Heart Disease: What Every Adult Should Know',
    slug: 'early-signs-of-heart-disease',
    category: 'Cardiology',
    summary: 'Learn the subtle cardiovascular warning signs beyond chest pain and how regular preventive screening protects long-term heart health.',
    content: `Cardiovascular conditions often develop silently over years before an acute event occurs. While severe chest pressure is the classic warning sign, many patients—especially women and older adults—experience subtler symptoms.\n\nKey indicators worth discussing with a cardiologist include unexplained shortness of breath during routine stairs, persistent fatigue, dizziness, jaw or upper back discomfort, and swelling in the ankles.\n\nPreventive steps such as tracking blood pressure, checking fasting lipid panels annually, managing blood sugar, and maintaining 150 minutes of weekly moderate activity significantly reduce risk. At ZeeCare Medical Center, our Cardiology team offers non-invasive ECG and 2D Echocardiography evaluations with same-day specialist review.`,
    authorName: 'ZeeCare Cardiology Advisory',
    authorRole: 'Department of Cardiology',
    readTimeMinutes: 4,
    tags: ['Heart Health', 'Preventive Care', 'Cardiology'],
    publishedAt: new Date(Date.now() - 86400000 * 12),
    isPublished: true,
  },
  {
    title: 'Preparing for Your Annual Full Body Health Checkup: A Practical Checklist',
    slug: 'preparing-for-annual-health-checkup',
    category: 'Preventive Care',
    summary: 'Simple steps around fasting, hydration, and medication timing to ensure accurate blood sugar, lipid, and ultrasound results.',
    content: `An annual preventive health checkup gives you and your physician an objective baseline across metabolic, cardiac, renal, and thyroid markers.\n\nBefore your morning visit: fast for 10 to 12 hours (plain water is encouraged so hydration stays normal for blood draws), avoid strenuous workouts the evening before, and bring a list of current prescriptions and prior lab reports.\n\nIf you take morning blood pressure or thyroid tablets, consult your booking coordinator—most routine morning medications can be taken with a small sip of water unless advised otherwise.`,
    authorName: 'ZeeCare Diagnostics Team',
    authorRole: 'Preventive Medicine Unit',
    readTimeMinutes: 3,
    tags: ['Health Checkup', 'Diagnostics', 'Wellness'],
    publishedAt: new Date(Date.now() - 86400000 * 7),
    isPublished: true,
  },
  {
    title: 'Childhood Immunization Schedule & Seasonal Immunity Tips for Parents',
    slug: 'childhood-immunization-and-immunity-tips',
    category: 'Pediatrics',
    summary: 'How timely vaccinations, balanced nutrition, and sleep routines strengthen children’s natural defenses year-round.',
    content: `Keeping up with recommended pediatric immunizations protects children during their most vulnerable developmental years and prevents community outbreaks.\n\nAlongside scheduled vaccines, pediatricians emphasize three daily pillars: diverse whole foods rich in iron and vitamin C, consistent age-appropriate sleep schedules, and regular hand hygiene after school and outdoor play.\n\nIf your child experiences persistent fever, ear discomfort, or wheezing, early outpatient pediatric evaluation helps avoid complications.`,
    authorName: 'ZeeCare Pediatrics Desk',
    authorRole: 'Department of Pediatrics',
    readTimeMinutes: 4,
    tags: ['Pediatrics', 'Vaccination', 'Family Care'],
    publishedAt: new Date(Date.now() - 86400000 * 3),
    isPublished: true,
  },
];

const DEFAULT_TESTIMONIALS = [
  {
    patientDisplayName: 'Rohan M.',
    hasAvatarConsent: false,
    hasPublishConsent: true,
    rating: 5,
    feedback: 'Booking my father’s cardiology consultation online was effortless. There was zero waiting confusion, and the specialist explained every test clearly.',
    department: 'Cardiology',
    visitDate: new Date(Date.now() - 86400000 * 18),
    isApproved: true,
  },
  {
    patientDisplayName: 'Priya S.',
    hasAvatarConsent: false,
    hasPublishConsent: true,
    rating: 5,
    feedback: 'Clean facility, courteous nursing staff, and our Premium Health Checkup reports were ready right on schedule with a thorough doctor review.',
    department: 'Preventive Care',
    visitDate: new Date(Date.now() - 86400000 * 10),
    isApproved: true,
  },
  {
    patientDisplayName: 'Ananya K.',
    hasAvatarConsent: false,
    hasPublishConsent: true,
    rating: 5,
    feedback: 'We visited Pediatrics for our daughter’s immunization and checkup. The environment was calm, hygienic, and reassuring for the whole family.',
    department: 'Pediatrics',
    visitDate: new Date(Date.now() - 86400000 * 5),
    isApproved: true,
  },
];

async function ensureDefaultContent() {
  try {
    const settingsCount = await HospitalSettings.countDocuments();
    if (settingsCount === 0) {
      await HospitalSettings.create({ key: 'default' });
    }

    if ((await Department.countDocuments()) === 0) {
      await Department.insertMany(DEFAULT_DEPARTMENTS);
    }
    if ((await Service.countDocuments()) === 0) {
      await Service.insertMany(DEFAULT_SERVICES);
    }
    if ((await HealthPackage.countDocuments()) === 0) {
      await HealthPackage.insertMany(DEFAULT_PACKAGES);
    }
    if ((await FAQ.countDocuments()) === 0) {
      await FAQ.insertMany(DEFAULT_FAQS);
    }
    if ((await InsurancePartner.countDocuments()) === 0) {
      await InsurancePartner.insertMany(DEFAULT_INSURANCE);
    }
    if ((await Article.countDocuments()) === 0) {
      await Article.insertMany(DEFAULT_ARTICLES);
    }
    if ((await Testimonial.countDocuments()) === 0) {
      await Testimonial.insertMany(DEFAULT_TESTIMONIALS);
    }
  } catch (error) {
    console.error('Non-fatal default content initialization warning:', error.message);
  }
}

module.exports = {
  ensureDefaultContent,
  DEFAULT_DEPARTMENTS,
  DEFAULT_SERVICES,
  DEFAULT_PACKAGES,
  DEFAULT_FAQS,
  DEFAULT_INSURANCE,
  DEFAULT_ARTICLES,
  DEFAULT_TESTIMONIALS,
};
