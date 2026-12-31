/**
 * 3ZERO Campus Club INTeK — Centralized Content & Configuration
 * --------------------------------------------------------------
 * Edit this file to update club info, activities, gallery photos,
 * quiz questions, or social links without touching the UI logic.
 * All paths are relative for seamless GitHub Pages deployment.
 */

window.THREE_ZERO_DATA = {
  club: {
    name: "3ZERO Campus Club INTeK",
    shortName: "3ZERO INTeK",
    tagline: "Zero Exclusion · Zero Carbon · Zero Poverty",
    institution: "Institut National des Technologies et des Sciences du Kef (INTeK)",
    globalOrgName: "3ZERO Global Initiative",
    globalOrgUrl: "https://www.3zero.org",
    officialClubPageUrl: "https://intek.rnu.tn/fr/article/716/3zero-campus-club-intek",
    email: "3Zero.campus.club.intek@intek.u-jendouba.tn",
    logos: {
      club: "assets/logo/3zero-intek-logo.webp",
      global: "assets/logo/3zero-global-logo.webp"
    },
    bureauImage: "assets/team/executive-board.webp",
    introFr:
      "3ZERO Campus Club INTeK est un chapitre universitaire porté par les étudiants du mouvement mondial 3ZERO, qui mobilise les étudiants d'INTeK autour de Zero Exclusion, Zero Carbon et Zero Poverty.",
    intro:
      "3ZERO Campus Club INTeK is a student-led university chapter of the global 3ZERO movement, mobilizing students at INTeK around Zero Exclusion, Zero Carbon, and Zero Poverty.",
    visionFr:
      "Inspirer et mobiliser une génération de jeunes changemakers pour bâtir un monde 3ZERO — Zero Exclusion, Zero Carbon, Zero Poverty — à commencer par notre campus universitaire.",
    vision:
      "Inspire and mobilize a generation of young changemakers to build a 3ZERO world—Zero Exclusion, Zero Carbon, and Zero Poverty—starting right from our university campus.",
    mission: [
      "Empower students to become tomorrow's responsible leaders and social entrepreneurs.",
      "Transform the INTeK campus into a living lab for ecological transition, inclusion, and solidarity.",
      "Turn collective student ideas into concrete local projects aligned with Zero Exclusion, Zero Carbon, and Zero Poverty."
    ],
    missionFr: [
      "Donner aux étudiants les moyens de devenir les leaders responsables et entrepreneurs sociaux de demain.",
      "Transformer le campus d'INTeK en laboratoire vivant de transition écologique, d'inclusion et de solidarité.",
      "Transformer les idées collectives étudiantes en projets locaux concrets, alignés sur Zero Exclusion, Zero Carbon et Zero Poverty."
    ],
  },

  // Only verified official social accounts
  socialLinks: [
    {
      id: "instagram",
      platform: "Instagram",
      url: "https://www.instagram.com/3zero_campus_club_intek/",
      handle: "@3zero_campus_club_intek",
      ariaLabel: "Follow 3ZERO Campus Club INTeK on Instagram",
      active: true
    },
    {
      id: "facebook",
      platform: "Facebook",
      url: "https://www.facebook.com/profile.php?id=61581896613315",
      handle: "3ZERO Campus Club INTeK",
      ariaLabel: "Follow 3ZERO Campus Club INTeK on Facebook",
      active: true
    },
    {
      id: "linkedin",
      platform: "LinkedIn",
      url: "https://www.linkedin.com/company/3zero-campus-club-intek",
      handle: "3ZERO Campus Club INTeK",
      ariaLabel: "Connect with 3ZERO Campus Club INTeK on LinkedIn",
      active: true
    }
  ],

  // Verified structural counts
  statistics: [
    {
      value: 39,
      suffix: "",
      label: "Club Members",
      description: "Active members including the Executive Board",
      labelFr: "Membres du club",
      descriptionFr: "Membres actifs, dont le Bureau Exécutif"
    },
    {
      value: 3,
      suffix: "",
      label: "Active Club Poles",
      description: "Campus Durable, Projet, Events & YWC",
      labelFr: "Pôles du club actifs",
      descriptionFr: "Campus Durable, Projet, Events & YWC"
    },
    {
      value: 9,
      suffix: "",
      label: "Club Initiatives",
      description: "Events, trainings, & awareness actions",
      labelFr: "Initiatives du club",
      descriptionFr: "Événements, formations et actions de sensibilisation"
    },
    {
      value: 100,
      suffix: "%",
      label: "Student-Driven",
      description: "Led by INTeK engineering students",
      labelFr: "Porté par les étudiants",
      descriptionFr: "Mené par les étudiants ingénieurs d'INTeK"
    }
  ],

  // Official 3ZERO pillars sourced from https://www.3zero.org
  threeZeroPillars: [
    {
      id: "exclusion",
      number: "01",
      title: "ZERO EXCLUSION",
      shortTag: "No one left behind",
      summary:
        "Ensure everyone can participate fully in social, economic, and civic life—regardless of background, gender, or status.",
      explanation:
        "Global poly-crises exclude billions from decision-making and opportunity. Zero Exclusion means building inclusive communities where every voice is heard and equal opportunity is a reality.",
      examples: [
        "Equal access to education, leadership, and civic spaces",
        "Inclusive student communities welcoming every field of study",
        "Health & community awareness campaigns for everyone on campus"
      ],
      campusAction:
        "At INTeK, our integration days, team building, and awareness campaigns (Octobre Rose, HPV & Breast Cancer awareness) ensure every student feels included and informed.",
      accent: "teal",
      shortTagFr: "Personne n'est laissé de côté",
      summaryFr: "Veiller à ce que chacun puisse participer pleinement à la vie sociale, économique et civique — indépendamment de son origine, de son genre ou de son statut.",
      explanationFr: "Les crises multiples excluent des milliards de personnes des processus de décision et des opportunités. Zero Exclusion, c'est construire des communautés inclusives où chaque voix est entendue et où l'égalité des chances est une réalité.",
      examplesFr: [
        "Accès égal à l'éducation, aux postes de leadership et aux espaces civiques",
        "Des communautés étudiantes inclusives qui accueillent tous les parcours d'études",
        "Des campagnes de sensibilisation santé et communautaires pour tout le campus"
      ],
      campusActionFr: "À INTeK, nos journées d'intégration, nos team buildings et nos campagnes de sensibilisation (Octobre Rose, HPV & cancer du sein) veillent à ce que chaque étudiant se sente inclus et informé.",
      image: "assets/events/integration-day/integration-1.webp"
    },
    {
      id: "carbon",
      number: "02",
      title: "ZERO CARBON",
      shortTag: "Protect our shared planet",
      summary:
        "Safeguard biodiversity and planetary boundaries by cutting emissions, reducing waste, and adopting sustainable daily habits.",
      explanation:
        "Climate change and resource strain push ecosystems toward irreversible tipping points. Zero Carbon mobilizes local and global action to accelerate the ecological transition.",
      examples: [
        "Campus waste sorting, recycling, and clean learning spaces",
        "Energy efficiency and eco-responsible daily mobility",
        "Student-led environmental awareness campaigns"
      ],
      campusAction:
        "At INTeK, we installed classroom waste bins, ran campus cleanliness campaigns, and represented INTeK at ECOFEST.",
      accent: "emerald",
      shortTagFr: "Protéger notre planète commune",
      summaryFr: "Protéger la biodiversité et les limites planétaires en réduisant les émissions, les déchets et en adoptant des habitudes quotidiennes durables.",
      explanationFr: "Le changement climatique et la pression sur les ressources poussent les écosystèmes vers des points de bascule irréversibles. Zero Carbon mobilise l'action locale et mondiale pour accélérer la transition écologique.",
      examplesFr: [
        "Tri, recyclage et espaces d'apprentissage propres sur le campus",
        "Efficacité énergétique et mobilité quotidienne responsable",
        "Campagnes étudiantes de sensibilisation environnementale"
      ],
      campusActionFr: "À INTeK, nous avons installé des bacs de tri dans les salles de classe, mené des campagnes de propreté du campus et représenté INTeK à l'ECOFEST.",
      image: "assets/activities/eco-bins/eco-bins-1.webp"
    },
    {
      id: "poverty",
      number: "03",
      title: "ZERO POVERTY",
      shortTag: "Dignity & opportunity for all",
      summary:
        "Eradicate poverty and inequality by empowering people through resilient livelihoods, education, and social entrepreneurship.",
      explanation:
        "Poverty restricts human potential and dignity. Zero Poverty focuses on impact-driven entrepreneurship, digital & soft skills, and community resilience so everyone can thrive.",
      examples: [
        "Social and impact entrepreneurship training for youth",
        "Digital & AI skills workshops empowering student innovation",
        "Building soft skills and professional presence (LinkedIn)"
      ],
      campusAction:
        "At INTeK, our AI Agents workshop, LinkedIn training, and Pôle Projet empower students to turn ideas into concrete impact.",
      accent: "lime",
      shortTagFr: "Dignité et opportunités pour tous",
      summaryFr: "Éradiquer la pauvreté et les inégalités en donnant du pouvoir aux personnes grâce à des moyens de subsistance résilients, à l'éducation et à l'entrepreneuriat social.",
      explanationFr: "La pauvreté limite le potentiel humain et la dignité. Zero Poverty mise sur l'entrepreneuriat à impact, les compétences numériques et douces, et la résilience communautaire pour que chacun puisse s'épanouir.",
      examplesFr: [
        "Formation à l'entrepreneuriat social et à impact pour les jeunes",
        "Ateliers de compétences numériques et IA pour l'innovation étudiante",
        "Communautés résilientes et accompagnement communautaire"
      ],
      campusActionFr: "À INTeK, nos ateliers IA, nos formations LinkedIn et nos projets d'entrepreneuriat social ouvrent des opportunités concrètes à tous les étudiants.",
      image: "assets/activities/workshops/ai-agents-poster.webp"
    }
  ],

  // Official 3 Club Poles from https://intek.rnu.tn/fr/article/716/3zero-campus-club-intek
  poles: [
    {
      id: "campus-durable",
      name: "Pôle Campus Durable",
      subtitle: "Making our campus greener every day",
      description:
        "Dedicated to making the INTeK campus more ecological and sustainable through practical, visible student actions.",
      focusAreas: [
        "Waste management & sorting",
        "Energy efficiency optimization",
        "Ecological transportation",
        "Green spaces enhancement"
      ],
            subtitleFr: "Rendre notre campus plus vert chaque jour",
      descriptionFr: "Dédié à rendre le campus d'INTeK plus écologique et durable grâce à des actions concrètes et visibles portées par les étudiants.",
      focusAreasFr: [
        "Gestion et tri des déchets",
        "Optimisation de l'efficacité énergétique",
        "Transport écologique",
        "Amélioration des espaces verts"
      ],
      image: "assets/activities/eco-bins/eco-bins-2.webp"
    },
    {
      id: "projet",
      name: "Pôle Projet",
      subtitle: "From ideas to real-world impact",
      description:
        "Initiates, manages, and implements concrete projects and skill-building workshops that advance 3ZERO objectives on campus and beyond.",
      focusAreas: [
        "Research projects",
        "Community development",
        "Awareness initiatives",
        "3ZERO-oriented impact solutions"
      ],
            subtitleFr: "Des idées à l'impact réel",
      descriptionFr: "Initie, gère et met en œuvre des projets concrets et des ateliers de développement de compétences qui font avancer les objectifs 3ZERO.",
      focusAreasFr: [
        "Ateliers de compétences numériques et IA",
        "Entrepreneuriat social et à impact",
        "Compétences douces et employabilité",
        "Projets communautaires"
      ],
      image: "assets/activities/cleanliness-campaign/cleanliness-1.webp"
    },
    {
      id: "events-ywc",
      name: "Pôle Events & YWC",
      subtitle: "Mobilizing students through dialogue & action",
      description:
        "Organizes engaging events, trainings, and Youth We Can (YWC) activities to raise awareness and rally students around 3ZERO values.",
      focusAreas: [
        "Conferences & workshops",
        "Student debates",
        "Thematic & health awareness days",
        "Team building & integration"
      ],
            subtitleFr: "Créer des moments, fédérer les esprits",
      descriptionFr: "Organise des événements, conférences, débats et journées thématiques qui mobilisent les étudiants autour de la vision 3ZERO.",
      focusAreasFr: [
        "Conférences et débats",
        "Journées thématiques",
        "Compétitions et tournois",
        "Campagnes de sensibilisation"
      ],
      image: "assets/events/ecofest/ecofest-1.webp"
    }
  ],

  // Activities & Events (Official INTeK records + Owner-provided club asset folders)
  activities: [
    {
      id: "ecofest-2026",
      date: "April 4, 2026",
      title: "Participation in ECOFEST at FSEG Nabeul",
      category: "Events",
      featured: true,
      shortDescription:
        "3ZERO Campus Club INTeK represented INTeK at ECOFEST in FSEG Nabeul, exchanging with fellow student clubs and championing youth-led sustainability.",
      fullDescription:
        "On Saturday, April 4, 2026, 3ZERO Campus Club INTeK participated in ECOFEST hosted at FSEG Nabeul—a gathering dedicated to youth engagement for a sustainable future. Members connected with other university clubs to share ideas and promote environmental responsibility and sustainable development, reflecting the commitment of INTeK engineering students.",

      fullDescriptionFr:
        "Le 3ZERO Campus Club INTeK a participé à ECOFEST à FSEG Nabeul — un événement dédié à l'engagement des jeunes pour un avenir durable. Les membres ont échangé avec d'autres clubs universitaires pour partager des idées et promouvoir la responsabilité environnementale.",      location: "FSEG Nabeul",
      image: "assets/events/ecofest/ecofest-1.webp",
      gallery: [
        "assets/events/ecofest/ecofest-1.webp",
        "assets/events/ecofest/ecofest-2.webp",
        "assets/events/ecofest/ecofest-3.webp",
        "assets/events/ecofest/ecofest-4.webp",
        "assets/events/ecofest/ecofest-5.webp"
      ]
    },
    {
      id: "classroom-bins-2026",
      date: "February 12, 2026",
      title: "Initiative Éco-Responsable — Classroom Waste Bins",
      category: "Campus Durable",
      featured: true,
      shortDescription:
        "Installed waste bins across INTeK classrooms to encourage daily waste sorting, cleanliness, and eco-responsible habits on campus.",
      fullDescription:
        "On Thursday, February 12, 2026, as part of promoting good environmental practices inside the institute, 3ZERO Campus Club INTeK launched an initiative to install waste bins in classrooms. This practical action raises daily awareness around cleanliness and responsible waste management, helping create a healthier, more respectful learning environment.",

      fullDescriptionFr:
        "Le jeudi 12 février 2026, dans le cadre de la promotion de bonnes pratiques environnementales, le 3ZERO Campus Club INTeK a installé des poubelles dans les salles de classe. Cette action concrète sensibilise chaque jour à la propreté et au tri des déchets.",      location: "INTeK Campus Classrooms",
      image: "assets/activities/eco-bins/eco-bins-1.webp",
      gallery: [
        "assets/activities/eco-bins/eco-bins-1.webp",
        "assets/activities/eco-bins/eco-bins-2.webp",
        "assets/activities/eco-bins/eco-bins-3.webp"
      ]
    },
    {
      id: "cleanliness-campaign-2026",
      date: "January 28, 2026",
      title: "Sensibilisation — Cleanliness & Common Spaces",
      category: "Campus Durable",
      featured: false,
      shortDescription:
        "Visual awareness campaign across INTeK promoting shared responsibility: « النظافة مسؤولية الجميع » (Cleanliness is everyone's responsibility).",
      fullDescription:
        "On Wednesday, January 28, 2026, 3ZERO Campus Club INTeK organized an awareness campaign encouraging students to preserve the cleanliness and integrity of shared learning spaces. Through posters and visual messages placed across the institute, the club highlighted simple daily habits—using bins, respecting classroom furniture, and embracing collective civic responsibility.",

      fullDescriptionFr:
        "Le mercredi 28 janvier 2026, le 3ZERO Campus Club INTeK a organisé une campagne de sensibilisation pour préserver la propreté des espaces d'apprentissage partagés. Affiches et messages visuels rappelaient des gestes simples : utiliser les poubelles, respecter les meubles et faire preuve de responsabilité collective.",      location: "INTeK Campus",
      image: "assets/activities/cleanliness-campaign/cleanliness-1.webp",
      gallery: [
        "assets/activities/cleanliness-campaign/cleanliness-1.webp",
        "assets/activities/cleanliness-campaign/cleanliness-2.webp",
        "assets/activities/cleanliness-campaign/cleanliness-3.webp",
        "assets/activities/cleanliness-campaign/cleanliness-4.webp"
      ]
    },
    {
      id: "integration-day-2025",
      date: "November 7, 2025",
      title: "Journée d'intégration — 3ZERO Campus Club INTeK",
      category: "Events",
      featured: true,
      shortDescription:
        "A high-energy welcome day featuring interactive quizzes, team games, and a leadership workshop to unite new members around 3ZERO values.",
      fullDescription:
        "Our Integration Day brought new and returning students together under the banner of commitment, sharing, and discovery. Participants explored the 3ZERO Campus Club INTeK vision through playful activities, interactive quizzes, and a leadership workshop—strengthening group cohesion, creativity, and teamwork.",

      fullDescriptionFr:
        "Notre Journée d'intégration a réuni les nouveaux et anciens étudiants autour de l'engagement, du partage et de la découverte. Au programme : activités ludiques, quiz interactifs et atelier de leadership pour renforcer la cohésion et la créativité.",      location: "INTeK Campus",
      image: "assets/events/integration-day/integration-1.webp",
      gallery: [
        "assets/events/integration-day/integration-1.webp",
        "assets/events/integration-day/integration-2.webp",
        "assets/events/integration-day/integration-3.webp",
        "assets/events/integration-day/integration-4.webp",
        "assets/events/integration-day/integration-5.webp"
      ]
    },
    {
      id: "ai-agents-workshop",
      date: "November 14 · 09:00–12:00",
      title: "Introduction to AI Agents Workshop",
      category: "Projects",
      featured: true,
      shortDescription:
        "Hands-on student training led by Blaidi Mohamed Aziz (Leader Pôle Projet) introducing AI agents: Understand · Explore · Apply.",
      fullDescription:
        "Hosted in Salle 11 at INTeK from 09:00 to 12:00 and led by Blaidi Mohamed Aziz (Project Officer / Leader Pôle Projet), this workshop introduced students to AI agents through practical exploration and real-world applications.",

      fullDescriptionFr:
        "Animé en salle 11 à INTeK de 09h00 à 12h00 par Blaidi Mohamed Aziz (Leader Pôle Projet), cet atelier a présenté les agents IA par l'exploration pratique et des applications concrètes : Comprendre · Explorer · Appliquer.",      location: "Salle 11 · INTeK Campus",
      image: "assets/activities/workshops/ai-agents-poster.webp",
      gallery: [
        "assets/activities/workshops/ai-agents-poster.webp",
        "assets/activities/workshops/ai-agents-1.webp",
        "assets/activities/workshops/ai-agents-2.webp",
        "assets/activities/workshops/ai-agents-3.webp",
        "assets/activities/workshops/ai-agents-4.webp",
        "assets/activities/workshops/ai-agents-5.webp",
        "assets/activities/workshops/ai-agents-6.webp",
        "assets/activities/workshops/ai-agents-7.webp",
        "assets/activities/workshops/ai-agents-8.webp"
      ]
    },
    {
      id: "formation-linkedin",
      date: "Details coming soon",
      title: "Formation LinkedIn — Professional Branding",
      category: "Projects",
      featured: false,
      shortDescription:
        "Training session helping INTeK students build strong LinkedIn profiles, grow their professional network, and showcase impact projects.",
      fullDescription:
        "A dedicated Formation LinkedIn session empowering students to present their academic journey, soft skills, and club involvement effectively to recruiters and partners. (Additional details and date to be updated by the club.)",

      fullDescriptionFr:
        "Une formation LinkedIn dédiée pour aider les étudiants d'INTeK à présenter leur parcours académique, leurs compétences et leurs engagements de club aux recruteurs et partenaires. (Détails et date à venir.)",      location: "INTeK Campus",
      image: "assets/activities/workshops/linkedin-training.webp",
      gallery: [
        "assets/activities/workshops/linkedin-training.webp"
      ]
    },
    {
      id: "sensibilisation-hpv-cancer",
      date: "Details coming soon",
      title: "Sensibilisation HPV & Cancer des Seins",
      category: "Events",
      featured: true,
      shortDescription:
        "Campus health awareness session dedicated to HPV prevention, breast cancer awareness, and student well-being.",
      fullDescription:
        "An impactful health awareness initiative organized at INTeK focusing on HPV and breast cancer prevention, open dialogue, and access to reliable health information for the student community. (Additional details and date to be updated by the club.)",

      fullDescriptionFr:
        "Une initiative de sensibilisation à la santé organisée à INTeK, axée sur la prévention du HPV et du cancer du sein, le dialogue ouvert et l'accès à une information fiable pour la communauté étudiante. (Détails et date à venir.)",      location: "INTeK Campus",
      image: "assets/activities/hpv-breast-cancer/hpv-awareness-1.webp",
      gallery: [
        "assets/activities/hpv-breast-cancer/hpv-awareness-1.webp",
        "assets/activities/hpv-breast-cancer/hpv-awareness-2.webp",
        "assets/activities/hpv-breast-cancer/hpv-awareness-3.webp",
        "assets/activities/hpv-breast-cancer/hpv-awareness-4.webp",
        "assets/activities/hpv-breast-cancer/hpv-awareness-5.webp",
        "assets/activities/hpv-breast-cancer/hpv-awareness-6.webp",
        "assets/activities/hpv-breast-cancer/hpv-awareness-7.webp",
        "assets/activities/hpv-breast-cancer/hpv-awareness-8.webp",
        "assets/activities/hpv-breast-cancer/hpv-awareness-9.webp"
      ]
    },
    {
      id: "octobre-rose",
      date: "Details coming soon",
      title: "Octobre Rose — Solidarity & Awareness",
      category: "Events",
      featured: false,
      shortDescription:
        "Pink October campus mobilization raising awareness and solidarity around breast cancer screening and prevention.",
      fullDescription:
        "3ZERO Campus Club INTeK joined the Octobre Rose movement on campus to inform, support, and engage students in solidarity and health awareness. (Additional details and date to be updated by the club.)",

      fullDescriptionFr:
        "Le 3ZERO Campus Club INTeK a rejoint le mouvement Octobre Rose sur le campus pour informer, soutenir et mobiliser les étudiants autour de la sensibilisation et de la solidarité. (Détails et date à venir.)",      location: "INTeK Campus",
      image: "assets/activities/octobre-rose/octobre-rose-1.webp",
      gallery: [
        "assets/activities/octobre-rose/octobre-rose-1.webp",
        "assets/activities/octobre-rose/octobre-rose-2.webp",
        "assets/activities/octobre-rose/octobre-rose-3.webp",
        "assets/activities/octobre-rose/octobre-rose-4.webp",
        "assets/activities/octobre-rose/octobre-rose-5.webp",
        "assets/activities/octobre-rose/octobre-rose-6.webp",
        "assets/activities/octobre-rose/octobre-rose-7.webp"
      ]
    },
    {
      id: "team-building",
      date: "Details coming soon",
      title: "Team Building — 3ZERO Campus Club INTeK",
      category: "Events",
      featured: false,
      shortDescription:
        "Collaborative team-building session strengthening cohesion, communication, and collective energy across all three club poles.",
      fullDescription:
        "A dedicated Team Building moment bringing together members of 3ZERO Campus Club INTeK to build trust, spark creativity, and align on upcoming campus initiatives. (Additional details and date to be updated by the club.)",

      fullDescriptionFr:
        "Un moment de Team Building réunissant les membres du 3ZERO Campus Club INTeK pour renforcer la confiance, stimuler la créativité et aligner les initiatives à venir. (Détails et date à venir.)",      location: "INTeK",
      image: "assets/events/team-building/team-building-1.webp",
      gallery: [
        "assets/events/team-building/team-building-1.webp",
        "assets/events/team-building/team-building-2.webp",
        "assets/events/team-building/team-building-3.webp",
        "assets/events/team-building/team-building-4.webp",
        "assets/events/team-building/team-building-5.webp"
      ]
    }
  ],

  // Complete Authentic Club Photography Gallery (all 50+ club photos)
  gallery: [
    // Executive Board
    { src: "assets/team/executive-board.webp", caption: "Executive Board — 3ZERO Campus Club INTeK", category: "Club & Team" },

    // ECOFEST
    { src: "assets/events/ecofest/ecofest-1.webp", caption: "ECOFEST at FSEG Nabeul", category: "Events" },
    { src: "assets/events/ecofest/ecofest-2.webp", caption: "ECOFEST — Exchanging with partner clubs", category: "Events" },
    { src: "assets/events/ecofest/ecofest-3.webp", caption: "ECOFEST — Youth sustainability engagement", category: "Events" },
    { src: "assets/events/ecofest/ecofest-4.webp", caption: "ECOFEST — INTeK delegation", category: "Events" },
    { src: "assets/events/ecofest/ecofest-5.webp", caption: "ECOFEST — FSEG Nabeul highlights", category: "Events" },

    // Journée d'intégration
    { src: "assets/events/integration-day/integration-1.webp", caption: "Journée d'intégration (7 Nov 2025)", category: "Events" },
    { src: "assets/events/integration-day/integration-2.webp", caption: "Journée d'intégration — Team activities", category: "Events" },
    { src: "assets/events/integration-day/integration-3.webp", caption: "Journée d'intégration — Leadership workshop", category: "Events" },
    { src: "assets/events/integration-day/integration-4.webp", caption: "Journée d'intégration — Interactive quiz", category: "Events" },
    { src: "assets/events/integration-day/integration-5.webp", caption: "Journée d'intégration — New members welcome", category: "Events" },

    // Team Building
    { src: "assets/events/team-building/team-building-1.webp", caption: "Team Building — 3ZERO Campus Club INTeK", category: "Club & Team" },
    { src: "assets/events/team-building/team-building-2.webp", caption: "Team Building — Group cohesion", category: "Club & Team" },
    { src: "assets/events/team-building/team-building-3.webp", caption: "Team Building — Collaborative games", category: "Club & Team" },
    { src: "assets/events/team-building/team-building-4.webp", caption: "Team Building — Club spirit", category: "Club & Team" },
    { src: "assets/events/team-building/team-building-5.webp", caption: "Team Building — Shared moments", category: "Club & Team" },

    // Initiative Éco-Responsable
    { src: "assets/activities/eco-bins/eco-bins-1.webp", caption: "Initiative Éco-Responsable — Classroom waste bins", category: "Campus Durable" },
    { src: "assets/activities/eco-bins/eco-bins-2.webp", caption: "Initiative Éco-Responsable — Cleaner classrooms", category: "Campus Durable" },
    { src: "assets/activities/eco-bins/eco-bins-3.webp", caption: "Initiative Éco-Responsable — Daily sorting", category: "Campus Durable" },

    // Sensibilisation
    { src: "assets/activities/cleanliness-campaign/cleanliness-1.webp", caption: "Sensibilisation — Cleanliness & common spaces", category: "Campus Durable" },
    { src: "assets/activities/cleanliness-campaign/cleanliness-2.webp", caption: "Sensibilisation — Visual campus campaign", category: "Campus Durable" },
    { src: "assets/activities/cleanliness-campaign/cleanliness-3.webp", caption: "Sensibilisation — Respect for learning spaces", category: "Campus Durable" },
    { src: "assets/activities/cleanliness-campaign/cleanliness-4.webp", caption: "Sensibilisation — Shared responsibility", category: "Campus Durable" },

    // Formation & AI Agents Workshop
    { src: "assets/activities/workshops/linkedin-training.webp", caption: "Formation LinkedIn — Professional branding", category: "Workshops" },
    { src: "assets/activities/workshops/ai-agents-poster.webp", caption: "Introduction to AI Agents Workshop", category: "Workshops" },
    { src: "assets/activities/workshops/ai-agents-1.webp", caption: "AI Agents Workshop — Session highlights", category: "Workshops" },
    { src: "assets/activities/workshops/ai-agents-2.webp", caption: "AI Agents Workshop — Hands-on learning", category: "Workshops" },
    { src: "assets/activities/workshops/ai-agents-3.webp", caption: "AI Agents Workshop — Student participants", category: "Workshops" },
    { src: "assets/activities/workshops/ai-agents-4.webp", caption: "AI Agents Workshop — Exploring AI workflows", category: "Workshops" },
    { src: "assets/activities/workshops/ai-agents-5.webp", caption: "AI Agents Workshop — Practical demo", category: "Workshops" },
    { src: "assets/activities/workshops/ai-agents-6.webp", caption: "AI Agents Workshop — Interactive Q&A", category: "Workshops" },
    { src: "assets/activities/workshops/ai-agents-7.webp", caption: "AI Agents Workshop — Group discussion", category: "Workshops" },
    { src: "assets/activities/workshops/ai-agents-8.webp", caption: "AI Agents Workshop — Closing moment", category: "Workshops" },

    // Octobre Rose
    { src: "assets/activities/octobre-rose/octobre-rose-1.webp", caption: "Octobre Rose — Campus awareness", category: "Awareness" },
    { src: "assets/activities/octobre-rose/octobre-rose-2.webp", caption: "Octobre Rose — Solidarity in action", category: "Awareness" },
    { src: "assets/activities/octobre-rose/octobre-rose-3.webp", caption: "Octobre Rose — Student mobilization", category: "Awareness" },
    { src: "assets/activities/octobre-rose/octobre-rose-4.webp", caption: "Octobre Rose — Information & support", category: "Awareness" },
    { src: "assets/activities/octobre-rose/octobre-rose-5.webp", caption: "Octobre Rose — Pink October at INTeK", category: "Awareness" },
    { src: "assets/activities/octobre-rose/octobre-rose-6.webp", caption: "Octobre Rose — Community engagement", category: "Awareness" },
    { src: "assets/activities/octobre-rose/octobre-rose-7.webp", caption: "Octobre Rose — Together for awareness", category: "Awareness" },

    // Sensibilisation HPV & Cancer des seins
    { src: "assets/activities/hpv-breast-cancer/hpv-awareness-1.webp", caption: "Sensibilisation HPV & Cancer des Seins", category: "Awareness" },
    { src: "assets/activities/hpv-breast-cancer/hpv-awareness-2.webp", caption: "HPV & Breast Cancer Awareness — Session", category: "Awareness" },
    { src: "assets/activities/hpv-breast-cancer/hpv-awareness-3.webp", caption: "HPV & Breast Cancer Awareness — Prevention", category: "Awareness" },
    { src: "assets/activities/hpv-breast-cancer/hpv-awareness-4.webp", caption: "HPV & Breast Cancer Awareness — Dialogue", category: "Awareness" },
    { src: "assets/activities/hpv-breast-cancer/hpv-awareness-5.webp", caption: "HPV & Breast Cancer Awareness — Campus outreach", category: "Awareness" },
    { src: "assets/activities/hpv-breast-cancer/hpv-awareness-6.webp", caption: "HPV & Breast Cancer Awareness — Students engaged", category: "Awareness" },
    { src: "assets/activities/hpv-breast-cancer/hpv-awareness-7.webp", caption: "HPV & Breast Cancer Awareness — Key insights", category: "Awareness" },
    { src: "assets/activities/hpv-breast-cancer/hpv-awareness-8.webp", caption: "HPV & Breast Cancer Awareness — Community", category: "Awareness" },
    { src: "assets/activities/hpv-breast-cancer/hpv-awareness-9.webp", caption: "HPV & Breast Cancer Awareness — Closing", category: "Awareness" }
  ],

  // 3D photo folders: one folder per individual event / project /
  // awareness campaign / campus-durable initiative / club album.
  // Single source of truth:
  //   - Folders with `activityId` derive their title, date, category
  //     and photo list from the matching `activities` entry in js/app.js.
  //   - Folders with `photos` are asset-only albums (not yet in
  //     `activities`) and list their real files explicitly.
  // `category` is the folder filter key; `tab` is the short uppercase
  // tag shown on the folder tab. Colors come from FOLDER_PALETTE.
  galleryFolders: [
    { id: "convergences-tunisie", category: "events", tab: "Convergences · 2025", tabFr: "Convergences · 2025", name: "7th Edition of Convergences Tunisie Forum", nameFr: "7ᵉ édition du Forum Convergences Tunisie", date: "", photos: ["assets/events/convergences-tunisie/convergences-1.webp", "assets/events/convergences-tunisie/convergences-2.webp", "assets/events/convergences-tunisie/convergences-3.webp", "assets/events/convergences-tunisie/convergences-4.webp", "assets/events/convergences-tunisie/convergences-5.webp", "assets/events/convergences-tunisie/convergences-6.webp", "assets/events/convergences-tunisie/convergences-7.webp", "assets/events/convergences-tunisie/convergences-8.webp", "assets/events/convergences-tunisie/convergences-9.webp"] },
    { id: "esma3ha", category: "events", tab: "ESMA3HA · Film", tabFr: "ESMA3HA · Cinéma", name: "« ESMA3HA » Film Screening & Recognition Ceremony", nameFr: "Projection « ESMA3HA » & cérémonie de reconnaissance", date: "", photos: ["assets/events/esma3ha/esma3ha-1.webp", "assets/events/esma3ha/esma3ha-2.webp", "assets/events/esma3ha/esma3ha-3.webp", "assets/events/esma3ha/esma3ha-4.webp", "assets/events/esma3ha/esma3ha-5.webp", "assets/events/esma3ha/esma3ha-6.webp", "assets/events/esma3ha/esma3ha-7.webp", "assets/events/esma3ha/esma3ha-8.webp", "assets/events/esma3ha/esma3ha-9.webp"] },
    { id: "16-days-activism", category: "events", tab: "16 Days · Sport", tabFr: "16 Jours · Sport", name: "16 Days of Activism — Mixed Football Tournament", nameFr: "16 jours d'activisme — Tournoi de football mixte", date: "", photos: ["assets/events/16-days-activism/activism-1.webp", "assets/events/16-days-activism/activism-2.webp", "assets/events/16-days-activism/activism-3.webp", "assets/events/16-days-activism/activism-4.webp", "assets/events/16-days-activism/activism-5.webp", "assets/events/16-days-activism/activism-6.webp", "assets/events/16-days-activism/activism-7.webp", "assets/events/16-days-activism/activism-8.webp", "assets/events/16-days-activism/activism-9.webp", "assets/events/16-days-activism/activism-10.webp", "assets/events/16-days-activism/activism-11.webp"] },
    { id: "kickoff-2026-2027", category: "events", tab: "Kick-Off · 2026–27", tabFr: "Kick-Off · 2026–27", name: "Kick-Off 2026–2027 at City of Sciences", nameFr: "Kick-Off 2026–2027 à la Cité des Sciences", date: "", photos: ["assets/events/kickoff-2026-2027/kickoff-1.webp", "assets/events/kickoff-2026-2027/kickoff-2.webp", "assets/events/kickoff-2026-2027/kickoff-3.webp"] },
    { id: "ecofest-2026", category: "events", tab: "ECOFEST · 2026", tabFr: "ECOFEST · 2026", activityId: "ecofest-2026" },
    { id: "integration-day-2025", category: "events", tab: "Integration · 2025", tabFr: "Intégration · 2025", activityId: "integration-day-2025" },
    { id: "team-building", category: "events", tab: "Team Building", tabFr: "Team Building", activityId: "team-building" },
    { id: "ai-agents-workshop", category: "projects", tab: "AI Agents", tabFr: "Agents IA", activityId: "ai-agents-workshop" },
    { id: "formation-linkedin", category: "projects", tab: "LinkedIn", tabFr: "LinkedIn", activityId: "formation-linkedin" },
    { id: "it-house-collab", category: "projects", tab: "3ZERO × IT House", tabFr: "3ZERO × IT House", name: "Collaboration 3ZERO × IT House", nameFr: "Collaboration 3ZERO × IT House", date: "", photos: ["assets/activities/it-house-collab/it-house-1.webp"] },
    { id: "classroom-bins-2026", category: "campus-durable", tab: "Éco-Responsable", tabFr: "Éco-Responsable", activityId: "classroom-bins-2026" },
    { id: "cleanliness-campaign-2026", category: "campus-durable", tab: "Cleanliness", tabFr: "Propreté", activityId: "cleanliness-campaign-2026" },
    { id: "sensibilisation-hpv-cancer", category: "awareness", tab: "HPV & Cancer", tabFr: "HPV & Cancer", activityId: "sensibilisation-hpv-cancer" },
    { id: "octobre-rose", category: "awareness", tab: "Octobre Rose", tabFr: "Octobre Rose", activityId: "octobre-rose" },
    { id: "executive-board", category: "club", tab: "Executive Board", tabFr: "Bureau Exécutif", name: "Executive Board — 3ZERO Campus Club INTeK", nameFr: "Bureau Exécutif — 3ZERO Campus Club INTeK", date: "", photos: ["assets/team/executive-board.webp"] }
  ],

  // Animated photo marquee: 4 opposing rows of 420px WebP tiles.
  // Each row is duplicated once in the DOM so the -50% loop is seamless.
  marqueeRows: [
    [
      { src: "assets/marquee/row1-1.webp", alt: "16 Days of Activism — mixed football tournament" },
      { src: "assets/marquee/row1-2.webp", alt: "Convergences Tunisie Forum" },
      { src: "assets/marquee/row1-3.webp", alt: "ESMA3HA film screening" },
      { src: "assets/marquee/row1-4.webp", alt: "Kick-Off 2026-2027 at City of Sciences" }
    ],
    [
      { src: "assets/marquee/row2-1.webp", alt: "Team Building — club stand" },
      { src: "assets/marquee/row2-2.webp", alt: "Integration Day group photo" },
      { src: "assets/marquee/row2-3.webp", alt: "ECOFEST at FSEG Nabeul" },
      { src: "assets/marquee/row2-4.webp", alt: "Octobre Rose awareness" }
    ],
    [
      { src: "assets/marquee/row3-1.webp", alt: "Students cheering at the football tournament" },
      { src: "assets/marquee/row3-2.webp", alt: "Panel discussion at Convergences Tunisie" },
      { src: "assets/marquee/row3-3.webp", alt: "ESMA3HA recognition ceremony" },
      { src: "assets/marquee/row3-4.webp", alt: "Kick-Off moments" }
    ],
    [
      { src: "assets/marquee/row4-1.webp", alt: "Classroom waste bins — Campus Durable" },
      { src: "assets/marquee/row4-2.webp", alt: "Campus cleanliness campaign" },
      { src: "assets/marquee/row4-3.webp", alt: "Introduction to AI Agents workshop" },
      { src: "assets/marquee/row4-4.webp", alt: "Integration Day — team photo" }
    ]
  ],

  // Holographic team cards (#team). Only verified members are listed.
  // The Executive Board group photo is the fallback portrait until
  // individual portraits exist in assets/team/.
  // TO ADD A MEMBER: copy one of the commented templates below, fill in
  // their real name/role/pole and drop their portrait in assets/team/
  // (set `cutout: true` for transparent PNGs). Leave email/linkedin/
  // instagram as "" when unknown — the Contact button then falls back
  // to the verified club email instead of inventing a personal address.
  teamMembers: [
    {
      name: "Blaidi Mohamed Aziz",
      title: "Leader Pôle Projet",
      titleFr: "Chef du Pôle Projet",
      pole: "Pôle Projet",
      poleFr: "Pôle Projet",
      photo: "assets/team/executive-board.webp",
      email: "",
      linkedin: "",
      instagram: "",
      cutout: false
    }
    // TEMPLATE — uncomment and edit (do not keep placeholder names live):
    // {
    //   name: "First Last",
    //   title: "Role · GBM?",
    //   titleFr: "Rôle · GBM?",
    //   pole: "Pôle Projet",
    //   poleFr: "Pôle Projet",
    //   badge: "GBM?",
    //   photo: "assets/team/first-last.webp",
    //   email: "",
    //   linkedin: "",
    //   instagram: "",
    //   cutout: false
    // },
  ],

  // Interactive Quiz: "How Much Do You Know About 3ZERO?"
  quiz: [
    {
      id: 1,
      category: "Global 3ZERO",
      question: "What are the three core pillars of the global 3ZERO world?",
      answers: [
        "Zero Waste, Zero Noise, Zero Plastic",
        "Zero Exclusion, Zero Carbon, Zero Poverty",
        "Zero Cars, Zero Paper, Zero Energy",
        "Zero Borders, Zero Taxes, Zero Limits"
      ],
      correctIndex: 1,
      explanation:
        "3ZERO stands for Zero Exclusion, Zero Carbon, and Zero Poverty—building a fair, inclusive, and sustainable world.",
      active: true,
      categoryFr: "Global 3ZERO",
      questionFr: "Quels sont les trois piliers fondamentaux d'un monde 3ZERO ?",
      answersFr: [
        "Zéro Déchet, Zéro Bruit, Zéro Plastique",
        "Zéro Exclusion, Zéro Carbone, Zéro Pauvreté",
        "Zéro Voiture, Zéro Papier, Zéro Énergie",
        "Zéro Frontières, Zéro Taxes, Zéro Limites"
      ],
      explanationFr: "3ZERO signifie Zéro Exclusion, Zéro Carbone et Zéro Pauvreté — construire un monde juste, inclusif et durable."
    },
    {
      id: 2,
      category: "3ZERO Pillars",
      question: "Which 3ZERO pillar focuses on leaving no one behind in social, economic, and civic life?",
      answers: [
        "Zero Carbon",
        "Zero Exclusion",
        "Zero Poverty",
        "Zero Emissions"
      ],
      correctIndex: 1,
      explanation:
        "Zero Exclusion promotes equality of opportunity, solidarity, and inclusion for every individual.",
      active: true,
      categoryFr: "Piliers 3ZERO",
      questionFr: "Quel pilier 3ZERO vise à ce que personne ne soit laissé de côté dans la vie sociale, économique et civique ?",
      answersFr: [
        "Zéro Carbone",
        "Zéro Exclusion",
        "Zéro Pauvreté",
        "Zéro Émissions"
      ],
      explanationFr: "Zéro Exclusion promeut l'égalité des chances, la solidarité et l'inclusion pour chaque individu."
    },
    {
      id: 3,
      category: "Club Identity",
      question: "How many specialized poles structure 3ZERO Campus Club INTeK?",
      answers: [
        "2 poles",
        "3 poles (Campus Durable, Projet, Events & YWC)",
        "5 poles",
        "1 single committee"
      ],
      correctIndex: 1,
      explanation:
        "The club operates through three complementary poles: Pôle Campus Durable, Pôle Projet, and Pôle Events & YWC.",
      active: true,
      categoryFr: "Identité du club",
      questionFr: "Combien de pôles spécialisés structurent le 3ZERO Campus Club INTeK ?",
      answersFr: [
        "2 pôles",
        "3 pôles (Campus Durable, Projet, Events & YWC)",
        "5 pôles",
        "1 seul comité"
      ],
      explanationFr: "Le club fonctionne à travers trois pôles complémentaires : Pôle Campus Durable, Pôle Projet et Pôle Events & YWC."
    },
    {
      id: 4,
      category: "Club Poles",
      question: "Which pole is responsible for waste management, energy efficiency, and green spaces at INTeK?",
      answers: [
        "Pôle Events & YWC",
        "Pôle Projet",
        "Pôle Campus Durable",
        "Pôle Communication"
      ],
      correctIndex: 2,
      explanation:
        "Pôle Campus Durable leads ecological campus initiatives including waste management, energy efficiency, and green spaces.",
      active: true,
      categoryFr: "Pôles du club",
      questionFr: "Quel pôle est responsable de la gestion des déchets, de l'efficacité énergétique et des espaces verts à INTeK ?",
      answersFr: [
        "Pôle Events & YWC",
        "Pôle Projet",
        "Pôle Campus Durable",
        "Pôle Communication"
      ],
      explanationFr: "Le Pôle Campus Durable pilote les initiatives écologiques du campus, notamment la gestion des déchets, l'efficacité énergétique et les espaces verts."
    },
    {
      id: 5,
      category: "Activités du club",
      question: "What practical action did 3ZERO Campus Club INTeK launch on February 12, 2026?",
      answers: [
        "Installing waste bins in INTeK classrooms",
        "Building a solar car",
        "Hosting a national film festival",
        "Opening a campus café"
      ],
      correctIndex: 0,
      explanation:
        "On February 12, 2026, the club installed waste bins in classrooms to encourage daily eco-responsible habits.",
      active: true,
      categoryFr: "Activités du club",
      questionFr: "Quelle action pratique le 3ZERO Campus Club INTeK a-t-il lancée le 12 février 2026 ?",
      answersFr: [
        "Installation de bacs de tri dans les salles de classe d'INTeK",
        "Construction d'une voiture solaire",
        "Organisation d'un festival de cinéma national",
        "Ouverture d'un café du campus"
      ],
      explanationFr: "Le 12 février 2026, le club a installé des bacs de tri dans les salles de classe pour encourager des habitudes quotidiennes écoresponsables."
    },
    {
      id: 6,
      category: "Activités du club",
      question: "Which major sustainability event did the club attend at FSEG Nabeul on April 4, 2026?",
      answers: [
        "TechCrunch Campus",
        "ECOFEST",
        "GreenHack Tunis",
        "World Water Summit"
      ],
      correctIndex: 1,
      explanation:
        "3ZERO Campus Club INTeK participated in ECOFEST at FSEG Nabeul to exchange with fellow youth clubs on sustainability.",
      active: true,
      categoryFr: "Activités du club",
      questionFr: "Quel grand événement de durabilité le club a-t-il fréquenté à FSEG Nabeul le 4 avril 2026 ?",
      answersFr: [
        "TechCrunch Campus",
        "ECOFEST",
        "GreenHack Tunis",
        "Sommet mondial de l'eau"
      ],
      explanationFr: "Le 3ZERO Campus Club INTeK a participé à l'ECOFEST organisé à FSEG Nabeul pour échanger avec d'autres clubs étudiants sur la durabilité."
    },
    {
      id: 7,
      category: "Global & Local",
      question: "What does the 'YWC' in Pôle Events & YWC stand for?",
      answers: [
        "Young World Creators",
        "Youth We Can",
        "Your Weekly Campus",
        "Youth Work Collective"
      ],
      correctIndex: 1,
      explanation:
        "YWC stands for Youth We Can—mobilizing students through conferences, workshops, debates, and thematic days.",
      active: true,
      categoryFr: "Global & Local",
      questionFr: "Que signifie le « YWC » dans Pôle Events & YWC ?",
      answersFr: [
        "Young World Creators",
        "Youth We Can",
        "Your Weekly Campus",
        "Youth Work Collective"
      ],
      explanationFr: "YWC signifie Youth We Can — mobiliser les étudiants à travers conférences, ateliers, débats et journées thématiques."
    }
  ],

  quizTiers: [
    {
      min: 0,
      max: 39,
      title: "3ZERO Beginner",
      badge: "🌱",
      message:
        "You just took your first step into the 3ZERO universe! Explore our 3 pillars and campus activities.",
      titleFr: "Débutant 3ZERO",
      messageFr:
        "Vous venez de faire votre premier pas dans l'univers 3ZERO ! Explorez nos 3 piliers et nos activités campus."
    },
    {
      min: 40,
      max: 69,
      title: "3ZERO Explorer",
      badge: "🧭",
      message:
        "Nice start! You already know the essentials of 3ZERO. Follow our club journey and see how INTeK students turn ideas into impact.",
      titleFr: "Explorateur 3ZERO",
      messageFr:
        "Bonne première ! Vous connaissez déjà les essentiels de 3ZERO. Suivez le parcours de notre club et voyez comment les étudiants d'INTeK transforment les idées en impact."
    },
    {
      min: 70,
      max: 89,
      title: "3ZERO Supporter",
      badge: "⚡",
      message:
        "Impressive! You clearly care about sustainability and inclusion. Join our growing community!",
      titleFr: "Soutien 3ZERO",
      messageFr:
        "Impressionnant ! Vous vous souciez clairement de la durabilité et de l'inclusion. Rejoignez notre communauté grandissante !"
    },
    {
      min: 90,
      max: 100,
      title: "3ZERO Changemaker",
      badge: "🏆",
      message:
        "Outstanding score! You're a true 3ZERO Changemaker. Follow 3ZERO Campus Club INTeK and help us build a Zero Exclusion, Zero Carbon, Zero Poverty campus!",
      titleFr: "Acteur du changement 3ZERO",
      messageFr:
        "Score exceptionnel ! Vous êtes un véritable Acteur du changement 3ZERO. Suivez le 3ZERO Campus Club INTeK et aidez-nous à bâtir un campus Zéro Exclusion, Zéro Carbone, Zéro Pauvreté !"
    }
  ],
  // EN/FR dictionary for data-i18n elements (nav toggle + new sections).
  i18n: {
    en: {
      teamEyebrow: "Meet the Team",
      teamTitle: "The Executive Board",
      teamSubtitle: "The students leading 3ZERO Campus Club INTeK — poles, projects and events.",
      foldersHeading: "Browse by album",
      foldersSub: "Tap a folder to open it, then pick a photo to view it full screen.",
      galleryPhotosHeading: "All photos",
      galleryHint: "Drag or scroll through the arc · tap a photo to view full screen",
      filterAll: "All", filterEvents: "Events", filterProjects: "Projects",
      filterCampus: "Campus Durable", filterAwareness: "Awareness", filterClub: "Club & Team",
      contact: "Contact", hint: "Tap to open", viewAll: "View all",
      viewAllPhotos: (n) => `View all ${n} photo${n === 1 ? "" : "s"}`,
      photos: (n) => `${n} photo${n === 1 ? "" : "s"}`,
      comingSoon: "Coming soon",
      folderComingSoonText: "Photos for this album are coming soon — check back shortly.",
      statDate: "Date", statLocation: "Location", statCategory: "Category", statPhotos: "Photos",
      showAllAlbums: (n) => `Show all ${n} albums`, showFewerAlbums: "Show fewer albums",
      showFewerPhotos: "Show fewer photos",
      threeZeroKicker: "Global 3ZERO Initiative", threeZeroTitle: "What is a 3ZERO World?",
      threeZeroSubtitle: "Facing climate, social, and economic crises together, the global 3ZERO movement unites citizens and youth around three bold objectives.",
      threeZeroHint: "Tap any pillar below to explore it.",
      clubEyebrow: "Who We Are", clubTitle: "3ZERO Campus Club INTeK",
      clubCaption: "Executive Board · INTeK", clubCaptionText: "39 active members including the Executive Board",
      polesEyebrow: "How We Organize Action", polesTitle: "Our Three Club Poles",
      polesSubtitle: "Three specialized poles turn 3ZERO values into concrete campus action — from greener spaces to impact projects and youth mobilization.",
      quizEyebrow: "Interactive Challenge · 60 Seconds", quizTitle: "How Much Do You Know About 3ZERO?",
      quizSubtitle: "Test your knowledge of the global 3ZERO vision and INTeK's actions in just 60 seconds.",
      galleryEyebrow: "Authentic Moments", galleryTitle: "Club Gallery",
      gallerySubtitle: "Real photos from our campus initiatives, workshops, and events. Tap any photo to view full screen.",
      footerTagline: "Student initiative affiliated with the global 3ZERO vision.",
      footerDesc: "is a student-led university club at INTeK advancing the global 3ZERO vision: Zero Exclusion, Zero Carbon, Zero Poverty.",
      footerJoin: "Join our community",
      footerExplore: "Explore",
      footerHome: "Home", footerAbout: "About 3ZERO", footerClub: "Our Club",
      footerPoles: "Club Poles", footerActivities: "Club Activities", footerQuiz: "3ZERO Quiz",
      footerGallery: "Gallery",
      footerOfficial: "Official Links & Contact",
      navHome: "Home", navThreeZero: "3ZERO", navClub: "Our Club", navTeam: "Team",
      navPoles: "Poles", navGallery: "Gallery", navQuiz: "Quiz", navConnect: "Connect",
      navConcept: "3ZERO Concept", navClubPoles: "Club Poles", navTakeQuiz: "Take the 3ZERO Quiz",
      footerGlobal: "Global 3ZERO Website (3zero.org)",
      footerIntek: "Official INTeK Club Page",
      quizIntro: "No account needed! Answer 7 quick questions to unlock your 3ZERO Changemaker profile.",
      heroPillars: "Zero Exclusion · Zero Carbon · Zero Poverty",
      heroLead: "Student-driven action at INTeK for a fairer, greener, and more inclusive campus. Explore what 3ZERO means, test yourself in our 60-second quiz, and see our real impact in action.",
      heroBadge: "Live at INTeK · Student Chapter",
      photoWallKicker: "WHAT WE DO",
      photoWallTitle: "Building a 3ZERO world, together",
      photoWallText: "Zero Exclusion, Zero Carbon, and Zero Poverty — driven by student action, innovation, and solidarity at INTeK.",
      quizQuestion: (n, total) => `Question ${n} of ${total}`, quizScore: (s, total) => `Score: ${s}/${total}`,
      quizSpotOn: "Spot on!", quizGoodTry: "Good try!", quizNext: "Next Question", quizSeeResult: "See My Result",
      quizShare: "Share My Score", quizCopied: "Score Copied!", quizRestart: "Restart Quiz",
      quizDiscover: "Discover the Club", quizAlbums: "Browse the Albums",
      quizFollowTitle: "Follow 3ZERO Campus Club INTeK",
      quizFollowText: "Join our community on social media to follow our campus impact, events, and projects!",
      pillarExplore: "Tap to explore", pillarHide: "Hide details",
      pillarExamples: "Key focus examples:", pillarAtIntek: "At INTeK:"
    },
    fr: {
      teamEyebrow: "Rencontrez l'équipe",
      teamTitle: "Le Bureau Exécutif",
      teamSubtitle: "Les étudiant·e·s qui font vivre 3ZERO Campus Club INTeK — pôles, projets et événements.",
      foldersHeading: "Parcourir par album",
      foldersSub: "Touchez un dossier pour l'ouvrir, puis choisissez une photo pour la voir en plein écran.",
      galleryPhotosHeading: "Toutes les photos",
      galleryHint: "Faites glisser ou faites défiler l'arc · touchez une photo pour la voir en plein écran",
      filterAll: "Tous", filterEvents: "Événements", filterProjects: "Projets",
      filterCampus: "Campus Durable", filterAwareness: "Sensibilisation", filterClub: "Club & Équipe",
      contact: "Contacter", hint: "Appuyez pour ouvrir", viewAll: "Tout voir",
      viewAllPhotos: (n) => `Voir les ${n} photo${n === 1 ? "" : "s"}`,
      photos: (n) => `${n} photo${n === 1 ? "" : "s"}`,
      comingSoon: "Bientôt",
      folderComingSoonText: "Les photos de cet album arrivent bientôt — revenez vite.",
      statDate: "Date", statLocation: "Lieu", statCategory: "Catégorie", statPhotos: "Photos",
      showAllAlbums: (n) => `Afficher les ${n} albums`, showFewerAlbums: "Afficher moins d'albums",
      showFewerPhotos: "Afficher moins de photos",
      threeZeroKicker: "Initiative mondiale 3ZERO", threeZeroTitle: "Qu'est-ce qu'un monde 3ZERO ?",
      threeZeroSubtitle: "Face aux crises climatique, sociale et économique, le mouvement mondial 3ZERO rassemble citoyens et jeunes autour de trois objectifs audacieux.",
      threeZeroHint: "Touchez un pilier ci-dessous pour l'explorer.",
      clubEyebrow: "Qui sommes-nous", clubTitle: "3ZERO Campus Club INTeK",
      clubCaption: "Bureau Exécutif · INTeK", clubCaptionText: "39 membres actifs, dont le Bureau Exécutif",
      polesEyebrow: "Comment nous organisons l'action", polesTitle: "Nos trois pôles",
      polesSubtitle: "Trois pôles spécialisés transforment les valeurs 3ZERO en actions concrètes sur le campus — des espaces plus verts aux projets à impact et à la mobilisation des jeunes.",
      quizEyebrow: "Défi interactif · 60 secondes", quizTitle: "Que savez-vous de 3ZERO ?",
      quizSubtitle: "Testez vos connaissances sur la vision mondiale 3ZERO et les actions d'INTeK en seulement 60 secondes.",
      galleryEyebrow: "Moments authentiques", galleryTitle: "Galerie du club",
      gallerySubtitle: "De vraies photos de nos initiatives, ateliers et événements sur le campus. Touchez une photo pour la voir en plein écran.",
      footerTagline: "Initiative étudiante affiliée à la vision mondiale 3ZERO.",
      footerDesc: "est un club universitaire porté par les étudiants à INTeK, qui fait avancer la vision mondiale 3ZERO : Zéro Exclusion, Zéro Carbone, Zéro Pauvreté.",
      footerJoin: "Rejoignez notre communauté",
      footerExplore: "Explorer",
      footerHome: "Accueil", footerAbout: "À propos de 3ZERO", footerClub: "Notre Club",
      footerPoles: "Pôles du club", footerActivities: "Activités du club", footerQuiz: "Quiz 3ZERO",
      footerGallery: "Galerie",
      footerOfficial: "Liens officiels & Contact",
      navHome: "Accueil", navThreeZero: "3ZERO", navClub: "Notre club", navTeam: "Équipe",
      navPoles: "Pôles", navGallery: "Galerie", navQuiz: "Quiz", navConnect: "Contact",
      navConcept: "Concept 3ZERO", navClubPoles: "Pôles du club", navTakeQuiz: "Faire le quiz 3ZERO",
      footerGlobal: "Site mondial 3ZERO (3zero.org)",
      footerIntek: "Page officielle du club INTeK",
      quizIntro: "Aucun compte nécessaire ! Répondez à 7 questions rapides pour débloquer votre profil 3ZERO Changemaker.",
      heroPillars: "Zéro Exclusion · Zéro Carbone · Zéro Pauvreté",
      heroLead: "Une action portée par les étudiants à INTeK pour un campus plus juste, plus vert et plus inclusif. Découvrez ce que signifie 3ZERO, testez vos connaissances avec notre quiz de 60 secondes et voyez l'impact réel de nos actions.",
      heroBadge: "En direct à INTeK · Chapitre étudiant",
      photoWallKicker: "CE QUE NOUS FAISONS",
      photoWallTitle: "Bâtir un monde 3ZERO, ensemble",
      photoWallText: "Zéro Exclusion, Zéro Carbone et Zéro Pauvreté — portés par l'action étudiante, l'innovation et la solidarité à l'INTeK.",
      quizQuestion: (n, total) => `Question ${n} sur ${total}`, quizScore: (s, total) => `Score : ${s}/${total}`,
      quizSpotOn: "Bravo !", quizGoodTry: "Bonne tentative !", quizNext: "Question suivante", quizSeeResult: "Voir mon résultat",
      quizShare: "Partager mon score", quizCopied: "Score copié !", quizRestart: "Recommencer le quiz",
      quizDiscover: "Découvrir le club", quizAlbums: "Parcourir les albums",
      quizFollowTitle: "Suivez le 3ZERO Campus Club INTeK",
      quizFollowText: "Rejoignez notre communauté sur les réseaux sociaux pour suivre l'impact de notre campus, nos événements et nos projets !",
      pillarExplore: "Touchez pour explorer", pillarHide: "Masquer les détails",
      pillarExamples: "Exemples concrets :", pillarAtIntek: "À INTeK :"
    }
  }
};
