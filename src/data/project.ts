import type { Project } from '../types/project'
import envirooMobilePreview from '../assets/bank-sampah/preview-mobile-app.webp'
import envirooWebPreview from '../assets/bank-sampah/preview-app-web.png'
import bimbelinBrand from '../assets/bimbelin/brand.png'
import bimbelinClip from '../assets/bimbelin/clip.mp4'
import bimbelinClipPoster from '../assets/bimbelin/clip-poster.webp'

export const volumeLabel = (index: number) => `VOL. ${String(index + 1).padStart(2, '0')}`

export const projects: Project[] = [
  {
    slug: 'tutoring-management-bimbelin',
    title: 'Tutoring Management System at Bimbel.in',
    description:
      'Tutoring management system connecting class scheduling, attendance, student assessments, student bills, and tutor fees in one workflow, with AI-generated student progress reports, name masking before data reaches the AI, and automated teaching reminders.',
    tags: [
      'Go (net/http)',
      'React (Vite)',
      'PostgreSQL',
      'Redis',
      'Gemini API',
      'Cloudflare R2',
      'Resend',
      'Docker',
      'VPS',
    ],
    status: 'In Production',
    detail: {
      appName: 'Bimbel.in',
      overview:
        'A web application built for the Bimbel.in tutoring center, consisting of a React web app and a Go backend, with separate pages for the owner and tutors. It covers each session from scheduling and attendance to assessment, and keeps records of student bills and tutor fees.',
      repos: [
        {
          name: 'bimbelin-backend',
          tech: [
            'Go (net/http)',
            'PostgreSQL',
            'sqlc',
            'Redis',
            'Cloudflare R2',
            'Gemini API',
            'Resend',
            'Docker',
          ],
          architecture:
            'Modular monolith organized by business domain, with each module layered into handler → service → repository, type-safe database queries generated with sqlc, and separate adapters for AI, email, OAuth, and storage services.',
          url: 'https://github.com/rmdsftr/bimbelin-be',
        },
        {
          name: 'bimbelin-frontend',
          tech: ['React', 'TypeScript', 'Vite', 'TanStack Query', 'Docker'],
          architecture:
            'Feature-based architecture where each module owns its API calls, custom hooks, and UI components, using TanStack Query for server state and role-based routing to separate owner and tutor pages.',
          url: 'https://github.com/rmdsftr/bimbelin-fe',
        },
      ],
      features: [
        'Prevented double-booking of tutors and students under concurrent requests by running schedule conflict checks inside database transactions with row-level locking.',
        'Protected financial records from double billing and overpayment using row-level locks and database unique constraints.',
        'Built AI-generated progress reports with Gemini, streaming results via Server-Sent Events and masking student and tutor names before data is sent to the AI.',
        'Built an asynchronous email queue using goroutines and channels, with retries, idempotency keys, and graceful shutdown, plus a daily scheduler for teaching reminders.',
        'Connected scheduling, attendance, assessments, student bills, and tutor fees in one data flow, so every bill and fee can be traced back to its session.',
        'Secured the API with JWT authentication in HttpOnly cookies, role-based access control, single-session enforcement, and rate limiting (Redis + in-memory fallback).',
        'Designed and implemented RESTful APIs in Go (net/http) backed by PostgreSQL, using sqlc for type-safe queries, Cloudflare R2 for file storage, and Resend for email delivery.',
        'Containerized and deployed the backend and web application using Docker Compose on a Linux VPS, with health checks, automated database migrations, and traffic routed through Cloudflare Tunnel.',
      ],
      previews: [
        { type: 'image', src: bimbelinBrand },
        { type: 'clip', src: bimbelinClip, poster: bimbelinClipPoster },
      ],
    },
  },
  {
    slug: 'digital-waste-bank',
    title: 'Digital Waste Bank Information System',
    description:
      'Waste bank management system integrating deposits, sales, profit sharing, withdrawals, and waste savings monitoring into a traceable data flow, with automated calculations, QR-based transaction verification, concurrency-safe balance processing, and scheduling automation.',
    tags: [
      'Go (Gin)',
      'Flutter',
      'React (Vite)',
      'PostgreSQL',
      'Cloudflare R2',
      'FCM',
      'Redis',
      'Docker',
      'VPS',
    ],
    status: 'In Production',
    detail: {
      appName: 'ENVIROO',
      overview:
        'A waste bank management system consisting of a Flutter mobile app, a React web application, and a Go backend, supporting two-tier (BSM–Customer) and three-tier (BSI–BSU–Customer) operational models. Piloted at 6 waste banks in Padang, now being rolled out to 2 campus waste banks, and funded by Andalas University.',
      repos: [
        {
          name: 'enviroo-backend',
          tech: ['Go (Gin)', 'PostgreSQL', 'Cloudflare R2', 'FCM', 'Redis', 'Docker'],
          architecture:
            'Layered architecture that separates HTTP handling, business logic, and data access (handler → service → repository), with an adapter layer that decouples external service integrations from the core domain.',
          url: 'https://github.com/rmdsftr/enviroo-be',
        },
        {
          name: 'enviroo-mobile',
          tech: ['Flutter', 'FCM'],
          architecture:
            'MVVM architecture (screen → provider → service), using Provider for reactive state management and a Firebase Cloud Messaging listener to receive real-time push notifications.',
          url: 'https://github.com/rmdsftr/enviroo-mobile-frontend',
        },
        {
          name: 'enviroo-web',
          tech: ['React', 'TypeScript', 'Vite', 'Docker'],
          architecture:
            'Clean architecture with business logic encapsulated in custom hooks, keeping UI components focused purely on presentation.',
          url: 'https://github.com/rmdsftr/enviroo-web-frontend',
        },
      ],
      features: [
        'Designed and implemented RESTful APIs in Go (Gin) backed by PostgreSQL, using Cloudflare R2 for file storage and Firebase Cloud Messaging for push notifications.',
        'Integrated core business processes (waste deposits, sales, profit-sharing, and withdrawals) into one consistent, traceable data flow.',
        'Implemented automated profit-sharing calculations, balance mutations, QR code–based transaction verification, scheduling management, and waste savings monitoring.',
        'Ensured balance consistency in profit-sharing and balance mutations using database transactions with row-level locking, preventing race conditions from concurrent requests.',
        'Delivered push notifications to many users concurrently with goroutines, running delivery outside the request path so API response times were unaffected.',
        'Built a background worker using goroutines and time.Ticker to automate scheduling management.',
        'Secured the API with rate limiting (redis + in-memory fallback) and single-session enforcement.',
        'Wrote unit tests with Testify for core business logic; containerized and deployed the backend and web application using Docker on a Linux VPS.',
      ],
      previews: [
        { type: 'image', src: envirooMobilePreview },
        { type: 'image', src: envirooWebPreview },
      ],
    },
  },
  {
    slug: 'pc-registration-denso',
    title: 'PC Registration System at PT Denso Indonesia',
    description:
      "Developed an internal web and desktop application for corporate PC registration, automating hardware specification scanning and integrating digital registration forms with the company's internal database.",
    tags: ['Express.js', 'SQL Server', 'MySQL', 'Python'],
    status: 'Finished',
    detail: {
      overview:
        'An internal web and desktop application for automated corporate PC registration, developed during an internship at PT Denso Indonesia.',
      repos: [
        {
          name: 'Web Application',
          tech: ['Express.js', 'SQL Server', 'MySQL'],
          architecture:
            "MVC architecture built with Express.js and SQL Server, integrated with the company's existing MySQL database. Exposes a REST API that receives hardware specifications from the desktop scanner and fills in the registration form automatically.",
        },
        {
          name: 'Desktop Scanner',
          tech: ['Python'],
          architecture:
            'Standalone Python executable (.exe) that runs on the PC being registered, reads its hardware specifications, and sends them to the web application through the REST API.',
        },
      ],
      features: [
        'Built automated hardware specification scanning using Python, packaged as a standalone executable that runs directly on the PC being registered.',
        'Connected the scanner to the web application through a REST API, so scanned specifications are filled into the registration form automatically.',
        "Developed a digital registration form integrated with the company's internal database.",
        'Generated registration documents in PDF format.',
      ],
      sourceNote: 'Internal project at PT Denso Indonesia. The source code is not publicly available.',
    },
  },
  {
    slug: 'internship-attendance-bappeda',
    title: 'Internship Attendance System at BAPPEDA Sumatera Barat',
    description:
      'Developed a web-based attendance management system with real-time attendance recording through location-restricted QR code verification and streamlined attendance management for internship participants.',
    tags: ['Express.js', 'MySQL'],
    status: 'Finished',
    detail: {
      overview:
        'A web-based attendance management system for internship participants, developed during an internship at BAPPEDA Sumatera Barat.',
      repos: [
        {
          name: 'Web Application',
          tech: ['Express.js', 'MySQL', 'Handlebars (hbs)'],
          architecture:
            'MVC architecture built with Express.js and MySQL, using Handlebars (hbs) as the server-side view engine. Attendance check-ins are only accepted from devices connected to the office Wi-Fi network.',
        },
      ],
      features: [
        'Implemented real-time attendance recording with QR code verification restricted to the office Wi-Fi network, ensuring attendance can only be recorded on-site.',
        'Built attendance reporting with Excel export functionality.',
        'Simplified attendance management for internship participants.',
      ],
      sourceNote: 'Private repository at BAPPEDA Sumatera Barat. The source code is not publicly available.',
    },
  },
]
