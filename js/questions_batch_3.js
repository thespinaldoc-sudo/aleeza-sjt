// ===== BATCH 3: Foundation difficulty, hospital & GP-practice settings =====
// 20 RANKING (sjt_071-090) + 15 MULTI_SELECT (sjt_091-105)
// Appends to SJT_QUESTIONS declared in questions.js (must load first).
// Rewritten from scratch (previous version had an explanation/letter mismatch bug).

SJT_QUESTIONS.push(

// ---------- RANKING (Part 1) ----------

{
  id: "sjt_071",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You are the ward pharmacist reviewing Mr Dean, 68, before discharge. He tells you he has been skipping his diuretic on some days because it makes him need the toilet too often during his long shifts as a bus driver.",
  options: {
    A: "Explore his concerns about timing, discuss a dose-timing adjustment with the team, and agree a plan that fits his working day.",
    B: "Tell him the diuretic is essential and he must take it exactly as prescribed.",
    C: "Suggest he just stop the diuretic on working days since he seems to be managing his symptoms without it.",
    D: "Note his non-adherence in the discharge summary and move on to the next patient.",
    E: "Refer him to a renal specialist for further assessment before discharge."
  },
  correctOrder: ["A", "B", "D", "E", "C"],
  explanation: {
    rationale: "The real barrier here is practical, not a lack of understanding — solving it means adjusting the plan to fit his life, not just repeating the instruction or working around it silently.",
    A: "Most appropriate — identifies the real barrier and solves it collaboratively so he can actually take the medicine as intended. (Priority Pyramid level 2 — patient-centred care: meeting what he actually needs right now.)",
    B: "Second — correctly reinforces why it matters, though on its own doesn't solve his practical problem. (Golden Rule 1 — patient safety always comes first.)",
    C: "Least appropriate — endorsing unsupervised dose omission risks fluid overload and undermines the treatment plan entirely. (Priority Pyramid level 1 — immediate safety.)",
    D: "Third — documents the issue but takes no action to actually help him. (Golden Rule 4 — document everything contemporaneously.)",
    E: "Fourth — an unnecessary specialist referral when the issue is dose-timing, not renal function. (Priority Pyramid level 3 — least disruptive action: this skips a simpler fix.)"
  }
},

{
  id: "sjt_072",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You are counselling Mrs Iqbal before discharge after a new diagnosis of atrial fibrillation. She becomes tearful and says her sister had a stroke and she is now terrified to leave the house.",
  options: {
    A: "Suggest she speak to a counsellor about her anxiety before you continue the discharge counselling.",
    B: "Acknowledge her fear directly, explain clearly how the anticoagulant reduces her stroke risk, and check what specifically is worrying her.",
    C: "Ask the ward nurse to comfort her while you finish the drug chart review.",
    D: "Tell her the anticoagulant will fix the problem so there is nothing to worry about.",
    E: "Give her the printed leaflet and suggest she read it at home when she feels calmer."
  },
  correctOrder: ["B", "A", "C", "E", "D"],
  explanation: {
    rationale: "A frightened patient needs her specific fear acknowledged and addressed with real information before anything else is useful — brushing past it or deferring it doesn't meet her actual need.",
    A: "Second — a reasonable onward suggestion, though it shouldn't replace addressing her immediate question today. (Core theme: Communication.)",
    B: "Most appropriate — direct, honest engagement with her fear plus accurate information tailored to what's worrying her. (Priority Pyramid level 2 — patient-centred care.)",
    C: "Third — delegates emotional support rather than engaging yourself, though it does ensure she isn't left alone. (Core theme: Team Working.)",
    D: "Least appropriate — dismissive reassurance that doesn't engage with her actual fear or check her understanding. (Priority Pyramid level 2 — patient-centred care: this fails to meet what she needs right now.)",
    E: "Fourth — written information alone doesn't address an emotional fear in the moment. (Core theme: Communication.)"
  }
},

{
  id: "sjt_073",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "On a surgical ward, a junior doctor asks you to advise on adjusting insulin doses for a patient with brittle type 1 diabetes who is nil by mouth before theatre. Diabetes management is outside your usual practice area.",
  options: {
    A: "Ask your supervising pharmacist for guidance while flagging the case is time-sensitive.",
    B: "Look up a general sliding-scale protocol and apply it without further input.",
    C: "Explain this is outside your competence and contact the diabetes specialist nurse or the on-call diabetes team for input.",
    D: "Tell the doctor you're not confident advising on this and suggest they proceed however they think best.",
    E: "Give your best estimate of the adjustment since the doctor is waiting and the patient needs an answer soon."
  },
  correctOrder: ["C", "A", "B", "D", "E"],
  explanation: {
    rationale: "Perioperative management of brittle diabetes needs specialist input; recognising the limit of your competence and directing to the right expertise is safer than guessing or stepping back entirely.",
    A: "Second — appropriately escalates internally while keeping the urgency visible. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    B: "Third — attempts a safer, referenced approach but still applies a general protocol to a complex individual case. (Golden Rule 3 — never act outside your competence.)",
    C: "Most appropriate — clearly identifies the competence boundary and routes to the specialist team who manage this day to day. (Golden Rule 3 — never act outside your competence.)",
    D: "Fourth — abdicates responsibility rather than helping find the right expertise. (Core theme: Working Within Remit.)",
    E: "Least appropriate — guessing on insulin dosing for a brittle diabetic pre-theatre carries serious harm potential. (Priority Pyramid level 1 — immediate safety.)"
  }
},

{
  id: "sjt_074",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A GP asks you, the practice pharmacist, to independently decide whether to switch a patient's antipsychotic following a reported side effect, without a psychiatric review. You have not managed antipsychotic switches independently before.",
  options: {
    A: "Make the switch since the GP has effectively delegated the decision to you.",
    B: "Research the switch carefully yourself and present options to the GP, while being clear the final independent decision needs specialist input.",
    C: "Decline to be involved at all and leave the decision entirely to the GP.",
    D: "Ask the GP to arrange psychiatric input or refer to the mental health team before any switch is made.",
    E: "Suggest a commonly used alternative from memory without checking current guidance."
  },
  correctOrder: ["D", "B", "C", "E", "A"],
  explanation: {
    rationale: "Antipsychotic switches carry real risk and specialist nuance; the right move is directing to appropriate psychiatric input, not accepting an inappropriate delegation of a decision beyond your remit.",
    A: "Least appropriate — accepting a clinical decision outside your competence because it was offered to you is a serious remit breach. (Golden Rule 9 — pre-regs, and pharmacists outside their competence, are not authorised to make independent decisions of this kind.)",
    B: "Second — contributes useful research while being explicit about the limits of your role. (Priority Pyramid level 4 — gather information.)",
    C: "Third — safe but unhelpfully passive when you could add value by prompting the right referral. (Core theme: Working Within Remit.)",
    D: "Most appropriate — routes the decision to the specialist input it actually needs. (Golden Rule 3 — never act outside your competence.)",
    E: "Fourth — suggesting a switch from memory without current guidance risks an inappropriate recommendation. (Golden Rule 3 — never act outside your competence.)"
  }
},

{
  id: "sjt_075",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A pharmaceutical company representative offers to take you and your supervising pharmacist to an expensive dinner to discuss their new product range.",
  options: {
    A: "Ask your supervising pharmacist whether this kind of hospitality is normal before deciding.",
    B: "Accept, since your supervising pharmacist is also going and it must be fine.",
    C: "Attend but pay for your own meal to avoid any conflict of interest.",
    D: "Attend the dinner but avoid discussing the product to stay neutral.",
    E: "Politely decline the dinner and suggest a short, formal product information session at the pharmacy instead."
  },
  correctOrder: ["E", "A", "C", "D", "B"],
  explanation: {
    rationale: "Accepting hospitality from industry creates a real or perceived conflict of interest; the professional response is to decline and offer a neutral alternative for genuinely useful information.",
    A: "Second — a reasonable check, though the answer to whether it's appropriate is already established by the professional standards. (Core theme: Professional Integrity & Ethics.)",
    B: "Least appropriate — a senior colleague also attending doesn't make an inappropriate hospitality arrangement acceptable. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest.)",
    C: "Third — reduces but doesn't eliminate the appearance of a conflict of interest. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest.)",
    D: "Fourth — attending an expensive dinner still creates a perception problem even without discussing the product. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    E: "Most appropriate — avoids the conflict of interest entirely while still allowing legitimate product information. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest.)"
  }
},

{
  id: "sjt_076",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You made a dispensing near-miss earlier in your shift that was caught before reaching the patient. No one else noticed. Your supervising pharmacist has since gone home.",
  options: {
    A: "Record the near-miss accurately in the incident log yourself, including what happened and what you learned.",
    B: "Wait until your supervisor is back in a few days to decide together whether it needs logging.",
    C: "Log it, but describe it vaguely so it isn't obviously attributable to you.",
    D: "Mention it briefly to a colleague informally instead of logging it formally.",
    E: "Say nothing since no patient was harmed and it would only cause unnecessary concern."
  },
  correctOrder: ["A", "B", "D", "E", "C"],
  explanation: {
    rationale: "Near-miss reporting exists to catch systemic risk before it causes harm; honest, prompt, accurate recording matters most when no one else would otherwise know.",
    A: "Most appropriate — honest, contemporaneous, complete recording regardless of who is watching. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    B: "Second — eventually gets recorded but the unnecessary delay reduces its value for learning and safety. (Golden Rule 4 — document everything contemporaneously.)",
    C: "Least appropriate — deliberately obscuring your involvement in a formal safety record is dishonest. (Golden Rule 7 — falsifying records is a fitness to practise matter — always.)",
    D: "Third — some transparency but bypasses the formal system meant to capture and act on the learning. (Golden Rule 4 — document everything contemporaneously.)",
    E: "Fourth — staying silent because it was caught in time misses a genuine opportunity to improve safety. (Priority Pyramid level 1 — immediate safety.)"
  }
},

{
  id: "sjt_077",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You are asked to sign off a controlled drug destruction as a witness, but you did not actually watch the full destruction take place — you were called away partway through.",
  options: {
    A: "Sign it but add a note that you were called away partway through.",
    B: "Decline to sign and explain that you did not witness the full process, so a proper re-witnessing is needed.",
    C: "Ask the other person to describe what happened after you left and sign based on their account.",
    D: "Sign it and say nothing, since raising it would be awkward and slow things down.",
    E: "Sign it anyway, since the person destroying the drugs is trustworthy and it was probably fine."
  },
  correctOrder: ["B", "A", "C", "E", "D"],
  explanation: {
    rationale: "Witnessing controlled drug destruction is a legal safeguard that only works if genuinely observed in full — signing without having actually witnessed it undermines the entire purpose.",
    A: "Second — more honest than signing outright, though a partial witness note still isn't a valid full witnessing. (Golden Rule 4 — document everything contemporaneously.)",
    B: "Most appropriate — refuses to certify something you didn't actually witness and arranges for it to be done properly. (Golden Rule 7 — falsifying records is a fitness to practise matter — always.)",
    C: "Third — a second-hand account still isn't the same as having witnessed it yourself. (Golden Rule 7 — falsifying records is a fitness to practise matter — always.)",
    D: "Least appropriate — signing as a witness to something you didn't see, and staying silent about it, is a direct integrity breach. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    E: "Fourth — trust in a colleague doesn't substitute for the legal requirement of actual witnessing. (Golden Rule 7 — falsifying records is a fitness to practise matter — always.)"
  }
},

{
  id: "sjt_078",
  theme: "Team Working",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "During a busy ward round, a doctor publicly criticises your drug history in front of the whole team, saying it is 'sloppy and incomplete.' You believe the history was thorough and accurate.",
  options: {
    A: "Complain about the doctor to your supervising pharmacist straight after the round.",
    B: "Apologise immediately even though you believe the history was accurate, just to move the round along.",
    C: "Calmly ask to discuss the specific concern with the doctor privately after the round.",
    D: "Say nothing at the time, and also say nothing afterwards.",
    E: "Argue back immediately in front of the team to defend your work."
  },
  correctOrder: ["C", "A", "B", "D", "E"],
  explanation: {
    rationale: "A public criticism you disagree with is best addressed calmly and privately, at the right moment — not through a public argument, nor by simply absorbing it and moving on.",
    A: "Second — reasonable to seek support afterwards, though going directly to the doctor first is usually more constructive. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    B: "Third — keeps things smooth in the moment but concedes a point you don't actually agree with. (Core theme: Communication.)",
    C: "Most appropriate — professional, private, and gives the disagreement a proper hearing without disrupting patient care. (Core theme: Team Working.)",
    D: "Fourth — avoiding it entirely leaves a legitimate professional disagreement unresolved. (Core theme: Team Working.)",
    E: "Least appropriate — a public argument during a ward round disrupts patient care and damages the working relationship. (Priority Pyramid level 3 — least disruptive action: this is the opposite of that.)"
  }
},

{
  id: "sjt_079",
  theme: "Team Working",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A healthcare assistant on the ward asks you to explain a drug interaction to a patient's family because 'pharmacists are better at that.' You are in the middle of a time-sensitive discharge medicines reconciliation.",
  options: {
    A: "Ask the healthcare assistant to tell the family a pharmacist isn't available today.",
    B: "Drop the reconciliation immediately to go and speak to the family.",
    C: "Tell the healthcare assistant to explain it themselves since they asked.",
    D: "Briefly explain to the healthcare assistant that you're tied up, and agree a specific time you'll come and speak to the family shortly.",
    E: "Ignore the request and continue your task without responding."
  },
  correctOrder: ["D", "B", "C", "E", "A"],
  explanation: {
    rationale: "The family's question deserves a proper answer from the right person, but a time-sensitive discharge task also matters — a brief, clear plan that covers both is better than dropping one entirely or ignoring the request.",
    A: "Least appropriate — turning the family away entirely leaves a genuine safety question unanswered. (Priority Pyramid level 2 — patient-centred care: this fails to meet what they need.)",
    B: "Second — prioritises the family reasonably, though it risks an error in the reconciliation you were mid-way through. (Priority Pyramid level 2 — patient-centred care.)",
    C: "Third — delegating a clinical drug interaction explanation to a healthcare assistant isn't appropriate to their scope. (Core theme: Working Within Remit.)",
    D: "Most appropriate — meets the family's need without abandoning a time-sensitive safety task, and communicates clearly with the colleague. (Core theme: Communication.)",
    E: "Fourth — ignoring a colleague's request outright is poor teamwork even under time pressure. (Core theme: Team Working.)"
  }
},

{
  id: "sjt_080",
  theme: "Communication",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You are explaining a new inhaler technique to Mr Osei before discharge. He nods along and says 'yes, got it' after every step, but you notice he is holding the inhaler upside down.",
  options: {
    A: "Repeat the same explanation once more in exactly the same words.",
    B: "Accept his verbal confirmation since he says he understands.",
    C: "Give him the written leaflet instead and move on.",
    D: "Note in the discharge summary that inhaler counselling was given.",
    E: "Gently point out what you've noticed, demonstrate the correct technique yourself, and ask him to show you."
  },
  correctOrder: ["E", "A", "C", "D", "B"],
  explanation: {
    rationale: "Verbal confirmation doesn't guarantee understanding — a physical demonstration and teach-back is the only way to confirm he can actually use the inhaler correctly.",
    A: "Second — repeating verbally may help a little but doesn't address that this is a technique problem, not a knowledge problem. (Core theme: Communication.)",
    B: "Least appropriate — trusting a verbal 'yes' when you've directly observed he's doing it wrong ignores clear evidence in front of you. (Core theme: Communication.)",
    C: "Third — written information doesn't fix a physical technique error that needs demonstration. (Core theme: Communication.)",
    D: "Fourth — documenting counselling as given when it clearly hasn't worked risks a false record. (Golden Rule 4 — document everything contemporaneously.)",
    E: "Most appropriate — demonstrates and checks his actual technique, not just his verbal claim. (Core theme: Communication.)"
  }
},

{
  id: "sjt_081",
  theme: "Communication",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A patient's daughter phones the ward asking for a full update on her father's new diagnosis and medication changes. Your patient has capacity and has not given consent for information to be shared with his daughter.",
  options: {
    A: "Explain to the daughter that you cannot share his information without his consent, and offer to ask him if he is happy for you to call her back.",
    B: "Ask her to put her father on the phone so he can decide there and then.",
    C: "Give her the full update since she is clearly a concerned family member.",
    D: "Tell her you cannot discuss it and end the call with no further offer of help.",
    E: "Give her a general summary but leave out specific drug names."
  },
  correctOrder: ["A", "B", "D", "E", "C"],
  explanation: {
    rationale: "A capacitous patient's consent governs what can be shared with family, however well-intentioned the request — the right response protects confidentiality while still trying to help.",
    A: "Most appropriate — protects confidentiality while offering a genuine path to resolve it properly. (Core theme: Confidentiality & Consent.)",
    B: "Second — a workable way to get consent directly, though it isn't always practical if he isn't available. (Core theme: Confidentiality & Consent.)",
    C: "Least appropriate — sharing full medical information with a family member without the patient's consent is a clear confidentiality breach. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy, and by extension cannot share their details, without proper consent.)",
    D: "Third — correctly protects confidentiality but is unhelpfully abrupt with no next step offered. (Core theme: Communication.)",
    E: "Fourth — still discloses patient information without consent, just with less detail. (Core theme: Confidentiality & Consent.)"
  }
},

{
  id: "sjt_082",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "While preparing medicines in the clean room, you notice a colleague has not changed gloves between handling two different patients' medication trays, in breach of infection control protocol.",
  options: {
    A: "Report it formally as an incident without speaking to your colleague first.",
    B: "Point it out to your colleague calmly and immediately so they can correct it before continuing.",
    C: "Mention it to your supervising pharmacist after the shift instead of addressing it now.",
    D: "Say nothing since it's a minor breach and you don't want to seem like you're policing them.",
    E: "Make a mental note to watch more closely next time but don't say anything now."
  },
  correctOrder: ["B", "A", "C", "E", "D"],
  explanation: {
    rationale: "An in-the-moment infection control breach is best corrected immediately and directly, since delay or silence lets the risk continue.",
    A: "Second — appropriately escalates a safety concern, though speaking to the colleague directly first is usually more immediate and constructive. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    B: "Most appropriate — addresses the risk immediately, giving the colleague the chance to correct it straight away. (Priority Pyramid level 1 — immediate safety.)",
    C: "Third — eventually raises it but the delay means the immediate risk isn't addressed. (Priority Pyramid level 1 — immediate safety.)",
    D: "Least appropriate — staying silent about a genuine infection control breach because it feels awkward lets a real risk continue unaddressed. (Priority Pyramid level 1 — immediate safety.)",
    E: "Fourth — passively watching does nothing to correct the current breach. (Core theme: Infection Control & Safety.)"
  }
},

{
  id: "sjt_083",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A patient on the ward with a suspected but unconfirmed C. difficile infection is due to be moved to a bay with other patients because of bed pressure, before isolation precautions have been discussed.",
  options: {
    A: "Mention it informally to a colleague but not to anyone who can act on it.",
    B: "Wait to see if the move happens before deciding whether to raise it.",
    C: "Raise the infection risk with the nurse in charge immediately, before the move happens.",
    D: "Move the patient's medication chart to the new bay without commenting on the infection risk.",
    E: "Say nothing since bed management decisions aren't your responsibility."
  },
  correctOrder: ["C", "A", "B", "D", "E"],
  explanation: {
    rationale: "A suspected transmissible infection is a safety issue that needs raising with someone who can act, before the risk materialises, not after.",
    A: "Second — some attempt to flag it, though not to someone who can actually change the plan. (Core theme: Communication.)",
    B: "Third — waiting risks the move happening before anything is done. (Priority Pyramid level 1 — immediate safety.)",
    C: "Most appropriate — raises the safety concern promptly with the person able to act on it, before the risk occurs. (Priority Pyramid level 1 — immediate safety.)",
    D: "Fourth — continuing your own task without commenting on a real infection risk you've noticed misses an opportunity to prevent harm. (Core theme: Infection Control & Safety.)",
    E: "Least appropriate — treating a genuine infection control risk as someone else's problem entirely ignores your professional duty to flag patient safety concerns. (Priority Pyramid level 1 — immediate safety.)"
  }
},

{
  id: "sjt_084",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A 15-year-old attends the GP surgery alone asking for contraceptive advice and says she does not want her parents to know. She appears mature and understands the implications of what she's asking.",
  options: {
    A: "Tell her she must bring a parent before you can discuss anything.",
    B: "Give general information only, without properly assessing her understanding first.",
    C: "Provide the advice but tell her you will need to inform her parents afterwards regardless.",
    D: "Assess her understanding properly (Gillick competence) and, if she meets the threshold, provide confidential advice as you would for any patient.",
    E: "Refuse to engage with the topic at all given her age."
  },
  correctOrder: ["D", "B", "C", "E", "A"],
  explanation: {
    rationale: "A young person who is properly assessed as Gillick competent is entitled to confidential advice without automatic parental involvement — the assessment itself is the essential first step, not an assumption either way.",
    A: "Least appropriate — insisting on parental involvement without any competence assessment directly contradicts Gillick principles and could deter her from seeking safe advice at all. (Golden Rule 8 — Gillick competence applies to under-16s — parental consent is not always required.)",
    B: "Second — offers some help but skips the competence assessment that should come first. (Golden Rule 8 — Gillick competence applies to under-16s.)",
    C: "Third — undermines confidentiality by planning to disclose regardless of her competence or wishes. (Golden Rule 8 — Gillick competence applies to under-16s.)",
    D: "Most appropriate — follows the correct process: assess competence properly, then respond accordingly. (Golden Rule 8 — Gillick competence applies to under-16s — parental consent is not always required.)",
    E: "Fourth — refusing to engage at all fails a patient who may well be entitled to confidential advice. (Priority Pyramid level 2 — patient-centred care.)"
  }
},

{
  id: "sjt_085",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A patient's employer calls the GP surgery asking to confirm whether the patient has been prescribed medication for a mental health condition, saying it is 'for HR purposes.'",
  options: {
    A: "Ask the employer to put the request in writing before deciding.",
    B: "Provide the general category of medication without naming the specific drug.",
    C: "Refuse to answer but don't explain why, and end the call abruptly.",
    D: "Confirm only that the patient is registered at the practice, without further detail.",
    E: "Explain that you cannot confirm or discuss any patient's information with a third party without their explicit consent."
  },
  correctOrder: ["E", "A", "C", "D", "B"],
  explanation: {
    rationale: "An employer has no automatic right to any patient information, including something as basic as registration status, without the patient's explicit consent — the correct response is a clear, professional refusal.",
    A: "Second — buys time correctly, though the underlying answer would still need to be a refusal without consent. (Core theme: Confidentiality & Consent.)",
    B: "Least appropriate — disclosing any detail about a mental health prescription to an employer without consent is a serious confidentiality breach. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy.)",
    C: "Third — correctly refuses but the lack of explanation is unprofessional, even though no information was disclosed. (Core theme: Communication.)",
    D: "Fourth — even confirming registration status without consent is an unnecessary disclosure. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy.)",
    E: "Most appropriate — a clear, correct, professional refusal that protects the patient fully. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy, and the same principle extends to any disclosure without consent.)"
  }
},

{
  id: "sjt_086",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Your clinical supervisor gives you feedback that your medicines reconciliation is accurate but consistently slower than expected for the ward, and this is starting to affect the team's workflow.",
  options: {
    A: "Ask for specific examples, and agree a focused plan (e.g. a time-boxed practice session or a checklist) to build speed without losing accuracy.",
    B: "Try to work faster immediately without discussing what's actually slowing you down.",
    C: "Get defensive, since accuracy should matter more than speed.",
    D: "Agree the feedback is fair but take no further action.",
    E: "Ask a colleague to quietly help you catch up rather than address the underlying issue."
  },
  correctOrder: ["A", "B", "D", "E", "C"],
  explanation: {
    rationale: "Turning feedback into a specific, actionable plan is what actually improves performance — accepting it passively or reacting defensively doesn't move you forward.",
    A: "Most appropriate — treats the feedback as genuinely useful and turns it into a concrete plan. (Core theme: Personal Development.)",
    B: "Second — shows willingness to improve, though without understanding the actual cause it may not stick. (Core theme: Personal Development.)",
    C: "Least appropriate — dismissing constructive feedback defensively closes off any chance to actually improve. (Core theme: Personal Development.)",
    D: "Third — accepting feedback without any follow-up action wastes an opportunity to improve. (Core theme: Personal Development.)",
    E: "Fourth — papering over the issue with informal help doesn't address the underlying skill gap. (Core theme: Team Working.)"
  }
},

{
  id: "sjt_087",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A nurse on the ward asks you, as the pharmacist, to cannulate a patient because 'you're the only one free right now' and the patient needs IV fluids urgently.",
  options: {
    A: "Help locate another appropriately trained member of staff while staying with the patient.",
    B: "Explain clearly that cannulation is outside your clinical competence and immediately find someone who can do it safely.",
    C: "Say no and walk away without helping to find an alternative solution.",
    D: "Attempt it since the patient needs fluids urgently and no one else seems available.",
    E: "Watch a colleague do it once and then attempt it yourself next time to build the skill."
  },
  correctOrder: ["B", "A", "C", "E", "D"],
  explanation: {
    rationale: "Urgency doesn't remove the need for a task to be done by someone competent to do it safely — the right response finds the right person quickly, not attempts it yourself.",
    A: "Second — actively helps solve the problem within your own proper role. (Core theme: Team Working.)",
    B: "Most appropriate — clearly and quickly identifies the competence issue and gets the right help moving. (Golden Rule 3 — never act outside your competence.)",
    C: "Third — correctly declines but doesn't help solve the actual problem for the patient. (Core theme: Team Working.)",
    D: "Least appropriate — attempting a clinical procedure you are not trained or authorised to perform risks direct patient harm. (Priority Pyramid level 1 — immediate safety.)",
    E: "Fourth — 'building the skill' by attempting an unqualified procedure is not an appropriate route to competence. (Golden Rule 3 — never act outside your competence.)"
  }
},

{
  id: "sjt_088",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A GP asks you to authorise a repeat prescription for a high-risk drug under a shared-care arrangement, but the required recent blood monitoring results are missing from the record.",
  options: {
    A: "Authorise a shorter interim supply while actively chasing the missing results.",
    B: "Ask the GP directly whether they are happy to take responsibility for authorising without the monitoring.",
    C: "Chase the missing monitoring results before authorising, and hold the prescription until they're available.",
    D: "Decline entirely and say nothing further, leaving the patient without their medication.",
    E: "Authorise it anyway since the GP asked and the patient has been stable previously."
  },
  correctOrder: ["C", "A", "B", "D", "E"],
  explanation: {
    rationale: "Shared-care monitoring requirements exist specifically to catch harm before it happens with high-risk drugs — authorising without the required results defeats the purpose of the safeguard.",
    A: "Second — a reasonable practical compromise that keeps the patient covered while still chasing the missing safeguard. (Priority Pyramid level 3 — least disruptive action.)",
    B: "Third — clarifies responsibility, though it risks the monitoring gap being overlooked if the GP simply says yes. (Golden Rule 3 — never act outside your competence.)",
    C: "Most appropriate — holds the line on the safety requirement while actively working to resolve it quickly. (Golden Rule 1 — patient safety always comes first.)",
    D: "Fourth — leaving the patient with no medication and no explanation is unhelpful even though declining itself was correct. (Core theme: Patient-Centred Care.)",
    E: "Least appropriate — authorising a high-risk drug without the required monitoring bypasses a safety check that exists for good reason. (Golden Rule 1 — patient safety always comes first.)"
  }
},

{
  id: "sjt_089",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You are asked to independently counsel a patient starting a complex chemotherapy regimen as part of a new oncology clinic, a role usually performed only by the specialist oncology pharmacist, who is on leave today.",
  options: {
    A: "Do your best to cover the session using general knowledge of chemotherapy.",
    B: "Offer to do a general safety-netting conversation only, being explicit that full regimen counselling still needs the specialist.",
    C: "Ask the patient to look up the information online in the meantime.",
    D: "Explain that this counselling needs the specialist oncology pharmacist and arrange for the appointment to be rebooked or covered by another appropriately trained colleague.",
    E: "Cancel the appointment without explanation and leave the patient to find out why themselves."
  },
  correctOrder: ["D", "B", "C", "E", "A"],
  explanation: {
    rationale: "Complex chemotherapy counselling needs specialist competence; recognising that boundary and arranging proper cover protects the patient far more than attempting to fill the gap yourself.",
    A: "Least appropriate — attempting complex chemotherapy counselling outside your competence risks the patient receiving incomplete or inaccurate safety information. (Golden Rule 3 — never act outside your competence.)",
    B: "Second — adds some genuine value within your own competence while being honest about the limit. (Golden Rule 3 — never act outside your competence.)",
    C: "Third — better than nothing, but directing a chemotherapy patient to unverified online sources is a weak substitute for specialist counselling. (Priority Pyramid level 4 — gather information: this outsources it inappropriately.)",
    D: "Most appropriate — recognises the competence gap and arranges appropriate cover rather than leaving the patient uncounselled. (Golden Rule 3 — never act outside your competence.)",
    E: "Fourth — cancelling with no explanation is poor communication even though declining to cover it yourself was correct. (Core theme: Communication.)"
  }
},

{
  id: "sjt_090",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "During a home visit as part of a community pharmacy outreach scheme, an elderly patient asks you to assess a leg wound and tell her whether it looks infected, since her GP appointment isn't for another week.",
  options: {
    A: "Ask her some general questions about how she's feeling to help you judge how urgently she should be seen.",
    B: "Give your opinion on whether it looks infected based on what you can see.",
    C: "Suggest she try an over-the-counter antiseptic and see how it looks in a few days.",
    D: "Tell her to just wait for her existing appointment next week.",
    E: "Explain that formal wound assessment is outside your scope, but help her arrange an urgent GP or district nurse review given her concern."
  },
  correctOrder: ["E", "A", "C", "D", "B"],
  explanation: {
    rationale: "Wound assessment is outside a pharmacist's usual scope and needs the right clinician promptly — helping arrange that review protects her far better than an informal opinion.",
    A: "Second — gathers useful information to help judge urgency, within your own role. (Priority Pyramid level 4 — gather information.)",
    B: "Least appropriate — offering a clinical opinion on wound infection is outside your competence and could delay her getting a proper assessment if reassured incorrectly. (Golden Rule 3 — never act outside your competence.)",
    C: "Third — a reasonable general suggestion but risks masking a genuine infection that needs proper review. (Priority Pyramid level 1 — immediate safety.)",
    D: "Fourth — leaving a possibly worsening wound for a week without any safety-netting is unhelpfully passive. (Priority Pyramid level 1 — immediate safety.)",
    E: "Most appropriate — recognises the scope limit and actively helps get her seen sooner given her concern. (Golden Rule 3 — never act outside your competence.)"
  }
},

// ---------- MULTI_SELECT (Part 2) ----------

{
  id: "sjt_091",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A patient with newly diagnosed hypertension tells you he doesn't want to take 'a tablet every day for the rest of my life' and would rather try lifestyle changes alone, against his GP's advice.",
  options: {
    A: "Explore what specifically concerns him about long-term medication.",
    B: "Explain the real risks of untreated hypertension in plain, balanced terms.",
    C: "Discuss whether a trial period of lifestyle changes with close monitoring is a reasonable shared plan.",
    D: "Tell him he has no choice and must take the medication as prescribed.",
    E: "Refuse to discuss it further and refer him straight back to his GP.",
    F: "Agree with him immediately that medication isn't necessary to avoid conflict.",
    G: "Note his refusal in the record without further discussion.",
    H: "Threaten to discharge him from the practice if he doesn't comply."
  },
  correctAnswers: ["A", "B", "C"],
  explanation: {
    rationale: "A capacitous patient's treatment choice must be respected once he is fully informed — the professional response explores his concerns, gives balanced information, and looks for a workable shared plan.",
    A: "Correct — understanding his actual concern is the starting point for a genuinely useful conversation. (Priority Pyramid level 2 — patient-centred care.)",
    B: "Correct — balanced, accurate risk information lets him make a properly informed decision. (Core theme: Communication.)",
    C: "Correct — a monitored trial respects his autonomy while keeping safety netting in place. (Priority Pyramid level 3 — least disruptive action.)",
    D: "Incorrect — a capacitous adult cannot be forced to take medication against his wishes. (Priority Pyramid level 2 — patient-centred care.)",
    E: "Incorrect — refusing to engage misses a chance to help him reach a safer, informed decision. (Core theme: Communication.)",
    F: "Incorrect — agreeing without proper discussion isn't genuine support, it's avoidance. (Core theme: Communication.)",
    G: "Incorrect — documenting without any attempt at discussion misses the opportunity to help him decide safely. (Golden Rule 4 — document everything contemporaneously, but only after genuine engagement.)",
    H: "Incorrect — threatening discharge over a treatment disagreement is coercive and inappropriate. (Core theme: Professional Integrity & Ethics.)"
  }
},

{
  id: "sjt_092",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "An elderly patient with early dementia is brought to the GP surgery by her son, who does most of the talking and repeatedly answers questions on her behalf during her medication review.",
  options: {
    A: "Assess for yourself what level of involvement in decisions she can currently manage.",
    B: "Ask the son to leave the room so you can speak to her entirely alone regardless of her preference.",
    C: "Let the son answer everything since it's faster and he clearly knows her situation well.",
    D: "Direct questions to the patient herself first wherever possible, even if she needs more time to answer.",
    E: "Acknowledge the son's helpful input while still centring the conversation on the patient.",
    F: "Check with her, if possible, whether she is comfortable with her son being involved.",
    G: "Address all questions to the son from the start.",
    H: "Assume she lacks capacity for the whole conversation because of her diagnosis."
  },
  correctAnswers: ["D", "E", "F"],
  explanation: {
    rationale: "A dementia diagnosis doesn't automatically remove someone's ability to participate — the patient should be centred in her own care as much as she is able, with family involvement respected but not substituted for her voice.",
    A: "Incorrect — a global capacity judgement is a separate, more careful clinical process, not something to casually gauge mid-conversation. (Core theme: Working Within Remit.)",
    B: "Incorrect — forcing separation against her own preference, if she has one, isn't respectful either. (Core theme: Patient-Centred Care.)",
    C: "Incorrect — defaulting to speed over her own participation sidelines the patient unnecessarily. (Priority Pyramid level 2 — patient-centred care.)",
    D: "Correct — keeps her at the centre of decisions about her own care wherever she is able to participate. (Priority Pyramid level 2 — patient-centred care.)",
    E: "Correct — values the son's support without letting it replace her own voice. (Core theme: Communication.)",
    F: "Correct — checking her preference respects her autonomy rather than assuming it. (Core theme: Patient-Centred Care.)",
    G: "Incorrect — addressing everything to the son from the start assumes she cannot participate without ever checking. (Priority Pyramid level 2 — patient-centred care.)",
    H: "Incorrect — assuming a blanket lack of capacity from diagnosis alone is not how capacity actually works — it's decision-specific and must be assessed properly. (Core theme: Working Within Remit.)"
  }
},

{
  id: "sjt_093",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You are asked to cover a specialist anticoagulation clinic for a colleague who is off sick, initiating and adjusting warfarin doses for complex patients — something you have observed but never done independently.",
  options: {
    A: "Offer to observe alongside a competent colleague first, to build towards doing it independently in future.",
    B: "Run the clinic as best you can since someone needs to see the patients today.",
    C: "Make dosing decisions based on what you remember observing previously.",
    D: "Ask patients to come back another day without arranging any alternative cover.",
    E: "Silently hope it goes well and adjust course only if something goes wrong.",
    F: "Delegate the dosing decisions to a nurse who has even less experience with anticoagulation.",
    G: "Explain to your manager that you are not yet competent to run the clinic independently.",
    H: "Suggest the clinic is covered by someone who is already competent, or postponed if that isn't possible."
  },
  correctAnswers: ["G", "H", "A"],
  explanation: {
    rationale: "Anticoagulation dosing carries real harm potential if done incorrectly; recognising you are not yet independently competent and finding proper cover protects patients far better than attempting it under pressure.",
    A: "Correct — a sensible development step that doesn't put today's patients at risk. (Core theme: Personal Development.)",
    B: "Incorrect — running a complex clinic beyond your current competence risks real dosing errors. (Golden Rule 3 — never act outside your competence.)",
    C: "Incorrect — dosing from memory of observation, without genuine competence, is not a safe basis for decisions. (Golden Rule 1 — patient safety always comes first.)",
    D: "Incorrect — turning patients away with no alternative plan leaves them without needed care. (Priority Pyramid level 2 — patient-centred care.)",
    E: "Incorrect — proceeding without addressing the competence gap and hoping for the best is not an acceptable safety approach. (Priority Pyramid level 1 — immediate safety.)",
    F: "Incorrect — passing a high-risk decision to someone even less experienced compounds the safety problem. (Golden Rule 3 — never act outside your competence.)",
    G: "Correct — honestly identifies the competence gap to the person who can arrange proper cover. (Golden Rule 3 — never act outside your competence.)",
    H: "Correct — proposes a genuinely safe solution rather than leaving the gap unaddressed. (Priority Pyramid level 5 — escalate proportionately.)"
  }
},

{
  id: "sjt_094",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A consultant asks you, informally in the corridor, to 'just confirm' that a complex parenteral nutrition regimen is correct, without giving you time to properly check the calculations.",
  options: {
    A: "Take the time you need even if it means the consultant has to wait briefly.",
    B: "Explain that a proper check needs a few minutes with the full prescription and patient details.",
    C: "Ask the consultant to send the prescription through the normal verification process.",
    D: "Politely decline to give an informal verbal confirmation for something this complex and high-risk.",
    E: "Say it's probably fine based on a quick glance to avoid holding things up.",
    F: "Confirm it verbally now and do the proper check afterwards.",
    G: "Avoid the consultant to sidestep the awkward conversation.",
    H: "Agree without looking at it at all, trusting the consultant's experience."
  },
  correctAnswers: ["B", "C", "D"],
  explanation: {
    rationale: "Parenteral nutrition calculations are high-risk and complex; a rushed or informal verbal confirmation removes the safety value of proper verification entirely, regardless of seniority or time pressure.",
    A: "Incorrect — the wait itself isn't the professional action needed, it's about not being pressured into skipping steps; this alone doesn't address the request. (Priority Pyramid level 1 — immediate safety.)",
    B: "Correct — explains exactly what a proper check actually requires. (Golden Rule 1 — patient safety always comes first.)",
    C: "Correct — routes it through the process designed to catch errors. (Priority Pyramid level 3 — least disruptive action: using the existing safe process.)",
    D: "Correct — declines to shortcut a genuinely high-risk verification. (Golden Rule 3 — never act outside your competence when rushed beyond a safe process.)",
    E: "Incorrect — a quick glance is not an adequate check for a high-risk calculation. (Golden Rule 1 — patient safety always comes first.)",
    F: "Incorrect — confirming first and checking later defeats the entire purpose of verification. (Golden Rule 1 — patient safety always comes first.)",
    G: "Incorrect — avoiding the conversation doesn't resolve the safety issue and leaves the consultant without a clear answer. (Core theme: Communication.)",
    H: "Incorrect — trusting seniority instead of independently verifying a high-risk calculation defeats the purpose of the pharmacist check. (Golden Rule 1 — patient safety always comes first.)"
  }
},

{
  id: "sjt_095",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You notice that a locum pharmacist covering your GP practice has been signing off prescriptions faster than seems possible for proper clinical checks, and a colleague mentions they've noticed the same thing.",
  options: {
    A: "Say nothing since the locum is more experienced than you and may just be fast.",
    B: "Confront the locum directly and accusingly in front of patients.",
    C: "Assume it's fine because no obvious errors have been found yet.",
    D: "Gossip about it with other colleagues without raising it formally.",
    E: "Raise the observation with your supervising pharmacist or practice manager.",
    F: "Document specific examples of what you've noticed, with dates, as objectively as possible.",
    G: "Speak to the colleague who also noticed, to compare specific observations before escalating.",
    H: "Wait to see if a serious error happens before doing anything."
  },
  correctAnswers: ["E", "F", "G"],
  explanation: {
    rationale: "A credible pattern suggesting rushed clinical checks is a genuine safety and governance concern that should be raised through proper channels with specific evidence, not ignored or gossiped about.",
    A: "Incorrect — experience doesn't excuse a genuine pattern of rushed clinical checks from being raised. (Golden Rule 1 — patient safety always comes first.)",
    B: "Incorrect — a public, accusatory confrontation in front of patients is unprofessional and disproportionate. (Priority Pyramid level 5 — escalate proportionately.)",
    C: "Incorrect — the absence of a known error yet doesn't mean the underlying risk isn't real. (Priority Pyramid level 1 — immediate safety.)",
    D: "Incorrect — informal gossip doesn't get the concern to anyone who can actually act on it, and risks being unfair. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    E: "Correct — raises a genuine concern through the appropriate route. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    F: "Correct — specific, objective documentation strengthens a concern and supports fair investigation. (Golden Rule 4 — document everything contemporaneously.)",
    G: "Correct — comparing genuine observations with a colleague before escalating is reasonable due diligence, distinct from gossiping. (Core theme: Team Working.)",
    H: "Incorrect — waiting for a serious error before acting on a credible safety concern is not an acceptable approach. (Priority Pyramid level 1 — immediate safety.)"
  }
},

{
  id: "sjt_096",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You are asked by a senior colleague to backdate your signature on a clinical check that you actually completed a day late, 'to keep the records tidy.'",
  options: {
    A: "Explain that the correct approach is to record the true date the check was completed.",
    B: "Raise your discomfort with the request directly with the colleague.",
    C: "Backdate it since a senior colleague asked and it seems like a small thing.",
    D: "Backdate it but keep a private note to yourself of what really happened.",
    E: "Agree this time but refuse if asked again in future.",
    F: "Say nothing and just do what's asked to avoid conflict with a senior colleague.",
    G: "Assume it must be acceptable practice since a senior colleague suggested it.",
    H: "Refuse to backdate the signature, since that would misrepresent when the check actually happened."
  },
  correctAnswers: ["H", "A", "B"],
  explanation: {
    rationale: "Backdating a record misrepresents when something actually happened, regardless of who suggests it or how minor it seems — the correct response is a clear, professional refusal.",
    A: "Correct — explains the correct, honest approach clearly. (Golden Rule 4 — document everything contemporaneously.)",
    B: "Correct — raises the discomfort directly rather than silently complying or silently refusing. (Core theme: Communication.)",
    C: "Incorrect — seniority of the person asking doesn't make backdating a record acceptable. (Golden Rule 7 — falsifying records is a fitness to practise matter — always.)",
    D: "Incorrect — a private note doesn't fix a falsified official record. (Golden Rule 7 — falsifying records is a fitness to practise matter — always.)",
    E: "Incorrect — doing it 'just this once' is still falsifying a record. (Golden Rule 7 — falsifying records is a fitness to practise matter — always.)",
    F: "Incorrect — silent compliance to avoid conflict still results in a falsified record. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    G: "Incorrect — assuming something is acceptable because a senior colleague suggested it doesn't make it so. (Golden Rule 7 — falsifying records is a fitness to practise matter — always.)",
    H: "Correct — refuses to falsify the record's timing, however the request was framed. (Golden Rule 7 — falsifying records is a fitness to practise matter — always.)"
  }
},

{
  id: "sjt_097",
  theme: "Team Working",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "During a multidisciplinary team meeting, you disagree with the proposed medication plan for a patient, but you're the most junior person in the room and everyone else seems to agree with it.",
  options: {
    A: "Stay quiet since everyone more senior seems to already agree.",
    B: "Raise it privately afterwards instead of during the meeting, so as not to seem difficult.",
    C: "Raise your specific clinical concern clearly, even though you're the most junior person present.",
    D: "Explain the reasoning behind your concern so the team can properly consider it.",
    E: "Accept being overruled gracefully if the team, having heard your concern, still disagrees.",
    F: "Insist your view must be followed regardless of the team's discussion.",
    G: "Assume you must be missing something and not worth mentioning it.",
    H: "Bring it up but frame it vaguely so it doesn't sound like real disagreement."
  },
  correctAnswers: ["C", "D", "E"],
  explanation: {
    rationale: "A genuine clinical concern is worth raising clearly regardless of seniority — good team working means contributing your view constructively and accepting a properly considered team decision, not staying silent or being combative.",
    A: "Incorrect — staying silent because of seniority dynamics risks a genuine concern being missed. (Priority Pyramid level 1 — immediate safety.)",
    B: "Incorrect — raising it only after the decision is made misses the chance to actually influence the plan in time. (Core theme: Team Working.)",
    C: "Correct — a genuine safety-relevant concern should be raised regardless of seniority. (Core theme: Team Working.)",
    D: "Correct — explaining the reasoning helps the team make a genuinely informed decision. (Core theme: Communication.)",
    E: "Correct — accepting a properly considered team decision, having raised the concern, is appropriate professional behaviour. (Core theme: Team Working.)",
    F: "Incorrect — insisting on your view regardless of the team's discussion isn't collaborative or proportionate. (Priority Pyramid level 5 — escalate proportionately.)",
    G: "Incorrect — dismissing your own genuine clinical concern without voicing it at all risks missing something important. (Core theme: Team Working.)",
    H: "Incorrect — deliberately vague framing defeats the purpose of raising the concern at all. (Core theme: Communication.)"
  }
},

{
  id: "sjt_098",
  theme: "Team Working",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A colleague you work closely with confides that they are struggling with their mental health and have been making small dispensing errors as a result, but asks you not to tell anyone.",
  options: {
    A: "Promise to keep it completely secret since they asked you to.",
    B: "Say nothing to anyone and hope the errors stop on their own.",
    C: "Tell other colleagues informally so they can 'keep an eye out' too.",
    D: "Cover for their mistakes without addressing the underlying issue.",
    E: "Report it immediately to management without speaking to your colleague first.",
    F: "Encourage them to speak to occupational health or their GP for support.",
    G: "Explain gently that, because patient safety is involved, this can't stay entirely confidential and needs to be raised appropriately.",
    H: "Offer to support them in raising it themselves with a supervisor, rather than doing it behind their back."
  },
  correctAnswers: ["F", "G", "H"],
  explanation: {
    rationale: "Genuine care for a struggling colleague and patient safety aren't in conflict here — the right response supports them while being honest that dispensing errors affecting patients can't simply be kept secret.",
    A: "Incorrect — an unconditional promise of secrecy isn't sustainable once patient safety is involved. (Priority Pyramid level 1 — immediate safety.)",
    B: "Incorrect — hoping errors stop without any action leaves a genuine safety risk unaddressed. (Priority Pyramid level 1 — immediate safety.)",
    C: "Incorrect — informal gossip isn't an appropriate way to manage a genuine safety and wellbeing issue. (Core theme: Confidentiality & Consent.)",
    D: "Incorrect — covering for genuine errors without addressing the cause allows patient safety risk to continue. (Priority Pyramid level 1 — immediate safety.)",
    E: "Incorrect — going straight to management without speaking to your colleague first is disproportionate as a first step, given no immediate danger requires it. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    F: "Correct — points them towards appropriate support. (Core theme: Team Working.)",
    G: "Correct — honest about the limits of confidentiality when patient safety is genuinely affected. (Priority Pyramid level 1 — immediate safety.)",
    H: "Correct — supports them to raise it themselves, which is more constructive than either total silence or going behind their back. (Core theme: Team Working.)"
  }
},

{
  id: "sjt_099",
  theme: "Communication",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You need to explain to a patient with limited English proficiency how to safely titrate a new insulin regimen. A professional interpreter isn't immediately available, but the patient's teenage son offers to translate.",
  options: {
    A: "Try to arrange a professional interpreter, even if it means a short delay.",
    B: "Use simple visual aids (e.g. a dosing chart) alongside whatever language support is available.",
    C: "Check understanding carefully regardless of which translation method is used.",
    D: "Use the son to translate the full complex insulin titration regimen without any professional interpreter.",
    E: "Proceed in English slowly, assuming that's sufficient.",
    F: "Skip detailed counselling and just hand over written instructions in English.",
    G: "Postpone the counselling indefinitely until a professional interpreter happens to be free.",
    H: "Rely entirely on gestures to communicate the dosing schedule."
  },
  correctAnswers: ["A", "B", "C"],
  explanation: {
    rationale: "Complex, high-risk information like insulin titration needs reliable communication — a professional interpreter and visual support, with a genuine understanding check, is far safer than relying on an untrained family member or assuming basic language is enough.",
    A: "Correct — a professional interpreter is the appropriate route for complex, high-risk information. (Priority Pyramid level 1 — immediate safety.)",
    B: "Correct — visual aids support understanding regardless of language barrier. (Core theme: Communication.)",
    C: "Correct — checking understanding is essential whenever there's a language barrier and high-risk information. (Core theme: Communication.)",
    D: "Incorrect — relying on a teenage family member for complex insulin dosing risks both inaccuracy and an inappropriate burden on the son. (Priority Pyramid level 1 — immediate safety.)",
    E: "Incorrect — assuming basic English is enough for high-risk titration instructions without checking is unsafe. (Core theme: Communication.)",
    F: "Incorrect — skipping verbal counselling for complex, high-risk dosing changes removes an important safety check. (Priority Pyramid level 1 — immediate safety.)",
    G: "Incorrect — indefinite postponement leaves the patient without safe guidance on an active insulin regimen. (Priority Pyramid level 1 — immediate safety.)",
    H: "Incorrect — gestures alone are wholly inadequate for communicating a precise, high-risk dosing schedule. (Priority Pyramid level 1 — immediate safety.)"
  }
},

{
  id: "sjt_100",
  theme: "Communication",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You need to tell a patient that a dispensing error meant she received the wrong strength of her regular medication for the past three days, though she has not come to any harm.",
  options: {
    A: "Wait to tell her until you're sure whether it caused any harm.",
    B: "Avoid mentioning the error since she wasn't harmed.",
    C: "Play down what happened to avoid alarming her.",
    D: "Tell her directly, honestly, and promptly what happened.",
    E: "Explain clearly what the error was and what, if anything, she needs to do now.",
    F: "Apologise sincerely and explain what will be done to prevent it happening again.",
    G: "Tell her but blame a colleague for the mistake.",
    H: "Only mention it if she happens to ask about her recent doses herself."
  },
  correctAnswers: ["D", "E", "F"],
  explanation: {
    rationale: "Patients are entitled to be told honestly and promptly about errors affecting them, with a clear explanation and genuine accountability, whether or not harm occurred.",
    A: "Incorrect — delaying disclosure pending a harm assessment isn't necessary or appropriate — she should be told regardless of outcome. (Core theme: Communication.)",
    B: "Incorrect — the absence of harm doesn't remove her right to know an error occurred. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    C: "Incorrect — minimising what happened isn't honest disclosure. (Core theme: Communication.)",
    D: "Correct — honest, prompt disclosure is the right response to any dispensing error. (Golden Rule 4 — document everything contemporaneously, and disclose honestly.)",
    E: "Correct — a clear explanation of what happened and next steps respects her right to know. (Core theme: Communication.)",
    F: "Correct — a genuine apology and explanation of prevention builds trust and is professionally appropriate. (Core theme: Professional Integrity & Ethics.)",
    G: "Incorrect — blaming a colleague when disclosing to a patient is unprofessional and not the point of the conversation. (Core theme: Professional Integrity & Ethics.)",
    H: "Incorrect — only disclosing if she happens to ask is not proactive, honest communication. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)"
  }
},

{
  id: "sjt_101",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You notice the clean room's air pressure monitor has been showing an out-of-range reading for two days, but production of aseptic preparations has continued as normal because no one else seems to have noticed.",
  options: {
    A: "Check the monitor's maintenance and calibration log to understand if this is a known issue.",
    B: "Say nothing since production has continued without any reported problems.",
    C: "Assume someone else must already be aware and dealing with it.",
    D: "Continue producing preparations as normal since nothing has obviously gone wrong yet.",
    E: "Mention it casually to a colleague but not to anyone responsible for the system.",
    F: "Wait until the next scheduled review to bring it up.",
    G: "Raise the reading with whoever is responsible for clean room quality assurance immediately.",
    H: "Recommend pausing aseptic production until the pressure issue is investigated and resolved."
  },
  correctAnswers: ["G", "H", "A"],
  explanation: {
    rationale: "An out-of-range clean room pressure reading is a direct sterility risk for aseptic preparations — it needs immediate, proper escalation rather than assumption or delay, given the potential harm to patients receiving those preparations.",
    A: "Correct — gathering relevant information helps inform the right next step. (Priority Pyramid level 4 — gather information.)",
    B: "Incorrect — no reported problems yet doesn't mean the underlying sterility risk isn't real. (Priority Pyramid level 1 — immediate safety.)",
    C: "Incorrect — assuming someone else is dealing with it isn't a safe basis for inaction on a two-day-old fault. (Priority Pyramid level 1 — immediate safety.)",
    D: "Incorrect — continuing aseptic production with a known pressure fault risks contaminated preparations reaching patients. (Priority Pyramid level 1 — immediate safety.)",
    E: "Incorrect — mentioning it only informally doesn't get it to someone who can actually fix it. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    F: "Incorrect — waiting for a scheduled review delays action on an active sterility risk. (Priority Pyramid level 1 — immediate safety.)",
    G: "Correct — escalates promptly to the person responsible for acting on it. (Priority Pyramid level 1 — immediate safety.)",
    H: "Correct — proposes the appropriately cautious action given the sterility risk. (Golden Rule 1 — patient safety always comes first.)"
  }
},

{
  id: "sjt_102",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A police officer attends the GP surgery asking for a patient's full medication history as part of an investigation, without a warrant or the patient's consent.",
  options: {
    A: "Hand over the full history since it's the police and seems important.",
    B: "Explain that patient information cannot be disclosed without either the patient's consent or an appropriate legal basis such as a court order.",
    C: "Ask the officer what specific legal basis they have for the request.",
    D: "Direct the request to the practice's information governance lead or a senior colleague for proper handling.",
    E: "Provide a partial summary to seem cooperative without full disclosure.",
    F: "Refuse to engage with the officer at all, including about the proper process.",
    G: "Ask the patient to authorise it after the fact once you've already shared it.",
    H: "Share it informally and ask the officer to keep it off the record."
  },
  correctAnswers: ["B", "C", "D"],
  explanation: {
    rationale: "Patient information requires either consent or a proper legal basis before disclosure, even to police — the correct response protects confidentiality while directing the request through the right process.",
    A: "Incorrect — handing over full information without consent or legal basis is a serious confidentiality breach. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy.)",
    B: "Correct — correctly states the legal position on disclosure. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy, and the same principle extends to any disclosure without proper basis.)",
    C: "Correct — establishing the legal basis is the right next step before any disclosure. (Core theme: Confidentiality & Consent.)",
    D: "Correct — this kind of request is exactly what an information governance lead should handle. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    E: "Incorrect — a partial disclosure without proper basis is still an inappropriate disclosure. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy.)",
    F: "Incorrect — refusing to engage with the process at all isn't necessary or professional; there is a proper way to handle this. (Core theme: Communication.)",
    G: "Incorrect — retrospective authorisation after disclosure has already happened doesn't undo an inappropriate breach. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy.)",
    H: "Incorrect — informal, off-the-record disclosure is still an unauthorised breach of confidentiality. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy.)"
  }
},

{
  id: "sjt_103",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You accidentally see a colleague's screen showing a patient's mental health notes while walking past their desk — a patient you happen to know socially outside of work.",
  options: {
    A: "Bring it up with your friend socially since you're worried about them.",
    B: "Tell other mutual friends so they can be supportive too.",
    C: "Use the information to be extra kind to your friend without explaining why.",
    D: "Access the record again later to check on their progress out of concern.",
    E: "Avoid discussing or acting on what you saw in any social context.",
    F: "Say nothing to your friend and never reveal you saw the information.",
    G: "Mention to your colleague, if appropriate, that screens should be positioned away from walkways.",
    H: "Mention what you saw to your colleague as a joke to break the ice."
  },
  correctAnswers: ["E", "F", "G"],
  explanation: {
    rationale: "Confidential information seen accidentally must be treated exactly as if it were never seen — it cannot be acted on socially, shared further, or used to justify accessing the record again, however well-intentioned.",
    A: "Incorrect — raising confidential clinical information socially, even out of concern, is inappropriate. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy.)",
    B: "Incorrect — sharing confidential information further compounds the breach. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy.)",
    C: "Incorrect — acting on information you shouldn't have seen, even subtly, still uses it inappropriately. (Core theme: Confidentiality & Consent.)",
    D: "Incorrect — deliberately accessing the record again without a legitimate work reason is an unauthorised access in its own right. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy.)",
    E: "Correct — accidental exposure to confidential information doesn't create any right to use it socially. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy, and the same principle applies to information seen by accident.)",
    F: "Correct — keeping it completely confidential, including from the patient themselves, is the correct response to accidental exposure. (Core theme: Confidentiality & Consent.)",
    G: "Correct — a reasonable, non-judgemental suggestion to prevent this happening again. (Core theme: Confidentiality & Consent — flagging a system gap in how confidential screens are handled.)",
    H: "Incorrect — joking about confidential information you accidentally saw is a clear breach, not a minor social moment. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)"
  }
},

{
  id: "sjt_104",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "Your annual review feedback says you are clinically strong but rarely ask for help, even when visibly under pressure, and this has occasionally led to avoidable mistakes.",
  options: {
    A: "Agree a practical signal or habit with your team for when you're struggling, so it's easier to ask.",
    B: "Practise asking for help on smaller things first, to build the habit before a high-pressure moment.",
    C: "Dismiss the feedback since your clinical knowledge itself hasn't been questioned.",
    D: "Get defensive and point out that asking for help can look like weakness.",
    E: "Continue as before since the mistakes so far haven't been serious.",
    F: "Assume this is just how you work and it can't really change.",
    G: "Avoid pressured situations altogether rather than addressing the underlying pattern.",
    H: "Reflect honestly on specific recent examples where asking for help earlier would have helped."
  },
  correctAnswers: ["H", "A", "B"],
  explanation: {
    rationale: "Turning this feedback into a genuine change means reflecting honestly and building practical habits, not dismissing it or working around it by avoiding pressure altogether.",
    A: "Correct — a concrete team habit makes the change genuinely achievable. (Core theme: Team Working.)",
    B: "Correct — practising on lower-stakes situations first is a sensible way to build a new habit. (Core theme: Personal Development.)",
    C: "Incorrect — clinical strength doesn't cancel out a genuine pattern that's led to avoidable mistakes. (Core theme: Personal Development.)",
    D: "Incorrect — treating help-seeking as weakness rather than good practice blocks genuine improvement. (Priority Pyramid level 1 — immediate safety: asking for help protects patients.)",
    E: "Incorrect — waiting for a serious mistake before addressing a known pattern is not proactive personal development. (Priority Pyramid level 1 — immediate safety.)",
    F: "Incorrect — assuming a working pattern can't change closes off genuine development. (Core theme: Personal Development.)",
    G: "Incorrect — avoiding pressure altogether doesn't address the underlying pattern and isn't realistic in clinical practice. (Core theme: Personal Development.)",
    H: "Correct — honest reflection on specifics turns vague feedback into something actionable. (Core theme: Personal Development.)"
  }
},

{
  id: "sjt_105",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You realise, on reflection after a difficult shift, that you were short and impatient with a healthcare assistant who was genuinely trying to help, because you were under pressure yourself.",
  options: {
    A: "Let it go without addressing it since everyone has a bad moment sometimes.",
    B: "Avoid the healthcare assistant afterwards to sidestep the awkwardness.",
    C: "Apologise to the healthcare assistant directly and acknowledge you were short with them.",
    D: "Reflect on what specifically triggered your reaction, to reduce the chance of it happening again.",
    E: "Consider whether you need a better strategy for managing pressure during busy shifts.",
    F: "Justify your reaction to yourself because you were under genuine pressure.",
    G: "Mention it to other colleagues instead of addressing it with the person involved.",
    H: "Wait to see if the healthcare assistant brings it up themselves before doing anything."
  },
  correctAnswers: ["C", "D", "E"],
  explanation: {
    rationale: "Genuine personal development means owning the moment directly with the person affected and reflecting honestly on the cause, not letting it pass unaddressed or justifying it to yourself.",
    A: "Incorrect — letting it go without any acknowledgement misses a chance to repair the relationship and reflect. (Core theme: Personal Development.)",
    B: "Incorrect — avoiding the person afterwards doesn't address what happened and can damage team trust. (Core theme: Team Working.)",
    C: "Correct — a direct, genuine apology repairs the relationship and models accountability. (Core theme: Team Working.)",
    D: "Correct — honest reflection on the trigger is how the pattern actually improves. (Core theme: Personal Development.)",
    E: "Correct — proactively addressing how you manage pressure is a constructive next step. (Core theme: Personal Development.)",
    F: "Incorrect — justifying the reaction to yourself blocks genuine reflection and change. (Core theme: Personal Development.)",
    G: "Incorrect — discussing it with others instead of the person affected doesn't repair the actual relationship. (Core theme: Communication.)",
    H: "Incorrect — waiting for the other person to raise it puts the burden on them rather than taking ownership yourself. (Core theme: Personal Development.)"
  }
}

);
