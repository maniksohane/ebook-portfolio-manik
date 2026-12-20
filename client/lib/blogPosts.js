export const blogBaseUrl = "https://www.ebooksbymanik.com/blog";

export function blogSocialImage(slug) {
  return `https://www.ebooksbymanik.com/blog-previews/${slug}.png`;
}

export const blogPosts = [
  {
    slug: "power-platform-developer-environments-december-2026",
    category: "Power Platform",
    title: "Power Platform developer environments: what to do before January 2027",
    summary: "Unmanaged developer environments have entered a new retirement phase. Here is what makers and administrators should review before the January deadline.",
    publishedAt: "2026-12-20",
    status: "Action required",
    accent: "#f59e0b",
    intro: "If you use a personal Power Apps developer environment to build customizations, December 2026 is an important moment to check its status. Microsoft has begun the next phase of retiring unmanaged developer environments.",
    sections: [
      {
        title: "What Microsoft is changing",
        paragraphs: [
          "The creation of new unmanaged developer environments ended on November 15, 2026. From December 15, existing affected environments begin entering a suspended state, with deletion scheduled to begin January 15, 2027. The suspension phase still permits work to continue. After deletion, administrators have a 28-day recovery window before the environment is permanently removed.",
          "Managed developer environments, including personal environments provisioned through environment routing, are outside the scope of this retirement. Microsoft is moving developer workloads toward governed environments.",
        ],
      },
      {
        title: "What to check in your project",
        paragraphs: [
          "Start by identifying the environments that contain your development work and confirming which ones are managed. Inventory solution components, connection references, environment variables, and any data needed to reproduce your work. Export the appropriate solutions and validate them in a suitable target environment. Treat configuration and sample data as separate migration tasks.",
          "Review licensing and environment routing with your administrator before deciding whether to convert an environment or move the solution. Check the applicable Microsoft guidance and your tenant's regional schedule for final dates.",
        ],
      },
    ],
    takeaway: "If your developer environment is suspended, use the remaining time to preserve your work and plan a supported development environment.",
    sources: [
      { label: "Microsoft Learn · Power Platform deprecations", url: "https://learn.microsoft.com/en-us/power-platform/important-changes-coming#deprecation-of-unmanaged-developer-environments-and-the-power-apps-developer-plan" },
      { label: "Microsoft Learn · Power Apps Developer Plan", url: "https://learn.microsoft.com/en-us/power-platform/developer/plan" },
    ],
  },
  {
    slug: "dynamics-365-copilot-agents-december-2026",
    category: "Dynamics 365",
    title: "Dynamics 365 in Copilot: what the December 2026 agent announcements mean for CRM",
    summary: "Microsoft is bringing more sales and service work into Copilot. Explore the new capabilities, preview agents and what CRM teams should prepare for.",
    publishedAt: "2026-12-20",
    status: "Release update",
    accent: "#60a5fa",
    intro: "The December 9 Dynamics 365 announcements build on Microsoft Ignite's introduction of Dynamics 365 in Copilot. For CRM professionals, the interesting question is how users will interact with business records as more everyday tasks become conversational.",
    sections: [
      {
        title: "What is available and what is in preview",
        paragraphs: [
          "Microsoft has released Sales and Customer Service plugins for Copilot, providing capabilities such as account preparation, deal review and access to case information. The December announcement also describes new or enhanced autonomous agents in public preview. These include sales lead qualification and Field Service scheduling.",
          "A public preview is a useful opportunity to assess an experience with a controlled workload. Availability and licensing should be verified for the target tenant before incorporating a preview feature into a customer solution.",
        ],
      },
      {
        title: "Why CRM architecture still matters",
        paragraphs: [
          "A conversational interface depends on the underlying account, contact, opportunity and case records. A poorly structured CRM design can therefore create a poor Copilot experience. Check data completeness, access permissions, ownership and business rules before introducing new agent workflows.",
          "A practical pilot could begin with meeting preparation for a small sales team. Establish which fields are trusted, compare generated output with the CRM record, then measure the time saved and the accuracy of the information. Expand the scope only after the workflow performs consistently.",
        ],
      },
    ],
    takeaway: "Treat Copilot adoption as an extension of your CRM implementation, with sound Dataverse design and measurable business use cases.",
    sources: [
      { label: "Microsoft Dynamics 365 Blog · December 9, 2026 announcements", url: "https://www.microsoft.com/en-us/dynamics-365/blog/business-leader/2026/12/09/delivering-the-next-wave-of-agentic-business-processes-in-dynamics-365/" },
      { label: "Microsoft Dynamics 365 Blog · Ignite 2026 announcement", url: "https://www.microsoft.com/en-us/dynamics-365/blog/business-leader/2026/11/17/microsoft-ignite-2026-introducing-dynamics-365-in-copilot/" },
    ],
  },
  {
    slug: "dataverse-december-service-update-testing",
    category: "Dataverse",
    title: "Dataverse December 2026 service updates: a practical regression checklist",
    summary: "Learn how to interpret the updated Dataverse service release cadence and prepare a focused regression plan for CRM customizations.",
    publishedAt: "2026-12-20",
    status: "Developer guide",
    accent: "#34d399",
    intro: "Microsoft Dataverse receives service updates throughout the year. For teams supporting Dynamics 365 CE customizations, the release schedule is a useful input to planning tests around the next platform update.",
    sections: [
      {
        title: "Reading the release schedule",
        paragraphs: [
          "Microsoft's December release table lists service update 9.2.26114.00122, with early release on December 4, production rollout beginning December 11 and the listed production rollout ending January 22, 2027. Earlier versions appear in the table alongside it.",
          "The version and dates in the public table describe the rollout cadence. Check your specific environment and the detailed release notes to establish when your organization receives the change.",
        ],
      },
      {
        title: "A test plan for Dynamics 365 CE developers",
        paragraphs: [
          "Begin with a baseline in a representative test environment. Exercise record creation, update and deletion through the same forms and integration paths used in production. Include custom JavaScript handling, synchronous plug-ins, asynchronous processing, business rules and cloud flows.",
          "Prioritize processes that use custom connectors, Web API requests, security roles or complex relationships. Record expected outcomes and response times, then repeat the tests after the update. Investigate differences using platform logs and the plug-in trace log where appropriate.",
        ],
      },
    ],
    takeaway: "Keep a reusable regression checklist aligned with your environment's service update cadence, especially for essential integrations and custom CRM logic.",
    sources: [
      { label: "Microsoft Learn · Released versions of Microsoft Dataverse", url: "https://learn.microsoft.com/en-us/dynamics365/released-versions/microsoft-dataverse" },
    ],
  },
  {
    slug: "power-apps-modern-controls-dataverse-ai-november-2026",
    category: "Power Apps",
    title: "Modern Power Apps controls and Dataverse AI summaries: what makers should explore",
    summary: "The October and November 2026 Power Platform update introduces richer canvas experiences and preview features worth evaluating in your next app.",
    publishedAt: "2026-12-20",
    status: "Feature update",
    accent: "#c084fc",
    intro: "Power Apps is gaining more built-in interface components and AI-assisted ways to understand records. Microsoft's November 10 update illustrates how makers can simplify common app patterns while keeping control of the data and experience.",
    sections: [
      {
        title: "New building blocks for canvas apps",
        paragraphs: [
          "The update includes modern attachments in public preview, support for controls such as card galleries and metrics cards, and options for incremental browsing in the modern data grid. These components can reduce the amount of custom UI work when building file experiences and record lists.",
          "A modern data grid can now use numbered pages or fetch records progressively. Choose a pattern based on how users find records, the size of the dataset and the delegation behavior of your data source.",
        ],
      },
      {
        title: "AI insights inside the grid",
        paragraphs: [
          "Microsoft also introduced preview AI-generated row summaries for eligible Dataverse-backed canvas grids. The experience requires row summary configuration and explicit enablement in the control.",
          "For an existing model-driven or canvas solution, consider testing the feature with a read-only dataset first. Assess whether the summaries help users identify important context, and compare their outputs with the underlying fields. Test your real dataset and access model before deploying a new experience more broadly.",
        ],
      },
    ],
    takeaway: "Evaluate modern controls for specific usability problems, and test emerging AI features with representative data in a development environment.",
    sources: [
      { label: "Microsoft Power Platform Blog · October/November 2026 feature update", url: "https://www.microsoft.com/en-us/power-platform/blog/power-apps/whats-new-in-power-platform-october-2026-feature-update/" },
    ],
  },
  {
    slug: "dynamics-365-power-platform-continuous-roadmap",
    category: "Release planning",
    title: "The new Microsoft roadmap: planning beyond Dynamics 365 release waves",
    summary: "Dynamics 365, Power Platform and Dataverse roadmap announcements now follow a continuous publishing model. Here is how to adapt your release planning.",
    publishedAt: "2026-12-20",
    status: "Roadmap",
    accent: "#38bdf8",
    intro: "For years, Dynamics 365 professionals planned around two annual release waves. Microsoft announced a change in August 2026 that brings public roadmap information for its business applications into the AI at Work roadmap.",
    sections: [
      {
        title: "How roadmap announcements are changing",
        paragraphs: [
          "Microsoft began moving future features into the unified roadmap in September 2026. The transition replaces the fixed twice-yearly announcement cycle with rolling publication as feature plans are ready to disclose. Previous release plans are retained on Microsoft Learn as historical material.",
          "Product release schedules continue to operate independently. Microsoft 365 Message Center remains relevant for organization-specific change notifications, while Microsoft Learn provides product documentation and implementation details.",
        ],
      },
      {
        title: "A new routine for consultants and makers",
        paragraphs: [
          "Set up a regular roadmap review based on the products your organization actually uses. Record the planned preview or general availability dates, affected business process, owner and test plan. Compare changes against your backlog rather than adopting features simply because they appear on the roadmap.",
          "Track each feature through its lifecycle. Separate planned functionality from previews and released features, and confirm actual availability in your tenant before making delivery commitments. Keep the official source link with each item so that changes to dates can be reviewed.",
        ],
      },
    ],
    takeaway: "Replace the twice-yearly planning habit with a recurring roadmap review that fits your project's adoption and governance process.",
    sources: [
      { label: "Microsoft Dynamics 365 Blog · Always-on roadmap announcement", url: "https://www.microsoft.com/en-us/dynamics-365/blog/business-leader/2026/08/25/one-always-on-roadmap-dynamics-365-power-platform-and-dataverse-join-the-ai-at-work-roadmap/" },
      { label: "Microsoft Learn · Release plan transition", url: "https://learn.microsoft.com/en-us/dynamics365/release-plans/" },
    ],
  },
];

export function getBlogPost(slug) {
  return blogPosts.find((post) => post.slug === slug);
}

export function blogDate(value) {
  return new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(value));
}

export function blogReadingTime(post) {
  const content = [post.intro, ...post.sections.flatMap((section) => section.paragraphs), post.takeaway].join(" ");
  return Math.max(2, Math.ceil(content.split(/\s+/).length / 200));
}
