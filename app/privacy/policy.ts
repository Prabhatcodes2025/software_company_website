export const updated = "2026-12-30";
// Set only after the owner approves the effective date (YYYY-MM-DD).
export const effective: string | null = null;

export const sections = [
  {
    id: "scope", title: "Introduction and scope",
    text: [
      "This policy explains how LetsFygure handles personal information when you visit letsfygure.com, ask for a quote, discuss a project or introduce yourself for future work. For these activities, LetsFygure decides why and how your information is used.",
      "If you use a product we build or maintain for another organisation, that organisation’s privacy notice is the starting point. See the section on client project data below."
    ]
  },
  {
    id: "information", title: "Information we collect",
    text: [
      "Both enquiry forms ask for your full name, email address, company, country, service of interest and project requirements. The quote form also requires a phone or WhatsApp number. On the contact page you can add a budget and timeline.",
      "A saved enquiry includes a submission identifier, the form used, the time of submission, your privacy acknowledgement and the status of our email notification, including any delivery error.",
      "If you email a career introduction, we receive your sender details, message and any portfolio links or other material you include. Please leave out identity documents, financial details and confidential work."
    ]
  },
  {
    id: "collection", title: "How we collect information",
    text: [
      "You provide details directly through a form, email, call, WhatsApp message or optional live chat. Visiting a page also sends technical information such as your IP address, requested URL, browser headers and request time to the infrastructure serving the site.",
      "To limit repeated submissions, our enquiry service derives a keyed identifier from the forwarded IP address and counts attempts in server memory over a 15-minute window. The IP address is not a field in the enquiry record."
    ]
  },
  {
    id: "purposes", title: "How we use personal information",
    text: [
      "We use contact and project details to reply, assess feasibility, estimate cost and discuss next steps. We use career introductions to consider your experience and respond about relevant work. Technical information helps deliver the site, detect spam and investigate submission failures.",
      "Where the EU or UK GDPR applies, the basis depends on the purpose. Steps you request before entering a contract with us may cover preparing your quote. Our legitimate interests may cover responding to a company representative and protecting our forms, subject to your rights. We rely on your permission for optional chat storage and may need to keep or disclose records to meet a legal obligation."
    ]
  },
  {
    id: "enquiries", title: "Forms and project enquiries",
    text: [
      "Required fields and the privacy checkbox are needed to submit online. You can email us instead. The forms accept text only. Describe the problem in general terms and leave out passwords, card numbers, customer records and private access links.",
      "When the service is configured, it saves your enquiry before trying to notify our team by email. A failed notification can therefore leave a saved enquiry. Contact us if you are unsure whether your details reached us."
    ]
  },
  {
    id: "marketing", title: "Marketing and lead generation",
    text: [
      "An enquiry gives us a way to follow up about the work you describe. The checkbox covers that response. It does not subscribe you to a mailing list or authorise unrelated promotions. Any marketing that requires your consent needs a separate choice."
    ]
  },
  {
    id: "cookies", title: "Cookies and browser storage",
    text: [
      "Live chat is optional. Choosing “Allow chat” loads tawk.to, which uses cookies and browser storage to connect the conversation across tabs and recognise returning visitors. The provider describes session cookies for connection management and a visitor ID cookie lasting six months.",
      "Your choice to load chat lasts across page visits in this tab until a full reload. Use Chat settings in the footer to turn it off and reload. Save any unfinished form first. You can remove existing cookies and local storage in your browser’s site settings. Clearing them may interrupt a conversation and does not erase messages already sent."
    ]
  },
  {
    id: "analytics", title: "Analytics and advertising",
    text: [
      "This site does not include Google Analytics, Google Ads tags or a Meta Pixel. If you enable chat, tawk.to can record pages visited and estimate your location from your IP address so the team can see the context of a conversation. You can browse and submit an enquiry with chat off."
    ]
  },
  {
    id: "messaging", title: "WhatsApp and live chat",
    text: [
      "Opening a WhatsApp link connects you to WhatsApp. After a successful enquiry, the optional link passes your selected service and up to the first 500 characters of your project description in the URL. The contact form also includes your company. WhatsApp receives that draft when the link opens, even if you never press send.",
      "If you send a message, we may see your phone number, profile information and the message. In live chat, tawk.to processes the conversation and details you enter. Use email if you prefer to avoid these platforms."
    ]
  },
  {
    id: "client-data", title: "Client project data and confidentiality",
    text: [
      "During development or maintenance, a client may give us access to records such as user accounts, support tickets or application logs to reproduce a fault or test a change. When we process those records on the client’s behalf, the client sets the purpose and instructions. The project agreement and applicable law govern access, confidentiality, return and deletion.",
      "For a request about your account in a client’s product, contact that organisation directly. If you need help identifying the correct contact, tell us the product name without sending account credentials."
    ]
  },
  {
    id: "providers", title: "Service providers",
    text: [
      "Our hosting infrastructure handles web requests. Supabase stores online enquiries. Resend processes the submitted contact and project details to deliver an email notification to our team. Our email service handles that notification and direct correspondence.",
      "Enabling live chat connects your browser to tawk.to. Following a WhatsApp link takes you to a separate service with its own privacy terms."
    ]
  },
  {
    id: "sharing", title: "Sharing and disclosure",
    text: [
      "People handling your request may need to review it with colleagues who estimate or deliver the work. The services above receive information for their respective tasks. We may also disclose relevant records when legally required, to respond to a valid authority request or to establish or defend legal claims."
    ]
  },
  {
    id: "transfers", title: "International transfers",
    text: [
      "LetsFygure is based in India. If you contact us from abroad, your details may be accessed in India. Providers may process them in other countries, where protections may differ.",
      "Where transfer restrictions apply, an appropriate legal mechanism is required, such as an adequacy decision or approved contractual safeguards under EU or UK law. Contact us to ask which arrangements apply to your information and how to obtain a copy of relevant safeguards."
    ]
  },
  {
    id: "retention", title: "Data retention",
    text: [
      "How long a record is needed depends on whether your enquiry is still active, whether it becomes a project and whether legal, accounting or dispute requirements apply. A project agreement may set separate return or deletion terms for client records.",
      "An enquiry can exist both in the database and in email. Chat histories and backups can have separate deletion cycles. To ask about a particular record or request removal, tell us which channel you used and roughly when."
    ]
  },
  {
    id: "security", title: "Data security",
    text: [
      "The form service checks the request origin, validates fields, screens for automated submissions and limits repeated attempts. Database and notification credentials stay on the server. These measures reduce risk, but no online channel is risk-free. If you sent sensitive information by mistake, contact us promptly without repeating it."
    ]
  },
  {
    id: "rights", title: "Your privacy rights",
    text: [
      "You can ask us about your information wherever you live. Legal rights depend on the law that covers the activity and any exceptions.",
      "In India, the Digital Personal Data Protection Act, 2023 and the 2025 Rules take effect in stages. As the relevant provisions come into force, rights may include access to a summary and sharing details, correction, completion, updating, erasure, grievance redressal and nomination of another person in case of death or incapacity.",
      "Where the EU GDPR or UK GDPR applies, you may request access, correction, erasure, restriction or portability and object to certain processing, including direct marketing. You can complain to your local supervisory authority or the UK Information Commissioner’s Office.",
      "Under applicable US state laws, including California’s CCPA as amended, eligible residents may have rights to know, access, correct, delete or obtain a copy, opt out of sale, sharing, targeted advertising or certain profiling, limit certain uses of sensitive information and appeal a refusal. You may exercise applicable rights without discrimination."
    ]
  },
  {
    id: "withdrawal", title: "Consent and marketing opt-out",
    text: [
      "Where we rely on consent, you can withdraw it at any time. Turn off live chat in Chat settings or email us about other permissions. Withdrawal does not affect earlier lawful processing. We may be unable to continue a request that depends on that permission.",
      "To stop promotional contact, reply to the message or email us with “Marketing opt-out” and the address or number concerned. You may still receive replies to open requests or essential project communications."
    ]
  },
  {
    id: "requests", title: "Access, correction and deletion",
    text: [
      "Email us from the address you used, if possible. Describe what you want to access, change or remove and give enough context to find the record. Please do not attach identity documents to your first message.",
      "We may need to verify your identity or an agent’s authority. Applicable law sets response deadlines and may permit us to retain certain records. If you disagree with a decision, reply with your reasons and ask for a review or an appeal where available."
    ]
  },
  {
    id: "children", title: "Children’s privacy",
    text: [
      "This site offers professional services to adults. If you are under 18, please ask an adult to contact us instead. If you believe a child has shared personal information here, tell us how to locate it so we can review the situation and arrange appropriate removal."
    ]
  },
  {
    id: "links", title: "External websites",
    text: [
      "Links to LinkedIn, Instagram, Clutch and client websites lead to independently operated sites. Opening them may share technical information with the destination. Check its privacy notice before signing in or providing personal details."
    ]
  },
  {
    id: "changes", title: "Changes to this policy",
    text: [
      "We may revise this page when our services, providers or legal obligations change. Check the dates above for the current version. Where a change requires a separate notice or fresh permission, updating this page alone will not replace that step."
    ]
  },
  {
    id: "contact", title: "Contact and grievances",
    text: [
      "For a privacy question, request or complaint, contact LetsFygure using the details below. Include “Privacy” in the subject and explain the outcome you are seeking. In India, once the relevant provisions apply, use our grievance process before approaching the Data Protection Board of India."
    ]
  }
];
