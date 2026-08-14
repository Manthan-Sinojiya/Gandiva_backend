const express = require('express');
const router = express.Router();
const nodemailer = require('nodemailer');
const { body, validationResult } = require('express-validator');
const Contact = require('../models/Contact');

// Static Initial Datasets
const PROJECTS_DATA = [
  {
    id: "stellarcampus",
    slug: "stellarcampus",
    title: "Stellar Campus",
    category: "Web Apps",
    categoryKey: "web-apps",
    tagline: "Comprehensive EdTech & Institutional Campus Management Platform",
    client: "Stellar Campus Team",
    year: "2026",
    role: "Full Stack Developer & System Architect",
    duration: "Full Lifecycle (Built & Deployed)",
    status: "Live Production",
    liveUrl: "http://stellarcampus.com/",
    githubUrl: null,
    coverImage: "/projects/stellarcampus.jpg",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST API", "JWT Auth"],
    metrics: [
      { label: "Campus Operations", value: "100%", detail: "Automated student & academic workflows" },
      { label: "System Uptime", value: "99.9%", detail: "Reliable production deployment" }
    ],
    problem: "Educational institutions needed an integrated, user-friendly campus portal to digitize administrative processes, course enrollment, and student records.",
    solution: "Designed, engineered, and deployed Stellar Campus — an all-in-one web portal streamlining academic operations, student profiles, attendance tracking, and institutional administration.",
    features: [
      { title: "Institutional Management", desc: "Centralized administration for courses, departments, and academic calendars." },
      { title: "Student Record Engine", desc: "Digital profiles detailing enrollment, performance, and institutional history." }
    ],
    technicalHighlights: [
      "Engineered end-to-end institutional workflow from concept to cloud deployment.",
      "Implemented secure JWT authentication and role-based access for multi-tenant users."
    ]
  },
  {
    id: "inkmall",
    slug: "inkmall",
    title: "InkMall Australia",
    category: "E-Commerce",
    categoryKey: "e-commerce",
    tagline: "Premier Australian E-Commerce Platform for Commercial Ink & Printers",
    client: "InkMall Australia",
    year: "2026",
    role: "Full Stack Engineer & UI Architect",
    duration: "Full Lifecycle (Built & Deployed)",
    status: "Live Production",
    liveUrl: "https://inkmall.com.au/",
    githubUrl: null,
    coverImage: "/projects/inkmall.jpg",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Stripe / Payment API", "REST API"],
    metrics: [
      { label: "Regional Target", value: "Australia", detail: "Serving nationwide B2B & B2C customers" },
      { label: "Performance Score", value: "95+", detail: "Optimized asset bundling & fast search response" }
    ],
    problem: "InkMall needed a high-performance, mobile-responsive e-commerce store to sell printer ink cartridges, commercial printers, and supplies across Australia.",
    solution: "Architected, developed, and deployed InkMall.com.au featuring real-time product search, instant cart management, secure checkout integration, and an admin inventory management suite.",
    features: [
      { title: "SKU Catalog & Search", desc: "Instant filtering across printer models, cartridge types, and brand categories." },
      { title: "Streamlined Checkout", desc: "Seamless cart workflow with integrated payment processing." }
    ],
    technicalHighlights: [
      "Sole developer responsible for full application design, engineering, and deployment.",
      "Optimized catalog query indexing to handle multi-parameter printer cartridge compatibility checks."
    ]
  },
  {
    id: "foreverhealthcare",
    slug: "foreverhealthcare",
    title: "Forever Healthcare",
    category: "E-Commerce",
    categoryKey: "e-commerce",
    tagline: "Comprehensive Healthcare & Wellness E-Commerce Platform",
    client: "Forever Healthcare India",
    year: "2026",
    role: "Lead Full Stack Developer",
    duration: "Full Lifecycle (Built & Deployed)",
    status: "Live Production",
    liveUrl: "https://foreverhealthcare.in/",
    githubUrl: null,
    coverImage: "/projects/foreverhealthcare.jpg",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Payment API"],
    metrics: [
      { label: "Product Catalog", value: "Healthcare", detail: "Wellness, pharma & medical supplies" },
      { label: "Deployment", value: "Production", detail: "Live commercial operation in India" }
    ],
    problem: "Forever Healthcare required a modern, reliable e-commerce portal to showcase health products, manage order fulfillment, and enable seamless digital health ordering.",
    solution: "Built and deployed ForeverHealthcare.in — an intuitive digital healthcare shop featuring organized wellness categories, prescription submission support, and secure digital checkout.",
    features: [
      { title: "Healthcare Product Catalog", desc: "Categorized listings for medicines, wellness supplements, and personal care." },
      { title: "Secure Checkout & Payments", desc: "Integrated payment gateways for frictionless consumer purchasing." }
    ],
    technicalHighlights: [
      "Individually designed, built, and deployed the entire application stack.",
      "Implemented strict input validation for medical order requests."
    ]
  },
  {
    id: "vedacurate",
    slug: "vedacurate",
    title: "Vedacurate",
    category: "E-Commerce",
    categoryKey: "e-commerce",
    tagline: "Curated Ayurvedic Wellness & Consultation E-Commerce Platform",
    client: "Vedacurate Wellness",
    year: "2026",
    role: "Full Stack Engineer & Creator",
    duration: "Full Lifecycle (Built & Deployed)",
    status: "Live Production",
    liveUrl: "https://vedacurate.com/",
    githubUrl: null,
    coverImage: "/projects/vedacurate.jpg",
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Payment Gateway"],
    metrics: [
      { label: "Wellness Focus", value: "Ayurveda", detail: "Natural remedies & curated health products" },
      { label: "Delivery Status", value: "Live", detail: "Deploys real-world customer storefront" }
    ],
    problem: "Vedacurate needed a premium online brand experience to highlight authentic Ayurvedic products and provide holistic wellness consultation.",
    solution: "Engineered and deployed Vedacurate.com — a high-contrast, elegant e-commerce portal showcasing herbal formulations, wellness guides, and an online shopping cart.",
    features: [
      { title: "Ayurvedic Product Showcase", desc: "Rich product descriptions detailing ingredients, benefits, and usage." },
      { title: "Consultation & Inquiry Suite", desc: "Direct contact and consultation booking pipeline." }
    ],
    technicalHighlights: [
      "Created, engineered, and deployed the application independently.",
      "Customized visual styling tailored specifically to natural wellness branding."
    ]
  },
  {
    id: "utu-rfid-app",
    slug: "utu-rfid-app",
    title: "UTU RFID & AI Campus Suite",
    category: "Mobile",
    categoryKey: "mobile",
    tagline: "Smart RFID Student ID Card Scanner & AI Face Recognition Campus System",
    client: "My College Project (UTU Campus)",
    year: "2026",
    role: "Creator, Mobile & AI Engineer",
    duration: "Academic & Campus Deployment",
    status: "College Deployed",
    liveUrl: null,
    githubUrl: null,
    coverImage: "/projects/utu-rfid.png",
    technologies: ["React Native / PWA", "Node.js", "Express.js", "MongoDB", "RFID Hardware API", "AI Face Recognition", "Python"],
    metrics: [
      { label: "Scan Speed", value: "< 0.5s", detail: "Instant RFID ID lookup & student record fetch" },
      { label: "AI Verification", value: "99%", detail: "Face recognition identity authentication" }
    ],
    problem: "My college needed an automated solution to eliminate manual attendance, streamline campus access control, and instantly verify student credentials.",
    solution: "Created and deployed the UTU RFID Campus Suite — a mobile application that scans student RFID ID cards to instantly fetch and display full academic records, coupled with AI Face Recognition for automated attendance logging.",
    features: [
      { title: "RFID Hardware ID Scanner", desc: "Scans student ID cards to pull full academic details in under half a second." },
      { title: "AI Face Recognition Engine", desc: "Biometric identity verification powered by AI model integration." }
    ],
    technicalHighlights: [
      "Custom engineered specifically for my college campus and fully deployed by me.",
      "Integrated hardware RFID scanning with software backend APIs."
    ]
  },
  {
    id: "krushimitra-app",
    slug: "krushimitra-app",
    title: "Krushimitra Agri Marketplace",
    category: "Mobile",
    categoryKey: "mobile",
    tagline: "Direct Farmer-to-Buyer Ecosystem with Negotiation, Live Chat, Video Calls & Mandi Prices",
    client: "AgriTech Enterprise / Creator",
    year: "2026",
    role: "Full Stack Creator & Mobile Developer",
    duration: "Full Lifecycle (Built & Deployed)",
    status: "Deployed Platform",
    liveUrl: null,
    githubUrl: null,
    coverImage: "/projects/krushimitra.png",
    technologies: ["React Native / React PWA", "Node.js", "Express.js", "MongoDB", "WebRTC Video Calls", "Socket.io Chat", "Geolocation API", "Weather API"],
    metrics: [
      { label: "Middleman Cost", value: "0%", detail: "Direct farmer to buyer transaction & negotiation" },
      { label: "Live Feeds", value: "Mandi & Weather", detail: "Real-time market commodity prices & local forecast" }
    ],
    problem: "Farmers lose significant profit margins to brokers and middlemen due to a lack of direct market access, price transparency, and communication tools.",
    solution: "Developed and deployed Krushimitra — an agricultural marketplace connecting farmers directly with buyers. Enables direct price negotiation, text chat, live WebRTC video calling, real-time Mandi commodity rates, local weather forecasts, and interactive map geolocation to discover nearby farmers and buyers.",
    features: [
      { title: "Direct Farmer-Buyer Connection", desc: "Eliminates middlemen to maximize farmer revenue through direct deal negotiation." },
      { title: "Real-Time Chat & Video Calling", desc: "Integrated Socket.io chat and WebRTC video calling for product inspection and price bargaining." }
    ],
    technicalHighlights: [
      "Engineered, built, and deployed the entire ecosystem independently.",
      "Implemented WebRTC peer connection protocol for low-latency live video calls."
    ]
  }
];

// GET /api/health
router.get('/health', (req, res) => {
  res.json({
    status: 'online',
    timestamp: new Date().toISOString(),
    service: 'Gandiva Tech Studio REST API',
  });
});

// GET /api/projects
router.get('/projects', (req, res) => {
  res.json(PROJECTS_DATA);
});

// GET /api/projects/:slug
router.get('/projects/:slug', (req, res) => {
  const slug = String(req.params.slug || '').trim();
  const project = PROJECTS_DATA.find((p) => p.slug === slug);
  if (!project) {
    return res.status(404).json({ success: false, message: 'Project not found' });
  }
  res.json(project);
});

// Contact Validation Rules Middleware
const contactValidationRules = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required.')
    .isLength({ max: 100 })
    .withMessage('Name cannot exceed 100 characters.'),
  body('email')
    .trim()
    .notEmpty()
    .withMessage('Email address is required.')
    .isEmail()
    .withMessage('Please provide a valid email address.')
    .normalizeEmail(),
  body('company')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 100 })
    .withMessage('Company name cannot exceed 100 characters.'),
  body('projectType')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 100 })
    .withMessage('Project type selection is invalid.'),
  body('budget')
    .optional({ checkFalsy: true })
    .trim()
    .isLength({ max: 50 })
    .withMessage('Budget selection is invalid.'),
  body('message')
    .trim()
    .notEmpty()
    .withMessage('Project message is required.')
    .isLength({ min: 5, max: 3000 })
    .withMessage('Message must be between 5 and 3000 characters.'),
];

// Helper to escape HTML tags for email body security
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// POST /api/contact
router.post('/contact', contactValidationRules, async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: errors.array()[0].msg,
        errors: errors.array(),
      });
    }

    const { name, email, company, projectType, budget, message } = req.body;

    // Cleaned sanitized variables
    const cleanName = String(name).trim();
    const cleanEmail = String(email).trim();
    const cleanCompany = company ? String(company).trim() : 'N/A';
    const cleanProjectType = projectType ? String(projectType).trim() : 'Web Applications';
    const cleanBudget = budget ? String(budget).trim() : 'Unspecified';
    const cleanMessage = String(message).trim();

    // Save to MongoDB if DB connection is active
    let savedInquiry = null;
    try {
      if (Contact.db && Contact.db.readyState === 1) {
        const newContact = new Contact({
          name: cleanName,
          email: cleanEmail,
          company: cleanCompany,
          projectType: cleanProjectType,
          budget: cleanBudget,
          message: cleanMessage,
        });
        savedInquiry = await newContact.save();
      }
    } catch (dbErr) {
      console.log('MongoDB save skipped (running in lightweight mode):', dbErr.message);
    }

    // Optional Nodemailer Dispatch if SMTP environment variables exist
    if (process.env.SMTP_HOST && process.env.SMTP_USER) {
      try {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: parseInt(process.env.SMTP_PORT, 10) || 587,
          secure: process.env.SMTP_SECURE === 'true',
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        // Plain text version
        const plainText = `🚀 New Project Inquiry from Gandiva Portfolio\n\n` +
          `Name: ${cleanName}\n` +
          `Email: ${cleanEmail}\n` +
          `Company: ${cleanCompany}\n` +
          `Project Type: ${cleanProjectType}\n` +
          `Budget: ${cleanBudget}\n\n` +
          `Message:\n${cleanMessage}`;

        // Sanitized HTML version
        const htmlBody = `
          <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
            <h2 style="color: #0284c7;">🚀 New Project Inquiry from Gandiva Portfolio</h2>
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 8px; font-weight: bold; width: 120px;">Name:</td><td>${escapeHtml(cleanName)}</td></tr>
              <tr><td style="padding: 8px; font-weight: bold;">Email:</td><td><a href="mailto:${escapeHtml(cleanEmail)}">${escapeHtml(cleanEmail)}</a></td></tr>
              <tr><td style="padding: 8px; font-weight: bold;">Company:</td><td>${escapeHtml(cleanCompany)}</td></tr>
              <tr><td style="padding: 8px; font-weight: bold;">Project Type:</td><td>${escapeHtml(cleanProjectType)}</td></tr>
              <tr><td style="padding: 8px; font-weight: bold;">Budget:</td><td>${escapeHtml(cleanBudget)}</td></tr>
            </table>
            <h3 style="margin-top: 20px;">Project Description & Message:</h3>
            <div style="background: #f8fafc; padding: 15px; border-left: 4px solid #0284c7; white-space: pre-wrap;">${escapeHtml(cleanMessage)}</div>
          </div>
        `;

        await transporter.sendMail({
          from: `"Gandiva Lead" <${process.env.SMTP_USER}>`,
          to: process.env.NOTIFICATION_EMAIL || process.env.SMTP_USER,
          subject: `🚀 New Inquiry: ${escapeHtml(cleanName)} (${escapeHtml(cleanProjectType)})`,
          text: plainText,
          html: htmlBody,
        });
      } catch (mailErr) {
        console.log('Nodemailer notice:', mailErr.message);
      }
    }

    return res.status(200).json({
      success: true,
      message: 'Inquiry received successfully. I will get back to you within 24 hours!',
      inquiryId: savedInquiry ? savedInquiry._id : `LOCAL_${Date.now()}`,
    });
  } catch (error) {
    console.error('Contact route error:', error);
    return res.status(500).json({
      success: false,
      message: 'An internal server error occurred. Please try again.',
    });
  }
});

module.exports = router;

