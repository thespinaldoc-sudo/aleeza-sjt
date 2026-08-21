// ===== BATCH 3: Foundation difficulty, hospital & GP-practice settings =====
// 20 RANKING (sjt_071-090) + 15 MULTI_SELECT (sjt_091-105)
// Appends to SJT_QUESTIONS declared in questions.js (must load first).

SJT_QUESTIONS.push(

// ---------- RANKING (Part 1) ----------

{
  id: "sjt_071",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You are the ward pharmacist. Mrs Hendry, 81, is refusing her new statin because she read the patient information leaflet and is frightened by the list of rare side effects. She says she would rather risk a heart attack than 'have my muscles fall apart.'",
  options: {
    A: "Sit with her, acknowledge her fear, explain the real (low) risk in plain terms, and check her understanding before respecting her final decision.",
    B: "Document her refusal in the notes and move on to the next patient.",
    C: "Tell her the side effects are extremely rare and she should just take it.",
    D: "Ask the ward nurse to persuade her to take it instead.",
    E: "Report her refusal to the consultant immediately as a safeguarding concern."
  },
  correctOrder: ["A", "B", "D", "E", "C"],
  explanation: {
    rationale: "A capacitous adult's medicine refusal must be respected once she is properly informed — the priority is addressing her fear with accurate information, not overriding or escalating her decision.",
    A: "Least appropriate — dismissive and didactic, doesn't engage with her actual fear or check she has understood the real risk. (Core theme: Communication.)",
    B: "Second — respects her decision and documents it, though it misses the chance to properly address her fear first. (Golden Rule 4 — document everything contemporaneously.)",
    C: "Most appropriate — genuine engagement with her fear, accurate risk information, and a real check of understanding before respecting her autonomous choice. (Priority Pyramid level 2 — patient-centred care: meeting what she actually needs right now.)",
    D: "Third — delegating persuasion to the nurse doesn't resolve the informational gap and isn't the pharmacist's role to hand off. (Core theme: Team Working.)",
    E: "Fourth — a competent adult declining a statin after being informed is not itself a safeguarding matter; escalating like this is disproportionate. (Priority Pyramid level 5 — escalate proportionately: this doesn't meet that bar.)"
  }
},

{
  id: "sjt_072",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You are counselling Mr Osei before discharge following a first seizure and new diagnosis of epilepsy. He is visibly anxious, asking whether he will lose his driving licence and his job as a delivery driver.",
  options: {
    A: "Tell him you're not sure about the DVLA rules and he should ask his GP.",
    B: "Explain clearly that he must not drive and must inform the DVLA himself, acknowledge how hard this is, and signpost him to occupational and DVLA guidance for next steps.",
    C: "Say his employer will probably understand and he shouldn't worry about his job yet.",
    D: "Tell him not to worry, most people keep their licence eventually.",
    E: "Avoid the driving question and focus only on his medication counselling, since driving isn't a medicines issue."
  },
  correctOrder: ["B", "A", "C", "E", "D"],
  explanation: {
    rationale: "Legally accurate, honest information about DVLA notification requirements is a core part of safe epilepsy discharge counselling — softening or avoiding it leaves him unsafe and uninformed.",
    A: "Least appropriate — factually vague reassurance that could lead him to believe he can keep driving, when he has a legal duty to stop and notify the DVLA. (Golden Rule 1 — patient safety always comes first.)",
    B: "Most appropriate — accurate legal information delivered with empathy, plus practical next steps. (Priority Pyramid level 2 — patient-centred care: what he actually needs to hear and do.)",
    C: "Fourth — the driving question is directly relevant to his safety and legal obligations; avoiding it as 'not a medicines issue' is too narrow a view of the pharmacist's role. (Priority Pyramid level 1 — immediate safety: driving with unstabilised epilepsy is a real risk.)",
    D: "Second — honestly admits the limit of your knowledge and redirects appropriately rather than guessing. (Golden Rule 3 — never act outside your competence, escalate instead.)",
    E: "Third — well-intentioned reassurance but risks giving false comfort about a genuinely uncertain outcome. (Core theme: Communication.)"
  }
},

{
  id: "sjt_073",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "During a structured medication review at a GP practice, Mrs Ibori admits she has been skipping doses of several of her seven regular medicines because she 'can't always afford the prescription charges that month.'",
  options: {
    A: "Suggest she speak to the practice manager about a payment plan.",
    B: "Note it in her record and continue the review without further discussion.",
    C: "Discuss which medicines are most clinically essential, explore a prescription prepayment certificate with her, and flag the affordability issue to her GP for review.",
    D: "Tell her she really must take everything as prescribed or her conditions will get worse.",
    E: "Advise her to prioritise which medicines matter most and skip the rest when money is tight."
  },
  correctOrder: ["C", "A", "B", "D", "E"],
  explanation: {
    rationale: "Cost-driven non-adherence is common and solvable — the priority is identifying practical support (prepayment certificates, exemptions) alongside clinical prioritisation, not just repeating the instruction to comply.",
    A: "Least appropriate — advising a patient to informally ration her own prescribed medicines without clinical guidance risks harm from stopping something clinically essential. (Golden Rule 1 — patient safety always comes first.)",
    B: "Third — at least documents the issue for continuity, but leaves her without any actual help today. (Golden Rule 4 — document everything contemporaneously.)",
    C: "Fourth — restates the obvious without addressing why she isn't adhering; unhelpful and slightly shaming. (Core theme: Communication.)",
    D: "Most appropriate — addresses both the clinical priority and the root cause (cost), and loops in the prescriber. (Priority Pyramid level 2 — patient-centred care: understanding and acting on her real barrier.)",
    E: "Second — a reasonable practical suggestion, though less complete than addressing the clinical prioritisation too. (Core theme: Patient-Centred Care.)"
  }
},

{
  id: "sjt_074",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "On a palliative care ward, the adult daughter of a dying patient on a syringe driver tearfully asks you to 'just increase the morphine so he doesn't suffer any longer — please, can't you just do it now?'",
  options: {
    A: "Increase the dose slightly yourself since it's clearly a compassionate request and he is close to the end of life.",
    B: "Say you'll mention it to the doctor next time they're on the ward.",
    C: "Tell her firmly that what she's asking for is basically euthanasia and you cannot discuss it.",
    D: "Gently explain that you understand her distress, that dose changes must come from the prescribing doctor based on his current symptoms, and offer to find the doctor or nurse in charge now.",
    E: "Ignore the request and busy yourself with paperwork until she calms down."
  },
  correctOrder: ["D", "B", "C", "E", "A"],
  explanation: {
    rationale: "A distressed relative's request for a dose change must be met with compassion but redirected to the prescriber for clinical assessment — a pharmacist cannot unilaterally alter a controlled drug infusion regardless of the emotional context.",
    A: "Most appropriate — compassionate, honest about the process, and takes immediate practical action to get the right person involved. (Golden Rule 9 — pre-regs are not authorised to make independent clinical decisions.)",
    B: "Least appropriate — unilaterally altering a controlled drug infusion dose without prescriber authorisation is a serious safety and professional breach, however compassionate the intent. (Golden Rule 9 — pre-regs are not authorised to make independent clinical decisions.)",
    C: "Third — technically correct about not being able to act unilaterally, but the delivery is harsh and unsupportive at a very difficult moment. (Core theme: Communication.)",
    D: "Second — appropriately defers the decision, though 'next time' isn't urgent enough for a family in acute distress. (Priority Pyramid level 5 — escalate proportionately: this needs faster escalation than implied here.)",
    E: "Fourth — avoids the conversation entirely, leaving a distressed family member unsupported and unheard. (Priority Pyramid level 2 — patient-centred care: this fails to meet an obvious need.)"
  }
},

{
  id: "sjt_075",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A registrar asks you, a pre-registration pharmacist, to independently authorise and set up a complex monoclonal antibody infusion protocol you have never handled before, as 'the specialist nurse is off sick and it needs to go up now.'",
  options: {
    A: "Ask a dispensing technician to help you work it out together.",
    B: "Tell the registrar it's not your job and walk away.",
    C: "Set it up as best you can using the drug's general SPC information.",
    D: "Delay the infusion indefinitely until someone more senior happens to be free.",
    E: "Explain clearly that this is outside your current competence, and immediately contact your supervising pharmacist or the on-call specialist for this protocol."
  },
  correctOrder: ["E", "A", "C", "D", "B"],
  explanation: {
    rationale: "A specialist infusion protocol you've never handled is beyond a pre-reg's independent competence — the correct response is prompt, clear escalation to someone qualified, not guessing or refusing to engage at all.",
    A: "Third — attempting to muddle through with general information for a high-risk unfamiliar protocol is risky, though it at least tries to use a reference source. (Priority Pyramid level 4 — gather information: this falls short of proper verification.)",
    B: "Least appropriate — refusing to engage or help find a solution abandons both the patient and the team in an urgent situation. (Core theme: Team Working.)",
    C: "Second — seeking a second pair of eyes shows good instinct, but a technician isn't the right authority for a specialist clinical decision. (Core theme: Team Working.)",
    D: "Fourth — indefinite delay without actively seeking help could itself harm the patient if the infusion is time-critical. (Priority Pyramid level 1 — immediate safety: inaction has its own risk here.)",
    E: "Most appropriate — clear, honest boundary-setting combined with immediate escalation to the right person. (Golden Rule 3 — never act outside your competence, escalate instead.)"
  }
},

{
  id: "sjt_076",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A GP asks you, on placement at the practice, whether it's safe for a complex patient on three psychiatric medications to simply stop her antidepressant abruptly this week because she's 'fed up with the tablets.'",
  options: {
    A: "Explain that abrupt discontinuation isn't advisable given her regimen, and offer to help the GP put together a safe tapering plan or refer to the mental health team if needed.",
    B: "Suggest the GP just halve the dose for now without a specific plan.",
    C: "Say it should be fine to stop since she wants to.",
    D: "Tell the GP you don't know and to look it up themselves.",
    E: "Say nothing and let the GP decide, since it's their patient."
  },
  correctOrder: ["A", "B", "D", "E", "C"],
  explanation: {
    rationale: "Abrupt discontinuation of psychiatric medication risks discontinuation syndrome and relapse — the pharmacist's role is to proactively bring relevant expertise on safe tapering, not defer entirely or approve stopping outright.",
    A: "Least appropriate — endorsing abrupt discontinuation of psychiatric medication without any safety consideration risks real harm. (Golden Rule 1 — patient safety always comes first.)",
    B: "Most appropriate — uses pharmacist expertise constructively, offers a safe alternative, and involves further support if needed. (Priority Pyramid level 2 — patient-centred care: gives her a genuinely safer path forward.)",
    C: "Third — honestly admits uncertainty, though a more constructive first response (offering to check) would be better. (Golden Rule 3 — never act outside your competence, escalate instead.)",
    D: "Second — shows some clinical caution but an unstructured dose halving without a real plan is still imprecise. (Priority Pyramid level 4 — gather information: more detail is needed before advising confidently.)",
    E: "Fourth — passivity here misses a genuine opportunity to contribute pharmacist expertise to a medicines safety question. (Core theme: Team Working.)"
  }
},

{
  id: "sjt_077",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A nurse urgently asks you to quickly confirm her calculation for an unusual insulin sliding-scale rate before she connects it, as the patient's blood glucose is climbing and she 'just needs someone to say it's right.'",
  options: {
    A: "Ask her to wait while you find your supervising pharmacist, without looking at the calculation yourself first.",
    B: "Check the calculation properly against the prescribed regimen and local protocol before confirming or correcting it with her directly.",
    C: "Recalculate it your own way and give her a different number without explaining why.",
    D: "Tell her it's probably fine and to go ahead.",
    E: "Say you can't help right now as you're busy with something else."
  },
  correctOrder: ["B", "A", "C", "E", "D"],
  explanation: {
    rationale: "A pre-reg can and should verify a calculation against the written protocol within their competence — the priority is a genuine, prompt check, not a rushed guess or an unexplained answer.",
    A: "Least appropriate — confirming a calculation as correct without actually checking it is a serious safety failure for a high-risk insulin regimen. (Golden Rule 1 — patient safety always comes first.)",
    B: "Fourth — declining to help at all when a patient's glucose is actively rising is a missed safety opportunity, even if you are genuinely busy. (Priority Pyramid level 1 — immediate safety.)",
    C: "Second — appropriately cautious about escalating for a high-risk calculation, though not looking at it at all first wastes useful time given the urgency. (Priority Pyramid level 5 — escalate proportionately.)",
    D: "Most appropriate — does the actual verification work needed, safely and promptly, and communicates clearly. (Golden Rule 4 — document everything contemporaneously: a proper check is the basis for anything documented afterward.)",
    E: "Third — recalculating shows effort but giving an unexplained different number without discussion isn't safe communication. (Core theme: Communication.)"
  }
},

{
  id: "sjt_078",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "While tidying the controlled drugs cupboard, you notice the destruction record for a batch of diazepam was dated three days before the actual destruction witness signatures, in your supervising pharmacist's handwriting.",
  options: {
    A: "Report it to the GPhC immediately without speaking to your supervisor first.",
    B: "Mention it to a colleague to see what they think before doing anything.",
    C: "Raise it directly and privately with your supervising pharmacist, ask them to explain, and document what you found and their response.",
    D: "Assume it was a simple dating mistake and say nothing.",
    E: "Quietly correct the date yourself so the record looks consistent."
  },
  correctOrder: ["C", "A", "B", "D", "E"],
  explanation: {
    rationale: "An inconsistent controlled drug destruction record must be raised directly and documented — going straight to informal gossip, silent correction, or premature external reporting all bypass the proper first step.",
    A: "Fourth — assuming an unexplained CD record discrepancy is harmless without checking falls below the expected standard of vigilance. (Golden Rule 4 — document everything contemporaneously.)",
    B: "Least appropriate — altering any record, even to 'fix' it, without authorisation is itself falsification and a serious professional breach. (Golden Rule 7 — falsifying records is a fitness to practise matter, always.)",
    C: "Most appropriate — direct, professional, contemporaneously documented, and gives the colleague a chance to explain first. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    D: "Second — GPhC reporting is a legitimate eventual route for a serious CD record concern, but skipping the internal conversation first makes this premature as a first action. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    E: "Third — discussing with a colleague might feel like due diligence but risks becoming informal gossip about a serious matter rather than addressing it properly. (Core theme: Professional Integrity & Ethics.)"
  }
},

{
  id: "sjt_079",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A pharmaceutical sales representative offers you a free place at an all-expenses-paid overseas conference if you agree to 'mention their new inhaler favourably' when discussing options with prescribers on the ward.",
  options: {
    A: "Accept the conference place but don't actually change what you recommend.",
    B: "Ask if you can bring a colleague along too before deciding.",
    C: "Accept, since attending will genuinely improve your clinical knowledge regardless of the product angle.",
    D: "Politely decline both the offer and any commitment to favour their product, and mention it to your supervising pharmacist.",
    E: "Say no to the conference but agree to mention the inhaler anyway since it costs nothing."
  },
  correctOrder: ["D", "B", "C", "E", "A"],
  explanation: {
    rationale: "Any offer tying personal benefit to promoting a specific product is a conflict of interest that must be declined outright and made transparent — recommendations must be based only on clinical merit.",
    A: "Most appropriate — declines the conflicted offer cleanly and is transparent with your supervisor about what happened. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest.)",
    B: "Least appropriate — accepting a benefit explicitly conditional on favouring a product is a clear conflict of interest, even if you privately intend not to act on it. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest.)",
    C: "Second — still engaging with the conditional offer rather than declining outright, though at least not yet committing to anything. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest.)",
    D: "Third — rationalising acceptance because of the educational value doesn't remove the conflict tied to the explicit condition attached. (Core theme: Professional Integrity & Ethics.)",
    E: "Fourth — declining the gift is right, but still agreeing to favour a product for no legitimate clinical reason is itself the core problem. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)"
  }
},

{
  id: "sjt_080",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You notice a fellow pre-registration pharmacist has ticked off a mandatory competency ('independent patient counselling') in the shared portfolio system as complete, but you were with her all week and never saw her do it unsupervised.",
  options: {
    A: "Mention it to other pre-regs to see if they've noticed the same thing.",
    B: "Correct the entry yourself in the system since you know it's wrong.",
    C: "Say nothing — it's her portfolio and her responsibility, not yours.",
    D: "Report her directly to the GPhC without speaking to her first.",
    E: "Talk to her privately first, explain what you noticed, and encourage her to correct it or speak to your shared tutor."
  },
  correctOrder: ["E", "A", "C", "D", "B"],
  explanation: {
    rationale: "A colleague potentially falsifying a training record is a genuine concern worth raising directly and privately first, giving her the chance to correct it through the proper channel, rather than staying silent or escalating externally straight away.",
    A: "Third — staying silent about a likely false training record doesn't meet the expected standard of professional vigilance, even though it isn't your portfolio. (Golden Rule 7 — falsifying records is a fitness to practise matter, always.)",
    B: "Fourth — GPhC reporting may eventually be right if the internal route fails, but going straight there without ever speaking to her is disproportionate as a first step. (Priority Pyramid level 5 — escalate proportionately.)",
    C: "Most appropriate — direct, private, and gives her a fair chance to put it right through the correct route. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    D: "Least appropriate — altering someone else's official training record yourself, however well-intentioned, is not your authority to do and creates its own integrity problem. (Golden Rule 7 — falsifying records is a fitness to practise matter, always.)",
    E: "Second — checking with peers shows caution but risks turning a serious concern into informal gossip before addressing it directly. (Core theme: Professional Integrity & Ethics.)"
  }
},

{
  id: "sjt_081",
  theme: "Team Working",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "On a consultant-led ward round, you raise a concern that a prescribed dose seems too high for the patient's renal function. The consultant dismisses it in front of the whole team, saying 'just dispense it, I've prescribed worse.'",
  options: {
    A: "Accept the round has moved on, but follow up privately with the consultant afterwards (or your supervising pharmacist if unresolved) with the specific renal-dosing evidence, and hold the dose until it's clarified.",
    B: "Refuse outright to have anything to do with the prescription.",
    C: "Say nothing further and dispense the dose as prescribed.",
    D: "Argue with the consultant in front of the team until they change their mind.",
    E: "Complain about the consultant to the nursing staff instead."
  },
  correctOrder: ["A", "B", "D", "E", "C"],
  explanation: {
    rationale: "A genuine renal-dosing safety concern doesn't disappear because it was dismissed in the moment — the professional response is to hold the dose and pursue it through a calmer, more effective follow-up conversation, not to drop it or make it a public confrontation.",
    A: "Least appropriate — silently proceeding with a dose you believe is unsafe abandons your professional responsibility for the patient. (Golden Rule 1 — patient safety always comes first.)",
    B: "Third — a public argument is unlikely to be effective and damages team dynamics, though it does at least keep pursuing the safety concern. (Core theme: Team Working.)",
    C: "Second — protects the patient by not proceeding, though refusing without any further constructive action leaves the concern unresolved. (Priority Pyramid level 1 — immediate safety.)",
    D: "Most appropriate — protects the patient by holding the dose, and follows up properly with evidence rather than escalating unproductively in the moment. (Golden Rule 1 — patient safety always comes first.)",
    E: "Fourth — raising it with nursing staff instead of the prescriber or your own supervisor doesn't route the concern to someone who can actually resolve it. (Golden Rule 5 — raise concerns directly before going to senior management.)"
  }
},

{
  id: "sjt_082",
  theme: "Team Working",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "The hospital pharmacy is severely short-staffed today. A senior dispensing technician, visibly stressed, asks you to skip the second accuracy check on a batch of prepared medicines 'just this once, to catch up.'",
  options: {
    A: "Do the check but rush it to save time.",
    B: "Explain clearly that the check can't be skipped for safety reasons, and offer to help prioritise or find extra support to manage the backlog instead.",
    C: "Refuse and say nothing else, leaving the backlog unresolved.",
    D: "Agree to skip the check since the team is under real pressure.",
    E: "Report the technician for suggesting it before discussing it with them."
  },
  correctOrder: ["B", "A", "C", "E", "D"],
  explanation: {
    rationale: "A second accuracy check exists specifically to catch dispensing errors — the pressure of being short-staffed doesn't remove that safety requirement, but the concern can be met constructively rather than just refused.",
    A: "Least appropriate — skipping a safety check removes a key error-catching step and directly risks patient harm. (Golden Rule 1 — patient safety always comes first.)",
    B: "Third — correctly protects the check but leaves a colleague under pressure without offering any help. (Core theme: Team Working.)",
    C: "Most appropriate — holds the safety line while genuinely helping solve the underlying pressure the team is under. (Golden Rule 1 — patient safety always comes first.)",
    D: "Second — keeps the check in place, though rushing it risks undermining the very purpose of the check. (Priority Pyramid level 1 — immediate safety.)",
    E: "Fourth — jumping to reporting a stressed colleague for a suggestion, without first discussing it directly, is disproportionate. (Golden Rule 5 — raise concerns directly before going to senior management.)"
  }
},

{
  id: "sjt_083",
  theme: "Communication",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "At a GP practice, Mr Nowak, who speaks limited English, has just been prescribed a new anticoagulant. He nods along to your explanation but you're not confident he has understood the bleeding-risk safety advice.",
  options: {
    A: "Ask a receptionist who speaks a little of his language to quickly translate a summary.",
    B: "Give him the written leaflet only and let him read it at home.",
    C: "Arrange proper interpreter support (in-person, phone, or a trusted family member if he consents) and go through the safety information again with the interpreter's help, checking his understanding directly.",
    D: "Speak more loudly and slowly in English and hope he understands.",
    E: "Skip the detailed safety advice since he seems to be nodding along fine."
  },
  correctOrder: ["C", "A", "B", "D", "E"],
  explanation: {
    rationale: "Anticoagulant safety-netting information (bleeding signs, what to do, when to seek help) is too important to leave to nodding-along comprehension — proper interpreter support is needed to genuinely confirm understanding.",
    A: "Fourth — speaking louder and slower in the same language he already struggles with doesn't meaningfully improve his understanding. (Core theme: Communication.)",
    B: "Most appropriate — uses appropriate interpreter support and actively checks his understanding rather than assuming it. (Core theme: Communication.)",
    C: "Third — written information alone doesn't confirm he can actually read or understand it in a language he's not confident in. (Core theme: Communication.)",
    D: "Second — an informal translator is better than nothing for a high-stakes safety conversation, but isn't as reliable as proper interpreter support. (Priority Pyramid level 2 — patient-centred care.)",
    E: "Least appropriate — skipping essential bleeding-risk safety-netting for an anticoagulant risks him missing a serious warning sign. (Golden Rule 1 — patient safety always comes first.)"
  }
},

{
  id: "sjt_084",
  theme: "Communication",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A discharge summary arrives at the community pharmacy so poorly handwritten and incomplete that you cannot confidently tell whether the patient's warfarin dose has changed from what they were taking before admission.",
  options: {
    A: "Guess the most likely intended dose based on common practice.",
    B: "Ask the patient what dose they think they're supposed to be on now.",
    C: "Dispense using the pre-admission dose since it's the only clear information you have.",
    D: "Contact the discharging ward or prescriber directly to clarify the exact intended dose before dispensing.",
    E: "Dispense nothing and tell the patient to sort it out with their GP themselves."
  },
  correctOrder: ["D", "B", "C", "E", "A"],
  explanation: {
    rationale: "An unclear warfarin dose after discharge is a genuine safety risk — the only reliable fix is going back to the source to clarify, not guessing or defaulting to an assumption.",
    A: "Third — reverting to the known pre-admission dose is a defensible fallback if clarification genuinely can't be obtained in time, but shouldn't be the first move. (Priority Pyramid level 1 — immediate safety.)",
    B: "Least appropriate — guessing a warfarin dose based on 'common practice' rather than the specific patient's actual prescription is dangerous. (Golden Rule 1 — patient safety always comes first.)",
    C: "Most appropriate — directly resolves the ambiguity at its source before any dispensing decision is made. (Priority Pyramid level 4 — gather information: exactly the right move when unclear.)",
    D: "Second — the patient's own understanding is useful supporting information, though it isn't a substitute for confirming with the prescriber for a high-risk drug like warfarin. (Core theme: Communication.)",
    E: "Fourth — leaving a confused patient to sort out their own high-risk anticoagulant dosing unsupported is an abdication of the pharmacist's role. (Golden Rule 1 — patient safety always comes first.)"
  }
},

{
  id: "sjt_085",
  theme: "Communication",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "On the ward, a patient's adult son pulls you aside and asks you to explain his father's new cancer diagnosis and prognosis, adding 'don't mention it's cancer to him directly, he can't handle it — just tell me.'",
  options: {
    A: "Tell the patient directly yourself, overriding the son's request, without involving the clinical team.",
    B: "Agree not to mention it to the patient and give the son the full diagnosis and prognosis.",
    C: "Give the son a vague, softened version of the diagnosis to avoid the word 'cancer.'",
    D: "Refuse to discuss anything at all and walk away without explanation.",
    E: "Explain that decisions about what and how a patient is told belong to the clinical team with the patient's consent, and offer to find the consultant or specialist nurse to discuss this properly with the family."
  },
  correctOrder: ["E", "A", "C", "D", "B"],
  explanation: {
    rationale: "What a patient is told about their own diagnosis is a decision for the clinical team and the patient, not something a family member can direct a pharmacist to withhold — this needs proper escalation, not a unilateral pharmacist decision either way.",
    A: "Most appropriate — correctly identifies this isn't a decision for you to make alone and routes it to the right people. (Golden Rule 3 — never act outside your competence, escalate instead.)",
    B: "Least appropriate — deliberately withholding a cancer diagnosis from the patient himself, on a family member's instruction alone, disregards his right to his own information. (Core theme: Confidentiality & Consent.)",
    C: "Fourth — refusing to engage at all leaves a distressed family member with nowhere to turn, even though not disclosing yourself is correct. (Core theme: Communication.)",
    D: "Third — attempting a middle ground avoids direct confrontation but still risks giving inconsistent or misleading information about a serious diagnosis. (Core theme: Communication.)",
    E: "Second — protects the patient's right to their own information, but doing it yourself without the clinical team is still not the right route. (Priority Pyramid level 5 — escalate proportionately.)"
  }
},

{
  id: "sjt_086",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "In the aseptic unit, you notice a colleague reusing the same syringe to draw up doses for two different patients' preparations, apparently to save time during a busy shift.",
  options: {
    A: "Stop them immediately, explain the cross-contamination risk clearly, and ensure the affected preparations are not used until reviewed.",
    B: "Report it to the unit manager without speaking to your colleague first.",
    C: "Say nothing since it's not your area of the unit.",
    D: "Mention it casually later, once the shift has calmed down.",
    E: "Assume they know what they're doing since they're more experienced than you."
  },
  correctOrder: ["A", "B", "D", "E", "C"],
  explanation: {
    rationale: "Reusing a syringe between patients' aseptic preparations is a serious contamination and cross-infection risk that needs immediate intervention, not a delayed or deferential response.",
    A: "Third — raising it eventually is better than not at all, but delaying when contaminated preparations may already be in use is too slow. (Priority Pyramid level 1 — immediate safety.)",
    B: "Least appropriate — staying silent about a direct contamination risk you witnessed, regardless of whose 'area' it is, fails a basic safety duty. (Core theme: Infection Control & Safety.)",
    C: "Most appropriate — immediate action prevents harm and directly addresses the safety issue at its source. (Golden Rule 1 — patient safety always comes first.)",
    D: "Second — escalating a serious aseptic breach to the unit manager is reasonable, though speaking to your colleague directly and immediately would prevent harm faster. (Priority Pyramid level 1 — immediate safety.)",
    E: "Fourth — assuming experience means it's safe ignores an observed, objectively unsafe practice regardless of seniority. (Golden Rule 1 — patient safety always comes first.)"
  }
},

{
  id: "sjt_087",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "There is a confirmed norovirus outbreak on your ward, with several bays closed. You are due to do the routine medicines round, including patients in the affected bays.",
  options: {
    A: "Wear standard precautions only, without checking the ward's specific outbreak infection control guidance first.",
    B: "Check the ward's current infection control guidance for the outbreak, don the correct PPE, and complete the round for the affected bays following that guidance, prioritising time-critical medicines.",
    C: "Ask a nurse to hand out the medicines in the affected bays instead so you avoid going in at all.",
    D: "Skip the affected bays entirely and don't return until the outbreak is declared over.",
    E: "Do the round exactly as normal, without any extra precautions."
  },
  correctOrder: ["B", "A", "C", "E", "D"],
  explanation: {
    rationale: "During a declared outbreak, patients still need their medicines — the correct response is to follow the specific outbreak infection control guidance properly, not to avoid the round or ignore the guidance.",
    A: "Least appropriate — leaving patients in the affected bays without their medicines for the outbreak's duration risks direct harm from missed doses. (Golden Rule 1 — patient safety always comes first.)",
    B: "Fourth — proceeding with no extra precautions during a confirmed outbreak risks spreading infection further. (Golden Rule 1 — patient safety always comes first.)",
    C: "Third — delegating avoids the infection risk to you but doesn't ensure the nurse has the pharmacist-specific medicines information needed for a safe round. (Core theme: Team Working.)",
    D: "Second — some precautions are better than none, but not checking the specific outbreak guidance risks missing outbreak-specific requirements. (Priority Pyramid level 4 — gather information.)",
    E: "Most appropriate — follows the correct outbreak-specific protocol and still ensures patients get their medicines safely. (Core theme: Infection Control & Safety.)"
  }
},

{
  id: "sjt_088",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "On the ward, the adult daughter of a competent, conscious patient insists on seeing his full medical notes and diagnosis 'because I'm his next of kin and I have a right to know,' while he is briefly out of the bay.",
  options: {
    A: "Tell her firmly that she has no right to any information at all and end the conversation.",
    B: "Ask a nurse to deal with the request instead of you.",
    C: "Explain that you cannot share his information without his consent, and offer to ask him directly whether he's happy for her to be involved when he returns.",
    D: "Show her a summary but not the full notes.",
    E: "Show her the full notes since she is clearly a concerned family member."
  },
  correctOrder: ["C", "A", "B", "D", "E"],
  explanation: {
    rationale: "Being next of kin does not itself grant a right to a competent patient's confidential information — consent must come from the patient himself, though this can be handled with warmth rather than a flat refusal.",
    A: "Fourth — a 'summary' is still disclosure of confidential information without his consent, just a smaller amount. (Core theme: Confidentiality & Consent.)",
    B: "Most appropriate — correctly protects his confidentiality while offering a constructive, patient-centred way to involve her properly. (Core theme: Confidentiality & Consent.)",
    C: "Least appropriate — disclosing a competent adult patient's full notes to a family member without his consent is a clear confidentiality breach. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy — the same principle of not disclosing without consent applies here.)",
    D: "Second — correctly protects his information, though the delivery is unnecessarily harsh for a concerned family member. (Core theme: Confidentiality & Consent.)",
    E: "Third — passes the problem along rather than resolving it, though it does at least avoid disclosing anything yourself. (Core theme: Team Working.)"
  }
},

{
  id: "sjt_089",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A GP practice receptionist, out of personal curiosity rather than any work need, quietly asks you whether a mutual acquaintance who is a registered patient has recently been prescribed anything for a mental health condition.",
  options: {
    A: "Tell her briefly since she works at the practice anyway.",
    B: "Say nothing and just change the subject without explaining why.",
    C: "Report the receptionist to the practice manager immediately without speaking to her first.",
    D: "Politely but clearly explain you cannot share any patient information for reasons unrelated to their care, regardless of who is asking.",
    E: "Give a vague hint without naming the specific medication."
  },
  correctOrder: ["D", "B", "C", "E", "A"],
  explanation: {
    rationale: "Working at a practice does not create a right to patient information outside of legitimate care needs — the request should be declined clearly, and the underlying principle explained rather than just deflected or reported without discussion.",
    A: "Least appropriate — disclosing a patient's mental health prescribing to a colleague purely out of curiosity, with no legitimate care reason, is a clear confidentiality breach. (Core theme: Confidentiality & Consent.)",
    B: "Fourth — a 'vague hint' is still an unauthorised partial disclosure of sensitive health information. (Core theme: Confidentiality & Consent.)",
    C: "Third — a colleague asking informally out of curiosity is a genuine concern worth addressing, but escalating straight to management without a direct conversation first is disproportionate for a first occurrence. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    D: "Most appropriate — clear, direct, and explains the principle so it's understood, not just avoided. (Core theme: Confidentiality & Consent.)",
    E: "Second — correctly avoids disclosure, though not explaining why misses a chance to reinforce the boundary for next time. (Core theme: Confidentiality & Consent.)"
  }
},

{
  id: "sjt_090",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You notice you have made two similar dosing calculation errors this month, both caught before reaching the patient, both happening when you were rushing under time pressure. No one else has raised it yet.",
  options: {
    A: "Try to quietly work on it yourself without telling anyone.",
    B: "Say nothing since both errors were caught before causing harm.",
    C: "Ask a colleague to secretly double-check all your calculations from now on without telling your supervisor why.",
    D: "Wait to see if it happens a third time before deciding whether it's worth mentioning.",
    E: "Reflect honestly on the pattern, raise it proactively with your supervising pharmacist, and ask for support or a strategy to slow down and double-check under pressure."
  },
  correctOrder: ["E", "A", "C", "D", "B"],
  explanation: {
    rationale: "A repeated pattern of near-miss errors under time pressure is exactly the kind of insight that should be raised proactively for support, rather than hidden, minimised, or worked around informally.",
    A: "Most appropriate — honest self-reflection and proactive support-seeking is exactly what good professional development looks like. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    B: "Least appropriate — dismissing a repeated near-miss pattern just because no patient was harmed misses the point of near-miss reporting entirely. (Golden Rule 1 — patient safety always comes first.)",
    C: "Second — trying to self-correct shows some insight, but tackling a genuine safety-relevant pattern alone, without support, is less effective and less transparent. (Core theme: Personal Development.)",
    D: "Fourth — deliberately waiting for a third error before acting on a recognised pattern under time pressure is an avoidable delay. (Priority Pyramid level 1 — immediate safety.)",
    E: "Third — arranging informal covert checking might catch further errors, but hiding the real reason from your supervisor undermines the honesty this situation calls for. (Golden Rule 4 — document everything contemporaneously — informal, undocumented workarounds aren't a substitute for open reporting.)"
  }
},

// ---------- MULTI_SELECT (Part 2) ----------

{
  id: "sjt_091",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "Mr Adeyemi, newly diagnosed with hypertension at his GP practice, is anxious about starting lifelong medication and asks several worried questions in a short appointment slot: whether it's 'for life,' whether it will make him feel unwell, and whether he really needs it given he 'feels fine.'",
  options: {
    A: "Tell him firmly that he has no choice and must take it.",
    B: "Explain honestly that many people do need to continue long-term, while checking what specifically worries him most.",
    C: "Address his specific questions clearly, including realistic information about tolerability, and offer a follow-up if he needs more time.",
    D: "Rush through brief answers so you don't run over time.",
    E: "Dismiss his concerns since hypertension is 'nothing to worry about.'",
    F: "Suggest he stop and see how he feels without it first.",
    G: "Tell him not to read too much into a single blood pressure reading.",
    H: "Avoid discussing side effects so as not to put him off starting."
  },
  correctAnswers: ["A", "B", "C"],
  explanation: {
    rationale: "",
    A: "Incorrect — an authoritarian 'no choice' framing ignores his right to be genuinely informed and involved in the decision. (Priority Pyramid level 2 — patient-centred care.)",
    B: "Incorrect — rushing a genuinely anxious newly-diagnosed patient risks him leaving with unresolved fears that could affect adherence. (Core theme: Communication.)",
    C: "Correct — honest information plus actively identifying his specific worry is exactly what a good consultation needs. (Priority Pyramid level 2 — patient-centred care.)",
    D: "Incorrect — dismissing his concerns is invalidating and untrue; untreated hypertension carries real long-term risk. (Golden Rule 1 — patient safety always comes first.)",
    E: "Incorrect — suggesting he stop or avoid starting antihypertensive treatment without clinical basis risks his long-term health. (Golden Rule 1 — patient safety always comes first.)",
    F: "Correct — directly answering his actual questions with honest, realistic information and offering more time if needed. (Core theme: Communication.)",
    G: "Incorrect — while true in general, saying this here deflects from his real questions rather than answering them. (Core theme: Communication.)",
    H: "Incorrect — deliberately withholding side-effect information to influence his decision undermines informed consent. (Core theme: Confidentiality & Consent.)"
  }
},

{
  id: "sjt_092",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "Mr Farrow, admitted for IV antibiotics for cellulitis, tells you he wants to self-discharge today against medical advice because he 'can't stand hospital food any longer,' even though he still needs several more days of IV treatment for his infection to resolve safely.",
  options: {
    A: "Tell him he's not allowed to leave.",
    B: "Physically prevent him from leaving the ward.",
    C: "Say nothing and let him leave without any discussion.",
    D: "Explore what specifically is driving his decision and whether any practical issue (food, comfort, family) can genuinely be resolved.",
    E: "Explain clearly the risks of stopping IV treatment early and what alternative options (e.g. oral step-down, outpatient IV therapy) might exist.",
    F: "Ensure he understands the risks, and if he still wishes to leave, support a safe discharge with clear safety-netting advice and a clinical team discussion about alternatives first.",
    G: "Tell him hospital food complaints aren't a good enough reason to leave.",
    H: "Ignore his stated reason and focus only on the clinical risk of leaving."
  },
  correctAnswers: ["D", "E", "F"],
  explanation: {
    rationale: "",
    A: "Incorrect — a capacitous adult cannot simply be told he 'isn't allowed' to leave; his autonomy must be respected once properly informed. (Core theme: Patient-Centred Care.)",
    B: "Correct — understanding and where possible addressing the real driver behind his decision is patient-centred and may change the outcome. (Priority Pyramid level 2 — patient-centred care.)",
    C: "Incorrect — physically restraining a capacitous patient is unlawful and a serious rights violation. (Golden Rule 1 — patient safety always comes first — this applies to his safety and his rights.)",
    D: "Correct — he needs accurate information about the risk and any genuine clinical alternatives before deciding. (Priority Pyramid level 4 — gather information — for him to make an informed choice.)",
    E: "Incorrect — letting him leave with no discussion at all misses the chance to inform him and explore alternatives. (Core theme: Communication.)",
    F: "Correct — respects his ultimate right to decide while making sure it's a genuinely informed, safety-netted decision, involving the clinical team on alternatives. (Priority Pyramid level 2 — patient-centred care.)",
    G: "Incorrect — dismissing his stated reason as invalid is unhelpful and may push him toward leaving without engaging properly. (Core theme: Communication.)",
    H: "Incorrect — ignoring the human reason behind his decision misses an opportunity to actually address it. (Priority Pyramid level 2 — patient-centred care.)"
  }
},

{
  id: "sjt_093",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "Due to bed pressure, a junior doctor asks you, a pre-registration pharmacist, to independently switch a patient from warfarin to a DOAC today 'to speed up discharge,' without a consultant having reviewed the anticoagulation plan.",
  options: {
    A: "Support the doctor by flagging the relevant clinical factors (renal function, indication, bleeding risk) that a senior decision-maker would need to consider.",
    B: "Make the switch yourself since DOACs are generally considered simpler to manage.",
    C: "Refuse to discuss it at all and walk away.",
    D: "Check the patient's renal function and indication yourself and make the switch if it looks reasonable.",
    E: "Suggest the discharge could be delayed slightly to allow a proper senior review of the anticoagulation plan.",
    F: "Tell the doctor to sort it out themselves without pharmacist input.",
    G: "Explain that an anticoagulant switch decision needs consultant or senior clinician review given the clinical factors involved.",
    H: "Escalate to your supervising pharmacist for their input before anything is changed."
  },
  correctAnswers: ["G", "H", "A"],
  explanation: {
    rationale: "",
    A: "Incorrect — assuming DOACs are 'simpler' isn't sufficient basis for an unreviewed switch; individual factors (renal function, indication) matter. (Golden Rule 3 — never act outside your competence, escalate instead.)",
    B: "Correct — an anticoagulant switch is a clinical decision needing appropriate senior sign-off, not something to authorise independently as a pre-reg. (Golden Rule 9 — pre-regs are not authorised to make independent clinical decisions.)",
    C: "Correct — escalating to your supervisor is the right route to get appropriate senior input quickly. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    D: "Incorrect — refusing to engage at all doesn't help the doctor or the patient get to a safe, timely decision. (Core theme: Team Working.)",
    E: "Incorrect — checking a couple of factors yourself doesn't substitute for the senior clinical review this decision actually needs. (Golden Rule 9 — pre-regs are not authorised to make independent clinical decisions.)",
    F: "Correct — proposing a brief delay to get it done properly protects the patient without simply refusing to help. (Priority Pyramid level 1 — immediate safety.)",
    G: "Incorrect — disengaging entirely wastes the useful clinical input a pharmacist can constructively provide. (Core theme: Team Working.)",
    H: "Correct — proactively supplying the relevant clinical factors helps the actual decision-maker make a safe, well-informed choice quickly. (Core theme: Team Working.)"
  }
},

{
  id: "sjt_094",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "At the GP practice, a repeat prescription request comes through for a patient on long-term methotrexate whose last blood monitoring was over four months ago — well overdue per shared-care guidance — and the GP is currently unavailable.",
  options: {
    A: "Issue the prescription anyway since the patient is used to receiving it regularly.",
    B: "Hold the prescription and flag to reception that recent bloods are needed before it can be issued.",
    C: "Contact the patient to explain that overdue bloods need to be done before the prescription can be safely continued.",
    D: "Leave a clear clinical note for the GP explaining why the prescription is being held.",
    E: "Issue a smaller 'stopgap' quantity without addressing the missing bloods.",
    F: "Guess that the bloods were probably fine since nothing has been flagged before.",
    G: "Wait until the GP is back with no other action taken in the meantime.",
    H: "Contact the patient's monitoring service or lab directly to check if results exist but weren't filed."
  },
  correctAnswers: ["B", "C", "D"],
  explanation: {
    rationale: "",
    A: "Incorrect — issuing methotrexate without current monitoring risks missing serious toxicity (e.g. bone marrow suppression). (Golden Rule 1 — patient safety always comes first.)",
    B: "Correct — holding the prescription until monitoring is up to date is the safe, standard response for overdue methotrexate bloods. (Golden Rule 1 — patient safety always comes first.)",
    C: "Correct — proactively informing the patient why there's a delay, and what's needed, is honest and helps resolve the issue faster. (Core theme: Communication.)",
    D: "Correct — a clear note ensures the GP has full context and can act quickly when available. (Golden Rule 4 — document everything contemporaneously.)",
    E: "Incorrect — a 'stopgap' supply doesn't remove the underlying risk of continuing methotrexate without current monitoring. (Golden Rule 1 — patient safety always comes first.)",
    F: "Incorrect — guessing that bloods were 'probably fine' isn't a safe basis for continuing a high-risk drug. (Priority Pyramid level 4 — gather information.)",
    G: "Incorrect — taking no action at all while waiting misses useful steps (informing the patient, checking for unfiled results) that could resolve this faster and more safely. (Core theme: Working Within Remit.)",
    H: "Correct — checking whether results genuinely exist but weren't filed is a reasonable, proactive step within a pharmacist's role before assuming the worst. (Priority Pyramid level 4 — gather information.)"
  }
},

{
  id: "sjt_095",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A busy ward nurse asks you whether it's fine to crush a modified-release tablet so it can be given via a patient's nasogastric tube, since 'it's the only way he can take anything right now.'",
  options: {
    A: "Say yes straight away since the patient clearly needs the medicine some way.",
    B: "Tell the nurse to just try a small amount first to see if it's safe.",
    C: "Refuse to discuss it and tell the nurse to figure it out herself.",
    D: "Crush it yourself to save time, since you're confident it will be fine.",
    E: "Explain that modified-release formulations generally must not be crushed, as it can cause dangerous dose-dumping.",
    F: "Check the specific product and, if needed, contact your supervising pharmacist or a medicines information service for a safe alternative formulation or route.",
    G: "Suggest an appropriate alternative formulation (e.g. liquid, immediate-release equivalent, or different route) if one exists.",
    H: "Document the query and your advice clearly for the patient's record."
  },
  correctAnswers: ["E", "F", "G"],
  explanation: {
    rationale: "",
    A: "Incorrect — approving crushing without checking the specific product risks dangerous dose-dumping or reduced efficacy. (Golden Rule 3 — never act outside your competence, escalate instead.)",
    B: "Correct — this is accurate, important safety information the nurse needs before proceeding. (Golden Rule 1 — patient safety always comes first.)",
    C: "Correct — verifying the specific product and escalating if uncertain is the right, safe process. (Priority Pyramid level 4 — gather information.)",
    D: "Correct — proactively finding a genuinely safe way to meet the patient's need is the constructive, patient-centred solution. (Priority Pyramid level 2 — patient-centred care.)",
    E: "Incorrect — 'trying a small amount' to test safety on a real patient is not an acceptable way to establish whether a formulation is safe to crush. (Golden Rule 1 — patient safety always comes first.)",
    F: "Incorrect — refusing to engage leaves both the nurse and the patient without a safe way forward. (Core theme: Team Working.)",
    G: "Incorrect — acting on personal confidence rather than verified information for a modified-release product is a specific, known risk. (Golden Rule 3 — never act outside your competence, escalate instead.)",
    H: "Correct — documenting the query and advice given supports continuity of care and accountability. (Golden Rule 4 — document everything contemporaneously.)"
  }
},

{
  id: "sjt_096",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "While processing a private patient's invoice at a hospital pharmacy, you notice the amount charged is significantly higher than the actual cost of the medicines dispensed, with no clear explanation for the difference.",
  options: {
    A: "Check whether there's a legitimate explanation (e.g. a service fee) before assuming wrongdoing.",
    B: "Document what you found and who you raised it with.",
    C: "Assume it's an administrative fee and move on.",
    D: "Quietly change the invoice yourself to the correct amount.",
    E: "Say nothing since billing isn't a clinical matter.",
    F: "Tell the patient directly that they're being overcharged before checking with anyone internally.",
    G: "Ignore it since it's 'above your pay grade' as a pre-reg.",
    H: "Raise the discrepancy with your supervising pharmacist or the billing team to understand and, if needed, correct it."
  },
  correctAnswers: ["H", "A", "B"],
  explanation: {
    rationale: "",
    A: "Incorrect — assuming it's fine without checking risks letting a genuine overcharge (an integrity issue, not just an admin one) go unaddressed. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    B: "Correct — raising a genuine billing discrepancy through the proper internal route is the right first step. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    C: "Incorrect — changing a financial record yourself without proper authority or investigation is not appropriate, even with good intentions. (Golden Rule 7 — falsifying records is a fitness to practise matter, always.)",
    D: "Incorrect — overcharging a patient is a genuine integrity and trust issue, not something to dismiss as 'not clinical.' (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    E: "Correct — checking for a legitimate explanation first is fair and proportionate before assuming wrongdoing. (Priority Pyramid level 4 — gather information.)",
    F: "Incorrect — telling the patient before you've verified anything internally could cause unnecessary alarm or be factually wrong. (Priority Pyramid level 4 — gather information — check first.)",
    G: "Correct — documenting what you found and raised supports transparency and accountability. (Golden Rule 4 — document everything contemporaneously.)",
    H: "Incorrect — a genuine integrity concern is everyone's responsibility to raise, regardless of seniority. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)"
  }
},

{
  id: "sjt_097",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A senior ward pharmacist asks you to sign a second-check record as though you both checked a batch of prepared IV medicines together, when in reality only they checked it and you were on your lunch break at the time.",
  options: {
    A: "Sign it since they're more senior and clearly trust their own check.",
    B: "Sign it but mention to a colleague afterwards that it felt wrong.",
    C: "Decline to sign, and explain clearly that you can't record a check you didn't actually do.",
    D: "Suggest they find someone who was actually present to do the genuine second check.",
    E: "Offer to do the check yourself now, properly, before anything is signed.",
    F: "Report the request to your supervising pharmacist or tutor if the senior pharmacist persists.",
    G: "Sign it just this once since nothing has gone wrong with their checks before.",
    H: "Say nothing and quietly avoid being asked again in future."
  },
  correctAnswers: ["C", "D", "E"],
  explanation: {
    rationale: "",
    A: "Incorrect — seniority doesn't make it acceptable to sign a record for something you didn't do. (Golden Rule 7 — falsifying records is a fitness to practise matter, always.)",
    B: "Correct — a second check record must reflect a genuine second check; signing otherwise is falsification regardless of who asks. (Golden Rule 7 — falsifying records is a fitness to practise matter, always.)",
    C: "Correct — proposing a genuine second checker preserves the actual safety purpose of the double-check. (Golden Rule 1 — patient safety always comes first.)",
    D: "Incorrect — signing despite discomfort, then only mentioning it informally afterwards, still means a false record now exists. (Golden Rule 7 — falsifying records is a fitness to practise matter, always.)",
    E: "Correct — if a senior colleague persists in asking for a false record, this needs proper escalation. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    F: "Correct — actually performing the check yourself, right away, gives a genuine, safe, honest solution to the immediate problem. (Golden Rule 1 — patient safety always comes first.)",
    G: "Incorrect — 'nothing has gone wrong before' isn't a justification for falsifying a safety record on any single occasion. (Golden Rule 7 — falsifying records is a fitness to practise matter, always.)",
    H: "Incorrect — avoiding the situation quietly, without addressing what happened, doesn't undo the false record already created or prevent it recurring. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)"
  }
},

{
  id: "sjt_098",
  theme: "Team Working",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You witness a heated argument between a pharmacist and a dispensing technician breaking out at the hospital pharmacy hatch, in front of several waiting patients, over who was responsible for a workload backlog.",
  options: {
    A: "Ignore it and continue with your own tasks.",
    B: "Take one side publicly to try to resolve it quickly.",
    C: "Film it in case it's needed as evidence later.",
    D: "Tell both colleagues afterwards, privately, that the disagreement was inappropriate in front of patients.",
    E: "Post about it to colleagues outside the team to get their opinion.",
    F: "Calmly and quickly help move the disagreement away from the patient-facing area.",
    G: "Offer practical help with the backlog once things have calmed down, to address the root cause.",
    H: "Alert a senior member of staff if the situation doesn't de-escalate."
  },
  correctAnswers: ["F", "G", "H"],
  explanation: {
    rationale: "",
    A: "Incorrect — ignoring a disruptive public conflict in a patient-facing area misses an opportunity to help de-escalate it. (Core theme: Team Working.)",
    B: "Correct — protecting patients from witnessing an unprofessional public dispute is an appropriate immediate action. (Core theme: Team Working.)",
    C: "Incorrect — publicly taking a side is likely to inflame rather than resolve the situation. (Core theme: Team Working.)",
    D: "Correct — addressing the underlying workload pressure constructively helps prevent recurrence. (Core theme: Team Working.)",
    E: "Incorrect — filming colleagues without consent is inappropriate and not how workplace conflict should be documented. (Core theme: Confidentiality & Consent.)",
    F: "Correct — private, honest feedback afterwards is a reasonable, professional way to address what happened. (Golden Rule 5 — raise concerns directly before going to senior management — direct, calm feedback is the appropriate first step.)",
    G: "Incorrect — discussing a colleague dispute with people outside the team is inappropriate and breaches workplace trust. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    H: "Correct — if the conflict doesn't resolve on its own, involving a senior colleague is proportionate. (Priority Pyramid level 5 — escalate proportionately.)"
  }
},

{
  id: "sjt_099",
  theme: "Team Working",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You notice a fellow pre-registration pharmacist has been quietly correcting her own small dispensing mistakes without telling anyone or logging them as near-misses, apparently worried about looking incompetent in front of the team.",
  options: {
    A: "Talk to her privately, express that you've noticed, and encourage her that near-miss reporting is normal and expected, not a sign of failure.",
    B: "Reassure her that everyone makes mistakes and near-miss reporting is there to help the whole team learn safely.",
    C: "Offer to talk to your tutor together with her if she'd find that easier.",
    D: "Say nothing since they weren't your mistakes to report.",
    E: "Report her directly to your shared tutor without speaking to her first.",
    F: "Tell other pre-regs about it so they know to watch out for her mistakes.",
    G: "Ignore it since it's not causing obvious harm right now.",
    H: "Point out that a pattern of unreported near-misses could itself become a bigger safety and training issue if it continues."
  },
  correctAnswers: ["A", "B", "C"],
  explanation: {
    rationale: "",
    A: "Incorrect — noticing a colleague avoiding near-miss reporting due to fear is worth a supportive conversation, not silence. (Core theme: Personal Development.)",
    B: "Correct — a supportive private conversation addresses both the behaviour and the fear driving it. (Core theme: Team Working.)",
    C: "Incorrect — going straight to the tutor without speaking to her first is disproportionate for a first response. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    D: "Correct — normalising near-miss reporting as a safety tool, not a punishment, directly addresses her underlying fear. (Golden Rule 1 — patient safety always comes first — near-miss reporting exists to protect patients.)",
    E: "Correct — offering to support her in reporting together makes it easier for her to do the right thing. (Core theme: Team Working.)",
    F: "Incorrect — telling other pre-regs about her privately-shared struggle breaches her trust and doesn't help. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    G: "Incorrect — unreported near-misses can hide a genuine training gap or recurring risk, so it isn't harmless just because nothing serious has happened yet. (Golden Rule 1 — patient safety always comes first.)",
    H: "Correct — this is a legitimate, honest point worth raising with her as part of the supportive conversation. (Golden Rule 1 — patient safety always comes first.)"
  }
},

{
  id: "sjt_100",
  theme: "Communication",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You're doing a telephone medication review from the GP practice with an anxious patient about her new diagnosis. The line keeps cutting out and she sounds increasingly distressed and confused by the intermittent explanation she's receiving.",
  options: {
    A: "Push through and finish the call quickly despite the poor line, to save time.",
    B: "End the call abruptly without explanation once it becomes too difficult.",
    C: "Assume she's understood even though the line kept dropping.",
    D: "Acknowledge the difficulty, and offer to call back on a clearer line or reschedule if the connection doesn't improve.",
    E: "Summarise clearly what you've covered so far and check what she has understood before continuing.",
    F: "Offer a follow-up in writing (letter or patient portal message) to reinforce anything covered by phone.",
    G: "Speak faster to get through the information before the line drops again.",
    H: "Blame the phone network to the patient rather than addressing her confusion directly."
  },
  correctAnswers: ["D", "E", "F"],
  explanation: {
    rationale: "",
    A: "Incorrect — pushing through a broken conversation for the sake of speed risks her missing important information. (Core theme: Communication.)",
    B: "Correct — offering a genuinely better way to continue respects both her understanding and her distress. (Core theme: Communication.)",
    C: "Correct — actively checking understanding, especially after a disrupted explanation, is essential. (Priority Pyramid level 2 — patient-centred care.)",
    D: "Incorrect — ending abruptly without explanation would likely increase her distress and confusion. (Core theme: Communication.)",
    E: "Incorrect — assuming understanding despite a clearly disrupted call risks her missing safety-relevant information. (Priority Pyramid level 1 — immediate safety.)",
    F: "Correct — written follow-up reinforces information that may have been lost over a poor line. (Core theme: Communication.)",
    G: "Incorrect — speaking faster under a dropping connection makes comprehension harder, not easier. (Core theme: Communication.)",
    H: "Incorrect — deflecting blame doesn't address her actual confusion or distress. (Core theme: Communication.)"
  }
},

{
  id: "sjt_101",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "While restocking the aseptic unit, you notice several vials of a sterile product are past their expiry date but still sitting on the 'in-use' shelf, apparently missed during the last stock check.",
  options: {
    A: "Report the gap in the stock-check process so it can be reviewed and prevented in future.",
    B: "Leave it since someone else is responsible for stock checks.",
    C: "Quietly replace the labels with a later date since the product is probably still fine.",
    D: "Use the oldest stock first from now on without mentioning what you found.",
    E: "Leave a note for the next shift to deal with it later instead of removing the stock yourself.",
    F: "Assume it's a one-off and take no further action beyond removing the stock.",
    G: "Remove the expired stock immediately and quarantine it so it can't be used.",
    H: "Check whether any of the expired stock may already have been used recently and flag this if so."
  },
  correctAnswers: ["G", "H", "A"],
  explanation: {
    rationale: "",
    A: "Correct — immediately removing expired sterile stock from use prevents any further risk. (Golden Rule 1 — patient safety always comes first.)",
    B: "Incorrect — noticing a genuine safety risk and doing nothing because it's 'someone else's job' falls short of the expected standard. (Golden Rule 1 — patient safety always comes first.)",
    C: "Correct — checking whether any expired stock may already have reached a patient is an important, proportionate follow-up step. (Priority Pyramid level 4 — gather information.)",
    D: "Correct — reporting the process gap helps prevent recurrence, not just fixing this one instance. (Golden Rule 4 — document everything contemporaneously.)",
    E: "Incorrect — altering an expiry label is a serious falsification and patient safety breach. (Golden Rule 7 — falsifying records is a fitness to practise matter, always.)",
    F: "Incorrect — silently changing practice without reporting what you found misses the chance to fix the underlying process failure. (Golden Rule 4 — document everything contemporaneously.)",
    G: "Incorrect — leaving expired stock in place for someone else to deal with later doesn't remove the immediate risk of it being used. (Golden Rule 1 — patient safety always comes first.)",
    H: "Incorrect — assuming it's a one-off without reporting misses a chance to identify and fix a systemic gap. (Golden Rule 4 — document everything contemporaneously.)"
  }
},

{
  id: "sjt_102",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "Police officers attend the ward and ask you, as the ward pharmacist, to hand over a patient's full medication history for an ongoing investigation, without a warrant or the patient's consent, saying it's 'urgent.'",
  options: {
    A: "Hand over the full history immediately since it's the police asking.",
    B: "Explain that you cannot disclose patient information without either the patient's consent, a court order, or another valid legal basis, and direct them to the appropriate information governance route.",
    C: "Ask the police for the specific legal basis or documentation for their request.",
    D: "Involve your supervising pharmacist or the hospital's information governance/Caldicott lead promptly.",
    E: "Refuse to engage with the police at all and walk away.",
    F: "Give a partial summary rather than the full record, thinking that's a reasonable compromise.",
    G: "Ask the patient directly whether they consent to the disclosure, if they have capacity and it's appropriate to ask.",
    H: "Assume urgency alone is sufficient legal justification to disclose."
  },
  correctAnswers: ["B", "C", "D"],
  explanation: {
    rationale: "",
    A: "Incorrect — handing over full confidential information just because police are asking, without proper legal basis, is a breach. (Core theme: Confidentiality & Consent.)",
    B: "Correct — this correctly identifies that proper legal basis or consent is needed before disclosure, and routes the request appropriately. (Core theme: Confidentiality & Consent.)",
    C: "Correct — asking for the specific legal basis is a reasonable, proportionate first step. (Golden Rule 3 — never act outside your competence, escalate instead — this decision needs proper authority.)",
    D: "Incorrect — refusing to engage at all isn't necessary or helpful; the request can be handled properly without total non-engagement. (Core theme: Team Working.)",
    E: "Correct — this kind of request needs senior/information-governance involvement, not a pre-reg decision alone. (Golden Rule 9 — pre-regs are not authorised to make independent clinical decisions — the same principle applies to information-governance decisions.)",
    F: "Incorrect — a 'partial' unauthorised disclosure is still an unauthorised disclosure. (Core theme: Confidentiality & Consent.)",
    G: "Correct — if appropriate and the patient has capacity, seeking their consent directly is a reasonable step, alongside proper escalation. (Core theme: Confidentiality & Consent.)",
    H: "Incorrect — urgency alone doesn't create legal authority to disclose confidential information. (Core theme: Confidentiality & Consent.)"
  }
},

{
  id: "sjt_103",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "At the GP practice, you glance at a shared computer screen left logged in by a colleague and accidentally see clinical notes for a different patient than the one you're currently dealing with, including a sensitive diagnosis.",
  options: {
    A: "Mention what you saw to other colleagues out of concern for the patient.",
    B: "Say nothing to anyone and simply move on, treating it as if you never saw it.",
    C: "Use the information later if it becomes clinically relevant to something else you're doing.",
    D: "Make a note of what you saw in case it's useful later.",
    E: "Look away immediately and avoid reading any further than you already accidentally saw.",
    F: "Gently flag to your colleague that they left the screen logged in, so it doesn't happen again.",
    G: "Report the workstation-security gap if this happens repeatedly, as a systems issue.",
    H: "Ask the colleague directly about the patient's diagnosis since you already saw it anyway."
  },
  correctAnswers: ["E", "F", "G"],
  explanation: {
    rationale: "",
    A: "Incorrect — sharing what you accidentally saw with others compounds the accidental breach into a deliberate one. (Core theme: Confidentiality & Consent.)",
    B: "Correct — minimising further accidental exposure to information you weren't meant to see is the right immediate response. (Core theme: Confidentiality & Consent.)",
    C: "Incorrect — while you shouldn't act further on it, simply doing nothing at all misses the useful step of flagging the security gap. (Core theme: Confidentiality & Consent.)",
    D: "Correct — a gentle, private prompt about screen security helps prevent it happening again. (Core theme: Confidentiality & Consent.)",
    E: "Incorrect — using accidentally-seen confidential information for any other purpose is an active misuse of it. (Core theme: Confidentiality & Consent.)",
    F: "Incorrect — deliberately recording confidential information you weren't meant to access compounds rather than limits the breach. (Core theme: Confidentiality & Consent.)",
    G: "Correct — if this keeps happening, it's a legitimate systems/security issue worth raising, separate from the specific patient information. (Golden Rule 4 — document everything contemporaneously — applies to raising process issues too.)",
    H: "Incorrect — actively asking about a diagnosis you accidentally saw treats an accidental breach as an invitation to learn more, which it isn't. (Core theme: Confidentiality & Consent.)"
  }
},

{
  id: "sjt_104",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You receive 360-degree feedback from ward staff stating that, while your clinical knowledge is strong, you sometimes come across as abrupt and don't always explain your reasoning when giving advice, which has occasionally caused confusion.",
  options: {
    A: "Discuss the feedback with your supervising pharmacist or tutor and agree a practical development goal around communication style.",
    B: "Practise consciously explaining your reasoning, not just your conclusion, when advising staff going forward.",
    C: "Dismiss the feedback since your clinical advice itself has been accurate.",
    D: "Get defensive and argue that the feedback is unfair.",
    E: "Avoid giving advice altogether to prevent further criticism.",
    F: "Assume the feedback doesn't matter since accuracy is what counts most.",
    G: "Ask a trusted colleague to observe you and give ongoing informal feedback as you work on it.",
    H: "Reflect honestly on specific examples and ask for concrete instances so you can understand the pattern better."
  },
  correctAnswers: ["H", "A", "B"],
  explanation: {
    rationale: "",
    A: "Incorrect — clinical accuracy doesn't cancel out a genuine communication-style concern that's affecting how well advice lands. (Core theme: Communication.)",
    B: "Correct — seeking specifics turns vague feedback into something genuinely actionable. (Core theme: Personal Development.)",
    C: "Incorrect — a defensive reaction blocks the reflection needed to actually improve. (Core theme: Personal Development.)",
    D: "Correct — turning feedback into a concrete, supported development goal is exactly the right response. (Golden Rule 10 — professional integrity is about what you do when no one is watching — includes genuinely acting on fair feedback.)",
    E: "Incorrect — avoiding giving advice entirely removes a valuable pharmacist contribution instead of addressing the actual issue (how it's delivered). (Core theme: Team Working.)",
    F: "Correct — a specific, practical behaviour change directly targets the feedback received. (Core theme: Communication.)",
    G: "Incorrect — dismissing feedback about how advice is delivered, just because the content is correct, misses half of what good communication requires. (Core theme: Communication.)",
    H: "Correct — ongoing informal feedback helps confirm whether the change is actually working. (Core theme: Personal Development.)"
  }
},

{
  id: "sjt_105",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You realise you've been quietly avoiding asking questions during ward rounds and team discussions, even when genuinely unsure about something, because you're worried it will make you look less competent in front of senior colleagues.",
  options: {
    A: "Keep doing what you're doing since it's better than looking unsure in front of others.",
    B: "Start asking your questions after the round privately instead, when it feels safer, as a first step.",
    C: "Recognise that asking genuine questions is part of safe, professional practice, not a sign of weakness.",
    D: "Talk to your supervising pharmacist or tutor about this pattern and how to build confidence in asking questions openly.",
    E: "Remind yourself that senior colleagues generally value trainees who ask sensible questions rather than staying silently unsure.",
    F: "Pretend to understand things you don't, to maintain appearances.",
    G: "Guess at answers internally rather than clarifying, to avoid drawing attention.",
    H: "Wait until you're more senior before asking any questions at all."
  },
  correctAnswers: ["C", "D", "E"],
  explanation: {
    rationale: "",
    A: "Incorrect — continuing to stay silently unsure risks missing important information or making an avoidable error. (Golden Rule 1 — patient safety always comes first.)",
    B: "Correct — recognising the real value of asking questions is the necessary mindset shift here. (Golden Rule 1 — patient safety always comes first — unclarified uncertainty is itself a safety risk.)",
    C: "Correct — asking privately afterwards, as an initial step while building confidence, is a reasonable practical bridge. (Core theme: Personal Development.)",
    D: "Incorrect — pretending to understand something you don't is actively unsafe, not just an appearance issue. (Golden Rule 1 — patient safety always comes first.)",
    E: "Correct — actively seeking support to address the pattern is the constructive, professional response. (Core theme: Personal Development.)",
    F: "Incorrect — silently guessing rather than clarifying carries real clinical risk. (Golden Rule 1 — patient safety always comes first.)",
    G: "Correct — this reframing directly challenges the fear driving the avoidance and is generally true in good clinical teams. (Core theme: Team Working.)",
    H: "Incorrect — waiting indefinitely to ask questions means continuing to practise with unresolved uncertainty in the meantime. (Golden Rule 1 — patient safety always comes first.)"
  }
}

);
