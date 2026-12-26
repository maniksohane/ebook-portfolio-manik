// Extra content for each e-book's own page at /ebooks/[slug].
// A book only gets a page once it has an entry here.
export const bookPages = {
  "dynamics-365-ce-plug-in-bible": {
    tagline: "Dataverse plug-ins from your first class library to production.",
    audience: [
      { who: "Junior developers", why: "You've registered a plug-in from a blog post, but can't yet explain the pipeline, images, depth or why the trace log is empty." },
      { who: ".NET developers moving to Dynamics 365", why: "You know C# well, but not the rules of the Dataverse sandbox." },
      { who: "Functional and technical consultants", why: "You review designs and need to know when a plug-in is the right answer and when it isn't." },
      { who: "Experienced developers", why: "You're preparing for a senior role or an interview and want every detail in one place." },
    ],
    highlights: [
      "25 chapters, from what a plug-in is to production support",
      "Complete, buildable C# samples for .NET Framework 4.6.2",
      "49 diagrams and reference tables you'll keep using",
      "263 interview questions with model answers",
      "One running project: Harbourline Insurance's claims plug-in suite",
      "A five-question quiz at the end of every chapter",
    ],
    parts: [
      { title: "Part I · Foundations", chapters: ["What a plug-in is and when to write one", "Setting up your plug-in toolbox", "Your first plug-in, step by step", "Inside a plug-in: IServiceProvider and every service", "The execution context in depth"] },
      { title: "Part II · The event pipeline", chapters: ["The event execution pipeline", "Messages: what each one carries", "Registering steps like a professional", "Entity images: pre-images and post-images", "Working with data inside plug-ins", "Validation, errors and transactions"] },
      { title: "Part III · Building real plug-ins", chapters: ["Plug-in design patterns and configuration", "Synchronous and asynchronous plug-ins", "Security and identity in plug-ins", "Calling external services and Azure from plug-ins", "Plug-in packages and dependent assemblies", "Custom APIs backed by plug-ins", "Plug-ins and the rest of the platform"] },
      { title: "Part IV · Quality, debugging and delivery", chapters: ["Debugging plug-ins", "Unit and integration testing", "Performance and Microsoft's best practices", "ALM for plug-ins", "Troubleshooting catalogue", "Case study: the Harbourline claims plug-in suite, end to end", "Interview questions and your learning roadmap"] },
    ],
    samples: [
      { src: "/book-samples/dynamics-365-ce-plug-in-bible/contents.jpg", caption: "Contents" },
      { src: "/book-samples/dynamics-365-ce-plug-in-bible/chapter-1.jpg", caption: "Chapter 1 opens with goals, level and reading time" },
      { src: "/book-samples/dynamics-365-ce-plug-in-bible/pipeline.jpg", caption: "Diagrams explain the event pipeline" },
      { src: "/book-samples/dynamics-365-ce-plug-in-bible/packages.jpg", caption: "Complete code and reference tables" },
      { src: "/book-samples/dynamics-365-ce-plug-in-bible/interview.jpg", caption: "Interview questions and key takeaways" },
    ],
    related: ["the-dynamics-365-ce-power-platform-customization-bible", "dynamics-365-ce-crm-interview-question-bank", "the-power-apps-fundamentals-bible"],
  },
  "the-dynamics-365-ce-crm-sales-bible": {
    "tagline": "Dynamics 365 Sales from your first lead to a paid invoice, in the order a real deal moves.",
    "audience": [
      {
        "who": "Beginners new to Dynamics 365",
        "why": "You've never opened Dynamics 365 and want to reach the level where you can configure Sales and explain it to a client."
      },
      {
        "who": "Aspiring functional consultants",
        "why": "You want to clear a functional consultant interview, with the why behind every feature."
      },
      {
        "who": "Sales and CRM professionals",
        "why": "You use a CRM every day and want to understand how Dynamics 365 Sales is set up and why."
      },
      {
        "who": "Developers joining a Sales project",
        "why": "You need the business context of leads, opportunities, quotes and orders before you customise them."
      }
    ],
    "highlights": [
      "19 chapters, from why Microsoft built Sales to a full case study",
      "No coding background needed",
      "One running example, Contoso Solar, from lead to invoice",
      "Sales Insights and Copilot explained",
      "Interview questions with answers, plus a learning roadmap and glossary"
    ],
    "parts": [
      {
        "title": "Part I · Foundations",
        "chapters": [
          "Why Microsoft created a Sales module",
          "The sales lifecycle, from lead to cash",
          "Licensing, apps and navigation",
          "The core data model"
        ]
      },
      {
        "title": "Part II · The core sales process",
        "chapters": [
          "Leads and prospects in depth",
          "Opportunities, pipeline and business process flows",
          "The product catalog and pricing",
          "Quotes, orders and invoices",
          "Activities, timeline and collaboration",
          "Goals, forecasting and pipeline management"
        ]
      },
      {
        "title": "Part III · Advanced sales",
        "chapters": [
          "Sales Insights and Copilot",
          "Sales settings explained",
          "The security model and sales territories"
        ]
      },
      {
        "title": "Part IV · The professional toolkit",
        "chapters": [
          "Customisation and automation",
          "Reporting and dashboards",
          "Integrations",
          "End-to-end case study, from lead to invoice",
          "Interview questions and answers",
          "Learning roadmap, certifications and glossary"
        ]
      }
    ],
    "related": [
      "the-dynamics-365-ce-crm-customer-service-bible",
      "the-power-apps-fundamentals-bible",
      "dynamics-365-ce-crm-interview-question-bank"
    ],
    "samples": [
      {
        "src": "/book-samples/the-dynamics-365-ce-crm-sales-bible/page-4.jpg",
        "caption": "Contents"
      },
      {
        "src": "/book-samples/the-dynamics-365-ce-crm-sales-bible/page-9.jpg",
        "caption": "Chapter 1 opens with goals, level and reading time"
      },
      {
        "src": "/book-samples/the-dynamics-365-ce-crm-sales-bible/page-10.jpg",
        "caption": "Diagrams and reference tables"
      },
      {
        "src": "/book-samples/the-dynamics-365-ce-crm-sales-bible/page-41.jpg",
        "caption": "A worked example from the running project"
      },
      {
        "src": "/book-samples/the-dynamics-365-ce-crm-sales-bible/page-60.jpg",
        "caption": "Key takeaways and a quiz end every chapter"
      }
    ],
    "edition": "2026 edition"
  },
  "the-dynamics-365-ce-crm-customer-service-bible": {
    "tagline": "Customer Service and the Copilot Service workspace, in the order a real case moves.",
    "audience": [
      {
        "who": "New functional consultants",
        "why": "The vocabulary, data model and configuration steps clients will ask for in your first project."
      },
      {
        "who": "Support agents and team leads",
        "why": "The why behind screens you already use, so you can redesign them instead of living with them."
      },
      {
        "who": "Developers joining a CE project",
        "why": "Enough business context to understand cases, queues and SLAs before you write a plug-in against them."
      },
      {
        "who": "Sales-side professionals",
        "why": "A clear map of where Customer Service differs from Sales and where it shares the same Dataverse platform."
      }
    ],
    "highlights": [
      "19 chapters, from how a case is born to the admin center",
      "Queues, routing, entitlements and SLAs explained step by step",
      "Copilot Service workspace, Contact Center channels and AI agents",
      "No previous Dynamics 365 experience needed",
      "Interview questions in every chapter, plus a full Q&A chapter",
      "Revised December 2026"
    ],
    "parts": [
      {
        "title": "Part I · Foundations",
        "chapters": [
          "Why Microsoft built Customer Service",
          "A tour of the apps",
          "How a case is born",
          "The data model behind a case"
        ]
      },
      {
        "title": "Part II · Core case management",
        "chapters": [
          "Working a case end to end",
          "Queues",
          "Routing: getting the right work to the right agent",
          "Entitlements and SLAs",
          "Knowledge Management",
          "Email and Power Pages Channels"
        ]
      },
      {
        "title": "Part III · Contact center and AI",
        "chapters": [
          "Copilot Service Workspace Deep Dive",
          "Contact Center Channels",
          "The supervisor experience",
          "Copilot and AI agents"
        ]
      },
      {
        "title": "Part IV · The professional toolkit",
        "chapters": [
          "The Customer Service admin center, setting by setting",
          "Security and customization",
          "Insights and analytics",
          "Integrations and an end-to-end case study",
          "Interview Q&A and learning roadmap"
        ]
      }
    ],
    "related": [
      "the-dynamics-365-ce-crm-sales-bible",
      "copilot-studio-bible",
      "the-dynamics-365-ce-crm-field-service-bible"
    ],
    "samples": [
      {
        "src": "/book-samples/the-dynamics-365-ce-crm-customer-service-bible/page-4.jpg",
        "caption": "Contents"
      },
      {
        "src": "/book-samples/the-dynamics-365-ce-crm-customer-service-bible/page-11.jpg",
        "caption": "Chapter 1 opens with goals, level and reading time"
      },
      {
        "src": "/book-samples/the-dynamics-365-ce-crm-customer-service-bible/page-18.jpg",
        "caption": "Diagrams and reference tables"
      },
      {
        "src": "/book-samples/the-dynamics-365-ce-crm-customer-service-bible/page-24.jpg",
        "caption": "Diagrams and reference tables"
      },
      {
        "src": "/book-samples/the-dynamics-365-ce-crm-customer-service-bible/page-42.jpg",
        "caption": "A worked example from the running project"
      }
    ]
  },
  "dynamics-365-ce-crm-marketing-bible-2026": {
    "tagline": "Customer Insights - Data and Journeys, from knowing your customers to sending the right message at the right moment.",
    "audience": [
      {
        "who": "Beginners to Customer Insights",
        "why": "You've never opened Customer Insights and want to configure it and explain it to a client."
      },
      {
        "who": "Aspiring functional consultants",
        "why": "You want to clear an interview on segments, journeys, consent and lead scoring."
      },
      {
        "who": "Marketers moving into CRM",
        "why": "You know campaigns and want to run them on Dynamics 365."
      },
      {
        "who": "Sales and service consultants",
        "why": "You want to add the marketing module to your skills and see how it hands leads to Sales."
      }
    ],
    "highlights": [
      "19 chapters across both apps: Customer Insights - Data and Journeys",
      "Real-time journeys only, reflecting Microsoft's 2026 product",
      "Consent and compliance explained clearly",
      "One running example, Kestrel Active, through every chapter",
      "No coding background needed",
      "Interview questions, learning roadmap and certifications"
    ],
    "parts": [
      {
        "title": "Part I · Foundations",
        "chapters": [
          "Why Microsoft built a marketing module",
          "From knowing your customer to engaging them",
          "Licensing and how the two apps work together",
          "Setting up and finding your way around"
        ]
      },
      {
        "title": "Part II · Know your customer",
        "chapters": [
          "Bringing customer data in",
          "Unify: from many records to one customer",
          "Activities, measures and segments",
          "Predictions, AI models and enrichment",
          "Exports, Copilot and running Customer Insights - Data"
        ]
      },
      {
        "title": "Part III · Engage",
        "chapters": [
          "Audiences and triggers: who and when",
          "Consent and compliance",
          "Content and personalisation",
          "Orchestrating journeys across channels",
          "Forms, events, lead scoring and the handoff to Sales"
        ]
      },
      {
        "title": "Part IV · The professional toolkit",
        "chapters": [
          "Analytics and insights",
          "Settings explained",
          "Security, customisation and governance",
          "End-to-end campaign case study and integrations",
          "Interview questions, learning roadmap and certifications"
        ]
      }
    ],
    "related": [
      "the-dynamics-365-ce-crm-sales-bible",
      "the-dynamics-365-ce-crm-customer-service-bible",
      "copilot-studio-bible"
    ],
    "samples": [
      {
        "src": "/book-samples/dynamics-365-ce-crm-marketing-bible-2026/page-4.jpg",
        "caption": "Contents"
      },
      {
        "src": "/book-samples/dynamics-365-ce-crm-marketing-bible-2026/page-9.jpg",
        "caption": "Chapter 1 opens with goals, level and reading time"
      },
      {
        "src": "/book-samples/dynamics-365-ce-crm-marketing-bible-2026/page-10.jpg",
        "caption": "Diagrams and reference tables"
      },
      {
        "src": "/book-samples/dynamics-365-ce-crm-marketing-bible-2026/page-59.jpg",
        "caption": "A worked example from the running project"
      },
      {
        "src": "/book-samples/dynamics-365-ce-crm-marketing-bible-2026/page-159.jpg",
        "caption": "Interview questions with model answers"
      }
    ]
  },
  "the-dynamics-365-ce-crm-field-service-bible": {
    "tagline": "Field Service from a customer's call to a technician on site and a paid invoice.",
    "audience": [
      {
        "who": "Beginners to Field Service",
        "why": "You've never opened Field Service and want to configure it, explain it and clear a functional interview."
      },
      {
        "who": "Sales or Customer Service consultants",
        "why": "You know one Dynamics 365 module and want to add a second."
      },
      {
        "who": "Dispatchers and service coordinators",
        "why": "You know the work and want to move into consulting."
      },
      {
        "who": "Developers",
        "why": "You keep being asked \"can Field Service do this?\" and want the real answer."
      }
    ],
    "highlights": [
      "19 chapters, from work orders to scheduling at scale",
      "Universal Resource Scheduling, RSO and the Scheduling Operations Agent",
      "The Field Service mobile app and Connected Field Service",
      "34 diagrams and 94 quiz questions",
      "One running example, Halvorsen Climate Services",
      "Interview questions and a learning roadmap"
    ],
    "parts": [
      {
        "title": "Part I · Foundations",
        "chapters": [
          "Why Microsoft built Field Service",
          "Licensing, apps and your first tour",
          "The service story: from a problem to a paid invoice",
          "Customers, locations and assets"
        ]
      },
      {
        "title": "Part II · Work orders and service delivery",
        "chapters": [
          "Anatomy of a work order",
          "The work order lifecycle: statuses, bookings and closure",
          "Where work orders come from: cases, IoT, flows and people",
          "Agreements and preventive maintenance",
          "Inventory, purchasing, returns and time"
        ]
      },
      {
        "title": "Part III · Scheduling, mobile and connected service",
        "chapters": [
          "Resources: people, crews, equipment and facilities",
          "Scheduling with Universal Resource Scheduling",
          "Optimization: RSO and the Scheduling Operations Agent",
          "The Field Service mobile app",
          "Connected Field Service and remote collaboration"
        ]
      },
      {
        "title": "Part IV · The professional toolkit",
        "chapters": [
          "Copilot and AI agents in Field Service",
          "Settings, security and customization",
          "Insights and analytics",
          "End-to-end case study and integrations",
          "Interview questions, learning roadmap and closing note"
        ]
      }
    ],
    "related": [
      "the-dynamics-365-ce-crm-customer-service-bible",
      "copilot-studio-bible",
      "the-power-apps-fundamentals-bible"
    ],
    "samples": [
      {
        "src": "/book-samples/the-dynamics-365-ce-crm-field-service-bible/page-4.jpg",
        "caption": "Contents"
      },
      {
        "src": "/book-samples/the-dynamics-365-ce-crm-field-service-bible/page-9.jpg",
        "caption": "Chapter 1 opens with goals, level and reading time"
      },
      {
        "src": "/book-samples/the-dynamics-365-ce-crm-field-service-bible/page-11.jpg",
        "caption": "Diagrams and reference tables"
      },
      {
        "src": "/book-samples/the-dynamics-365-ce-crm-field-service-bible/page-63.jpg",
        "caption": "A worked example from the running project"
      },
      {
        "src": "/book-samples/the-dynamics-365-ce-crm-field-service-bible/page-166.jpg",
        "caption": "Interview questions with model answers"
      }
    ]
  },
  "the-power-apps-fundamentals-bible": {
    "tagline": "The book every new Power Platform developer and consultant should read first, from the tenant down.",
    "audience": [
      {
        "who": "Fresher developers",
        "why": "You've just joined a Dynamics or Power Platform project and need the whole picture, in order."
      },
      {
        "who": "Consultants moving from another product",
        "why": "You know CRM ideas but not tenants, environments and solutions."
      },
      {
        "who": "Testers and business analysts",
        "why": "You've been told \"you're on the Dynamics project now\" and want to understand what you're testing."
      },
      {
        "who": "Anyone with 1–2 years of experience",
        "why": "You want to fill the gaps between the admin center and the form designer."
      }
    ],
    "highlights": [
      "19 chapters, in the order Power Platform is built: tenant, environments, solutions, apps",
      "Dev, SIT, UAT and PROD explained, and how they differ",
      "Dataverse security, solutions and ALM basics",
      "No coding needed: everything is configuration",
      "An end-to-end build of Harbourline Claims Desk",
      "60 interview questions with model answers"
    ],
    "parts": [
      {
        "title": "Part I · The platform",
        "chapters": [
          "The tenant: your organisation's front door to the Microsoft cloud",
          "Identity: users, licences and admin roles",
          "Security groups: controlling who gets in",
          "The Power Platform admin center, area by area"
        ]
      },
      {
        "title": "Part II · Environments, security and solutions",
        "chapters": [
          "Environments: types, regions and lifecycle",
          "The project landscape: Dev, SIT, UAT and PROD",
          "Dataverse security: business units, roles, teams and beyond",
          "Solutions: the box everything travels in",
          "ALM basics: moving solutions safely"
        ]
      },
      {
        "title": "Part III · Building blocks",
        "chapters": [
          "Tables and columns",
          "Relationships",
          "Forms",
          "Views, charts and dashboards",
          "Model-driven apps, site map and commands"
        ]
      },
      {
        "title": "Part IV · The professional toolkit",
        "chapters": [
          "Business logic without code",
          "Data quality, auditing and search",
          "Beyond model-driven: canvas apps, custom pages, Power Automate and Copilot",
          "End-to-end build: Harbourline Claims Desk from blank tenant to go-live",
          "Interview questions, learning roadmap and next steps"
        ]
      }
    ],
    "related": [
      "the-dynamics-365-ce-power-platform-customization-bible",
      "dynamics-365-ce-crm-interview-question-bank",
      "the-dynamics-365-ce-crm-sales-bible"
    ],
    "samples": [
      {
        "src": "/book-samples/the-power-apps-fundamentals-bible/page-4.jpg",
        "caption": "Contents"
      },
      {
        "src": "/book-samples/the-power-apps-fundamentals-bible/page-10.jpg",
        "caption": "Chapter 1 opens with goals, level and reading time"
      },
      {
        "src": "/book-samples/the-power-apps-fundamentals-bible/page-12.jpg",
        "caption": "Diagrams and reference tables"
      },
      {
        "src": "/book-samples/the-power-apps-fundamentals-bible/page-59.jpg",
        "caption": "A worked example from the running project"
      },
      {
        "src": "/book-samples/the-power-apps-fundamentals-bible/page-152.jpg",
        "caption": "Interview questions with model answers"
      }
    ]
  },
  "the-dynamics-365-ce-power-platform-customization-bible": {
    "tagline": "JavaScript, plug-ins, Power Automate, PCF and Azure: the foundation of an intermediate Dataverse developer.",
    "audience": [
      {
        "who": "Makers and functional consultants",
        "why": "You've hit the ceiling of business rules and want to understand what the developers do."
      },
      {
        "who": "Junior developers",
        "why": "You can copy a form script from a blog post but can't yet explain why it works, or why it broke."
      },
      {
        "who": ".NET and web developers",
        "why": "You know C# or JavaScript well but not the rules of the Dataverse sandbox."
      },
      {
        "who": "Technical consultants",
        "why": "You need to choose the right tool for each requirement and defend it in a design review."
      }
    ],
    "highlights": [
      "24 chapters, each starting from \"your first one\"",
      "Every formContext method, Xrm.WebApi, the raw Web API and deprecated methods",
      "Plug-ins from zero, custom APIs and the Dataverse SDK",
      "Power Automate for developers, PCF with React and Fluent, and Azure",
      "48 diagrams and 120 quiz questions",
      "80 interview questions in the final chapter"
    ],
    "parts": [
      {
        "title": "Part I · Client-side development",
        "chapters": [
          "From maker to pro developer: the extensibility map",
          "The developer toolbox",
          "Web resources and your first form script",
          "Form events and the execution context",
          "formContext in depth: attributes, controls, tabs, lookups and BPF scripting",
          "The Xrm object: navigation, utilities, app, device and commands",
          "Talking to Dataverse from JavaScript: Xrm.WebApi, the raw Web API and client best practices"
        ]
      },
      {
        "title": "Part II · Server-side development",
        "chapters": [
          "Plug-ins from zero: your first plug-in",
          "Inside the plug-in: IServiceProvider and every service",
          "The event pipeline: stages, modes, images and transactions",
          "Debugging, exceptions and testing plug-ins",
          "Plug-ins in production: packages, configuration and best practices",
          "Custom APIs, Power Fx functions and custom workflow activities",
          "The Dataverse SDK for .NET outside plug-ins: console apps and services"
        ]
      },
      {
        "title": "Part III · Power Automate, PCF and Azure",
        "chapters": [
          "Power Automate for developers I: triggers, Dataverse actions and expressions",
          "Power Automate for developers II: error handling, child flows, ALM and performance",
          "PCF I: your first code component",
          "PCF II: dataset controls, React and Fluent, and professional practice",
          "Azure integration I: service endpoints, Service Bus, Event Hubs, webhooks and Azure Functions",
          "Azure integration II: identity, Key Vault, Logic Apps and analytics"
        ]
      },
      {
        "title": "Part IV · The professional toolkit",
        "chapters": [
          "ALM for code: source control, builds and pipelines",
          "Performance, security and code review best practices",
          "End-to-end case study: building Claims Desk Phase 2",
          "Interview questions, learning roadmap and next steps"
        ]
      }
    ],
    "related": [
      "dynamics-365-ce-plug-in-bible",
      "the-power-apps-fundamentals-bible",
      "dynamics-365-ce-crm-interview-question-bank"
    ],
    "samples": [
      {
        "src": "/book-samples/the-dynamics-365-ce-power-platform-customization-bible/page-4.jpg",
        "caption": "Contents"
      },
      {
        "src": "/book-samples/the-dynamics-365-ce-power-platform-customization-bible/page-13.jpg",
        "caption": "Chapter 1 opens with goals, level and reading time"
      },
      {
        "src": "/book-samples/the-dynamics-365-ce-power-platform-customization-bible/page-14.jpg",
        "caption": "Diagrams and reference tables"
      },
      {
        "src": "/book-samples/the-dynamics-365-ce-power-platform-customization-bible/page-137.jpg",
        "caption": "A worked example from the running project"
      },
      {
        "src": "/book-samples/the-dynamics-365-ce-power-platform-customization-bible/page-24.jpg",
        "caption": "Interview questions with model answers"
      }
    ]
  },
  "dynamics-365-ce-crm-interview-question-bank": {
    "tagline": "370 real Dynamics 365 CE interview questions with model answers, from basic to architect.",
    "audience": [
      {
        "who": "Freshers and junior candidates",
        "why": "Screening and first-round questions with clear answers you can explain in your own words."
      },
      {
        "who": "Developers with 2–6 years' experience",
        "why": "Design, limits, debugging and performance questions that separate doers from readers."
      },
      {
        "who": "Senior and lead candidates",
        "why": "Scenario and architect questions on trade-offs, governance and how you'd decide."
      },
      {
        "who": "Anyone changing jobs",
        "why": "Find your weak topics fast, fix them and walk into the interview prepared."
      }
    ],
    "highlights": [
      "370 questions with model answers",
      "10 topics: configuration, Power Automate, JavaScript, plug-ins, Web API, Azure, scenarios, ALM, migration and integration",
      "Every question graded Basic, Intermediate, Advanced or Expert",
      "Most answers include the interviewer's follow-up",
      "Scenario-based, real-project questions",
      "Revised December 2026"
    ],
    "parts": [
      {
        "title": "Part I · Configuration and automation",
        "chapters": [
          "Configurations and the Power Platform fundamentals",
          "Power Automate"
        ]
      },
      {
        "title": "Part II · Code and APIs",
        "chapters": [
          "JavaScript and the Client API",
          "Plug-ins and server-side extensibility",
          "Web API, SDK and FetchXML"
        ]
      },
      {
        "title": "Part III · Azure, scenarios and deployment",
        "chapters": [
          "Azure services and integration building blocks",
          "Scenario-based and real-project questions",
          "Deployment, ALM and environments"
        ]
      },
      {
        "title": "Part IV · Data",
        "chapters": [
          "Data migration",
          "Data integration"
        ]
      }
    ],
    "related": [
      "the-dynamics-365-ce-power-platform-customization-bible",
      "dynamics-365-ce-plug-in-bible",
      "the-power-apps-fundamentals-bible"
    ],
    "samples": [
      {
        "src": "/book-samples/dynamics-365-ce-crm-interview-question-bank/page-4.jpg",
        "caption": "Contents"
      },
      {
        "src": "/book-samples/dynamics-365-ce-crm-interview-question-bank/page-8.jpg",
        "caption": "Chapter 1 opens with goals, level and reading time"
      },
      {
        "src": "/book-samples/dynamics-365-ce-crm-interview-question-bank/page-30.jpg",
        "caption": "Questions graded from basic to architect level"
      },
      {
        "src": "/book-samples/dynamics-365-ce-crm-interview-question-bank/page-66.jpg",
        "caption": "Model answers with interviewer follow-ups"
      },
      {
        "src": "/book-samples/dynamics-365-ce-crm-interview-question-bank/page-100.jpg",
        "caption": "Scenario and code questions"
      }
    ]
  },
  "power-pages-bible": {
    "tagline": "Build secure, fast websites on Dataverse, from the design studio to Liquid, the Web API and ALM.",
    "audience": [
      {
        "who": "Makers and junior consultants",
        "why": "You've created a site from a template but can't yet explain web roles or why a list shows no rows."
      },
      {
        "who": "Dynamics 365 and Power Platform developers",
        "why": "You know model-driven apps and plug-ins, and now need Liquid, the Web API and code components."
      },
      {
        "who": "Functional and technical consultants",
        "why": "You design portals and need to know what's configuration, what's code and what it costs."
      },
      {
        "who": "Experienced professionals",
        "why": "You're preparing for a senior role or interview and want every detail in one place."
      }
    ],
    "highlights": [
      "23 chapters, from your first site to production operations",
      "Authentication, web roles and table permissions explained end to end",
      "Liquid, JavaScript, the Power Pages Web API and server logic",
      "ALM, performance and a troubleshooting catalogue",
      "One running example: Westmoor University",
      "Interview questions in every chapter, plus 80 more at the end"
    ],
    "parts": [
      {
        "title": "Part I · Foundations",
        "chapters": [
          "What Power Pages is and when to use it",
          "Your first site and the design studio",
          "Pages, layout, styling and navigation",
          "Data on your site: Dataverse and the enhanced data model",
          "Forms, multistep forms and lists",
          "Licensing, capacity and the site lifecycle"
        ]
      },
      {
        "title": "Part II · Security and identity",
        "chapters": [
          "Authentication and identity providers",
          "Contacts, registration, invitations and profiles",
          "Web roles, table permissions and column permissions",
          "Securing your site end to end"
        ]
      },
      {
        "title": "Part III · Pro development",
        "chapters": [
          "Under the hood: site metadata, templates and caching",
          "Liquid fundamentals",
          "Liquid in depth: data, templates and components",
          "JavaScript and client-side customisation",
          "The Power Pages Web API",
          "Server logic and Power Automate",
          "Code components, single-page apps and developer tools",
          "Search, Copilot and integrations"
        ]
      },
      {
        "title": "Part IV · Delivery, operations and career",
        "chapters": [
          "ALM for Power Pages",
          "Performance, monitoring and administration",
          "Troubleshooting catalogue",
          "Case study: Westmoor Apply end to end",
          "Interview questions and your learning roadmap"
        ]
      }
    ],
    "related": [
      "the-power-apps-fundamentals-bible",
      "copilot-studio-bible",
      "the-dynamics-365-ce-power-platform-customization-bible"
    ],
    "samples": [
      {
        "src": "/book-samples/power-pages-bible/page-4.jpg",
        "caption": "Contents"
      },
      {
        "src": "/book-samples/power-pages-bible/page-10.jpg",
        "caption": "Chapter 1 opens with goals, level and reading time"
      },
      {
        "src": "/book-samples/power-pages-bible/page-12.jpg",
        "caption": "Diagrams and reference tables"
      },
      {
        "src": "/book-samples/power-pages-bible/page-102.jpg",
        "caption": "A worked example from the running project"
      },
      {
        "src": "/book-samples/power-pages-bible/page-19.jpg",
        "caption": "Interview questions with model answers"
      }
    ]
  },
  "copilot-studio-bible": {
    "tagline": "Build, ground, secure and ship AI agents with Microsoft Copilot Studio.",
    "audience": [
      {
        "who": "Makers and junior consultants",
        "why": "You've made an agent from a description but can't yet explain generative orchestration or why a topic never triggers."
      },
      {
        "who": "Power Platform developers",
        "why": "You know Dataverse and Power Automate, and now need tools, agent flows, authentication and ALM for agents."
      },
      {
        "who": "Functional and technical consultants",
        "why": "You design agents for customers and need to know what needs governance and what it costs to run."
      },
      {
        "who": "Experienced professionals",
        "why": "You're preparing for a senior role or interview and want every detail in one place."
      }
    ],
    "highlights": [
      "24 chapters, from your first agent to multi-agent systems",
      "Knowledge, topics, Power Fx, tools, connectors and MCP servers",
      "Autonomous agents, agent flows and Microsoft 365 Copilot",
      "Security, governance, licensing and Copilot Credits",
      "One running example: Larkspur Hotels",
      "Interview questions in every chapter, plus 80 more at the end"
    ],
    "parts": [
      {
        "title": "Part I · Foundations",
        "chapters": [
          "What Copilot Studio is and when to use it",
          "Your first agent: a tour of Copilot Studio",
          "Instructions, models and generative orchestration",
          "Knowledge: grounding answers in your data",
          "Topics, triggers and conversation design",
          "Variables, Power Fx and adaptive cards"
        ]
      },
      {
        "title": "Part II · Tools and automation",
        "chapters": [
          "Tools: connectors, REST APIs and MCP servers",
          "Agent flows, workflows and Power Automate",
          "Prompts and AI tools",
          "Autonomous agents, triggers and computer use",
          "Multi-agent systems and Microsoft 365 Copilot",
          "The new agent experience: GitHub Copilot and Customer Conversation harnesses"
        ]
      },
      {
        "title": "Part III · Channels, security and governance",
        "chapters": [
          "Channels and publishing",
          "Authentication, user context and single sign-on",
          "Hand-off to people and voice",
          "Security, governance and responsible AI",
          "Licensing, Copilot Credits and administration"
        ]
      },
      {
        "title": "Part IV · Quality, delivery and career",
        "chapters": [
          "Testing, evaluation and monitoring",
          "ALM for agents",
          "Pro-code extensibility",
          "Agent design patterns and best practices",
          "Troubleshooting catalogue",
          "Case study: Larkspur Agents end to end",
          "Interview questions and your learning roadmap"
        ]
      }
    ],
    "related": [
      "the-dynamics-365-ce-crm-customer-service-bible",
      "power-pages-bible",
      "the-power-apps-fundamentals-bible"
    ],
    "samples": [
      {
        "src": "/book-samples/copilot-studio-bible/page-4.jpg",
        "caption": "Contents"
      },
      {
        "src": "/book-samples/copilot-studio-bible/page-11.jpg",
        "caption": "Chapter 1 opens with goals, level and reading time"
      },
      {
        "src": "/book-samples/copilot-studio-bible/page-17.jpg",
        "caption": "Diagrams and reference tables"
      },
      {
        "src": "/book-samples/copilot-studio-bible/page-116.jpg",
        "caption": "A worked example from the running project"
      },
      {
        "src": "/book-samples/copilot-studio-bible/page-21.jpg",
        "caption": "Interview questions with model answers"
      }
    ]
  },
  "sharepoint-bible": {
    "tagline": "Design, build, secure and run SharePoint in Microsoft 365, from sites and lists to SPFx and Copilot readiness.",
    "audience": [
      {
        "who": "Site owners and business analysts",
        "why": "You can create a site and a list but can't yet explain hubs, metadata or why a guest can still open a file."
      },
      {
        "who": "Power Platform and Dynamics 365 makers",
        "why": "You use SharePoint in Power Apps and Power Automate and need delegation, the REST API and when to move to Dataverse."
      },
      {
        "who": "Developers",
        "why": "You want to build SPFx web parts and extensions, and call SharePoint and Microsoft Graph securely."
      },
      {
        "who": "Microsoft 365 administrators and architects",
        "why": "You own sharing, governance, migration, retention and getting the tenant ready for Copilot."
      }
    ],
    "highlights": [
      "24 chapters across sites, content, development and administration",
      "Permissions, sharing and Microsoft Purview retention",
      "Power Automate and Power Apps with SharePoint",
      "SPFx, REST, Microsoft Graph and PowerShell",
      "48 diagrams and 120 quiz questions",
      "262 interview questions with model answers"
    ],
    "parts": [
      {
        "title": "Part I · Foundations",
        "chapters": [
          "What SharePoint is and where it fits in Microsoft 365",
          "Sites, hubs and site templates",
          "Lists and libraries",
          "Pages, web parts and the modern intranet",
          "Permissions, sharing and external access",
          "Information architecture, metadata and content types"
        ]
      },
      {
        "title": "Part II · Content, automation and Power Platform",
        "chapters": [
          "Document management and collaboration",
          "Records, retention and compliance with Microsoft Purview",
          "Search, Microsoft Search and Copilot in SharePoint",
          "Power Automate with SharePoint",
          "Power Apps, Dataverse and SharePoint",
          "List formatting, forms and no-code customisation"
        ]
      },
      {
        "title": "Part III · Development",
        "chapters": [
          "SharePoint Framework fundamentals",
          "SPFx web parts in depth",
          "SPFx extensions, Viva Connections and Teams",
          "APIs: SharePoint REST, Microsoft Graph and app authentication",
          "PowerShell, CLI and provisioning at scale",
          "Migration and modernisation"
        ]
      },
      {
        "title": "Part IV · Administration, governance and career",
        "chapters": [
          "SharePoint administration",
          "Governance, security and Copilot readiness",
          "Performance, throttling and developer best practices",
          "Troubleshooting catalogue",
          "Case study: Ashgrove Connect end to end",
          "Interview questions and your learning roadmap"
        ]
      }
    ],
    "related": [
      "the-power-apps-fundamentals-bible",
      "copilot-studio-bible",
      "power-pages-bible"
    ],
    "samples": [
      {
        "src": "/book-samples/sharepoint-bible/page-4.jpg",
        "caption": "Contents"
      },
      {
        "src": "/book-samples/sharepoint-bible/page-11.jpg",
        "caption": "Chapter 1 opens with goals, level and reading time"
      },
      {
        "src": "/book-samples/sharepoint-bible/page-14.jpg",
        "caption": "Diagrams and reference tables"
      },
      {
        "src": "/book-samples/sharepoint-bible/page-112.jpg",
        "caption": "A worked example from the running project"
      },
      {
        "src": "/book-samples/sharepoint-bible/page-22.jpg",
        "caption": "Interview questions with model answers"
      }
    ]
  },
};

export function hasBookPage(slug) {
  return Boolean(slug && Object.prototype.hasOwnProperty.call(bookPages, slug));
}

export function bookPath(ebook) {
  return hasBookPage(ebook?.slug) ? `/ebooks/${ebook.slug}` : null;
}
