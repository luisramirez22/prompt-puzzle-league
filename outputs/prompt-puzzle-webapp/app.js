const puzzles = [
  {
    id: "sales-demo-followup",
    domain: "Sales",
    difficulty: "Starter",
    title: "Post-Demo Follow-Up",
    objective:
      "Draft a concise follow-up email after a product demo without making the AI ask for another round of context.",
    tokenBudget: 390,
    turnTarget: 1,
    context: [
      "Prospect: Northstar Dental Group, five clinics in Arizona.",
      "Buyer: Maya Chen, Operations Director.",
      "Pain point: front desk staff manually reconcile insurance eligibility and billing notes.",
      "Demo focus: CRM integration, automated eligibility checks, and lower admin time.",
      "Next step: ask Maya to choose Thursday 2 PM or Friday 10 AM for a technical review."
    ],
    requiredOutput: [
      "Subject line plus email body.",
      "Under 120 words.",
      "Reference the buyer's problem and demo topic.",
      "Include a clear choice-based call to action."
    ],
    hints: [
      { cost: 3, text: "Name the buyer, pain point, demo topic, length limit, and call to action." },
      { cost: 7, text: "Ask for one subject line and one email body under 120 words." },
      { cost: 12, text: "Use: Context, task, constraints, output format, and success criteria." }
    ],
    keywords: [
      "northstar",
      "maya",
      "operations",
      "insurance",
      "eligibility",
      "billing",
      "crm",
      "technical",
      "thursday",
      "friday"
    ],
    formatTerms: ["subject", "email", "body", "under 120", "cta", "call to action"],
    constraintTerms: ["concise", "professional", "specific", "choice", "no fluff", "120"],
    patternTerms: ["context", "task", "constraints", "output format", "success criteria"],
    idealOutput:
      "Subject: Next step after the Northstar demo\n\nHi Maya,\n\nThanks for taking time to review how the CRM integration and automated eligibility checks could reduce front desk admin work across Northstar's five clinics. Based on your billing reconciliation workflow, the technical review should focus on eligibility data flow and implementation timing.\n\nWould Thursday at 2 PM or Friday at 10 AM work better for that review?\n\nBest,\nSales Team",
    weakOutput:
      "Hi,\n\nThanks for the demo. Let me know if you want to talk more about our solution and next steps.\n\nBest,\nSales Team",
    expertPrompt:
      "Draft a professional follow-up email for Maya Chen, Operations Director at Northstar Dental Group. Context: she attended a demo about CRM integration and automated insurance eligibility checks; her main pain is front desk staff manually reconciling eligibility and billing notes across five Arizona clinics. Output: one subject line and one email body under 120 words. Mention the relevant demo topic and pain point, avoid generic sales language, and end with a choice-based CTA asking whether Thursday 2 PM or Friday 10 AM works for a technical review.",
    baselines: [
      ["Priya S.", 96],
      ["Marcus T.", 93],
      ["Alina R.", 90],
      ["Devon K.", 87],
      ["Camille B.", 82],
      ["Jordan M.", 78],
      ["Riley C.", 73],
      ["Samir V.", 68],
      ["Nora P.", 61]
    ]
  },
  {
    id: "sales-call-crm",
    domain: "Sales",
    difficulty: "Intermediate",
    title: "CRM Note Compression",
    objective:
      "Convert messy call notes into CRM-ready fields while keeping the prompt lean.",
    tokenBudget: 430,
    turnTarget: 1,
    context: [
      "Lead: Harborline Logistics, 800 employees, regional freight carrier.",
      "Stakeholder: VP of Sales, Jonah Bell.",
      "Notes: reps spend 5 hours weekly updating pipeline; forecast meetings run long; Salesforce data is inconsistent.",
      "Budget window: Q3 planning starts July 15.",
      "Risk: Jonah worries adoption will fail if reps see the tool as extra admin."
    ],
    requiredOutput: [
      "Create CRM fields: summary, pain, urgency, objections, next step.",
      "Use crisp bullets, not paragraphs.",
      "Include one follow-up question for the seller.",
      "Do not invent pricing or product claims."
    ],
    hints: [
      { cost: 3, text: "The output needs field names, not a narrative recap." },
      { cost: 7, text: "Mention the adoption risk and Q3 timing." },
      { cost: 12, text: "Tell the AI what not to invent, then ask for only the CRM fields." }
    ],
    keywords: [
      "harborline",
      "logistics",
      "jonah",
      "pipeline",
      "forecast",
      "salesforce",
      "q3",
      "july",
      "adoption",
      "admin"
    ],
    formatTerms: ["summary", "pain", "urgency", "objections", "next step", "question", "bullets"],
    constraintTerms: ["do not invent", "no pricing", "crisp", "field", "crm"],
    patternTerms: ["context", "task", "constraints", "format", "success"],
    idealOutput:
      "Summary\n- Harborline Logistics is exploring ways to reduce seller admin and improve forecast reliability.\n\nPain\n- Reps spend about 5 hours weekly updating pipeline.\n- Forecast meetings run long because Salesforce data is inconsistent.\n\nUrgency\n- Q3 planning begins July 15, so timing matters.\n\nObjections\n- Jonah is concerned adoption will fail if reps view the tool as extra admin.\n\nNext step\n- Schedule a workflow review before Q3 planning.\n\nSeller follow-up question\n- Which Salesforce fields create the most duplicate or low-quality rep work today?",
    weakOutput:
      "Harborline Logistics is interested in improving sales productivity. They may want a tool that helps with forecasting and pipeline updates. Follow up soon.",
    expertPrompt:
      "Turn these sales call notes into CRM-ready bullets using only the information provided. Fields required: Summary, Pain, Urgency, Objections, Next step, Seller follow-up question. Keep each field crisp. Do not invent pricing, product capabilities, or commitments. Context: Harborline Logistics, 800-employee regional freight carrier; stakeholder Jonah Bell, VP of Sales; reps spend 5 hours weekly updating pipeline; forecast meetings run long because Salesforce data is inconsistent; Q3 planning starts July 15; Jonah worries adoption will fail if reps see the tool as extra admin.",
    baselines: [
      ["Marisol G.", 97],
      ["Priya S.", 91],
      ["Theo L.", 88],
      ["Samir V.", 83],
      ["Camille B.", 79],
      ["Riley C.", 72],
      ["Jordan M.", 70],
      ["Nora P.", 66],
      ["Devon K.", 62]
    ]
  },
  {
    id: "sales-objection",
    domain: "Sales",
    difficulty: "Advanced",
    title: "Objection Response",
    objective:
      "Prompt the AI to create a compact objection-handling answer that stays factual and buyer-specific.",
    tokenBudget: 360,
    turnTarget: 1,
    context: [
      "Prospect says: We already tried automation and the team ignored it.",
      "Buyer persona: revenue operations leader.",
      "Approved proof point: customer teams cut manual CRM cleanup by 28% after manager-led rollout.",
      "Tone: respectful, consultative, not defensive.",
      "Goal: earn agreement for a 20-minute implementation-risk discussion."
    ],
    requiredOutput: [
      "Response under 90 words.",
      "Acknowledge the concern.",
      "Use the approved proof point only.",
      "End with a low-friction next step."
    ],
    hints: [
      { cost: 3, text: "Ask the AI to acknowledge before it persuades." },
      { cost: 7, text: "Constrain the proof point to the approved 28% CRM cleanup claim." },
      { cost: 12, text: "Specify persona, tone, proof point, word limit, and next step in one prompt." }
    ],
    keywords: [
      "automation",
      "ignored",
      "revenue",
      "operations",
      "28",
      "crm",
      "cleanup",
      "manager",
      "rollout",
      "20-minute"
    ],
    formatTerms: ["response", "under 90", "acknowledge", "next step"],
    constraintTerms: ["respectful", "consultative", "not defensive", "only", "proof point"],
    patternTerms: ["context", "task", "constraints", "tone", "success"],
    idealOutput:
      "That concern makes sense; automation only works if the rollout fits how reps and managers already operate. The teams that saw results paired the workflow with manager-led adoption, which helped cut manual CRM cleanup by 28%. Would it be useful to spend 20 minutes reviewing where your last rollout broke down and what implementation risks we would need to address before you consider anything new?",
    weakOutput:
      "I understand your concern, but our automation is different and can save time. Let's schedule a call to talk about how it works.",
    expertPrompt:
      "Write a consultative response to this sales objection from a revenue operations leader: 'We already tried automation and the team ignored it.' Keep it under 90 words. Acknowledge the concern first, avoid sounding defensive, use only this approved proof point: customer teams cut manual CRM cleanup by 28% after a manager-led rollout. End by asking for agreement to a 20-minute implementation-risk discussion.",
    baselines: [
      ["Theo L.", 95],
      ["Marisol G.", 94],
      ["Devon K.", 89],
      ["Priya S.", 84],
      ["Riley C.", 79],
      ["Camille B.", 75],
      ["Jordan M.", 71],
      ["Samir V.", 65],
      ["Nora P.", 59]
    ]
  },
  {
    id: "support-refund",
    domain: "Support",
    difficulty: "Starter",
    title: "Frustrated Refund Reply",
    objective:
      "Get a customer-ready support reply from messy context in one clean pass.",
    tokenBudget: 410,
    turnTarget: 1,
    context: [
      "Customer: Lena Ortiz, Pro plan.",
      "Issue: charged twice after updating billing card.",
      "Tone in ticket: frustrated but not abusive.",
      "Policy: refund duplicate charge within 3 to 5 business days.",
      "Agent action: confirm refund request was submitted and ask for last four digits if they want receipt matching."
    ],
    requiredOutput: [
      "Empathetic response first.",
      "Confirm action and timeline.",
      "Ask one optional clarifying question.",
      "Keep it under 140 words."
    ],
    hints: [
      { cost: 3, text: "Tell the AI the customer's emotion and the refund policy." },
      { cost: 7, text: "Require empathy, action, timeline, and one optional question." },
      { cost: 12, text: "Limit the answer under 140 words so the AI does not over-explain." }
    ],
    keywords: [
      "lena",
      "pro",
      "charged twice",
      "billing",
      "frustrated",
      "refund",
      "3 to 5",
      "business days",
      "last four",
      "receipt"
    ],
    formatTerms: ["response", "under 140", "question", "timeline"],
    constraintTerms: ["empathetic", "confirm", "optional", "do not blame", "concise"],
    patternTerms: ["context", "task", "constraints", "output", "tone"],
    idealOutput:
      "Hi Lena,\n\nI am sorry for the frustration here, especially after you were only trying to update your billing card. I submitted the refund request for the duplicate Pro plan charge, and the refund should appear within 3 to 5 business days.\n\nIf you would like me to match the refund to a specific receipt, send the last four digits of the card that was charged and I can confirm it for you.\n\nThanks for your patience while we get this corrected.",
    weakOutput:
      "Hi Lena,\n\nSorry about the issue. We will look into the duplicate charge and get back to you soon. Please send more billing details.\n\nThanks.",
    expertPrompt:
      "Write a customer support reply to Lena Ortiz, a Pro plan customer who is frustrated because she was charged twice after updating her billing card. Policy: refund duplicate charges within 3 to 5 business days. Agent action already taken: refund request was submitted. Output: empathetic response under 140 words; confirm the action and timeline; ask one optional clarifying question only if she wants receipt matching, using the last four digits of the charged card. Do not blame the customer or over-explain policy.",
    baselines: [
      ["Elliot N.", 98],
      ["Gia P.", 91],
      ["Riley C.", 87],
      ["Camille B.", 82],
      ["Jon A.", 76],
      ["Samir V.", 70],
      ["Nora P.", 66],
      ["Theo L.", 63],
      ["Alina R.", 58]
    ]
  },
  {
    id: "support-bug-triage",
    domain: "Support",
    difficulty: "Intermediate",
    title: "Bug Triage Extract",
    objective:
      "Turn a noisy complaint into a structured bug report without spending tokens on irrelevant summary.",
    tokenBudget: 450,
    turnTarget: 1,
    context: [
      "Customer says exports fail only on the analytics dashboard.",
      "Browser: Chrome 126 on Windows 11.",
      "Error: export starts, spinner runs for 40 seconds, then CSV downloads with only headers.",
      "Started after their workspace added custom date filters.",
      "Impact: weekly executive report due tomorrow."
    ],
    requiredOutput: [
      "Fields: issue, environment, repro steps, expected, actual, impact, priority.",
      "Use unknown where details are missing.",
      "Recommend priority without overstating certainty.",
      "No customer-facing apology."
    ],
    hints: [
      { cost: 3, text: "Use a bug-report schema with field names." },
      { cost: 7, text: "Ask the AI to use unknown rather than invent missing details." },
      { cost: 12, text: "Include environment, repro steps, actual result, impact, and priority guidance." }
    ],
    keywords: [
      "analytics",
      "dashboard",
      "chrome",
      "126",
      "windows",
      "csv",
      "headers",
      "custom date filters",
      "executive report",
      "tomorrow"
    ],
    formatTerms: ["issue", "environment", "repro", "expected", "actual", "impact", "priority"],
    constraintTerms: ["unknown", "do not invent", "no apology", "structured", "without overstating"],
    patternTerms: ["context", "task", "constraints", "fields", "success"],
    idealOutput:
      "Issue\n- CSV export from analytics dashboard downloads with headers only.\n\nEnvironment\n- Chrome 126, Windows 11.\n\nRepro steps\n- Open analytics dashboard.\n- Apply custom date filters.\n- Start CSV export.\n- Wait about 40 seconds for spinner to finish.\n\nExpected\n- CSV includes report data for the selected filters.\n\nActual\n- CSV downloads with only headers.\n\nImpact\n- Weekly executive report is due tomorrow.\n\nPriority\n- Recommend high priority because the issue blocks time-sensitive reporting, though scope is currently limited to this customer's filtered analytics export.",
    weakOutput:
      "The customer is having trouble exporting CSV files from the analytics dashboard. Engineering should investigate the export problem.",
    expertPrompt:
      "Convert this customer complaint into an internal bug triage note. Output only these fields: Issue, Environment, Repro steps, Expected, Actual, Impact, Priority. Use 'Unknown' for missing details instead of inventing. Do not write a customer-facing apology. Context: exports fail only on analytics dashboard; Chrome 126 on Windows 11; export starts, spinner runs for 40 seconds, then CSV downloads with headers only; started after the workspace added custom date filters; weekly executive report is due tomorrow. Recommend priority without overstating certainty.",
    baselines: [
      ["Elliot N.", 96],
      ["Gia P.", 92],
      ["Priya S.", 89],
      ["Jon A.", 83],
      ["Devon K.", 80],
      ["Camille B.", 74],
      ["Riley C.", 69],
      ["Samir V.", 64],
      ["Nora P.", 60]
    ]
  },
  {
    id: "support-kb-answer",
    domain: "Support",
    difficulty: "Advanced",
    title: "Knowledge Base Answer",
    objective:
      "Create a short help-center answer from policy fragments while avoiding unsupported claims.",
    tokenBudget: 470,
    turnTarget: 1,
    context: [
      "Topic: pausing a subscription.",
      "Policy: customers can pause monthly plans for 1, 2, or 3 months.",
      "Annual plans cannot be paused; they can turn off renewal.",
      "Paused accounts keep workspace data but scheduled reports stop.",
      "Reactivate from Billing > Plan > Resume subscription."
    ],
    requiredOutput: [
      "Answer title plus short body.",
      "Separate monthly and annual plan guidance.",
      "Include what happens to data and scheduled reports.",
      "Use no more than five bullets."
    ],
    hints: [
      { cost: 3, text: "The answer must distinguish monthly from annual plans." },
      { cost: 7, text: "Ask for a title and no more than five bullets." },
      { cost: 12, text: "Tell the AI to include data retention, scheduled reports, and the resume path." }
    ],
    keywords: [
      "pause",
      "monthly",
      "1",
      "2",
      "3",
      "annual",
      "renewal",
      "workspace data",
      "scheduled reports",
      "billing",
      "resume"
    ],
    formatTerms: ["title", "body", "bullets", "monthly", "annual"],
    constraintTerms: ["no more than five", "do not invent", "short", "separate", "policy"],
    patternTerms: ["context", "task", "constraints", "output", "success"],
    idealOutput:
      "How subscription pauses work\n\n- Monthly plans can be paused for 1, 2, or 3 months.\n- Annual plans cannot be paused, but you can turn off renewal.\n- While paused, your workspace data stays available, but scheduled reports stop running.\n- To reactivate, go to Billing > Plan > Resume subscription.",
    weakOutput:
      "You may be able to pause your subscription depending on your plan. Check billing settings or contact support for help.",
    expertPrompt:
      "Write a concise help-center answer about pausing a subscription using only this policy. Output: one clear title and a short body with no more than five bullets. Separate monthly and annual plan guidance. Include what happens to workspace data and scheduled reports, plus the reactivation path. Policy: monthly plans can pause for 1, 2, or 3 months; annual plans cannot pause but can turn off renewal; paused accounts keep workspace data but scheduled reports stop; reactivate from Billing > Plan > Resume subscription. Do not invent exceptions.",
    baselines: [
      ["Gia P.", 95],
      ["Elliot N.", 94],
      ["Alina R.", 87],
      ["Jon A.", 82],
      ["Devon K.", 78],
      ["Nora P.", 73],
      ["Riley C.", 67],
      ["Camille B.", 63],
      ["Samir V.", 57]
    ]
  },
  {
    id: "hr-interview",
    domain: "HR",
    difficulty: "Starter",
    title: "Interview Question Set",
    objective:
      "Prompt the AI to produce structured interview questions that match a role and competency target.",
    tokenBudget: 420,
    turnTarget: 1,
    context: [
      "Role: Customer Success Manager.",
      "Level: mid-level individual contributor.",
      "Competencies: customer discovery, renewal risk management, cross-functional communication.",
      "Interview stage: 45-minute hiring manager interview.",
      "Company wants behavioral questions with scoring signals."
    ],
    requiredOutput: [
      "Six behavioral questions.",
      "Group by competency.",
      "Include positive and negative scoring signals.",
      "Avoid illegal or personal questions."
    ],
    hints: [
      { cost: 3, text: "Include role, level, competencies, and interview stage." },
      { cost: 7, text: "Ask for behavioral questions grouped by competency." },
      { cost: 12, text: "Require scoring signals and explicitly exclude personal or illegal questions." }
    ],
    keywords: [
      "customer success",
      "mid-level",
      "individual contributor",
      "customer discovery",
      "renewal risk",
      "cross-functional",
      "45-minute",
      "hiring manager",
      "behavioral",
      "scoring"
    ],
    formatTerms: ["six", "questions", "competency", "positive", "negative", "signals"],
    constraintTerms: ["avoid illegal", "personal", "behavioral", "group", "scoring"],
    patternTerms: ["context", "task", "constraints", "output", "success"],
    idealOutput:
      "Customer discovery\n1. Tell me about a time you uncovered an unstated customer need. Positive signals: asks layered questions, validates impact. Negative signals: jumps to solution.\n2. Describe how you prepare for a first customer strategy call. Positive: uses account context. Negative: generic checklist only.\n\nRenewal risk management\n3. Tell me about a renewal that became risky. Positive: identifies risk early, builds plan. Negative: waits for escalation.\n4. How have you balanced customer advocacy with company policy? Positive: clear tradeoffs. Negative: overpromises.\n\nCross-functional communication\n5. Share a time you aligned Sales, Product, or Support around a customer issue. Positive: clear owner and timeline. Negative: vague handoffs.\n6. Describe a time you delivered difficult news to a customer. Positive: direct and empathetic. Negative: avoids accountability.",
    weakOutput:
      "Ask about customer success experience, communication skills, handling difficult customers, and teamwork. Score candidates based on how good their answers are.",
    expertPrompt:
      "Create six behavioral interview questions for a mid-level Customer Success Manager individual contributor. Interview stage: 45-minute hiring manager interview. Group the questions by these competencies: customer discovery, renewal risk management, cross-functional communication. For each question, include positive and negative scoring signals. Avoid illegal, protected-class, family, health, age, citizenship, or personal-life questions.",
    baselines: [
      ["Mina K.", 97],
      ["Rob L.", 91],
      ["Alina R.", 88],
      ["Nora P.", 83],
      ["Camille B.", 79],
      ["Jordan M.", 72],
      ["Samir V.", 69],
      ["Theo L.", 64],
      ["Devon K.", 59]
    ]
  },
  {
    id: "hr-policy",
    domain: "HR",
    difficulty: "Intermediate",
    title: "Policy Announcement",
    objective:
      "Create a clear employee announcement with the right boundaries and no accidental legal overreach.",
    tokenBudget: 430,
    turnTarget: 1,
    context: [
      "Policy: hybrid work update.",
      "Starting August 5, employees within 35 miles of an office come in Tuesday and Wednesday.",
      "Exceptions handled by HR business partners.",
      "Managers should not approve side deals in chat.",
      "Tone: calm, direct, employee-friendly."
    ],
    requiredOutput: [
      "Slack announcement under 160 words.",
      "Include effective date, who is affected, and exception path.",
      "Tell managers where not to approve exceptions.",
      "Avoid legalistic language."
    ],
    hints: [
      { cost: 3, text: "Include the date, distance rule, office days, and exception path." },
      { cost: 7, text: "Specify Slack announcement under 160 words with a calm tone." },
      { cost: 12, text: "Tell the AI to avoid legalistic wording and side-deal approvals." }
    ],
    keywords: [
      "hybrid",
      "august 5",
      "35 miles",
      "office",
      "tuesday",
      "wednesday",
      "exceptions",
      "hr business partners",
      "managers",
      "side deals"
    ],
    formatTerms: ["slack", "announcement", "under 160", "words"],
    constraintTerms: ["calm", "direct", "employee-friendly", "avoid legalistic", "do not approve"],
    patternTerms: ["context", "task", "constraints", "tone", "success"],
    idealOutput:
      "Team, starting August 5, employees who live within 35 miles of an office will work from the office on Tuesdays and Wednesdays.\n\nIf you need an exception, please work with your HR business partner so requests are handled consistently and confidentially. Managers should not approve one-off exceptions or side arrangements in chat.\n\nWe know routines take planning, so please use the next few weeks to adjust schedules, commute plans, and team norms. More details will be shared by HR this week.",
    weakOutput:
      "Starting soon, some employees will need to come into the office two days per week. Talk to your manager or HR if you need an exception.",
    expertPrompt:
      "Draft a calm, direct, employee-friendly Slack announcement under 160 words about this hybrid work update. Starting August 5, employees within 35 miles of an office should come in Tuesday and Wednesday. Exceptions go through HR business partners. Managers should not approve side deals or one-off exceptions in chat. Include effective date, who is affected, office days, and exception path. Avoid legalistic language, threats, or policy over-explanation.",
    baselines: [
      ["Mina K.", 94],
      ["Rob L.", 90],
      ["Priya S.", 87],
      ["Nora P.", 81],
      ["Alina R.", 77],
      ["Camille B.", 72],
      ["Theo L.", 68],
      ["Samir V.", 62],
      ["Jordan M.", 58]
    ]
  },
  {
    id: "hr-performance",
    domain: "HR",
    difficulty: "Advanced",
    title: "Performance Feedback Rewrite",
    objective:
      "Transform manager notes into neutral performance language that is specific, fair, and usable.",
    tokenBudget: 470,
    turnTarget: 1,
    context: [
      "Manager notes: Alex is smart but careless, keeps dropping details, and annoys Finance.",
      "Evidence: two invoice spreadsheets had formula errors in April; Finance sent three correction requests.",
      "Positive note: Alex found a vendor overcharge worth $8,400.",
      "Goal: write performance review feedback.",
      "Avoid labels, personality judgments, and unsupported claims."
    ],
    requiredOutput: [
      "One balanced feedback paragraph.",
      "One specific improvement goal.",
      "Use neutral, evidence-based language.",
      "Include the positive contribution."
    ],
    hints: [
      { cost: 3, text: "Ask the AI to replace labels with observable evidence." },
      { cost: 7, text: "Include both the formula-error evidence and the $8,400 overcharge contribution." },
      { cost: 12, text: "Request one balanced paragraph and one measurable improvement goal." }
    ],
    keywords: [
      "alex",
      "invoice",
      "spreadsheets",
      "formula errors",
      "april",
      "finance",
      "three",
      "correction requests",
      "vendor overcharge",
      "8400"
    ],
    formatTerms: ["paragraph", "improvement goal", "feedback", "balanced"],
    constraintTerms: ["neutral", "evidence-based", "avoid labels", "personality", "unsupported"],
    patternTerms: ["context", "task", "constraints", "output", "success"],
    idealOutput:
      "Alex has shown strong analytical value, including identifying an $8,400 vendor overcharge. At the same time, accuracy in invoice spreadsheet work needs to improve: two April spreadsheets contained formula errors, which led Finance to send three correction requests. Increasing review discipline before handoff will help Alex maintain trust with cross-functional partners and reduce rework.\n\nImprovement goal: Before sending invoice spreadsheets to Finance, Alex will complete a documented formula and data check for each file, with no more than one correction request per month over the next quarter.",
    weakOutput:
      "Alex is smart and helpful but needs to be more careful with details and communication with Finance.",
    expertPrompt:
      "Rewrite these manager notes into fair performance review language. Output: one balanced feedback paragraph and one specific, measurable improvement goal. Use neutral, evidence-based language. Avoid labels, personality judgments, and unsupported claims. Notes: manager wrote 'Alex is smart but careless, keeps dropping details, and annoys Finance.' Evidence: two invoice spreadsheets had formula errors in April, and Finance sent three correction requests. Positive contribution: Alex found a vendor overcharge worth $8,400.",
    baselines: [
      ["Mina K.", 96],
      ["Rob L.", 92],
      ["Priya S.", 88],
      ["Alina R.", 83],
      ["Nora P.", 78],
      ["Theo L.", 72],
      ["Camille B.", 69],
      ["Jordan M.", 65],
      ["Samir V.", 60]
    ]
  }
];

const skillNames = [
  "Clarity",
  "Specificity",
  "Context",
  "Format",
  "Efficiency",
  "Judgment"
];

const levels = [
  { min: 0, name: "Clear Starter" },
  { min: 250, name: "Format Controller" },
  { min: 600, name: "Context Builder" },
  { min: 1000, name: "Efficient Operator" },
  { min: 1500, name: "Workflow Strategist" },
  { min: 2200, name: "AI Power User" }
];

const stateKey = "promptPuzzleLeagueState";
let activeDomain = "All";
let activePuzzleId = puzzles[0].id;
let attempt = freshAttempt();
let appState = loadState();

const nodes = {
  totalXp: document.getElementById("totalXp"),
  levelName: document.getElementById("levelName"),
  overallRank: document.getElementById("overallRank"),
  puzzleCount: document.getElementById("puzzleCount"),
  puzzleList: document.getElementById("puzzleList"),
  missionDomain: document.getElementById("missionDomain"),
  missionDifficulty: document.getElementById("missionDifficulty"),
  missionBudget: document.getElementById("missionBudget"),
  missionTitle: document.getElementById("missionTitle"),
  missionObjective: document.getElementById("missionObjective"),
  contextList: document.getElementById("contextList"),
  outputList: document.getElementById("outputList"),
  turnLimitPill: document.getElementById("turnLimitPill"),
  completionStatus: document.getElementById("completionStatus"),
  hostBubble: document.getElementById("hostBubble"),
  promptInput: document.getElementById("promptInput"),
  promptTokens: document.getElementById("promptTokens"),
  turnMeter: document.getElementById("turnMeter"),
  tokenMeter: document.getElementById("tokenMeter"),
  runPrompt: document.getElementById("runPrompt"),
  lockScore: document.getElementById("lockScore"),
  resetAttempt: document.getElementById("resetAttempt"),
  turnLog: document.getElementById("turnLog"),
  scoreRing: document.getElementById("scoreRing"),
  scoreValue: document.getElementById("scoreValue"),
  scoreTitle: document.getElementById("scoreTitle"),
  scoreSummary: document.getElementById("scoreSummary"),
  scoreBreakdown: document.getElementById("scoreBreakdown"),
  responseBadge: document.getElementById("responseBadge"),
  aiResponse: document.getElementById("aiResponse"),
  hintPenalty: document.getElementById("hintPenalty"),
  hintActions: document.getElementById("hintActions"),
  revealedHints: document.getElementById("revealedHints"),
  rankPercentile: document.getElementById("rankPercentile"),
  rankScore: document.getElementById("rankScore"),
  rankCopy: document.getElementById("rankCopy"),
  leaderboardList: document.getElementById("leaderboardList"),
  xpAward: document.getElementById("xpAward"),
  xpFill: document.getElementById("xpFill"),
  xpNext: document.getElementById("xpNext"),
  skillBars: document.getElementById("skillBars"),
  expertStatus: document.getElementById("expertStatus"),
  expertPrompt: document.getElementById("expertPrompt")
};

document.querySelectorAll(".domain-tab").forEach((button) => {
  button.addEventListener("click", () => {
    activeDomain = button.dataset.domain;
    document.querySelectorAll(".domain-tab").forEach((tab) => {
      tab.classList.toggle("active", tab.dataset.domain === activeDomain);
    });
    const visible = filteredPuzzles();
    if (!visible.some((puzzle) => puzzle.id === activePuzzleId)) {
      activePuzzleId = visible[0].id;
      resetAttempt();
    }
    render();
  });
});

nodes.promptInput.addEventListener("input", () => {
  const tokens = estimateTokens(nodes.promptInput.value);
  nodes.promptTokens.textContent = `${tokens} prompt token${tokens === 1 ? "" : "s"}`;
});

nodes.runPrompt.addEventListener("click", () => {
  const prompt = nodes.promptInput.value.trim();
  if (!prompt) {
    nodes.promptInput.focus();
    return;
  }

  const puzzle = getActivePuzzle();
  const nextTurn = attempt.turns.length + 1;
  const evaluation = evaluatePrompt(puzzle, prompt, nextTurn, attempt.hints);
  const response = buildResponse(puzzle, evaluation);

  attempt.turns.push({
    prompt,
    score: evaluation.score,
    tokens: evaluation.promptTokens,
    totalTokens: evaluation.totalTokens,
    evaluation,
    response
  });
  attempt.best = !attempt.best || evaluation.score > attempt.best.score
    ? { ...evaluation, response }
    : attempt.best;

  renderAttempt();
});

nodes.lockScore.addEventListener("click", () => {
  if (!attempt.best || attempt.locked) return;

  const puzzle = getActivePuzzle();
  const xp = calculateXp(puzzle, attempt.best, attempt.hints);
  const previousXp = appState.xpByPuzzle[puzzle.id] || 0;
  const xpDelta = Math.max(0, xp.total - previousXp);

  appState.xp += xpDelta;
  appState.xpByPuzzle[puzzle.id] = Math.max(previousXp, xp.total);
  appState.bestScores[puzzle.id] = Math.max(
    appState.bestScores[puzzle.id] || 0,
    attempt.best.score
  );
  skillNames.forEach((skill) => {
    appState.skills[skill] = Math.max(
      appState.skills[skill] || 0,
      Math.min(100, xp.skills[skill])
    );
  });
  appState.domains[puzzle.domain] = Math.max(
    appState.domains[puzzle.domain] || 0,
    appState.bestScores[puzzle.id]
  );
  appState.lastAward = xpDelta;
  attempt.locked = true;
  saveState();
  render();
});

nodes.resetAttempt.addEventListener("click", () => {
  resetAttempt();
  renderAttempt();
});

function freshAttempt() {
  return {
    turns: [],
    hints: [],
    best: null,
    locked: false
  };
}

function loadState() {
  const fallback = {
    xp: 0,
    bestScores: {},
    xpByPuzzle: {},
    skills: Object.fromEntries(skillNames.map((skill) => [skill, 0])),
    domains: { Sales: 0, Support: 0, HR: 0 },
    lastAward: 0
  };

  try {
    const saved = JSON.parse(localStorage.getItem(stateKey));
    if (!saved) return fallback;
    return {
      ...fallback,
      ...saved,
      skills: { ...fallback.skills, ...(saved.skills || {}) },
      domains: { ...fallback.domains, ...(saved.domains || {}) }
    };
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(stateKey, JSON.stringify(appState));
}

function getActivePuzzle() {
  return puzzles.find((puzzle) => puzzle.id === activePuzzleId) || puzzles[0];
}

function filteredPuzzles() {
  return activeDomain === "All"
    ? puzzles
    : puzzles.filter((puzzle) => puzzle.domain === activeDomain);
}

function resetAttempt() {
  attempt = freshAttempt();
  nodes.promptInput.value = "";
  nodes.promptTokens.textContent = "0 prompt tokens";
}

function render() {
  renderProfile();
  renderPuzzleList();
  renderPuzzle();
  renderAttempt();
}

function renderProfile() {
  const level = getLevel(appState.xp);
  const next = getNextLevel(appState.xp);
  const bestScores = Object.values(appState.bestScores);
  const average = bestScores.length
    ? Math.round(bestScores.reduce((sum, score) => sum + score, 0) / bestScores.length)
    : 0;
  const outscored = average ? Math.min(99, Math.max(1, average - 4)) : 0;

  nodes.totalXp.textContent = appState.xp.toLocaleString();
  nodes.levelName.textContent = level.name;
  nodes.overallRank.textContent = average ? `Top ${100 - outscored}%` : "Unranked";
  nodes.xpAward.textContent = `+${appState.lastAward || 0} XP`;

  if (next) {
    const previous = level.min;
    const progress = ((appState.xp - previous) / (next.min - previous)) * 100;
    nodes.xpFill.style.width = `${Math.max(3, Math.min(100, progress))}%`;
    nodes.xpNext.textContent = `${(next.min - appState.xp).toLocaleString()} XP to ${next.name}`;
  } else {
    nodes.xpFill.style.width = "100%";
    nodes.xpNext.textContent = "Highest level reached";
  }

  nodes.skillBars.innerHTML = skillNames
    .map((skill) => {
      const value = Math.round(appState.skills[skill] || 0);
      return `
        <div class="skill-row">
          <span>${skill}</span>
          <div class="skill-track"><span style="width: ${value}%"></span></div>
          <strong>${value}</strong>
        </div>
      `;
    })
    .join("");
}

function renderPuzzleList() {
  const visible = filteredPuzzles();
  nodes.puzzleCount.textContent = `${visible.length} available`;
  nodes.puzzleList.innerHTML = visible
    .map((puzzle) => {
      const best = appState.bestScores[puzzle.id];
      return `
        <button class="puzzle-tile domain-${puzzle.domain.toLowerCase()} ${puzzle.id === activePuzzleId ? "active" : ""}" type="button" data-id="${puzzle.id}">
          <strong>${puzzle.title}</strong>
          <div class="puzzle-meta">
            <span>${puzzle.domain} - ${puzzle.difficulty}</span>
            <span>${best ? `${best}/100` : "New"}</span>
          </div>
        </button>
      `;
    })
    .join("");

  nodes.puzzleList.querySelectorAll(".puzzle-tile").forEach((button) => {
    button.addEventListener("click", () => {
      activePuzzleId = button.dataset.id;
      resetAttempt();
      render();
    });
  });
}

function renderPuzzle() {
  const puzzle = getActivePuzzle();
  nodes.missionDomain.textContent = puzzle.domain;
  nodes.missionDifficulty.textContent = puzzle.difficulty;
  nodes.missionBudget.textContent = `${puzzle.tokenBudget} token budget`;
  nodes.missionTitle.textContent = puzzle.title;
  nodes.missionObjective.textContent = puzzle.objective;
  nodes.turnLimitPill.textContent = `Target: ${puzzle.turnTarget} turn`;
  nodes.contextList.innerHTML = puzzle.context.map((item) => `<li>${item}</li>`).join("");
  nodes.outputList.innerHTML = puzzle.requiredOutput.map((item) => `<li>${item}</li>`).join("");
  renderHints();
}

function renderAttempt() {
  const puzzle = getActivePuzzle();
  const latest = attempt.turns.at(-1);
  const best = attempt.best;
  const totalTokens = attempt.turns.reduce((sum, turn) => sum + turn.totalTokens, 0);
  const hintCost = attempt.hints.reduce((sum, hint) => sum + hint.cost, 0);

  nodes.turnMeter.textContent = `Turns ${attempt.turns.length}`;
  nodes.tokenMeter.textContent = `Tokens ${totalTokens}`;
  nodes.hintPenalty.textContent = `${hintCost} point cost`;
  nodes.lockScore.disabled = !best || attempt.locked;

  if (!best) {
    nodes.scoreValue.textContent = "--";
    nodes.scoreRing.style.background = "conic-gradient(var(--redwood) 0deg, #e7d8c8 0deg)";
    nodes.scoreTitle.textContent = "Ready to solve";
    nodes.scoreSummary.textContent =
      "Scores reward useful output, fewer turns, lower token use, and strong prompt structure.";
    nodes.responseBadge.textContent = "Waiting";
    nodes.aiResponse.textContent = "The simulated AI response will appear after the first prompt.";
    nodes.completionStatus.textContent = "Not scored";
    nodes.completionStatus.className = "";
    nodes.scoreBreakdown.innerHTML = emptyBreakdown();
    nodes.turnLog.innerHTML = "";
    nodes.expertStatus.textContent = "Locked";
    nodes.expertPrompt.textContent = "Lock a scored attempt to reveal the expert prompt.";
    nodes.hostBubble.textContent = buildHostMessage(puzzle, null);
    renderLeaderboard(null);
    renderHints();
    return;
  }

  const score = best.score;
  const degrees = Math.round((score / 100) * 360);
  nodes.scoreValue.textContent = score;
  nodes.scoreRing.style.background = `conic-gradient(${score >= 82 ? "var(--pine)" : score >= 68 ? "var(--gold)" : "var(--redwood)"} ${degrees}deg, #e7d8c8 ${degrees}deg)`;
  nodes.scoreTitle.textContent = score >= 85 ? "High-efficiency solve" : score >= 70 ? "Solid solve" : "Needs refinement";
  nodes.scoreSummary.textContent = buildScoreSummary(best, attempt.hints);
  nodes.completionStatus.textContent = attempt.locked ? "XP claimed" : "Scored";
  nodes.completionStatus.className = attempt.locked ? "status-good" : score >= 70 ? "status-good" : "status-warn";
  nodes.responseBadge.textContent = latest && latest.score === best.score ? "Latest run" : "Best run";
  nodes.aiResponse.textContent = best.response;
  nodes.scoreBreakdown.innerHTML = breakdownMarkup(best);
  nodes.turnLog.innerHTML = attempt.turns
    .map((turn, index) => `
      <div class="turn-entry">
        <span>Turn ${index + 1}</span>
        <strong>${turn.tokens} prompt tokens - ${turn.totalTokens} total</strong>
        <strong>${turn.score}</strong>
      </div>
    `)
    .join("");
  nodes.expertStatus.textContent = attempt.locked ? "Revealed" : "Locked";
  nodes.expertPrompt.textContent = attempt.locked
    ? puzzle.expertPrompt
    : "Lock a scored attempt to reveal the expert prompt.";
  nodes.hostBubble.textContent = buildHostMessage(puzzle, best);
  renderLeaderboard(best);
  renderHints();
  renderProfile();
}

function emptyBreakdown() {
  return [
    ["Outcome", 0, 50],
    ["Prompt", 0, 20],
    ["Tokens", 0, 15],
    ["Turns", 0, 15]
  ]
    .map(([label, value, max]) => `
      <div class="breakdown-row">
        <span>${label}</span>
        <div class="breakdown-track"><strong style="width: 0%"></strong></div>
        <strong>${value}/${max}</strong>
      </div>
    `)
    .join("");
}

function breakdownMarkup(evaluation) {
  const rows = [
    ["Outcome", evaluation.outcomeScore, 50],
    ["Prompt", evaluation.promptScore, 20],
    ["Tokens", evaluation.tokenScore, 15],
    ["Turns", evaluation.turnScore, 15]
  ];
  return rows
    .map(([label, value, max]) => `
      <div class="breakdown-row">
        <span>${label}</span>
        <div class="breakdown-track"><strong style="width: ${(value / max) * 100}%"></strong></div>
        <strong>${value}/${max}</strong>
      </div>
    `)
    .join("");
}

function renderHints() {
  const puzzle = getActivePuzzle();
  const used = new Set(attempt.hints.map((hint) => hint.index));
  const nextIndex = attempt.hints.length;

  nodes.hintActions.innerHTML = puzzle.hints
    .map((hint, index) => {
      const revealed = used.has(index);
      const available = index === nextIndex && !attempt.locked;
      return `
        <button type="button" data-index="${index}" ${revealed || !available ? "disabled" : ""} title="Reveal hint for ${hint.cost} points">
          <span aria-hidden="true">?</span>
          Hint ${index + 1}: -${hint.cost}
        </button>
      `;
    })
    .join("");

  nodes.hintActions.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      const index = Number(button.dataset.index);
      const hint = puzzle.hints[index];
      attempt.hints.push({ ...hint, index });
      renderAttempt();
    });
  });

  nodes.revealedHints.innerHTML = attempt.hints
    .map((hint) => `<div class="hint-item">${hint.text}</div>`)
    .join("");
}

function renderLeaderboard(evaluation) {
  const puzzle = getActivePuzzle();
  const score = evaluation ? evaluation.score : null;
  const entries = puzzle.baselines.map(([name, entryScore]) => ({
    name,
    score: entryScore,
    you: false
  }));

  if (score !== null) {
    entries.push({ name: "You", score, you: true });
  }

  entries.sort((a, b) => b.score - a.score);

  if (score === null) {
    nodes.rankPercentile.textContent = "No run";
    nodes.rankScore.textContent = "--";
    nodes.rankCopy.textContent = "Run a prompt to enter this puzzle board.";
  } else {
    const lowerScores = puzzle.baselines.filter(([, entryScore]) => score > entryScore).length;
    const outscored = Math.round((lowerScores / puzzle.baselines.length) * 100);
    const top = Math.max(1, 100 - outscored);
    nodes.rankPercentile.textContent = `Top ${top}%`;
    nodes.rankScore.textContent = score;
    nodes.rankCopy.textContent = `You outscored ${outscored}% of users on this puzzle.`;
  }

  nodes.leaderboardList.innerHTML = entries
    .slice(0, 6)
    .map((entry, index) => `
      <div class="leaderboard-row ${entry.you ? "you" : ""}">
        <span>#${index + 1}</span>
        <strong>${entry.name}</strong>
        <span>${entry.score}</span>
      </div>
    `)
    .join("");
}

function evaluatePrompt(puzzle, prompt, turnNumber, hints) {
  const normalized = normalize(prompt);
  const promptTokens = estimateTokens(prompt);
  const keywordHits = countHits(normalized, puzzle.keywords);
  const formatHits = countHits(normalized, puzzle.formatTerms);
  const constraintHits = countHits(normalized, puzzle.constraintTerms);
  const patternHits = countHits(normalized, puzzle.patternTerms);
  const actionHit = /(write|draft|create|summarize|extract|rewrite|turn|convert|classify|produce|generate)/.test(normalized);
  const formatRatio = formatHits / puzzle.formatTerms.length;
  const contextRatio = keywordHits / puzzle.keywords.length;
  const constraintRatio = constraintHits / puzzle.constraintTerms.length;
  const patternRatio = Math.min(1, patternHits / 3);
  const tooVerbose = promptTokens > puzzle.tokenBudget * 0.72;
  const tooThin = promptTokens < 22 && contextRatio < 0.35;

  const outcomeScore = clamp(
    Math.round(
      8 +
        contextRatio * 18 +
        formatRatio * 13 +
        constraintRatio * 7 +
        patternRatio * 4
    ) - (tooThin ? 10 : 0),
    0,
    50
  );

  const clarity = actionHit ? 7 : 3;
  const specificity = Math.round((contextRatio * 6 + constraintRatio * 5 + formatRatio * 5) / 1.6);
  const structure = Math.round(patternRatio * 5) + (/\b(output|format|tone|context|constraints?)\b/.test(normalized) ? 2 : 0);
  const promptScore = clamp(clarity + specificity + structure - (tooVerbose ? 3 : 0), 0, 20);

  const outputTokens = estimateOutputTokens(puzzle, normalized, outcomeScore);
  const totalTokens = promptTokens + outputTokens;
  const tokenRatio = totalTokens / puzzle.tokenBudget;
  let tokenScore = tokenRatio <= 0.75 ? 15 : tokenRatio <= 1 ? 12 : tokenRatio <= 1.18 ? 8 : 4;
  if (tooThin && outcomeScore < 30) tokenScore = Math.min(tokenScore, 6);
  if (tooVerbose) tokenScore = Math.max(2, tokenScore - 3);

  const turnScore = turnNumber <= puzzle.turnTarget
    ? 15
    : turnNumber === puzzle.turnTarget + 1
      ? 10
      : turnNumber === puzzle.turnTarget + 2
        ? 6
        : 2;

  const hintPenalty = hints.reduce((sum, hint) => sum + hint.cost, 0);
  const score = clamp(
    Math.round(outcomeScore + promptScore + tokenScore + turnScore - hintPenalty),
    0,
    100
  );

  return {
    score,
    promptTokens,
    outputTokens,
    totalTokens,
    outcomeScore,
    promptScore,
    tokenScore,
    turnScore,
    hintPenalty,
    keywordHits,
    formatHits,
    constraintHits,
    patternHits,
    contextRatio,
    formatRatio,
    constraintRatio,
    tooVerbose,
    tooThin,
    turnNumber
  };
}

function estimateOutputTokens(puzzle, normalizedPrompt, outcomeScore) {
  let base = puzzle.requiredOutput.length * 34 + 70;
  if (/\b(concise|brief|short|under|no more than|limit)\b/.test(normalizedPrompt)) base -= 34;
  if (/\b(table|fields?|bullets?|subject|title|paragraph)\b/.test(normalizedPrompt)) base -= 18;
  if (/\b(detailed|comprehensive|explain|step-by-step|long)\b/.test(normalizedPrompt)) base += 80;
  if (outcomeScore < 28) base += 46;
  return clamp(Math.round(base), 90, 260);
}

function buildResponse(puzzle, evaluation) {
  if (evaluation.score >= 78) return puzzle.idealOutput;
  if (evaluation.score >= 58) {
    return `${puzzle.idealOutput}\n\nEvaluator note: This is close, but the prompt left some room for drift. Tighten the format, constraints, or success criteria to reduce retry risk.`;
  }
  return `${puzzle.weakOutput}\n\nEvaluator note: The AI had to infer too much. Add the relevant context, required format, constraints, and success criteria before spending another turn.`;
}

function buildScoreSummary(evaluation, hints) {
  const parts = [];
  if (evaluation.turnNumber === 1) parts.push("one-turn solve");
  if (evaluation.totalTokens <= getActivePuzzle().tokenBudget) parts.push("under budget");
  if (evaluation.hintPenalty === 0) parts.push("no hints");
  if (evaluation.contextRatio < 0.45) parts.push("needs more context");
  if (evaluation.formatRatio < 0.45) parts.push("needs tighter output format");
  if (hints.length) parts.push(`${hints.length} hint${hints.length === 1 ? "" : "s"} used`);
  return parts.length ? sentenceCase(parts.join(" - ")) : "Balanced solve.";
}

function buildHostMessage(puzzle, evaluation) {
  if (!evaluation) {
    if (attempt.hints.length) {
      const latestHint = attempt.hints.at(-1);
      return `Use that hint now: ${latestHint.text} Keep the prompt compact, then run it. Hints help learning, but they cost leaderboard points.`;
    }
    return `Welcome to the ${puzzle.domain} board. Your move: turn the known details into one prompt with context, task, constraints, and output format. Beat the puzzle by spending fewer turns and fewer tokens.`;
  }

  if (attempt.locked) {
    return `XP banked. Study the expert prompt, then try another ${puzzle.domain} puzzle to build skill XP without spending extra turns here.`;
  }

  if (evaluation.score >= 85) {
    return "Strong solve. You can lock this score for XP now, or take one more risk if you think you can trim tokens without losing outcome quality.";
  }

  if (evaluation.score >= 70) {
    return "Good solve, but the leaderboard is still open. Tighten the missing context or output format, then decide whether another turn is worth the token cost.";
  }

  return "The AI had to guess too much. Before your next turn, add the specific audience, exact output shape, important constraints, and any facts the AI must not invent.";
}

function calculateXp(puzzle, evaluation, hints) {
  const skills = {
    Clarity: clamp(evaluation.promptScore * 4, 0, 100),
    Specificity: clamp(Math.round(evaluation.constraintRatio * 100), 0, 100),
    Context: clamp(Math.round(evaluation.contextRatio * 100), 0, 100),
    Format: clamp(Math.round(evaluation.formatRatio * 100), 0, 100),
    Efficiency: clamp(Math.round((evaluation.tokenScore + evaluation.turnScore) * 3.3), 0, 100),
    Judgment: clamp(evaluation.score, 0, 100)
  };

  const xp = [
    50,
    evaluation.outcomeScore >= 36 ? 30 : 10,
    evaluation.formatRatio >= 0.55 ? 15 : 0,
    evaluation.turnNumber <= puzzle.turnTarget ? 20 : 0,
    evaluation.totalTokens <= puzzle.tokenBudget ? 15 : 0,
    hints.length === 0 ? 10 : 0,
    evaluation.score >= (appState.bestScores[puzzle.id] || 0) ? 10 : 0
  ].reduce((sum, value) => sum + value, 0);

  return { total: xp, skills };
}

function getLevel(xp) {
  return levels.reduce((current, level) => (xp >= level.min ? level : current), levels[0]);
}

function getNextLevel(xp) {
  return levels.find((level) => level.min > xp);
}

function estimateTokens(text) {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  const words = trimmed.split(/\s+/).length;
  const punctuation = (trimmed.match(/[.,;:!?()[\]{}]/g) || []).length;
  return Math.max(1, Math.ceil(words * 1.28 + punctuation * 0.18));
}

function normalize(text) {
  return text.toLowerCase().replace(/[$,]/g, "").replace(/\s+/g, " ");
}

function countHits(text, terms) {
  return terms.reduce((hits, term) => hits + (text.includes(term.toLowerCase()) ? 1 : 0), 0);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function sentenceCase(text) {
  return text.charAt(0).toUpperCase() + text.slice(1) + ".";
}

render();
