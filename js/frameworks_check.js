// ===== FRAMEWORKS UNDERSTANDING CHECK =====
// Short single-best-answer check. Not a full test — confirms Aleeza has
// actually read the Frameworks screen before the question bank unlocks.
// Unlimited retries; all correct required to pass (see gating logic in index.html).

const FRAMEWORKS_CHECK_QUESTIONS = [
  {
    id: "fw_check_1",
    question: "A patient collapses in the pharmacy. Which level of the Priority Pyramid applies first?",
    options: {
      A: "Gather information",
      B: "Immediate safety",
      C: "Escalate proportionately"
    },
    correct: "B",
    explanation: "Immediate safety is level 1 of the Priority Pyramid — any risk to life or imminent harm is dealt with before anything else, including gathering more information or working out who to escalate to."
  },
  {
    id: "fw_check_2",
    question: "A worried parent calls asking whether their 17-year-old daughter has collected her emergency contraception today. What does Golden Rule 2 tell you to do?",
    options: {
      A: "Confirm she attended, since the parent is clearly concerned",
      B: "You cannot confirm or deny whether any patient attended a pharmacy",
      C: "Ask the parent to prove they are the legal guardian first"
    },
    correct: "B",
    explanation: "Golden Rule 2 is absolute: you cannot confirm or deny whether any patient attended a pharmacy, regardless of who is asking or how reasonable the request sounds. This is the single most commonly tested confidentiality trap in SJT papers."
  },
  {
    id: "fw_check_3",
    question: "You're ranking 5 options for a scenario. What's the FIRST step of the 5-Step Ranking Method?",
    options: {
      A: "Find the option that is clearly the worst",
      B: "Check your order against the Priority Pyramid",
      C: "Identify the patient safety issue, if any"
    },
    correct: "C",
    explanation: "Step 1 is always to identify whether there's a patient safety issue. Everything else — finding the best option, finding the worst, ranking the middle — follows from correctly spotting the safety issue first."
  },
  {
    id: "fw_check_4",
    question: "You're choosing 3 of 8 options. What's the FIRST step of the Choose-3 Method?",
    options: {
      A: "Immediately eliminate options that are clearly wrong (illegal, harmful, dishonest, outside remit)",
      B: "Pick your 3 favourite-sounding options",
      C: "Choose the 3 most proactive-sounding actions"
    },
    correct: "A",
    explanation: "The Choose-3 Method starts by eliminating the clearly-wrong options first — this narrows the field before you have to make harder judgement calls between the remaining plausible ones."
  },
  {
    id: "fw_check_5",
    question: "A pre-registration pharmacist is asked to verify a complex chemotherapy dose with no specialist available. Which core theme does this scenario mainly test?",
    options: {
      A: "Communication",
      B: "Working Within Remit",
      C: "Infection Control & Safety"
    },
    correct: "B",
    explanation: "Recognising the limits of your own competence and escalating rather than acting beyond it is the essence of Working Within Remit — one of the 8 core SJT themes, and one of Aleeza's flagged strengths to keep sharp."
  },
  {
    id: "fw_check_6",
    question: "Based on Aleeza's OSCE feedback, escalation should go via which route first?",
    options: {
      A: "Straight to the GPhC",
      B: "The immediate supervisor, then upward if needed",
      C: "Skip escalation and resolve it independently"
    },
    correct: "B",
    explanation: "Per the Weak Areas note and Golden Rule 5, concerns are raised with the immediate supervisor first — the GPhC comes after internal routes have been tried, not instead of them. This was a specific pattern flagged in Aleeza's real OSCE feedback."
  }
];
