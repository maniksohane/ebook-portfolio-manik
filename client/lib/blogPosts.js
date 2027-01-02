import { siteOrigin } from "./site.mjs";

export const blogBaseUrl = siteOrigin + "/blog";

export function blogSocialImage(slug) {
  return `${siteOrigin}/blog-previews/${slug}.png`;
}

export const blogPosts = [
  {
    "slug": "dynamics-365-sales-forecast-zero-blank-not-updating-troubleshooting",
    "ebook": {
      "slug": "the-dynamics-365-ce-crm-sales-bible",
      "title": "The Dynamics 365 CE/CRM Sales Bible",
      "why": "The Sales Bible explains opportunities, pipeline, forecast categories, goals and forecasting from the ground up, so the numbers in the forecast grid make sense before anything goes wrong."
    },
    "category": "Sales",
    "title": "Dynamics 365 Sales forecast showing zeros, blanks or old numbers: a troubleshooting guide",
    "summary": "A sales manager opens the forecast on Monday morning and the pipeline column says zero, a won deal is still sitting in Pipeline, or nobody below them can see the forecast at all. Most of these come back to a handful of settings. What each symptom means and how to fix it.",
    "publishedAt": "2027-01-03",
    "status": "Problem-solving guide",
    "intro": "Forecasting in Dynamics 365 Sales is one of the features leaders look at every week, which means problems with it get noticed quickly. The good news is that the forecast engine is predictable: it reads opportunities through a configuration, a hierarchy, a set of permissions and a couple of background processes. When a number looks wrong, one of those is usually the reason. This guide walks through the symptoms we see most, with the causes and fixes Microsoft documents for each.",
    "sections": [
      {
        "title": "How the forecast gets its numbers",
        "paragraphs": [
          "A forecast is configured in the Sales Hub app under App Settings, Performance management, Forecast configuration. The setup runs in order: choose a template, define and schedule the forecast model, provide access permissions, configure columns and layouts, configure drill-down entities, set advanced options, then activate the forecast and upload quota data.",
          "Two details matter for troubleshooting. A forecast is built on a hierarchy, and the users in that hierarchy get access after activation. And the forecast columns such as Pipeline, Best case, Committed and Won depend on each opportunity's Forecast category, which an out-of-the-box workflow keeps in line with the opportunity's status.",
          "If you never configure a forecast, sellers still see a default forecast for the current month. It can't be customised, deleted or deactivated, which is a common reason teams think their own configuration is missing when it was simply never activated."
        ]
      },
      {
        "title": "Symptom 1: the forecast shows zero or blank values",
        "paragraphs": [
          "If every user sees 0 or an empty value in a column, check field-level security first. Microsoft documents that when field security is enabled on the columns used as the Selector, Amount field or Date field, the forecast can't read them. The fix is to open the field security profile for that column, add the Dynamics 365 Sales Forecasting user, grant Read under Field Permissions, save, and then recalculate the forecast.",
          "This one is easy to cause by accident. A security review locks down the Est. Revenue column, nobody thinks about the forecasting service user, and the next Monday the whole pipeline reads zero."
        ]
      },
      {
        "title": "Symptom 2: won or lost deals stay in the pipeline column",
        "paragraphs": [
          "When an opportunity is closed as Won or Lost but stays in its old forecast bucket, the Opportunity Forecast Category Mapping Process workflow is usually disabled. Activate it from the processes list in the customisation settings. Microsoft notes that opportunities changed before you reactivate it need to be corrected by hand, and that you should check the conditions defined for each forecast category.",
          "The same workflow matters for predictions. The prediction column is calculated by AI models from historical data and the open pipeline, based on the opportunity Status field, and it recalculates automatically every seven days. It can't be recalculated manually. If Forecast category and Status drift apart, predictions get less accurate."
        ]
      },
      {
        "title": "Symptom 3: people can't see the forecast",
        "paragraphs": [
          "For a forecast based on the user hierarchy, a person can see it only if they are the forecast owner set in the Permissions step, hold a security role given read permission in that step, or have had the forecast shared with them. If the Owner lookup field is set to None, nobody can view it.",
          "If someone can open the grid but drill-down fails with an error retrieving forecast records, they are missing read privileges on the Forecast Configuration table, which an administrator grants in their security role. If an admin can't find the forecast configuration option in App Settings at all, assign the Forecast Manager role, or add the forecast grid and configuration items to the site map of a custom app.",
          "After upgrading from an older forecasting version, users can also be sent to the old forecast page because an unmanaged layer on the Sales Hub app keeps the old site map entry. Updating the site map entry to the current forecast grid fixes it."
        ]
      },
      {
        "title": "Symptom 4: the forecast won't activate or the grid won't load",
        "paragraphs": [
          "Activation fails when a mandatory part of the configuration is incomplete, or when hierarchy filters exclude the entire hierarchy, so check the Preview in the General step. If the hierarchy uses a lookup column, the Dynamics 365 Sales Forecasting user needs organisation-level Read on that lookup's table through the Forecast AppUser role.",
          "If the grid shows \"Action (ForecastInstanceActions) for fetching forecasts has been disabled\", the ForecastInstanceActions process has been deactivated, often after the organisation's owner changed. Find it in the Process Center, where it shows as Draft, and activate it. For territory-based forecasts that error after an update, Microsoft's fix is to set the territory Parent relationship back to Hierarchical. And if the underlying records grid is read-only while the page loads, look for custom JavaScript in the forecast configuration that disables it."
        ]
      },
      {
        "title": "Prevent it next quarter",
        "paragraphs": [
          "Add the Dynamics 365 Sales Forecasting user to any security review checklist, so field security and role changes don't silently break the grid. Keep the forecast category mapping workflow and the ForecastInstanceActions process on the list of processes that must stay active after any owner change or deployment. And agree who owns each forecast configuration, so the Permissions step is reviewed when the sales hierarchy changes."
        ]
      }
    ],
    "takeaway": "Zeros usually mean field security is hiding a column from the forecasting user. Stale buckets usually mean the forecast category mapping workflow is off. Missing forecasts usually mean the Permissions step or a security role. Fix the setting, then recalculate.",
    "sources": [
      {
        "label": "Microsoft Learn · Troubleshoot issues with forecasting",
        "url": "https://learn.microsoft.com/en-gb/dynamics365/sales/ts-forecasts"
      },
      {
        "label": "Microsoft Learn · Configure forecasts in your organization",
        "url": "https://learn.microsoft.com/en-us/dynamics365/sales/configure-forecast"
      }
    ]
  },
  {
    "slug": "customer-insights-journeys-emails-not-sending-consent-suppression",
    "ebook": {
      "slug": "dynamics-365-ce-crm-marketing-bible-2026",
      "title": "The Dynamics 365 CE/CRM Customer Insights/Marketing Bible",
      "why": "The Marketing Bible covers real-time journeys, consent and compliance profiles, segments, email design and deliverability from the ground up, so you can set them up right before the first send."
    },
    "category": "Marketing",
    "title": "Customer Insights - Journeys emails not reaching people? Check the journey, consent and suppression, in that order",
    "summary": "The journey is live, the segment has 10,000 people, and far fewer emails went out. In almost every case the answer sits in one of three places: the consent check, the suppression list or the journey's own exit reasons. How to find which one.",
    "publishedAt": "2027-01-02",
    "status": "Problem-solving guide",
    "intro": "A marketing team launches a real-time journey to a segment of 10,000 contacts. The next morning the numbers don't add up: fewer people started the journey, fewer emails were sent, and some that were sent never arrived. Customer Insights - Journeys is usually doing exactly what it was configured to do. The job is to find which rule stopped each message. Here is the order we check things in, with what Microsoft's documentation says about each one.",
    "sections": [
      {
        "title": "1. Start with the journey's own analytics",
        "paragraphs": [
          "Before touching consent or deliverability, open the journey's analytics. Microsoft's operational analytics is designed to explain why the number of customers in the starting segment differs from the number who reached the first step, why customers who were triggered didn't reach the first step, and why and where customers exited before completing each step.",
          "Open a step's flow details to see exit reasons, and select the list icon to see the individual people and the reason code for their status. You can export lists of customers who exited a step, up to 50,000 records. One caveat from Microsoft: operational analytics prioritises speed, so counts can look out of sequence while a journey is still running and only total correctly once execution completes. Don't raise an alarm over numbers from the first hour.",
          "For each email, the delivery details show how many messages were sent, blocked or bounced, along with the reasons. That split tells you where to look next: blocked messages point to consent and compliance settings, bounced messages point to addresses and deliverability."
        ]
      },
      {
        "title": "2. Check the consent rules, not just the contact",
        "paragraphs": [
          "Right before sending, the service checks the email's purpose, its optional topic, the contact point consent records and the enforcement model on that purpose. You pick the compliance profile, purpose and topic in the email's header settings, so a journey that uses the wrong purpose can block people who would happily receive the right one.",
          "The enforcement model decides what happens when a person has no consent record at all. Restrictive sends only to addresses that have explicitly opted in, so missing consent means blocked. Nonrestrictive sends unless the address has opted out, so missing consent means sent. Disabled skips consent checks entirely, and Microsoft warns that it sends even to people who opted out. By default the Commercial purpose uses Nonrestrictive and the Transactional purpose uses Disabled, and Microsoft notes these are product defaults, not legal advice.",
          "Two details catch teams out. Consent is stored per email address or phone number, not per contact record, so two contacts sharing an address share one consent state. And the Allow Tracking field on the contact is a separate check for tracking that applies only to contacts, not to leads. If a whole region is blocked, look at its compliance profile and purpose before anyone edits thousands of contact records."
        ]
      },
      {
        "title": "3. Look at the suppression list",
        "paragraphs": [
          "Bounced or silently missing emails often come from the suppression list. Microsoft adds an address after a hard bounce, after five consecutive soft bounces to the same address, and when a recipient marks your email as spam. Deliverability engineers can also add patterns such as disposable email domains.",
          "Soft-bounce suppressions expire on a rising scale: 7 days the first time, then 14, 30 and finally 180 days from the fourth time. Hard-bounce information is kept for 180 days. Spam complaints don't expire, and only the recipient can ask for removal. Suppression applies to the email address, not to the contact or lead record.",
          "You can remove eligible addresses from a contact's Communication tab with Remove from suppression list, for example a soft-bounced address whose mailbox problem is fixed, or a hard-bounced address on your own sending domain. If the real problem is a typo, Microsoft's advice is to correct the address on the contact instead of removing the bad one from the list."
        ]
      },
      {
        "title": "4. If internal colleagues are missing emails, check your own mail filters",
        "paragraphs": [
          "When the people not receiving emails are your own staff, the usual cause is a spam filter quarantining the mail. Microsoft's troubleshooting guidance is to add Customer Insights - Journeys to your SPF record and to allowlist the sending service in your email security product, using the published list of public IP addresses used for sending."
        ]
      },
      {
        "title": "5. Keep an eye on the account-level limits",
        "paragraphs": [
          "Individual blocks are one thing. Microsoft can also suspend sending for the whole account. Its email policies set a hard-bounce limit of 8%, with under 2% preferred, and a spam-report limit of 0.3%. Purchased, rented or scraped lists are grounds for termination, and bulk sending from the default domain is a suspension cause. If sending is suspended, a warning banner appears in the email tool with the problem and recommendations.",
          "This is why the suppression list exists, and why forcing addresses back onto a send list is the wrong fix. Authenticate your own sending domain, clean lists before importing them, and watch bounce and complaint rates after every large send."
        ]
      }
    ],
    "takeaway": "Work out first whether messages were blocked or bounced. Blocked usually means the purpose, compliance profile or enforcement model, bounced means the address or the suppression list. Fix the rule, not the contact records, and never push suppressed addresses back onto a list.",
    "sources": [
      {
        "label": "Microsoft Learn · Access and interpret analytics (real-time journeys)",
        "url": "https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-analytics"
      },
      {
        "label": "Microsoft Learn · Email and text consent in real-time journeys",
        "url": "https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-email-text-consent"
      },
      {
        "label": "Microsoft Learn · How Customer Insights - Journeys uses suppression lists",
        "url": "https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/suppression-lists"
      },
      {
        "label": "Microsoft Learn · Email policies",
        "url": "https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/email-policies"
      },
      {
        "label": "Microsoft Learn · Troubleshoot email delivery",
        "url": "https://learn.microsoft.com/en-us/dynamics365/marketing/email-troubleshooting"
      }
    ]
  },
  {
    "slug": "copilot-in-sharepoint-december-2026-dashboards-forms-templates",
    "ebook": {
      "slug": "sharepoint-bible",
      "title": "The SharePoint Bible",
      "why": "The SharePoint Bible explains lists and libraries, permissions and sharing, metadata, Microsoft Purview and Copilot readiness, the groundwork every one of these Copilot features relies on."
    },
    "category": "SharePoint",
    "title": "Copilot in SharePoint, December 2026: dashboards from lists, forms from templates, and what to check first",
    "summary": "Microsoft's December update lets Copilot turn a list into a live dashboard, build guided forms and generate documents from your own templates. What each feature does, who needs a licence, and the admin change that retired three PowerShell settings.",
    "publishedAt": "2027-01-01",
    "status": "Release update",
    "intro": "Microsoft's December 2026 update to Copilot in SharePoint moves it from answering questions about content to building things with it. A list can become a live dashboard, an approved template can become a fill-in form, and a conversation can end in a finished PDF. The updates apply to customers with a Microsoft 365 Copilot licence in worldwide commercial environments. Microsoft's post does not label each feature as preview or generally available, so check the Message Center for your own tenant before you plan around a date.",
    "sections": [
      {
        "title": "Dashboards and reports from your lists",
        "paragraphs": [
          "HTML list views turn the data in a list or library into a live, interactive HTML dashboard or report, saved as a view. The licensing detail matters here: only the person who builds the view needs a Copilot licence. Anyone who can open the list can use the view, which makes it one of the easier Copilot features to share across a team.",
          "Richer interactive reports let Copilot build HTML pages with charts, diagrams and 3D, using libraries such as Chart.js, D3 and Mermaid that SharePoint hosts and keeps up to date. You can edit the generated HTML by hand in the HTML editor, or edit text inline in OneDrive, and you can preview generated HTML, pages and cards in place before you publish anything."
        ]
      },
      {
        "title": "Forms and documents from your own templates",
        "paragraphs": [
          "Interactive forms put a guided form over a list or library, so Copilot acts only on what the user confirms. A saved form can be reused. This is a useful pattern for requests that used to arrive as free-text emails, because the form collects the same fields every time.",
          "You can also turn an approved template into a fill-in form that produces consistent documents, and set up collection forms that gather documents into a library. Copilot can create a finished or blank PDF from text, tables, images and links you give it, and convert an Office document, such as a Word report, to PDF from the conversation."
        ]
      },
      {
        "title": "Smaller changes users will notice",
        "paragraphs": [
          "A prompt gallery in OneDrive offers ready-made prompts grouped into Create, Analyze, Find and Collaborate, and places the chosen prompt in the chat box for editing. Copilot also now pauses to ask clarifying questions in a question card when a request is ambiguous, instead of guessing."
        ]
      },
      {
        "title": "The admin change: three PowerShell settings retired",
        "paragraphs": [
          "If your tenant used the preview opt-out settings KnowledgeAgentScope, KnowledgeAgentSelectedSitesList or KnowledgeAgentSelectedSitesListOperation, note that Microsoft retired them in early November. Availability is now managed through Site AI settings and Restricted Content Discovery. Any internal runbook or script that still sets those values should be updated."
        ]
      },
      {
        "title": "What to check before you roll it out",
        "paragraphs": [
          "Copilot works with the content each person can already reach, so the first job is permissions and sharing: sites shared with everyone, broken inheritance and old guest links all become more visible once people can ask for dashboards and summaries. Restricted Content Discovery and Site AI settings are the controls Microsoft now points to for limiting which sites take part.",
          "Then look at information architecture. A dashboard built from a list is only as good as the list's columns, so consistent metadata and content types pay off immediately. Templates deserve the same care: pick a small set of approved templates before turning them into forms, so the documents Copilot produces are the ones your organisation actually wants.",
          "The SharePoint Bible covers each of these foundations, from lists, libraries and metadata to permissions, Microsoft Purview retention and a full chapter on governance and Copilot readiness."
        ]
      }
    ],
    "takeaway": "Copilot in SharePoint can now build dashboards from lists, guided forms and documents from your templates. Clean up permissions and metadata first, update any scripts that used the retired PowerShell settings, and confirm availability in your own tenant.",
    "sources": [
      {
        "label": "Microsoft SharePoint Blog · What's New in Copilot in SharePoint: December 2026",
        "url": "https://techcommunity.microsoft.com/blog/spblog/whats-new-in-copilot-in-sharepoint-december-2026/4535424"
      }
    ]
  },
  {
    "slug": "power-pages-table-permissions-list-shows-no-records",
    "ebook": {
      "slug": "power-pages-bible",
      "title": "The Power Pages Bible",
      "why": "The Power Pages Bible explains web roles, table permissions, parent-child access, authentication and secure lists and forms from the ground up."
    },
    "category": "Power Pages",
    "title": "Power Pages list shows no records? A step-by-step guide to table permissions",
    "summary": "The list works for you in the maker studio, but signed-in customers see nothing, or worse, see everything. Almost every case comes back to table permissions and web roles. The order we check them in.",
    "publishedAt": "2026-12-31",
    "status": "Problem-solving guide",
    "intro": "A new Power Pages site goes live, a customer signs in, and the list of their cases is empty. Or the opposite: an internal tester notices they can see every customer's records. Both problems usually have the same root. Power Pages restricts access to Dataverse records by default, and the only way to open it up is table permissions linked to web roles. Here is how they fit together and the order we troubleshoot them in.",
    "sections": [
      {
        "title": "Start from the default: nothing is visible",
        "paragraphs": [
          "Microsoft's documentation is clear that access to Dataverse records is automatically restricted in Power Pages when you use forms, lists, Liquid, the Portals Web API and other components that read Dataverse tables. An empty list is therefore not a bug. It means no table permission grants that user access to those records yet.",
          "To allow access you create a table permission, choose its access type and privileges, and associate it with one or more web roles. A table permission with no web role has no effect, and the studio will not save one without a role."
        ]
      },
      {
        "title": "Pick the right access type",
        "paragraphs": [
          "Global access applies the permission to all records in the table for users in the selected roles. Contact access limits it to records related to the signed-in user, and needs a relationship between the contact and the table. Account access limits it to records related to the signed-in user's account, which suits business customers who share records with colleagues. Self access applies only to the user's own contact record, the usual choice for a profile page.",
          "For records that hang off another record, such as notes or line items under a case, you add a child permission to the existing parent permission in the design studio. Child permissions inherit their web roles from the parent. Microsoft also lists a Custom access type, in preview and only for sites with enhanced authorization, that filters records with FetchXML conditions."
        ]
      },
      {
        "title": "Check the web role behind it",
        "paragraphs": [
          "A web role is a collection of permissions to your site's content, and users must be assigned to one before they can reach restricted tables or pages. You can mark one web role per site as the Authenticated Users role, which becomes the default for every signed-in user, and one as the Anonymous Users role, which applies to visitors who are not signed in and respects only table permissions.",
          "If one customer sees data and another does not, compare their contact records: the web roles assigned, and the relationship that a Contact or Account access type relies on. A missing account on the contact is one of the most common causes of an empty list."
        ]
      },
      {
        "title": "Our troubleshooting order",
        "paragraphs": [
          "First, confirm a table permission exists for the exact table the list or form uses. Second, check the access type matches how the data is related: Contact, Account or a parent-child chain. Third, check the privileges, such as read for a list and create for a form that adds records. Fourth, check that the permission is linked to a web role the user actually has. Fifth, check the user's contact record has the relationship the access type needs.",
          "When everything looks right but a related subgrid is still empty, look at the child permission: if the parent is deactivated, its children stay active but have no effect."
        ]
      },
      {
        "title": "The mistake that costs the most",
        "paragraphs": [
          "When a list is empty the day before go-live, the quick fix is Global access on the Authenticated Users role. The list fills up, and every signed-in customer can now read every other customer's records. Use Global only for genuinely public reference data, such as a product catalogue or knowledge articles, and scope everything personal through Contact, Account or child permissions. Test with two different customer logins before launch.",
          "The Power Pages Bible covers web roles, table permissions, parent-child access and authentication in depth, with a running example from first page to secure portal."
        ]
      }
    ],
    "takeaway": "Power Pages shows no Dataverse data until a table permission, with the right access type and privileges, is linked to a web role the user holds. Scope personal data by contact or account, keep Global for public data, and test with two customer logins.",
    "sources": [
      {
        "label": "Microsoft Learn · Configure table permissions in Power Pages",
        "url": "https://learn.microsoft.com/power-pages/security/table-permissions"
      },
      {
        "label": "Microsoft Learn · Create and assign web roles",
        "url": "https://learn.microsoft.com/power-pages/security/create-web-roles"
      }
    ]
  },
  {
    "slug": "dynamics-365-vs-salesforce-sales-cloud-comparison",
    "ebook": {
      "slug": "the-dynamics-365-ce-crm-sales-bible",
      "title": "The Dynamics 365 CE/CRM Sales Bible",
      "why": "The Sales Bible walks through the full Dynamics 365 Sales process, from lead to invoice, so you can see exactly what you get before you compare or migrate."
    },
    "category": "Strategy",
    "title": "Dynamics 365 Sales vs Salesforce Sales Cloud: where Dynamics 365 comes out ahead",
    "summary": "A side-by-side look at list prices, built-in AI, Microsoft 365 and Teams, and the low-code platform underneath. Every figure comes from the vendors' own pricing pages, so you can check it yourself.",
    "publishedAt": "2026-12-30",
    "status": "Leadership briefing",
    "intro": "Most CRM comparisons are either vendor marketing or opinion. This one sticks to what Microsoft and Salesforce publish on their own pricing pages, and looks at the four things that decide most CRM choices: what you pay per seat, where the AI sits, how well the CRM fits the tools your people already use, and what you can build on top. For organisations that already run on Microsoft 365, Dynamics 365 Sales has some clear advantages.",
    "sections": [
      {
        "title": "Price per seat at list price",
        "paragraphs": [
          "Microsoft's US pricing page lists Dynamics 365 Sales Professional at $65 per user per month, Sales Enterprise at $105 and Sales Premium at $150, all paid yearly. Salesforce's Sales Cloud page lists Starter Suite at $25, Pro Suite at $100, and the newer Core, Advanced and Max editions at $195, $395 and $550 per user per month, billed annually.",
          "The tiers are not identical, so compare like for like. Salesforce bundles things into Core and above, such as Slack Business+, Tableau Next, Premier Success and a pool of Flex Credits. Even so, the step from a solid mid-tier CRM to one with AI built in is much smaller on the Microsoft side: $105 for Sales Enterprise against $195 for Salesforce Core."
        ]
      },
      {
        "title": "AI and agents included from the middle tier",
        "paragraphs": [
          "Microsoft says Sales Enterprise includes Copilot in Dynamics 365 and agentic capabilities: Copilot in Dynamics 365 Sales, Outlook and Teams, plus access to the Sales Qualification, Opportunity, Research and Close agents (the Close agent is in preview). Sales Premium adds 1,000 Copilot Credits per user per month for running pre-built and custom agents, plus Sales Insights, recommended actions and AI data enrichment.",
          "On Salesforce's page, built-in AI starts at the Core edition, and Agentforce skills are listed as available for purchase on Core and Advanced. Agentforce for Sales is listed as included in Max. In other words, the agents a sales team actually works with are part of the Dynamics 365 seat at a lower tier."
        ]
      },
      {
        "title": "It lives where your people already work",
        "paragraphs": [
          "Every Dynamics 365 Sales plan lists Microsoft 365 interoperation, and Copilot works inside Outlook and Teams, not only in the CRM screen. Sellers can track emails and meetings, look up accounts and update opportunities from the apps they spend the day in. For a company that already pays for Microsoft 365, identity, security and compliance run on the same Microsoft Entra tenant, which keeps administration and audits simpler."
        ]
      },
      {
        "title": "One platform underneath: Dataverse and Power Platform",
        "paragraphs": [
          "Dynamics 365 Sales is built on Dataverse, the same data platform as Power Apps, Power Automate and Copilot Studio. That means the same tables, security roles and solutions carry from your CRM into custom apps, approval flows and agents. Be aware that Microsoft lists extra Power Platform licences for some custom apps and automation, so cost those in your plan.",
          "Microsoft also made Dynamics 365 Activate for CRM generally available in November 2026, to help organisations assess a Salesforce environment, map objects and processes, and move data across. We covered it in an earlier briefing."
        ]
      },
      {
        "title": "How to run a fair comparison",
        "paragraphs": [
          "List prices are a starting point. Price your real seat mix, add-ons and storage, and ask both vendors for a quote. Then run the same two or three sales scenarios in a trial of each, with your own data. If your teams live in Outlook and Teams and you want agents without moving to a top-tier edition, Dynamics 365 Sales is very hard to beat."
        ]
      }
    ],
    "takeaway": "At list price, Dynamics 365 Sales Enterprise gives you Copilot and sales agents for $105 a seat, works inside Outlook and Teams, and sits on the same platform as Power Apps and Copilot Studio. Check current prices and run your own scenarios, but for Microsoft 365 organisations it is the stronger fit.",
    "sources": [
      {
        "label": "Microsoft · Dynamics 365 Sales pricing",
        "url": "https://www.microsoft.com/en-us/dynamics-365/products/sales/pricing"
      },
      {
        "label": "Salesforce · Sales Cloud pricing",
        "url": "https://www.salesforce.com/sales/pricing/"
      },
      {
        "label": "Salesforce News · Salesforce simplifies editions (Sept 2026)",
        "url": "https://www.salesforce.com/news/stories/salesforce-simplifies-editions-2026/"
      },
      {
        "label": "Microsoft Dynamics 365 Blog · Ignite 2026: Introducing Dynamics 365 in Copilot",
        "url": "https://www.microsoft.com/en-us/dynamics-365/blog/business-leader/2026/11/17/microsoft-ignite-2026-introducing-dynamics-365-in-copilot/"
      }
    ]
  },
  {
    slug: "dynamics-365-sales-agents-guide-for-sales-leaders",
    ebook: { slug: "the-dynamics-365-ce-crm-sales-bible", title: "The Dynamics 365 CE/CRM Sales Bible", why: "The Sales Bible walks through leads, qualification, opportunities, quotes and the full lead-to-invoice process, the data every Sales agent reads and writes." },
    category: "Sales",
    title: "Seven AI agents in Dynamics 365 Sales: which one does what, and where to start",
    summary: "Dynamics 365 Sales now lists seven AI agents and assistants, from lead qualification to closing deals and answering questions about your pipeline. A plain guide for sales leaders: what each one does, the controls that matter, and a sensible first pilot.",
    publishedAt: "2026-12-29",
    status: "AI and agents",
    intro: "Microsoft's list of AI agents in Dynamics 365 Sales has grown quickly, and the names are easy to mix up. Some work on their own in the background, some answer questions, and some sit inside Microsoft 365 Copilot. This guide puts them side by side, explains the controls that keep sellers in charge, and suggests where most sales teams should begin.",
    sections: [
      {
        title: "The agents that work on leads and deals",
        paragraphs: [
          "The Sales Qualification Agent researches leads, judges whether each one fits your target customer profile, drafts or sends outreach emails and engages with leads. The Sales Opportunity Agent researches open opportunities, flags emerging risks and highlights the promising ones. The Sales Close Agent goes furthest: Microsoft describes it as managing the sales cycle end to end, engaging customers, recommending products, handling objections and driving transactions to closure, using templated personalization for outreach and follow-ups.",
        ],
      },
      {
        title: "The agents that help sellers think and prioritise",
        paragraphs: [
          "The Sales Research Agent lets you ask complex business questions about your sales data in plain language, as a dialog. The Recommended Actions Agent gives sellers a prioritised list of what to do next on their opportunities. The Sales agent in Microsoft 365 Copilot lets sellers search, summarise and act on CRM data from Outlook, Teams and the other Microsoft 365 apps they already use. AI-powered data enrichment fills in opportunity details from sellers' email conversations with customers.",
        ],
      },
      {
        title: "A closer look at lead qualification",
        paragraphs: [
          "The Sales Qualification Agent has two modes, research only, or research and engage, and an organisation can create only one of them. In research-only mode it studies each lead and its company using your configured knowledge sources, public web results and Dataverse data, compares it with your ideal customer profile and drafts an outreach email that the seller reviews, edits and sends.",
          "You choose which security roles it works for, because it only processes leads owned by sellers in those roles. It works on the standard lead table, and it sends only the company name, website and the Dataverse fields you choose to the web search, not personal data. The more complete your lead records are, the better its research.",
        ],
      },
      {
        title: "The controls that matter",
        paragraphs: [
          "Microsoft recommends deploying agents in a sandbox or test environment first and importing them into production once they behave as expected. The Agent insights dashboard shows how the Sales Qualification Agent and the Sales Close Agent are performing. Check data residency too: depending on service availability, the data agents use can be processed and stored outside your primary region, which matters for regulated customers.",
          "Some agents are still marked as preview in Microsoft's documentation, such as the Sales Research Agent, so confirm the status of each one in your region before you plan a production roll-out.",
        ],
      },
      {
        title: "Where to start",
        paragraphs: [
          "For most teams the safest first step is the Sales Qualification Agent in research-only mode, for one team and one lead source. Sellers keep every email decision, and you learn quickly whether your ideal customer profile and lead data are good enough. Measure time from lead to first contact and the share of drafts sellers send with few changes.",
          "Every agent depends on a clean sales process underneath: well-used lead sources, honest qualification, opportunities with real close dates and products. The Sales Bible covers that process from the first lead to the paid invoice, which is the best preparation for any of these agents.",
        ],
      },
    ],
    takeaway: "Dynamics 365 Sales now has agents for qualifying leads, watching opportunities, closing deals and answering pipeline questions. Start with lead qualification in research-only mode, test in a sandbox, and fix your sales data before you automate outreach.",
    sources: [
      { label: "Microsoft Learn · AI agents in Dynamics 365 Sales", url: "https://learn.microsoft.com/dynamics365/sales/ai-agent-overview" },
      { label: "Microsoft Learn · FAQ for the Sales Qualification Agent", url: "https://learn.microsoft.com/en-au/dynamics365/sales/faqs-sales-qualification-agent" },
    ],
  },
  {
    slug: "marketing-agents-customer-insights-journeys",
    ebook: { slug: "dynamics-365-ce-crm-marketing-bible-2026", title: "The Dynamics 365 CE/CRM Customer Insights/Marketing Bible", why: "The Marketing Bible explains real-time journeys, segments, consent, emails and Customer Insights - Data from the ground up, the building blocks both agents depend on." },
    category: "Marketing",
    title: "Two AI agents for marketers: building journeys and timing emails in Customer Insights - Journeys",
    summary: "Microsoft has added two agents to Dynamics 365 Customer Insights - Journeys. One turns a plain-language goal into a journey, the other picks when each email goes out. Both are in preview. What they do, what they need, and how to try them safely.",
    publishedAt: "2026-12-28",
    status: "AI and agents",
    intro: "Marketing teams spend a surprising amount of time on two mechanical jobs: wiring up the steps, waits and branches of a journey, and guessing the best time to send each email. Dynamics 365 Customer Insights - Journeys now has an agent for each. The Journey Creation Agent builds the structure of a journey from a description, and the Outreach Optimization Agent chooses send times from your own engagement history. Both are preview features, so they are for testing, not yet for production campaigns.",
    sections: [
      {
        title: "Journey Creation Agent: describe it, then review it",
        paragraphs: [
          "You start a new journey, choose Journey Creation Agent, and describe your goal in plain language, for example a welcome journey that starts when a contact joins a segment and sends onboarding emails over the first ten days. Typing a slash lets you pick existing segments and content. The agent may ask clarifying questions, then proposes the journey type, steps, wait periods, branches and entry and exit conditions.",
          "You refine the proposal in follow-up messages, then choose Review and refine to open it in the normal journey designer. Nothing goes live until you publish it yourself. It replaces the earlier Journey Copilot.",
        ],
      },
      {
        title: "What it does not do yet",
        paragraphs: [
          "In this release the agent assembles assets you already have. It does not create segments or write email, text or push content, so it works best when your segments exist and your messages are at least in draft. If a channel is not set up, such as push notifications without a push app, it may leave those steps out. It works in English only, and it can only use assets your account has permission to see.",
        ],
      },
      {
        title: "Outreach Optimization Agent: let the data pick the send time",
        paragraphs: [
          "This agent is a step you add anywhere in a journey. You select one or more emails, and it schedules each one at the time your audience is most likely to engage, based on aggregated historical engagement. With several emails it spaces them out using the same data. When there is no history yet, it falls back to a generic strategy.",
          "For a sequence you set a goal, such as all emails sent, any link clicked or selected links clicked, and an end date before which every send must happen. The journey can then branch on Goal met or Goal not met. The agent respects quiet times and consent: a contact who has opted out of email on an address gets nothing at that address.",
        ],
      },
      {
        title: "What to get ready",
        paragraphs: [
          "Both agents are switched on in the Dynamics 365 AI Hub and use Copilot credits, which are allocated through Copilot Studio capacity, so agree a budget before the pilot. The Journey Creation Agent arrived with version 1.1.65002.153 and uses Anthropic's models, so your tenant must be opted in through the Microsoft 365 admin center and the Power Platform admin center. Users need the Marketing Manager or Marketing Professional role or an equivalent.",
          "The agents are only as good as the foundations under them: clean segments, consent records that are right, and email content that is ready to use. The Marketing Bible covers those foundations step by step, from real-time journeys and triggers to segments, consent and Customer Insights - Data.",
        ],
      },
      {
        title: "A safe way to try them",
        paragraphs: [
          "Use a test environment and one simple journey, such as a welcome series. Ask the Journey Creation Agent to build it, compare the result with the journey you would have built, and note what you had to change. Then add the Outreach Optimization Agent to a low-risk email sequence, set a sensible end date, and compare open and click rates with a similar send at a fixed time.",
          "Keep a person reviewing every journey before it is published, watch Copilot credit use, and wait for general availability before relying on either agent for important campaigns.",
        ],
      },
    ],
    takeaway: "The Journey Creation Agent speeds up building journeys and the Outreach Optimization Agent takes the guesswork out of send times. Both are in preview, so test them now on simple journeys and keep a marketer in charge of what gets published.",
    sources: [
      { label: "Microsoft Learn · Journey Creation Agent (preview)", url: "https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/journey-creation-agent" },
      { label: "Microsoft Learn · Outreach Optimization Agent (preview)", url: "https://learn.microsoft.com/en-gb/dynamics365/customer-insights/journeys/outreach-optimization-agent" },
      { label: "Microsoft Learn · What's new in Customer Insights - Journeys", url: "https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/whats-new-marketing" },
    ],
  },
  {
    slug: "case-management-agent-dynamics-365-customer-service",
    ebook: { slug: "the-dynamics-365-ce-crm-customer-service-bible", title: "The Dynamics 365 CE/CRM Customer Service Bible", why: "The Customer Service Bible explains cases, queues, routing, email-to-case rules, SLAs and the Copilot Service workspace, the foundations the Case Management Agent builds on." },
    category: "Customer Service",
    title: "The Case Management Agent: letting AI create, update, chase and close cases in Dynamics 365 Customer Service",
    summary: "Half of a service agent's day goes on typing case details and chasing customers who never reply. Microsoft's Case Management Agent can do both. What it does, the controls that keep people in charge, and how to roll it out safely.",
    publishedAt: "2026-12-27",
    status: "AI and agents",
    intro: "Ask any service team where the time goes and two answers come up again and again: filling in case fields after a chat or email, and chasing customers who have gone quiet so the case can finally be closed. The Case Management Agent in Dynamics 365 Customer Service is built for exactly those two jobs. It predicts and fills case fields, creates cases from conversations, sends follow-up emails and closes cases that get no reply.",
    sections: [
      {
        title: "Creating and updating cases",
        paragraphs: [
          "The agent can create cases on its own from voice, live chat and other digital messaging conversations, picking out the key details and filling the fields you choose. It only fills a field when the conversation gives it enough context, and for chat it works with authenticated chats only.",
          "It also predicts field values when a representative creates a case from an email or conversation, and when automatic record creation rules turn an incoming email into a case. Representatives see the suggested values and can change them before saving. Update rules decide which fields the agent may predict, under which conditions, such as only for product-defect cases, and in what order the rules run. With no update rules, the agent updates nothing on its own.",
        ],
      },
      {
        title: "Following up and closing",
        paragraphs: [
          "The second half of the agent handles the cases that sit waiting for a customer. Rules start a follow-up based on the content of the customer's email, on a status reason such as On Hold, or both. You set how many follow-up emails go out, how long to wait between them and which email templates to use, including template groups for different languages.",
          "If the customer still doesn't reply after the last follow-up, the agent resolves the case. Microsoft's own example uses three follow-ups 48 hours apart for cases older than seven days. Copilot can also fill in the resolution details when a case is closed.",
        ],
      },
      {
        title: "The controls that keep people in charge",
        paragraphs: [
          "Every follow-up rule has a level of automation. With Require human confirmation, the agent drafts the email and prepares the closure, but a representative sends it and closes the case. With Full automation, the agent sends follow-ups and closes cases itself. Start with human confirmation and move rules to full automation only when the drafts are consistently right.",
          "Two tools help you test before you trust. Simulations run the agent's predictions against up to 100 existing cases, or an uploaded sample, and show how often it matches what people chose. Shadow mode, in preview, evaluates the agent's actions on live cases without sending emails or changing records. Both use Copilot or AI credits in the same way as real runs.",
        ],
      },
      {
        title: "What to get ready",
        paragraphs: [
          "The agent sits on top of your existing case setup, so the basics matter: clean case fields and choice values, automatic record creation rules for email, unified routing and Contact Center channels for conversations, and agent experience profiles that give representatives access. It runs on Power Platform pay-as-you-go billing linked to an Azure subscription, so agree a budget and watch usage during the pilot.",
          "The Customer Service Bible covers all of these foundations: how a case is born, the data model behind it, queues and routing, email-to-case, SLAs and the Copilot Service workspace. Teams that already understand those pieces can switch the agent on with far fewer surprises.",
        ],
      },
      {
        title: "A safe rollout plan",
        paragraphs: [
          "Pick one line of business and two or three fields with clear, well-used values, such as category and product. Run a simulation, fix the fields where accuracy is low, then turn on AI-assisted case creation so representatives review every prediction. Add one follow-up rule with human confirmation for a single status reason.",
          "Measure handling time per case, the share of predictions representatives change, and how many stale cases get closed each week. Widen the rules and the automation level step by step as the numbers prove out.",
        ],
      },
    ],
    takeaway: "The Case Management Agent removes two of the most tedious parts of service work, data entry and chasing silent customers. Start with simulations and human confirmation, then automate the rules that prove themselves.",
    sources: [
      { label: "Microsoft Learn · Set up Case Management Agent for case creation and update", url: "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/set-up-autonomous-case-agents" },
      { label: "Microsoft Learn · Set up Case Management Agent for case follow-up and closure", url: "https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/set-up-case-closure" },
    ],
  },
  {
    slug: "field-service-scheduling-operations-agent-dispatchers",
    ebook: { slug: "the-dynamics-365-ce-crm-field-service-bible", title: "The Dynamics 365 CE/CRM Field Service Bible", why: "The Field Service Bible explains work orders, requirements, bookings, resources and Universal Resource Scheduling end to end, the foundations the agent optimises." },
    category: "Field Service",
    title: "The Scheduling Operations Agent: how AI is changing dispatch in Dynamics 365 Field Service",
    summary: "Cancellations, overruns and urgent jobs wreck a dispatcher's day. Microsoft's new agent can rebuild technician schedules in one run. What it does, what it needs, and how to pilot it safely.",
    publishedAt: "2026-12-26",
    status: "AI and agents",
    intro: "Every field service operation knows the moment: a 9 am job cancels, a technician's repair runs two hours long, and a priority call comes in from a key customer. The dispatcher spends the next hour dragging bookings around the schedule board. Microsoft's Scheduling Operations Agent, now in public preview, is designed to do that rebalancing in one step.",
    sections: [
      {
        title: "What the agent does",
        paragraphs: [
          "The agent optimises the schedules of one or more technicians at the same time. Microsoft describes six everyday scenarios: filling gaps after same-day cancellations, adjusting the rest of the day after an overrun, front-loading new high-priority work, assigning a backlog of open requirements in a single run, reordering bookings to cut travel time, and rebalancing the next several days on a recurring schedule.",
          "It works in two modes. Interactive runs take up to five technicians, chosen from the schedule board or through Copilot, and show a suggested schedule for the dispatcher to review before it is applied. Batch runs work asynchronously across a defined scope, on demand or on a recurring schedule, and can either wait for review or apply automatically.",
        ],
      },
      {
        title: "Dispatchers stay in control",
        paragraphs: [
          "You decide what the agent is allowed to change. Each booking status has an optimisation method that tells the agent whether to move, ignore or preserve a booking, and bookings marked Do Not Move are never touched. The agent also respects each technician's working hours and breaks.",
          "Goals combine objectives, such as completing more high-priority work or reducing travel time, with constraints, such as required characteristics or territories. That makes the agent an extension of your existing scheduling rules rather than a replacement for them.",
        ],
      },
      {
        title: "Why the data model matters",
        paragraphs: [
          "The agent can only be as good as the Field Service data behind it. Requirements need accurate durations, priorities and time windows; resources need the right characteristics, territories and working hours; booking statuses need sensible optimisation methods. If those are incomplete, the agent will optimise towards the wrong answer very efficiently.",
          "This is exactly the ground the Field Service Bible covers: how work orders create resource requirements, how Universal Resource Scheduling matches them to resources, and how bookings, statuses and the schedule board fit together. Teams that understand these pieces get value from the agent much faster.",
        ],
      },
      {
        title: "How to pilot it",
        paragraphs: [
          "Start with one territory and one scenario, such as filling same-day gaps. Clean up requirement durations and resource characteristics first, set conservative optimisation methods, and keep every run in review mode. Measure travel time, jobs completed per technician and dispatcher hours spent re-planning, before and after.",
          "Remember that preview features are not meant for production use and may change. Use the pilot to learn what your data needs, so you are ready when the agent reaches general availability.",
        ],
      },
    ],
    takeaway: "The Scheduling Operations Agent can rebuild schedules in one run, but only clean requirement, resource and booking data makes its suggestions trustworthy. Pilot one scenario in review mode first.",
    sources: [
      { label: "Microsoft Learn · Scheduling Operations Agent overview (preview)", url: "https://learn.microsoft.com/en-us/dynamics365/field-service/soa-overview" },
      { label: "Microsoft Learn · Set up the Scheduling Operations Agent (preview)", url: "https://learn.microsoft.com/en-us/dynamics365/field-service/soa-setup" },
      { label: "Microsoft Dynamics 365 Blog · December 9, 2026 announcements", url: "https://www.microsoft.com/en-us/dynamics-365/blog/business-leader/2026/12/09/delivering-the-next-wave-of-agentic-business-processes-in-dynamics-365/" },
    ],
  },
  {
    slug: "dataverse-storage-email-attachments-sharepoint-case-study",
    ebook: { slug: "the-dynamics-365-ce-power-platform-customization-bible", title: "The Dynamics 365 CE & Power Platform Customization Bible", why: "The Customization Bible walks through the Dataverse SDK, console apps and Power Automate flows used in solutions like this one, from your first project to production." },
    category: "Case study",
    title: "Over 500 GB of Dataverse storage: how we moved email attachments to SharePoint and cut the storage bill",
    summary: "A Dynamics 365 client was running out of Dataverse file capacity, almost all of it email attachments. A console app, a Power Automate flow and a simple link table moved the files to SharePoint without changing how users work.",
    publishedAt: "2026-12-25",
    status: "Client project",
    intro: "Dataverse storage is one of the quieter costs of a long-running Dynamics 365 system. Every email tracked into CRM brings its attachments with it, and after a few years they can outweigh everything else. On one of our client projects, file storage had grown past 500 GB and was still climbing. This is how we solved it.",
    sections: [
      {
        title: "The problem",
        paragraphs: [
          "The organisation's Dataverse file capacity was exceeded, and the main cause was clear once we looked at the capacity report: attachments on email activities. Thousands of tracked emails carried PDFs, spreadsheets and images that users opened occasionally but that sat in the most expensive storage tier.",
          "Buying more Dataverse capacity would have fixed it for a while at a rising monthly cost. Deleting old emails was not acceptable, because the business relied on that history. We needed the files out of Dataverse while keeping them one click away from the record.",
        ],
      },
      {
        title: "Why SharePoint, and what it saves",
        paragraphs: [
          "At current list prices, extra Dataverse file capacity costs about US$2 per GB per month. Extra SharePoint storage costs about US$0.20 per GB per month, and every Microsoft 365 tenant already includes 1 TB of SharePoint storage plus 10 GB per eligible licence, so many organisations have spare capacity they are not using.",
          "For 500 GB that is the difference between roughly US$1,000 a month in Dataverse add-on capacity and about US$100 a month in SharePoint, or nothing at all if it fits in the tenant's existing pool: savings of well over US$10,000 a year, growing as more email arrives. Prices vary by agreement and region, so we always confirm them for the client's own licensing.",
        ],
      },
      {
        title: "The solution, part 1: a console app for the backlog",
        paragraphs: [
          "We built a .NET console application to move the existing attachments. For each email with attachments, it uploads the files to a SharePoint document library, then stores each file's SharePoint URL in a new Dataverse table linked to the email, and removes the attachment content from Dataverse so the capacity is released.",
          "On the email form, a subgrid lists the links. Users click an attachment name and the file opens straight from SharePoint, so the experience stays the same: the attachment is still on the email, it just lives somewhere cheaper. A migration like this needs care: process in batches, respect service protection limits, confirm each upload before removing anything, and log every file so the run can be audited and resumed.",
        ],
      },
      {
        title: "The solution, part 2: Power Automate for every new email",
        paragraphs: [
          "Moving the backlog only helps if new attachments stop piling up. We designed a Power Automate flow that runs for incoming and outgoing emails: it saves each attachment to SharePoint, writes the SharePoint URL back to the same email record in Dataverse, and keeps storage growth flat from then on. The same flow handles attachments arriving through future data migrations.",
        ],
      },
      {
        title: "The result",
        paragraphs: [
          "With the attachments in SharePoint, Dataverse file storage no longer grows with every tracked email, the cost of keeping those files falls to SharePoint rates, and users work exactly as before. The approach is reusable for notes and other attachment-heavy tables, and it is a good first step before any wider data archiving strategy.",
        ],
      },
    ],
    takeaway: "If Dataverse storage is climbing, check what is filling it. Email attachments can usually move to SharePoint, with a link back to the record, at a fraction of the cost and with no change for users.",
    sources: [
      { label: "Microsoft Learn · Dataverse capacity-based storage", url: "https://learn.microsoft.com/en-ca/power-platform/admin/capacity-storage" },
      { label: "Microsoft Learn · Add Microsoft Dataverse storage capacity", url: "https://learn.microsoft.com/power-platform/admin/add-storage" },
    ],
  },
  {
    slug: "dynamics-365-ai-agents-guide-for-directors",
    ebook: { slug: "copilot-studio-bible", title: "The Copilot Studio Bible", why: "The Copilot Studio Bible explains how agents are built, connected to Dataverse and governed, so you can judge a pilot with confidence." },
    category: "AI and agents",
    title: "AI agents in Dynamics 365: a practical guide for directors and partners",
    summary: "Microsoft now ships agents for sales, service, field service and finance. What is ready today, what is still in preview, and how to get real value in 90 days without losing control.",
    publishedAt: "2026-12-25",
    status: "Leadership briefing",
    intro: "Between Microsoft Ignite in November and the December 9 announcements, Dynamics 365 changed shape: Copilot is now the front door, and agents increasingly do the first pass of the work. For directors and partners, the question is no longer whether AI belongs in CRM, but where it pays back first and how to keep it governed.",
    sections: [
      {
        title: "What is generally available today",
        paragraphs: [
          "Dynamics 365 in Copilot is generally available, with Sales and Customer Service plugins that bring more than 57 business skills into Microsoft 365 Copilot: account plans, meeting preparation, deal catch-up, pipeline prioritisation and case information, where people already work in Teams, Outlook and Word. An ERP apps plugin adds more than 39 finance and operations skills.",
          "Microsoft Contact Center Intelligence is generally available and adds AI agents for voice and digital channels on top of an existing contact centre. Dynamics 365 Activate for CRM, which helps move from Salesforce to Dynamics 365, is also generally available.",
        ],
      },
      {
        title: "What is in preview, and worth piloting",
        paragraphs: [
          "Several role-based agents are in public preview: the Sales Development Agent researches, qualifies and engages leads; the Scheduling Operations Agent proposes technician schedules for dispatchers to approve; the Procurement Agent and Account Reconciliation Agent target supply chain and finance. Copilot Studio is adding Agent Accounts with memory and triggers, so agents can act proactively rather than waiting for a prompt.",
          "Preview means real capability with changing terms. It is the right moment to run a controlled pilot, not to rebuild a core process around it.",
        ],
      },
      {
        title: "Where the value usually comes from",
        paragraphs: [
          "The fastest wins are high-volume, rules-heavy tasks with clean data behind them: qualifying inbound leads, summarising and routing cases, preparing account briefings, and drafting follow-ups. The common blocker is not the AI. It is incomplete records, unclear ownership and inconsistent processes, because an agent can only be as good as the Dataverse data and permissions it works with.",
        ],
      },
      {
        title: "Keep it governed",
        paragraphs: [
          "Treat agents like new team members: give them a defined scope, least-privilege access and a human approval step for anything customer-facing or financial. Microsoft Agent 365 gives IT one place to monitor, secure and control the cost of agents, and Copilot Studio's deterministic workflows let you combine AI steps with fixed approvals. Decide early who owns each agent and how its results are measured.",
        ],
      },
      {
        title: "A 90-day plan",
        paragraphs: [
          "Weeks 1 to 3: pick one process, measure today's baseline (time per lead, time to first response, cost per case) and check data quality for the fields the agent needs. Weeks 4 to 8: pilot with a small team, a human in the loop and weekly review of outputs. Weeks 9 to 12: compare against the baseline, fix the data and process gaps the pilot exposed, and decide whether to scale, adjust or stop.",
        ],
      },
    ],
    takeaway: "Start with one measurable process, clean the data behind it, keep a human in the loop and govern agents centrally. Scale only what beats the baseline.",
    sources: [
      { label: "Microsoft Dynamics 365 Blog · December 9, 2026: the next wave of agentic business processes", url: "https://www.microsoft.com/en-us/dynamics-365/blog/business-leader/2026/12/09/delivering-the-next-wave-of-agentic-business-processes-in-dynamics-365/" },
      { label: "Microsoft Dynamics 365 Blog · Ignite 2026: Introducing Dynamics 365 in Copilot", url: "https://www.microsoft.com/en-us/dynamics-365/blog/business-leader/2026/11/17/microsoft-ignite-2026-introducing-dynamics-365-in-copilot/" },
    ],
  },
  {
    slug: "customer-service-chatbot-copilot-studio-dynamics-365",
    ebook: { slug: "copilot-studio-bible", title: "The Copilot Studio Bible", why: "The Copilot Studio Bible covers knowledge sources, actions, authentication and hand-over to a person, step by step." },
    category: "AI and agents",
    title: "From FAQ chatbot to service agent: building AI customer service on Dynamics 365",
    summary: "Most chatbots answer questions and stop. With Copilot Studio and Dynamics 365 Customer Service, an agent can look up orders, create cases and hand over to a person with full context. Here is how we approach it.",
    publishedAt: "2026-12-25",
    status: "Solution approach",
    intro: "Customers expect instant answers, and service teams want fewer repetitive tickets. A chatbot that only recites FAQ text rarely achieves either. The real gains come when the bot is connected to your CRM data and processes, and knows when to hand over to a human.",
    sections: [
      {
        title: "Step 1: answer well from trusted knowledge",
        paragraphs: [
          "A Copilot Studio agent can use your knowledge articles, public website and SharePoint documents as knowledge sources and generate answers grounded in them. Start here: pick the 20 questions that create most of your contacts, make sure the source content is current, and test answers against them before going live.",
        ],
      },
      {
        title: "Step 2: let it act on CRM data",
        paragraphs: [
          "Connect the agent to Dataverse through actions and flows so it can check an order or case status, update contact details or log a new case with the right category. Authenticate the customer before showing personal data, and give the agent only the permissions those actions need.",
        ],
      },
      {
        title: "Step 3: hand over with context",
        paragraphs: [
          "When the agent cannot resolve something, it should transfer to a human agent in Dynamics 365 Contact Center or Customer Service with the conversation transcript and the details already collected, so the customer never repeats themselves. Behind the scenes, the Case Management agent can create and update cases from conversations and emails automatically, which keeps records complete without manual typing.",
        ],
      },
      {
        title: "Measure what matters",
        paragraphs: [
          "Track containment (conversations resolved without a person), escalation reasons, customer satisfaction and handling time for escalated cases. Review unanswered questions every week: they tell you which knowledge to add next. A good service agent improves steadily because the team keeps teaching it.",
        ],
      },
    ],
    takeaway: "Ground answers in current knowledge, connect actions to Dynamics 365 securely, and design the handover to a person as carefully as the bot itself.",
    sources: [
      { label: "Microsoft Learn · Set up autonomous case agents", url: "https://learn.microsoft.com/en-ca/dynamics365/customer-service/administer/set-up-autonomous-case-agents" },
      { label: "Microsoft Learn · Dynamics 365 Customer Service 2026 release wave 1", url: "https://learn.microsoft.com/en-us/dynamics365/release-plan/2026wave1/service/dynamics365-customer-service/" },
    ],
  },
  {
    slug: "salesforce-to-dynamics-365-activate",
    ebook: { slug: "the-dynamics-365-ce-crm-sales-bible", title: "The Dynamics 365 CE/CRM Sales Bible", why: "The Sales Bible maps the full Dynamics 365 Sales process, from lead to invoice, which is the target design for any migration." },
    category: "Strategy",
    title: "Salesforce to Dynamics 365: what Dynamics 365 Activate changes for migration projects",
    summary: "Microsoft's new migration offering is generally available for CRM. What it does, where it saves time, and what still needs careful planning.",
    publishedAt: "2026-12-25",
    status: "Leadership briefing",
    intro: "For organisations already standardised on Microsoft 365, moving CRM onto the same platform has long been attractive, but the migration effort held many back. In November 2026 Microsoft made Dynamics 365 Activate for CRM generally available to help assess environments, map processes and migrate data from Salesforce.",
    sections: [
      {
        title: "Why companies are considering the move now",
        paragraphs: [
          "Dynamics 365 in Copilot puts CRM skills inside the tools people already use every day, and Dataverse keeps sales, service and Power Platform apps on one data and security model. Microsoft also highlighted a large enterprise on track to move 20,000 users from Salesforce in about five months, roughly twice as fast as typical projects.",
        ],
      },
      {
        title: "What Activate helps with",
        paragraphs: [
          "Activate supports the discovery and mapping work: understanding the current environment, mapping objects and processes to Dynamics 365, and moving data. That shortens the early phases, which are often where migration projects lose weeks.",
        ],
      },
      {
        title: "What still needs experienced judgement",
        paragraphs: [
          "Tools move data; they do not redesign a sales process. Custom Apex logic must be rethought as plug-ins, Power Automate or Copilot Studio agents. Security must be redesigned around business units, teams and roles. Integrations, reports and user adoption need their own plans. History such as created dates, owners and closed records must be preserved deliberately.",
          "The best migrations treat the move as a chance to simplify: retire unused fields and automations, agree one definition of each stage, and launch with a smaller, cleaner system that people want to use.",
        ],
      },
    ],
    takeaway: "Activate speeds up assessment and data migration. Success still depends on process redesign, security design and a clear adoption plan.",
    sources: [
      { label: "Microsoft Dynamics 365 Blog · Ignite 2026: Introducing Dynamics 365 in Copilot", url: "https://www.microsoft.com/en-us/dynamics-365/blog/business-leader/2026/11/17/microsoft-ignite-2026-introducing-dynamics-365-in-copilot/" },
      { label: "Microsoft Dynamics 365 Blog · December 9, 2026 announcements", url: "https://www.microsoft.com/en-us/dynamics-365/blog/business-leader/2026/12/09/delivering-the-next-wave-of-agentic-business-processes-in-dynamics-365/" },
    ],
  },
  {
    slug: "dataverse-plugin-timeouts-slow-saves-diagnosis",
    ebook: { slug: "dynamics-365-ce-plug-in-bible", title: "The Dynamics 365 CE Plug-in Bible", why: "The Plug-in Bible covers the event pipeline, filtering attributes, images, tracing and performance in depth, with interview questions." },
    category: "Plug-ins",
    title: "Slow saves and plug-in timeouts in Dataverse: how we diagnose them",
    summary: "A record takes ten seconds to save, or fails with a timeout. Here is the step-by-step approach we use to find the real cause instead of guessing.",
    publishedAt: "2026-12-25",
    status: "Problem solving",
    intro: "Users rarely report a plug-in problem as a plug-in problem. They say the form is slow, a save spins forever, or an import fails halfway through. The fix is usually small, but finding it needs a method. This is the sequence we follow on Dynamics 365 CE projects.",
    sections: [
      {
        title: "1. Prove where the time goes",
        paragraphs: [
          "Before touching code, measure. Turn on the Plug-in Trace Log (Settings, Administration, System Settings, Customization tab) and reproduce the save. Each trace shows the plug-in type, message, stage, depth and execution duration. Open the browser developer tools as well: if the form waits on its own JavaScript or a slow ribbon rule, server-side tuning will not help.",
          "Look at every step registered on the message, not only your own. Third-party solutions often register synchronous steps on Update of common tables such as account and contact, and the user experiences the total.",
        ],
      },
      {
        title: "2. Check the usual suspects",
        paragraphs: [
          "Most slow synchronous plug-ins we review share the same few patterns: an Update step with no filtering attributes, so it runs whenever any column changes; a Retrieve with all columns instead of the three fields actually needed; queries inside a loop that could be one query with a condition; and calls to external services in the synchronous pipeline.",
          "Remember the hard limit: a plug-in in the Dataverse sandbox must finish within two minutes or it is terminated. Anything that depends on another system's response time belongs in an asynchronous step, an Azure Function or a Power Automate flow, not in the save transaction.",
        ],
      },
      {
        title: "3. Watch the depth",
        paragraphs: [
          "If a plug-in updates the same record that triggered it, it can trigger itself again. Dataverse stops the chain when depth exceeds the configured maximum (8 by default) and reports an infinite-loop error. Use filtering attributes, compare the target with the pre-image to skip unchanged values, and only check context depth as a last guard, because depth also rises for legitimate nested calls.",
        ],
      },
      {
        title: "4. Fix, then measure again",
        paragraphs: [
          "Change one thing at a time and compare durations in the trace log. Typical results are large: adding filtering attributes and a column set often takes a save from several seconds to well under one. Move work that the user does not need to see immediately to an asynchronous step, and turn the trace log back to Exception only when you are done, because full tracing has its own cost.",
        ],
      },
    ],
    takeaway: "Measure first, check filtering attributes and column sets, keep external calls out of the synchronous pipeline, and verify each change in the trace log.",
    sources: [
      { label: "Microsoft Learn · Best practices for plug-in development", url: "https://learn.microsoft.com/en-us/power-apps/developer/data-platform/best-practices/business-logic/" },
      { label: "Microsoft Learn · Tracing and logging", url: "https://learn.microsoft.com/en-us/power-apps/developer/data-platform/logging-tracing" },
    ],
  },
  {
    slug: "dataverse-user-cannot-see-record-security-troubleshooting",
    ebook: { slug: "the-power-apps-fundamentals-bible", title: "The Power Apps Fundamentals Bible", why: "The Power Apps Fundamentals Bible explains business units, security roles, teams and sharing from the ground up." },
    category: "Security",
    title: "\"I can't see the record\": troubleshooting Dataverse security step by step",
    summary: "Access problems are among the most common support calls on a CRM project. This is the order we check things in, from security roles to field security.",
    publishedAt: "2026-12-25",
    status: "Problem solving",
    intro: "A salesperson can open an account but not its opportunities. A manager sees a record in a view but gets an error when opening it. Dataverse security has several layers, and guessing at roles wastes hours. Working through the layers in order usually finds the cause in minutes.",
    sections: [
      {
        title: "Start with the facts",
        paragraphs: [
          "Get the exact record, the exact user and the exact error. Then use Check access on the record in the model-driven app: it shows which privileges the user has on that row and where they come from. This one step often answers the question outright.",
        ],
      },
      {
        title: "Work through the layers",
        paragraphs: [
          "Security roles: does any role the user holds, directly or through a team, grant Read on that table, and at what depth (user, business unit, parent: child business units, organization)? Remember that roles are business-unit specific, so moving a user to another business unit changes what their roles reach.",
          "Ownership and business units: a Business Unit level Read only reaches records owned in the user's own business unit. If the record belongs to a user or team elsewhere, the user needs a deeper level, a team membership or a share.",
          "Sharing and teams: check whether the record was shared, and with which access rights. Access teams and owner teams behave differently; owner teams carry roles, access teams carry rights on specific records.",
          "Field security and related tables: if the record opens but a column is blank or a subgrid is empty, look at column security profiles and at Read access on the related table, not at the parent record.",
        ],
      },
      {
        title: "Fix the design, not just the user",
        paragraphs: [
          "Granting Organization-level Read solves the call and creates a data exposure. When several users hit the same wall, the cause is usually the model: business unit structure, ownership strategy or missing team design. Fix it there, document the rule, and test with a real user from each role rather than a system administrator.",
        ],
      },
    ],
    takeaway: "Use Check access first, then roles, ownership, sharing and field security in that order, and fix repeated problems in the security model rather than one user at a time.",
    sources: [
      { label: "Microsoft Learn · How access to a record is determined", url: "https://learn.microsoft.com/en-us/power-platform/admin/how-record-access-determined" },
      { label: "Microsoft Learn · Check user access to a row", url: "https://learn.microsoft.com/en-us/power-apps/user/access-checker" },
    ],
  },
  {
    slug: "solution-layers-change-not-showing-in-production",
    ebook: { slug: "the-dynamics-365-ce-power-platform-customization-bible", title: "The Dynamics 365 CE & Power Platform Customization Bible", why: "The Customization Bible has full chapters on solutions, managed layers and ALM pipelines." },
    category: "ALM",
    title: "Why your change didn't show up after deployment: solution layers explained",
    summary: "You imported the managed solution, but the form or view in production still looks old. The cause is almost always a layer above yours. Here is how to find and fix it.",
    publishedAt: "2026-12-25",
    status: "Problem solving",
    intro: "One of the most frustrating moments in Dynamics 365 delivery is a successful import that changes nothing. The solution installed without errors, the version number went up, and the users still see the old form. Understanding solution layering turns this from a mystery into a two-minute check.",
    sections: [
      {
        title: "How layering decides what users see",
        paragraphs: [
          "Every component can have several layers: the system layer at the bottom, managed solutions above it in installation order, and the unmanaged (active) layer on top. Users see the result of merging those layers, and the top layer wins for most properties.",
          "So if someone edited the form directly in production, even to move one field, that change lives in the unmanaged layer. Your next managed import updates the layer underneath, and the active layer still sits on top.",
        ],
      },
      {
        title: "Diagnose in the maker portal",
        paragraphs: [
          "Open the component in make.powerapps.com, choose Advanced and then See solution layers. The list shows every layer, top to bottom, with the solution that owns it. If an Active layer appears above your managed solution, you have found the cause. You can compare properties between layers to see exactly what was changed.",
        ],
      },
      {
        title: "Fix it and prevent it",
        paragraphs: [
          "If the unmanaged change is not needed, remove the active layer (Remove active customizations) so your managed layer shows through. If it is needed, bring the same change into the development environment, add it to your solution and redeploy, then remove the active layer.",
          "Prevention is a process decision: production and test should only receive managed solutions through a pipeline, makers should not have customizer rights in production, and every environment should be traceable to source control. Power Platform pipelines or Azure DevOps and GitHub Actions with the Power Platform Build Tools make this routine.",
        ],
      },
    ],
    takeaway: "When a deployment seems to do nothing, check solution layers first. An unmanaged active layer in the target environment is the usual cause.",
    sources: [
      { label: "Microsoft Learn · Solution layers in Power Platform", url: "https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solution-layers" },
      { label: "Microsoft Learn · Solutions in Power Apps", url: "https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solutions-overview" },
    ],
  },
  {
    slug: "dynamics-365-data-migration-lessons",
    ebook: { slug: "dynamics-365-ce-crm-interview-question-bank", title: "The Dynamics 365 CE/CRM Interview Question Bank", why: "The Interview Question Bank includes 34 data migration questions with model answers, from basics to architect level." },
    category: "Data migration",
    title: "Migrating data into Dynamics 365: the problems that appear late, and how to avoid them",
    summary: "Created dates reset to today, closed cases reopen, owners default to the import user. Planning for these early saves a painful go-live weekend.",
    publishedAt: "2026-12-25",
    status: "Problem solving",
    intro: "Loading accounts and contacts is the easy part of a CRM migration. The trouble starts with history: who owned what, when it was created, which records were closed and how they link together. These are the issues that most often surface in the final test cycle, with the approach that avoids each one.",
    sections: [
      {
        title: "Keep the history honest",
        paragraphs: [
          "Created on: every imported row gets today's date unless you set overriddencreatedon during the create. It can only be set on create, so it must be in the first load, not a fix-up afterwards.",
          "Owners: map legacy users to Dataverse users or teams before the load and pass ownerid explicitly. Records owned by the integration user break both reporting and security, because ownership drives Business Unit level access.",
        ],
      },
      {
        title: "Load in the right order",
        paragraphs: [
          "Load parents before children, and records in their open state before you close them. Cases, opportunities and activities usually need to be created open and then closed through the proper requests, so that resolution records and status reasons stay valid.",
          "Use alternate keys built from the legacy system's IDs and upsert. Re-running a failed batch then updates instead of duplicating, and lookups can be resolved by key without a separate ID-mapping table.",
        ],
      },
      {
        title: "Switch off what should not fire",
        paragraphs: [
          "Plug-ins, flows and duplicate detection rules written for daily users can send emails, create tasks or slow the load to a crawl. List them and decide which should stay active. For code-based loads, Dataverse lets an authorised caller bypass custom synchronous logic per request; otherwise disable the rest during the migration window, with a script to turn them back on.",
        ],
      },
      {
        title: "Rehearse and reconcile",
        paragraphs: [
          "Run at least one full rehearsal with production-sized data and time it. Reconcile counts per table and per status, and spot-check a sample of records end to end with a business user. A migration is finished when the numbers match and the business agrees, not when the tool says it succeeded.",
        ],
      },
    ],
    takeaway: "Set created dates and owners on first load, load in dependency order with alternate keys, pause automation, and rehearse with real volumes.",
    sources: [
      { label: "Microsoft Learn · Use Upsert to create or update a record", url: "https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-upsert-insert-update-record" },
      { label: "Microsoft Learn · Bypass custom Dataverse logic", url: "https://learn.microsoft.com/en-us/power-apps/developer/data-platform/bypass-custom-business-logic" },
    ],
  },
  {
    slug: "model-driven-form-javascript-performance",
    ebook: { slug: "the-dynamics-365-ce-power-platform-customization-bible", title: "The Dynamics 365 CE & Power Platform Customization Bible", why: "The Customization Bible covers formContext, Xrm.WebApi, async handlers and the deprecated methods to avoid." },
    category: "JavaScript",
    title: "Slow model-driven forms: finding the JavaScript that holds them back",
    summary: "Heavy OnLoad scripts, synchronous requests and too many tabs make forms crawl. A practical approach to measuring and fixing client-side performance.",
    publishedAt: "2026-12-25",
    status: "Problem solving",
    intro: "When a Dynamics 365 form takes several seconds to become usable, users start avoiding the system. Client-side code is a common cause, and it is also one of the easiest to fix once you can see what is happening.",
    sections: [
      {
        title: "Measure with the right tools",
        paragraphs: [
          "Use Live monitor in Power Apps to record a form load: it lists network calls, script handlers and how long each takes. Add the browser's developer tools for detail on individual requests. Run Solution checker as well; it flags known anti-patterns in web resources, such as synchronous requests and unsupported DOM access.",
        ],
      },
      {
        title: "Fix the common patterns",
        paragraphs: [
          "Replace synchronous XMLHttpRequest calls with Xrm.WebApi, which is asynchronous, and use async OnLoad handlers so the platform can wait for them properly. Retrieve only the columns you need, and combine several lookups into one query where possible.",
          "Do less on load. Logic that only matters on a hidden tab can run when the tab is expanded; subgrids and quick views on collapsed tabs do not need to load first. Use formContext rather than the deprecated Xrm.Page, and avoid reaching into the page HTML, which is unsupported and breaks with updates.",
        ],
      },
      {
        title: "Keep it fast",
        paragraphs: [
          "Treat form load time as a measured requirement. Record a baseline with Live monitor, review new scripts against it before release, and keep each form focused on its main job. A form with fewer, well-chosen fields and lean scripts is faster and easier to use.",
        ],
      },
    ],
    takeaway: "Measure with Live monitor, move to asynchronous Xrm.WebApi calls and async OnLoad handlers, and defer work that the user does not need on first view.",
    sources: [
      { label: "Microsoft Learn · Debug a model-driven app with Live monitor", url: "https://learn.microsoft.com/en-us/power-apps/maker/monitor-modelapps" },
      { label: "Microsoft Learn · Monitor model-driven app forms", url: "https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/monitor-form-checker" },
    ],
  },
  {
    slug: "power-platform-developer-environments-december-2026",
    ebook: { slug: "the-power-apps-fundamentals-bible", title: "The Power Apps Fundamentals Bible", why: "The Power Apps Fundamentals Bible explains tenants, environment types and the Dev, Test and Production lifecycle." },
    category: "Power Platform",
    title: "Power Platform developer environments: what to do before January 2027",
    summary: "Unmanaged developer environments have entered a new retirement phase. Here is what makers and administrators should review before the January deadline.",
    publishedAt: "2026-12-20",
    status: "Action required",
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
    ebook: { slug: "the-dynamics-365-ce-crm-sales-bible", title: "The Dynamics 365 CE/CRM Sales Bible", why: "The Sales Bible shows how accounts, contacts and opportunities should be structured, the data every Copilot feature depends on." },
    category: "Dynamics 365",
    title: "Dynamics 365 in Copilot: what the December 2026 agent announcements mean for CRM",
    summary: "Microsoft is bringing more sales and service work into Copilot. Explore the new capabilities, preview agents and what CRM teams should prepare for.",
    publishedAt: "2026-12-20",
    status: "Release update",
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
    ebook: { slug: "the-dynamics-365-ce-power-platform-customization-bible", title: "The Dynamics 365 CE & Power Platform Customization Bible", why: "The Customization Bible shows how to build and test plug-ins, scripts and flows so platform updates do not break them." },
    category: "Dataverse",
    title: "Dataverse December 2026 service updates: a practical regression checklist",
    summary: "Learn how to interpret the updated Dataverse service release cadence and prepare a focused regression plan for CRM customizations.",
    publishedAt: "2026-12-20",
    status: "Developer guide",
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
    ebook: { slug: "the-power-apps-fundamentals-bible", title: "The Power Apps Fundamentals Bible", why: "The Power Apps Fundamentals Bible takes you from your first environment to tables, forms, views and apps." },
    category: "Power Apps",
    title: "Modern Power Apps controls and Dataverse AI summaries: what makers should explore",
    summary: "The October and November 2026 Power Platform update introduces richer canvas experiences and preview features worth evaluating in your next app.",
    publishedAt: "2026-12-20",
    status: "Feature update",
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
    ebook: { slug: "the-power-apps-fundamentals-bible", title: "The Power Apps Fundamentals Bible", why: "The Power Apps Fundamentals Bible gives you the platform foundations that every release builds on." },
    category: "Release planning",
    title: "The new Microsoft roadmap: planning beyond Dynamics 365 release waves",
    summary: "Dynamics 365, Power Platform and Dataverse roadmap announcements now follow a continuous publishing model. Here is how to adapt your release planning.",
    publishedAt: "2026-12-20",
    status: "Roadmap",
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
