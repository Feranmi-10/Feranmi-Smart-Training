// ============================================
// WEB DESIGN & DEVELOPMENT CERTIFICATION
// Catalogue: tracks + capstone projects
// Used by certification.js, cert-submit.html, admin-certification.js
// ============================================

var CERT_CATALOG = {
  version: '1.0',
  programme: 'Web Design & Development Certification',

  // Pass marks (percentages)
  pass: {
    course: 70,   // lessons done + average lesson-quiz score
    project: 70,  // capstone grade C and above
    exam: 70      // optional skills check
  },

  // ------------------------------------------
  // TRACKS
  // ------------------------------------------
  tracks: {
    frontend: {
      id: 'frontend',
      group: 'Web Development',
      name: 'Frontend Web Design & Development',
      short: 'Frontend',
      certTitle: 'Certified Frontend Web Developer',
      code: 'FW',
      icon: 'html',
      color: '#6C63FF',
      family: 'web',
      summary: 'Design and build complete, responsive websites with HTML, CSS and JavaScript.',
      courses: ['HTML', 'CSS', 'JavaScript'],
      // you cannot pick a capstone project until these are finished (lessons + 70% quizzes)
      coreCourses: ['HTML', 'CSS', 'JavaScript'],
      projectPool: ['movie-site', 'landing-page', 'food-app', 'portfolio', 'job-connect'],
      outcomes: [
        'Build any website layout from a design with semantic HTML and modern CSS',
        'Add real interactivity with vanilla JavaScript (search, filters, carts, modals)',
        'Deploy and host a live website on Vercel, Netlify or GitHub Pages'
      ]
    },
    fullstack: {
      id: 'fullstack',
      group: 'Web Development',
      name: 'Full-Stack Web Development',
      short: 'Full-Stack',
      certTitle: 'Certified Full-Stack Web Developer',
      code: 'FS',
      icon: 'backend',
      color: '#00B894',
      family: 'web',
      summary: 'The complete developer track: frontend, React, backend and Git — with one real hosted project.',
      courses: ['HTML', 'CSS', 'JavaScript', 'React', 'Backend', 'Git & GitHub'],
      // project selection opens once the frontend core is done; React/Backend/Git are
      // still required for the certificate itself (quiz-assessed)
      coreCourses: ['HTML', 'CSS', 'JavaScript'],
      projectPool: ['movie-site', 'landing-page', 'food-app', 'portfolio', 'job-connect'],
      outcomes: [
        'Everything in the frontend track, plus React component development',
        'Backend and API fundamentals (assessed by lesson quizzes — no extra project)',
        'Professional Git & GitHub workflow: commits, branches, repositories',
        'One fully hosted capstone website that recruiters can open'
      ]
    }
  },

  // Courses assessed by lesson quizzes only (no project required)
  quizOnlyCourses: ['React', 'Backend', 'Git & GitHub', 'Python'],

  // ------------------------------------------
  // THE FIVE CAPSTONE PROJECTS
  // ------------------------------------------
  briefFile: 'docs/Web-Design-Development-Capstone-Briefs.pdf',
  projects: [
    {
      id: 'movie-site',
      track: 'web',
      deliverable: 'live',
      n: 1,
      title: 'Movie Discovery Website',
      codename: 'CinemaHub',
      icon: 'film',
      level: 'Beginner – Intermediate',
      time: '7 – 10 days',
      tagline: 'Browse, search and save movies with localStorage favourites.',
      blurb: 'Turn a movie list into a beautiful interactive site: search as you type, genre filters, sorting, a details modal and a favourites page that survives a refresh.',
      must: [
        'Navigation bar + hero spotlight movie',
        'Movie grid with 12+ movies (poster, year, genre, rating)',
        'Live search by title + genre filter buttons',
        'Movie details modal/page with description',
        'Favourites saved in localStorage (add/remove)',
        'Sort by rating, year or title + empty states'
      ],
      pages: ['index.html', 'movies.html', 'favourites.html', 'about.html', 'css/style.css', 'js/movies.js + js/app.js'],
      skills: ['HTML structure', 'CSS grid & cards', 'JS arrays', 'search & filter', 'localStorage']
    },
    {
      id: 'landing-page',
      track: 'web',
      deliverable: 'live',
      n: 2,
      title: 'Product Landing Page',
      codename: 'LaunchPad',
      icon: 'layout',
      level: 'Beginner friendly',
      time: '5 – 8 days',
      tagline: 'A one-page site that sells a product, with a working sign-up form.',
      blurb: 'The most requested freelance job in the world. Strong spacing, consistent colours and a layout that guides the eye to the call-to-action — plus a form that really validates.',
      must: [
        'Sticky navbar + strong hero with two CTAs',
        '6+ feature cards with icons',
        '3-step "how it works" + 3 testimonials',
        'Pricing section: 3 plans, one highlighted',
        'FAQ accordion (5+ questions)',
        'Contact/sign-up form with full validation'
      ],
      pages: ['index.html', 'thank-you.html', 'css/style.css', 'js/main.js', 'assets/img/'],
      skills: ['Semantic HTML', 'CSS layout', 'smooth scroll', 'accordion', 'form validation']
    },
    {
      id: 'food-app',
      track: 'web',
      deliverable: 'live',
      n: 3,
      title: 'Food Delivery App',
      codename: 'ChopNow',
      icon: 'utensils',
      level: 'Intermediate',
      time: '10 – 14 days',
      tagline: 'Menu, live cart, delivery fees and a full checkout flow.',
      blurb: 'The classic test of state management: a cart that always knows what is inside it, totals that update instantly, and a checkout that makes the order crystal clear.',
      must: [
        'Header with search, location and live cart count',
        '15+ dishes with category & restaurant filters',
        'Slide-in cart drawer with quantity steppers',
        'Live totals: subtotal, delivery fee, VAT, grand total',
        'Checkout form with validation + order summary',
        'Confirmation screen with order number and ETA'
      ],
      pages: ['index.html', 'menu.html', 'checkout.html', 'confirmation.html', 'css/style.css + cart.css', 'js/data.js, cart.js, ui.js'],
      skills: ['Component thinking', 'cart state', 'dynamic totals', 'multi-step UI', 'localStorage']
    },
    {
      id: 'portfolio',
      track: 'web',
      deliverable: 'live',
      n: 4,
      title: 'Personal Portfolio Website',
      codename: 'HireMe',
      icon: 'user',
      level: 'Beginner – Intermediate',
      time: '5 – 8 days',
      tagline: 'The site that gets you your first job — real content, real links.',
      blurb: 'Recruiters judge you in 10 seconds. Introduce yourself, show 6+ projects with live links, tell your story in a timeline and make it impossible not to contact you.',
      must: [
        'Hero with pitch, photo and CV download',
        'Skills section (icons + progress/chips)',
        '6+ projects with thumbnails, tech tags, live + code links',
        'Project filter buttons + details modal',
        'Experience/education timeline (4+ entries)',
        'Contact form + social links + dark mode toggle'
      ],
      pages: ['index.html', 'project.html?id=1 (optional)', 'css/style.css', 'js/main.js', 'assets/ (photo, screenshots, CV)'],
      skills: ['Personal branding', 'responsive sections', 'filtering', 'theme toggle', 'contact form']
    },
    {
      id: 'job-connect',
      track: 'web',
      deliverable: 'live',
      n: 5,
      title: 'Job Connect',
      codename: 'JobConnect',
      icon: 'briefcase',
      level: 'Intermediate – Advanced',
      time: '12 – 16 days',
      tagline: 'A job board with real search, multi-filters, applications and posting.',
      blurb: 'Organise a lot of information clearly and let people narrow it down fast — the project that separates a school submission from a product.',
      must: [
        'Hero search (keyword + location) + featured jobs',
        '20+ job listings rendered from a data array',
        'Multi-filter panel: role, location, type, experience, salary',
        'Sorting (newest, salary) + pagination / load more',
        'Job detail view + apply form with validation',
        'Save job (localStorage) + employer "Post a job" form'
      ],
      pages: ['index.html', 'jobs.html', 'job.html?id=3', 'saved.html', 'post-job.html', 'css/style.css', 'js/jobs-data.js + jobs.js'],
      skills: ['Data-driven UI', 'multi-field filtering', 'forms', 'pagination', 'URL state']
    }
  ],

  // ------------------------------------------
  // CAPSTONE REVIEW RUBRIC (out of 100)
  // ------------------------------------------
  rubric: [
    { key: 'A', label: 'Structure & semantic HTML', marks: 15 },
    { key: 'B', label: 'Styling, layout & responsiveness', marks: 25 },
    { key: 'C', label: 'JavaScript interactivity', marks: 25 },
    { key: 'D', label: 'Code quality & organisation', marks: 10 },
    { key: 'E', label: 'Deployment & submission', marks: 15 },
    { key: 'F', label: 'Content, polish & completeness', marks: 10 }
  ],

  // how a capstone may be handed in
  deliverableTypes: {
    live: 'A hosted website — live URL required (Vercel, Netlify or GitHub Pages).',
    file: 'A document, notebook or packaged project uploaded as a file (PDF, ZIP, IPYNB, DOCX).',
    either: 'Either a hosted live link or an uploaded file.'
  },

  rules: [
    'You can only choose a capstone project after the core courses of your track are complete (lessons + 70% quiz average).',
    'Vanilla only: HTML, CSS and JavaScript (no React, Bootstrap or Tailwind).',
    'Must be responsive: 360px phone, 768px tablet, 1440px laptop.',
    'Original work — copied submissions are rejected.',
    'Must be hosted live on Vercel, Netlify or GitHub Pages. No localhost links.'
  ]
};

if (typeof window !== 'undefined') window.CERT_CATALOG = CERT_CATALOG;
if (typeof globalThis !== 'undefined') globalThis.CERT_CATALOG = CERT_CATALOG;
