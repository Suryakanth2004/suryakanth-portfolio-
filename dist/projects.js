const projects = [
  {
    "asset": "rename",
    "name": "AI Media Renamer",
    "category": "WordPress plugin",
    "group": [
      "web",
      "ai"
    ],
    "date": "Production release",
    "repos": [
      "ai-media-renamer"
    ],
    "tools": "WordPress · PHP · JavaScript · REST API · Google Gemini 2.5 Flash",
    "text": "My WordPress plugin uses Gemini 2.5 Flash to turn a name like IMG_1234.jpg into himalayan-ridge.jpg. It analyzes the image and builds a short, hyphenated filename for search engines and site editors.",
    "note": "Editors can rename images on upload or in batches. The plugin filters out images that already have descriptive names, rewrites URLs across posts and pages, and lets editors undo a batch in one click.",
    "summary": "A WordPress plugin that names images by what’s in them.",
    "result": "Bulk renaming, URL updates and one-click undo"
  },
  {
    "asset": "mind",
    "name": "MindMate AI",
    "category": "LLM avatar for mental wellness",
    "group": [
      "ai"
    ],
    "date": "2024 – 2025",
    "repos": [
      "MindMate"
    ],
    "photos": [
      "project-img4.jpg"
    ],
    "tools": "Python · LLaMA 2 · Transformers · NLP · Prompt engineering · React.js · Databricks",
    "text": "I built a wellness avatar that responds to voice and text. A transformer estimates the emotional tone of a message. Structured prompts then guide LLaMA 2 to respond in context.",
    "note": "I worked on the React interface, prompt templates and model experiments in Databricks. Our team, Syntax Squrad, placed first in the initial milestone of the 2025 Tredence Infinity AI National Hackathon.",
    "summary": "A voice and text companion that adapts to conversational tone.",
    "result": "1st in milestone one · Tredence Infinity AI 2025"
  },
  {
    "asset": "echo",
    "name": "EchoLoved",
    "category": "AI digital memory system",
    "group": [
      "ai"
    ],
    "date": "In progress",
    "repos": [
      "EchoLoved"
    ],
    "tools": "Python · RAG · Vector embeddings · LLMs · Voice cloning",
    "text": "I’m building a digital memory system that indexes personal documents, recorded memories and audio. A retrieval pipeline finds relevant passages to ground a conversation in the original material.",
    "note": "I’m exploring how voice cloning and language models might preserve familiar speech patterns, and the ethical questions these tools raise for grief support and digital legacies.",
    "summary": "Conversations grounded in personal documents and recorded memories."
  },
  {
    "asset": "care",
    "name": "Perinatal mental health",
    "category": "Holistic care platform blueprint",
    "group": [
      "ai"
    ],
    "date": "2025",
    "tools": "Pega Platform · Pega Blueprint GenAI · Case management · Flow orchestration · AI chatbot",
    "text": "I designed a Pega case management blueprint for perinatal mental health. It maps intake, mood assessments and follow-up into a single care workflow.",
    "note": "The design uses score thresholds to route clinician alerts and initiate SOS location sharing in critical cases. The blueprint describes the proposed workflow.",
    "summary": "A Pega blueprint connecting mood check-ins with clinician follow-up."
  },
  {
    "asset": "alert",
    "name": "Accident detection",
    "category": "Zone-level RF & IoT telemetry",
    "group": [
      "iot"
    ],
    "date": "Aug 2024 – Nov 2025",
    "photos": [
      "project-img2.jpg",
      "project-img2.2.jpg"
    ],
    "tools": "ESP32 · LoRa SX1278 · nRF24L01+PA+LNA · Wi-Fi · MQTT · GPS · GSM · MPU-6050 · RFID · Web dashboard",
    "text": "For my final-year project, I built a network of radio nodes to report collisions in places with poor cellular coverage. When GPS drops out, the system estimates a zone using the signal strength of nearby LoRa gateways.",
    "note": "An MPU-6050 senses impacts and RFID identifies the driver. Gateways relay the alert over RF, then MQTT carries it to a web dashboard. The prototype won second place at BIT V-PRAYUKTI ’25.",
    "summary": "An accident alert network with a radio fallback for gaps in GPS coverage.",
    "result": "2nd place · BIT V-PRAYUKTI ’25 Product Expo"
  },
  {
    "asset": "sort",
    "name": "Thooyazh",
    "category": "Waste segregation & recycling",
    "group": [
      "iot",
      "ai"
    ],
    "date": "2024 – 2025",
    "repos": [
      "thooyazh-app",
      "swachtrack"
    ],
    "photos": [
      "project-img3.jpg",
      "project-img3.3.jpg"
    ],
    "tools": "Python · CNN · TensorFlow · Raspberry Pi · Servos · React Native · React.js · MongoDB",
    "text": "A camera identifies waste on a conveyor. A TensorFlow convolutional neural network classifies the item and a Raspberry Pi drives the servos that sort it.",
    "note": "The system sends sorting events to MongoDB and a React Native app for recycling incentives. We placed 12th out of more than 250 teams in SKCET’s 2025 Smart India Hackathon internal round.",
    "summary": "A camera, a classifier and a conveyor that sorts waste.",
    "result": "Indian patent application 202541093127"
  },
  {
    "asset": "glove",
    "name": "Sign language glove",
    "category": "IoT & sign language translation",
    "group": [
      "iot"
    ],
    "date": "Jan – Jun 2023",
    "photos": [
      "project-img1.1.jpg",
      "project-img1.jpg"
    ],
    "tools": "Arduino · C++ · Flex sensors · Voltage dividers · Machine learning · React.js",
    "text": "I built a wearable for American Sign Language (ASL) that translates gestures into text and speech. Flex sensors and voltage dividers turn the bend of each finger into an electrical reading.",
    "note": "My C++ algorithm maps the digitized sensor readings to text. A React interface displays the gestures live. The prototype placed fourth at the Nehru Institutions Ideathon.",
    "summary": "A wearable that turns hand movements into text and speech.",
    "result": "96% accuracy · Under 20 ms latency in prototype tests"
  },
  {
    "asset": "drone",
    "name": "Autonomous drone navigation",
    "category": "ISRO Robotics Challenge • IROC-U",
    "group": [
      "iot"
    ],
    "date": "2025",
    "tools": "Autonomous aerial robotics · Navigation design · Terrain analysis",
    "text": "Inspired by NASA’s Ingenuity helicopter, I designed a navigation architecture for an autonomous drone operating over challenging extraterrestrial terrain.",
    "note": "Team 10263 was shortlisted for the official qualification round of the ISRO Robotics Challenge – URSC (IROC-U 2025), listed at serial number 44.",
    "summary": "An aerial navigation concept for challenging terrain.",
    "result": "Shortlisted for IROC-U 2025 qualification · Team 10263"
  },
  {
    "asset": "gtm",
    "name": "Signal GTM Engine",
    "category": "Go-to-market automation",
    "group": [
      "ai"
    ],
    "date": "Updated Dec 2026",
    "repos": [
      "signal-gtm-engine"
    ],
    "tools": "Python · Pipeline automation",
    "text": "I built Signal GTM Engine to automate a go-to-market (GTM) pipeline in Python. I updated the repository on December 3, 2026.",
    "summary": "A Python pipeline for go-to-market automation."
  },
  {
    "asset": "pahadi",
    "name": "Pahadi Treks",
    "url": "pahaditreks.com",
    "text": "A trekking website for people planning a mountain trip. Trail photography sets the scene, with routes into the list of treks, trip information and contact options for prospective hikers.",
    "category": "Adventure travel",
    "group": [
      "web"
    ],
    "date": "Client website"
  },
  {
    "asset": "little",
    "name": "Little Diya Techno Preschool",
    "url": "littlediyatechnopreschool.in",
    "text": "A preschool website designed around the questions parents bring to a first visit. Families can explore programs and activities, see the school gallery and find admissions information.",
    "category": "Education",
    "group": [
      "web"
    ],
    "date": "Client website",
    "tools": "Responsive UI · SEO"
  },
  {
    "asset": "aarohi",
    "name": "Aarohi Solar Energy",
    "url": "aarohisolarenergy.in",
    "text": "A solar energy website that pairs images of installations with service and project information. Visitors can browse solar solutions and request a quote from the team.",
    "category": "Solar energy",
    "group": [
      "web"
    ],
    "date": "Client website"
  },
  {
    "asset": "bloom",
    "name": "Bloom Agency",
    "url": "bloomagency.in",
    "text": "A digital marketing agency website that introduces its services, client work and case studies, with a direct route to booking a consultation.",
    "category": "Digital marketing",
    "group": [
      "web"
    ],
    "date": "Client website"
  },
  {
    "asset": "ygcapital",
    "name": "YG Capital",
    "url": "ygcapital.in",
    "text": "A corporate website for a capital advisory firm serving Indian businesses. Its homepage introduces the firm’s advisory work and connects founders to its process, services and contact details.",
    "category": "Finance",
    "group": [
      "web"
    ],
    "date": "Client website"
  },
  {
    "asset": "ars",
    "name": "ARS Solar Tech",
    "url": "www.arssolartech.com",
    "text": "A product-led site for solar panel mounting structures. Project imagery shows how the products look in use, with a product catalogue and quote enquiries accessible from the homepage.",
    "category": "Manufacturing",
    "group": [
      "web"
    ],
    "date": "Client website"
  },
  {
    "asset": "pandit",
    "name": "Pandit Bazar",
    "url": "panditbazar.com",
    "text": "A service website for Deepak Sharma that introduces his background and brings astrology consultations, ceremonies and a product shop together in one place.",
    "category": "Professional services",
    "group": [
      "web"
    ],
    "date": "Client website"
  },
  {
    "asset": "astrovastu",
    "name": "Deepak Malani Astrovastu",
    "url": "deepakmalaniastrovastu.com",
    "text": "A storefront for astrology and Vastu products. Category navigation, product search and the shopping cart share the header so visitors can browse collections or find a specific item.",
    "category": "E-commerce",
    "group": [
      "web"
    ],
    "date": "Client website"
  }
];

const roles = [
  {
    "org": "Volatus Aerospace Inc.",
    "title": "Website Developer / Frontend Developer Intern",
    "date": "Jan 2026 – Present",
    "place": "Vaughan, Ontario, Canada",
    "mode": "Remote",
    "active": true,
    "focus": "Web development",
    "summary": "I lead the WordPress redesign and manage three Shopify storefronts as the company’s sole web engineer.",
    "highlights": [
      "I report to the digital strategist and manage day-to-day web engineering for a Canadian drone company.",
      "I’m rebuilding the corporate WordPress site with Elementor Pro and custom code for desktop and mobile.",
      "I maintain theme architecture and product catalogs across three Shopify stores, handle quality checks and troubleshoot security and performance issues.",
      "I introduced AI tools to reduce repetitive work for the marketing and content teams."
    ],
    "tools": "WordPress · Elementor Pro · Shopify · AI automation"
  },
  {
    "org": "3MENWORK",
    "title": "Co-Founder & Web Developer",
    "date": "Jun 2025 – Present",
    "place": "Coimbatore, Tamil Nadu",
    "mode": "MSME micro enterprise",
    "active": true,
    "focus": "Entrepreneurship",
    "summary": "I co-founded a web studio with two fellow engineering students. I work with clients from the first conversation through launch.",
    "highlights": [
      "We founded 3MENWORK on June 1, 2025 as an MSME-registered software publishing and web development venture.",
      "I find clients, define project scope and deliver responsive WordPress and React websites with technical SEO.",
      "I built the Little Diya Techno Preschool portal as part of a wider freelance portfolio of nine or more web projects."
    ],
    "tools": "WordPress · React.js · SEO · Client delivery",
    "project": "little"
  },
  {
    "org": "Bloom Agency",
    "title": "Software Engineering Developer Intern",
    "date": "May – Jul 2025",
    "exact": "May 4 – Jul 10, 2025",
    "mode": "Remote",
    "focus": "Web development",
    "summary": "I improved Google PageSpeed scores by 20–40 points per site and restored a compromised WordPress website.",
    "highlights": [
      "I built and deployed WordPress and Shopify sites, testing responsive layouts across browsers.",
      "Image compression, lazy loading, caching and minification raised PageSpeed scores by 20–40 points per site.",
      "I restored a compromised WordPress site, removed malware and strengthened access controls, patching and firewall protection.",
      "I also handled technical SEO, custom plugins and content updates."
    ],
    "tools": "WordPress · Elementor · PHP · Shopify · PageSpeed",
    "project": "bloom"
  },
  {
    "org": "Naavigo",
    "title": "Software Development Intern",
    "date": "Nov 2024 – Apr 2025",
    "exact": "Nov 3, 2024 – Apr 5, 2025",
    "place": "Hyderabad, Telangana",
    "mode": "Remote",
    "focus": "Frontend engineering",
    "summary": "I built reusable React components and connected client interfaces to REST APIs.",
    "highlights": [
      "I worked on client applications from interface implementation through testing and production deployment.",
      "I built modular React components and integrated JavaScript features with REST APIs."
    ],
    "tools": "React.js · JavaScript · REST APIs · UI testing"
  },
  {
    "org": "MayraWeb",
    "title": "WordPress / Web Developer Intern",
    "date": "Jul – Oct 2024",
    "mode": "Remote",
    "focus": "Web development",
    "summary": "I built branded WordPress websites and set up publishing workflows clients could maintain after handover.",
    "highlights": [
      "I translated client layouts into responsive pages using Elementor and the WordPress block editor.",
      "I integrated third-party plugins, configured CMS workflows and checked performance before handing each site to the client."
    ],
    "tools": "WordPress · Elementor · Block editor · CMS"
  },
  {
    "org": "New Qbitronics Automation",
    "title": "Embedded Systems & Industrial IoT Automation Intern",
    "date": "Jun – Jul 2024",
    "exact": "Jun 26 – Jul 13, 2024",
    "place": "Coimbatore, Tamil Nadu",
    "mode": "On-site",
    "focus": "Industrial IoT",
    "summary": "I helped install and test ESP32 motor controls and radio telemetry for industrial and agricultural sites.",
    "highlights": [
      "I worked with ESP32, MQTT, LoRa and three-phase RF modules to automate motor control.",
      "I helped test and install Wi-Fi motor starters, AMF genset automation units and LED drivers. All units were operational at handover.",
      "I trained operators to use the control applications on site."
    ],
    "tools": "ESP32 · MQTT · LoRa · RF · Circuit testing"
  },
  {
    "org": "EV Hub",
    "company": "Future Motors Corporation",
    "title": "Electric Vehicle Servicing & Engineering Intern",
    "date": "Jul 2022",
    "exact": "Jul 25 – 30, 2022",
    "place": "Coimbatore, Tamil Nadu",
    "mode": "On-site",
    "focus": "Electric vehicles",
    "summary": "I diagnosed electrical faults on electric two-wheelers and helped model battery enclosures.",
    "highlights": [
      "I took apart electric two-wheelers to find component faults and sources of efficiency loss.",
      "I checked cell voltage differences, battery management balancing logic and BLDC motor controller faults.",
      "I assisted with CAD models for battery pack enclosures."
    ],
    "tools": "BMS · BLDC motor controllers · CAD · Diagnostics"
  }
];

const schools = [
  [
    "Sri Krishna College of Engineering and Technology",
    "B.E. in Electronics & Communication Engineering",
    "2023 – 2026",
    "CGPA of 7.37"
  ],
  [
    "Sri Ramakrishna Polytechnic College",
    "Diploma in Electronics & Communication Engineering",
    "2020 – 2023",
    "Final score of 94%"
  ],
  [
    "Kovai Vidhyashram",
    "Higher secondary school",
    "2020",
    "Final score of 61.7%"
  ]
];

const awards = [
  [
    "Tredence Infinity AI Hackathon",
    "1st place in the initial milestone",
    "2025",
    "Our MindMate team earned the top score in the first evaluation for a complete machine learning pipeline.",
    [
      "tredence-2",
      "tredencce-1"
    ]
  ],
  [
    "BIT V-PRAYUKTI ’25 Product Expo",
    "2nd place",
    "2025",
    "Our accident detection system demonstrated zone-level radio alerts at Bannari Amman Institute of Technology.",
    [
      "bannari1"
    ]
  ],
  [
    "Smart India Hackathon",
    "12th place in the internal round",
    "2025",
    "Thooyazh placed 12th among more than 250 teams in SKCET’s internal round."
  ],
  [
    "Amazon ML Challenge",
    "512th place",
    "2025",
    "Our submission used image and text features for prediction in a field of over 5,000 participants."
  ],
  [
    "Nehru Institutions Ideathon",
    "4th place",
    "2024",
    "We demonstrated a wearable sign language translator with live text output."
  ],
  [
    "Sri Ramakrishna Polytechnic College",
    "Best Outgoing Student",
    "2023",
    "Recognized for academics, projects and student leadership.",
    [
      "bestoutgoing-student"
    ],
    "https://www.covaichronicle.com/english/contentview/edu-news-12042023---srptc"
  ],
  [
    "Indian Society for Technical Education",
    "ISTE Best Student Award",
    "2023",
    "Recognized for technical work, social service and student activities.",
    [
      "istestudent"
    ]
  ]
];
