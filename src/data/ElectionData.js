export const ELECTION_PROCESS = [
  {
    title: "Delimitation of Constituencies",
    description: "The country is divided into territorial constituencies to ensure approximately equal population representation.",
    details: "The Delimitation Commission of India is responsible for this task, ensuring 'One Vote, One Value'."
  },
  {
    title: "Preparation of Electoral Rolls",
    description: "The official list of all eligible voters (citizens aged 18+) is maintained and updated.",
    details: "Citizens can register or update their details through the NVSP portal or Voter Helpline App."
  },
  {
    title: "Announcement of Election Schedule",
    description: "The ECI formally announces the dates for nominations, polling, and counting.",
    details: "The Model Code of Conduct (MCC) comes into effect immediately, preventing the government from making new policy decisions."
  },
  {
    title: "Issue of Notification",
    description: "A formal notification is issued by the President or Governor calling for elections.",
    details: "This marks the official start of the nomination period for candidates."
  },
  {
    title: "Filing of Nominations",
    description: "Candidates file nomination papers with details of assets, liabilities, and criminal background.",
    details: "Candidates must deposit a security amount, which is forfeited if they fail to secure 1/6th of the votes."
  },
  {
    title: "Scrutiny and Withdrawal",
    description: "Returning Officers scrutinize nominations and allow candidates to withdraw.",
    details: "This ensures only eligible candidates participate and gives a final list for the ballot."
  },
  {
    title: "Election Campaigning",
    description: "Candidates engage in campaigns to reach out to voters.",
    details: "Campaigning must stop 48 hours before the conclusion of polling."
  },
  {
    title: "Polling (Voting)",
    description: "Citizens cast their votes at designated polling stations.",
    details: "India uses EVMs and VVPATs to ensure a secure and transparent voting process."
  },
  {
    title: "Counting of Votes",
    description: "Votes are counted at designated centers under strict supervision.",
    details: "VVPAT slips from randomly selected stations are matched with EVM results."
  },
  {
    title: "Declaration of Results",
    description: "Results are officially declared and the winning candidates are announced.",
    details: "The process of constituting the new House begins immediately after the declaration."
  }
];

export const FLASHCARDS = [
  {
    term: "ECI",
    definition: "Election Commission of India - The autonomous constitutional body responsible for conducting elections."
  },
  {
    term: "EVM",
    definition: "Electronic Voting Machine - A device used to record votes electronically instead of using paper ballots."
  },
  {
    term: "VVPAT",
    definition: "Voter Verified Paper Audit Trail - A machine that prints a slip showing the voter's choice for verification."
  },
  {
    term: "MCC",
    definition: "Model Code of Conduct - A set of guidelines issued by the ECI for political parties and candidates during elections."
  },
  {
    term: "NOTA",
    definition: "None Of The Above - An option on the EVM that allows voters to reject all candidates in a constituency."
  },
  {
    term: "Epic",
    definition: "Electoral Photo Identity Card - The official voter ID card issued by the Election Commission."
  }
];

export const QUIZ_QUESTIONS = [
  {
    question: "What is the minimum age required to vote in India?",
    options: ["16", "18", "21", "25"],
    answer: "18"
  },
  {
    question: "Which body is responsible for conducting elections in India?",
    options: ["Supreme Court", "Parliament", "Election Commission of India", "President of India"],
    answer: "Election Commission of India"
  },
  {
    question: "What does VVPAT stand for?",
    options: ["Voter Verified Paper Audit Trail", "Voter Validated Paper Audit Tool", "Virtual Voter Paper Audit Trail", "Voter Verified Print Audit Trail"],
    answer: "Voter Verified Paper Audit Trail"
  },
  {
    question: "When does the Model Code of Conduct (MCC) come into effect?",
    options: ["On the day of polling", "When the results are declared", "As soon as ECI announces the schedule", "When candidates file nominations"],
    answer: "As soon as ECI announces the schedule"
  }
];

export const CHAT_FLOWS = {
  initial: {
    message: "Namaste! I am your Election Assistant. I can help you understand how Indian elections work, from voter registration to result counting. What would you like to explore?",
    options: [
      { label: "The 10-Step Process", next: "process" },
      { label: "Voting Technology (EVM/VVPAT)", next: "evm_vvpat" },
      { label: "Voter Registration", next: "register" },
      { label: "Rules & Guidelines (MCC)", next: "mcc" }
    ]
  },
  process: {
    message: "The process begins with delimitation and ends with result declaration. It's designed to be transparent at every step. Which part interests you most?",
    options: [
      { label: "How are dates decided?", next: "schedule" },
      { label: "What happens on Polling Day?", next: "polling_day" },
      { label: "How are votes counted?", next: "counting" },
      { label: "Back to Main Menu", next: "initial" }
    ]
  },
  schedule: {
    message: "The Election Commission of India (ECI) announces the schedule after assessing security and logistics. Once announced, the Model Code of Conduct (MCC) starts immediately.",
    options: [
      { label: "Tell me about MCC", next: "mcc" },
      { label: "Go to Polling Day", next: "polling_day" },
      { label: "Back to Main Menu", next: "initial" }
    ]
  },
  polling_day: {
    message: "On polling day, voters go to stations, verify their ID (EPIC), get their finger inked, and cast their vote using an EVM. Every vote is recorded securely.",
    options: [
      { label: "What if I don't like any candidate?", next: "nota" },
      { label: "Tell me about EVMs", next: "evm_vvpat" },
      { label: "Back to Main Menu", next: "initial" }
    ]
  },
  counting: {
    message: "Counting happens at designated centers under CCTV and observer supervision. EVM results are tabulated, and 5 random VVPAT booths per constituency are cross-verified.",
    options: [
      { label: "What is VVPAT?", next: "evm_vvpat" },
      { label: "Back to Main Menu", next: "initial" }
    ]
  },
  evm_vvpat: {
    message: "India uses state-of-the-art Electronic Voting Machines. Since 2019, every EVM is connected to a VVPAT machine that prints a slip to verify your vote visually.",
    options: [
      { label: "Is it hack-proof?", next: "hack_proof" },
      { label: "Can I see the slip?", next: "vvpat_slip" },
      { label: "Back to Main Menu", next: "initial" }
    ]
  },
  hack_proof: {
    message: "Yes! Indian EVMs are stand-alone machines. They are NOT connected to any network (Internet, Bluetooth, or Wi-Fi), making them immune to remote hacking.",
    options: [
      { label: "Tell me more about VVPAT", next: "vvpat_slip" },
      { label: "Back to Main Menu", next: "initial" }
    ]
  },
  vvpat_slip: {
    message: "When you vote, the VVPAT prints a slip showing the candidate's name and symbol. It is visible for 7 seconds through a glass window before dropping into a sealed box.",
    options: [
      { label: "Back to Main Menu", next: "initial" }
    ]
  },
  register: {
    message: "If you are 18+ and an Indian citizen, you can register via the Voter Helpline App or NVSP.in. You'll then receive your EPIC (Voter ID card).",
    options: [
      { label: "What documents do I need?", next: "docs" },
      { label: "Back to Main Menu", next: "initial" }
    ]
  },
  docs: {
    message: "You typically need a proof of age (like a Birth Certificate or 10th Marksheet) and a proof of residence (like an Aadhaar card or Electricity bill).",
    options: [
      { label: "Back to Main Menu", next: "initial" }
    ]
  },
  mcc: {
    message: "The Model Code of Conduct (MCC) ensures a level playing field. It prevents the government from announcing new projects or using official machinery for campaigning.",
    options: [
      { label: "When does it end?", next: "mcc_end" },
      { label: "Back to Main Menu", next: "initial" }
    ]
  },
  mcc_end: {
    message: "The MCC stays in force from the date of the election announcement until the declaration of results.",
    options: [
      { label: "Back to Main Menu", next: "initial" }
    ]
  },
  nota: {
    message: "NOTA (None Of The Above) is an option on the EVM. It allows you to express that you do not support any of the candidates contesting in your area.",
    options: [
      { label: "Back to Main Menu", next: "initial" }
    ]
  }
};
