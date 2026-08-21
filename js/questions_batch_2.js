// ===== BATCH 2: Foundation difficulty, community pharmacy focus =====
// 20 RANKING (sjt_036-sjt_055) + 15 MULTI_SELECT (sjt_056-sjt_070) = 35 questions
// Appends to SJT_QUESTIONS, declared in questions.js (must load first).

SJT_QUESTIONS.push(

// ----- RANKING: Patient-Centred Care (4) -----
{
  id: "sjt_036",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mrs Iqbal, 81, collects her repeat prescription and quietly mentions she has been cutting some of her tablets in half because she 'can't quite manage the prescription charges this month.'",
  options: {
    A: "Take her to one side, ask which items she is cutting and why, and explain the NHS Prescription Prepayment Certificate and low-income exemption schemes that could remove the cost barrier.",
    B: "Tell her she must take her medicines as prescribed and that skipping doses is dangerous, then continue with the transaction.",
    C: "Quietly reduce what you charge her this time without telling anyone.",
    D: "Give her a leaflet about prepayment certificates to take home and continue with the transaction.",
    E: "Note it in her patient record for next time and say nothing today."
  },
  correctOrder: ["A", "D", "E", "B", "C"],
  explanation: {
    rationale: "A patient rationing medication due to cost is a patient safety issue that needs a direct, practical, non-judgemental response — not a lecture, a silent workaround, or deferral.",
    A: "Most appropriate — identifies the real problem and offers a genuine, appropriate solution immediately. (Priority Pyramid level 2 — patient-centred care.)",
    B: "Fourth — states a true fact unhelpfully and does nothing to solve the underlying cost barrier. (Priority Pyramid level 2 — patient-centred care: fails to meet what the patient actually needs right now.)",
    C: "Least appropriate — an unrecorded, unauthorised discretionary discount is not a sanctioned solution and creates its own governance problem. (Golden Rule 4 — document everything contemporaneously: an undocumented workaround cannot be relied on or audited.)",
    D: "Second — provides useful information but misses the chance to check understanding and confirm which items are affected today. (Priority Pyramid level 3 — least disruptive action: still resolves it, just less thoroughly.)",
    E: "Third — documents but leaves today's safety issue unaddressed. (Golden Rule 4 — document everything contemporaneously: documentation alone isn't sufficient action.)"
  }
},
{
  id: "sjt_037",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A mother brings in her 10-week-old baby who has had a temperature since this morning and asks to buy infant paracetamol.",
  options: {
    A: "Sell the infant paracetamol as requested since it is licensed for use in babies.",
    B: "Advise her that a fever in a baby under 3 months old needs same-day medical assessment and help her contact 111 or her GP urgently, rather than selling paracetamol as the solution.",
    C: "Ask a few questions about the fever, then sell the paracetamol along with advice to see a GP if it doesn't settle.",
    D: "Tell her infant paracetamol isn't suitable and suggest she try tepid sponging at home instead.",
    E: "Suggest she wait and see how the baby is by tomorrow before seeking help."
  },
  correctOrder: ["B", "C", "A", "D", "E"],
  explanation: {
    rationale: "Fever in an infant under 3 months is a recognised red flag requiring urgent medical review — treating the fever with an OTC sale alone would miss a potentially serious underlying illness.",
    A: "Third — technically licensed, but selling without any red-flag questioning misses the point of a fever this young. (Golden Rule 1 — patient safety always comes first: a straightforward sale isn't sufficient for this age and symptom.)",
    B: "Most appropriate — recognises the red flag and safety-nets to the right level of urgent care immediately. (Priority Pyramid level 1 — immediate safety.)",
    C: "Second — still sells but attaches safety-netting advice, though the urgency of same-day review isn't made clear enough for this age group. (Priority Pyramid level 4 — gather information: some information gathered, but the referral isn't urgent enough.)",
    D: "Fourth — declines the sale for the wrong reason and offers a home remedy instead of escalating, when escalation is what's actually needed. (Priority Pyramid level 1 — immediate safety: the real issue, needing urgent review, is missed entirely.)",
    E: "Least appropriate — actively advises delay for a red-flag presentation in a very young infant. (Priority Pyramid level 1 — immediate safety: this is the option most likely to cause harm through delay.)"
  }
},
{
  id: "sjt_038",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A patient requests a Pharmacy First consultation for suspected UTI symptoms, but during questioning also mentions loin pain, fever, and has vomited twice today.",
  options: {
    A: "Treat under the UTI Pharmacy First pathway as requested since she is asking for it.",
    B: "Give general self-care advice and ask her to come back if she doesn't improve in 48 hours.",
    C: "Recognise these as signs suggestive of upper urinary tract infection (pyelonephritis), which falls outside the Pharmacy First UTI pathway, and refer her for urgent same-day GP or urgent care assessment.",
    D: "Explain the symptoms are more serious than simple cystitis and suggest she see a GP sometime this week.",
    E: "Supply a course of antibiotics anyway since she is clearly unwell and needs something."
  },
  correctOrder: ["C", "D", "B", "A", "E"],
  explanation: {
    rationale: "Loin pain, fever and vomiting are exclusion criteria for the community Pharmacy First UTI pathway and suggest a more serious upper urinary tract infection needing urgent medical assessment.",
    A: "Fourth — treats outside the pathway's own safety criteria despite having gathered the red-flag information. (Golden Rule 3 — never act outside your competence: proceeding despite a documented exclusion.)",
    B: "Third — safety-nets but for the wrong condition, missing the red flags entirely. (Priority Pyramid level 4 — gather information: the information gathered wasn't acted on correctly.)",
    C: "Most appropriate — correctly identifies the red flags are outside the PGD/pathway scope and escalates urgently. (Golden Rule 3 — never act outside your competence: recognising a service's exclusion criteria is exactly this.)",
    D: "Second — recognises the seriousness but doesn't convey the urgency clearly enough. (Priority Pyramid level 1 — immediate safety: under-estimates how quickly this needs review.)",
    E: "Least appropriate — supplies a prescription-only medicine outside of any authorised pathway or prescription, which is both clinically unsafe and outside scope of practice. (Golden Rule 3 — never act outside your competence.)"
  }
},
{
  id: "sjt_039",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mrs Wallis, 74, collects a new prescription for a strong opioid painkiller following hip surgery. She mentions she lives alone, uses a walking frame, and has no one coming to help her today.",
  options: {
    A: "Suggest she ask a family member to collect the medication for her instead next time.",
    B: "Refuse to dispense until someone comes to collect her.",
    C: "Dispense the medication and let her leave as normal — the prescription itself is not your responsibility to manage further.",
    D: "Counsel her on sedation and fall risk with the new opioid, check she has a safe way to get home, and ask if she has support arranged for the coming days.",
    E: "Counsel her on the medicine only, without discussing her home situation."
  },
  correctOrder: ["D", "E", "A", "C", "B"],
  explanation: {
    rationale: "A new strong opioid combined with a known falls risk (post-hip-surgery, walking frame, living alone) is exactly the situation where patient-centred safety netting about sedation, falls and support at home is essential.",
    A: "Third — a reasonable suggestion for the future but doesn't help with today's immediate risk. (Priority Pyramid level 4 — gather information: forward-looking rather than addressing today.)",
    B: "Least appropriate — withholding a legitimately prescribed pain medication is disproportionate and not a pharmacist's decision to make unilaterally on this basis. (Golden Rule 3 — never act outside your competence: overriding a prescriber's clinical decision isn't within remit.)",
    C: "Fourth — technically completes the transaction but ignores an identifiable safety risk you've just learned about. (Priority Pyramid level 2 — patient-centred care: fails to respond to what the patient needs right now.)",
    D: "Most appropriate — addresses the real clinical risk (sedation/falls) and her practical circumstances together. (Priority Pyramid level 2 — patient-centred care.)",
    E: "Second — gives the clinically necessary counselling but misses the chance to check her wider situation. (Priority Pyramid level 3 — least disruptive action: addresses the core clinical risk at a reasonable level.)"
  }
},

// ----- RANKING: Working Within Remit (4) -----
{
  id: "sjt_040",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A dispensing technician asks you to release a repeat item to a regular patient who has run out, even though there is no valid prescription on file yet, saying 'she's always here, it'll be fine, the prescription will come through later.'",
  options: {
    A: "Release the item as requested since the patient is well known to the pharmacy.",
    B: "Tell the technician to sort it out herself since she raised it.",
    C: "Ask the technician to get the patient to wait while you personally try to contact the surgery.",
    D: "Release a smaller emergency quantity without checking anything further.",
    E: "Refuse and explain to the technician that this would require an authorised emergency supply process, which you would need to discuss with your supervising pharmacist first."
  },
  correctOrder: ["E", "C", "D", "B", "A"],
  explanation: {
    rationale: "Supplying a POM without a valid prescription is only lawful through recognised emergency supply routes, which a pre-registration pharmacist must handle via — not around — their supervisor.",
    A: "Least appropriate — supplies a prescription-only medicine with no valid prescription and no authorised process, which is unlawful. (Golden Rule 3 — never act outside your competence.)",
    B: "Fourth — deflects a legitimate governance question back onto a colleague without addressing it. (Golden Rule 9 — supervision: pre-regs are not authorised to make independent clinical decisions, including declining to engage with one.)",
    C: "Second — takes a reasonable practical step towards resolving it properly, though doesn't yet involve the supervisor. (Priority Pyramid level 4 — gather information.)",
    D: "Third — attempts a safer, smaller quantity but still bypasses the correct emergency-supply process entirely. (Golden Rule 3 — never act outside your competence.)",
    E: "Most appropriate — correctly identifies this needs a proper, supervised emergency-supply process rather than an informal workaround. (Golden Rule 3 — never act outside your competence: emergency supply decisions require supervisor involvement.)"
  }
},
{
  id: "sjt_041",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A patient asks for detailed malaria prophylaxis advice for a six-week trip across three countries with varying resistance patterns. She is also 14 weeks pregnant.",
  options: {
    A: "Recognise this is a complex, specialist travel health situation given the multi-country itinerary and pregnancy, and refer her to a specialist travel health clinic or her supervising pharmacist/GP for a full risk assessment.",
    B: "Tell her none of the antimalarials are safe in pregnancy and she should not travel.",
    C: "Give her a general information leaflet on malaria and suggest she research it herself.",
    D: "Suggest she just avoid mosquito bites and skip medication altogether since it's complicated.",
    E: "Give your best general advice on antimalarials based on what you remember from training."
  },
  correctOrder: ["A", "C", "E", "D", "B"],
  explanation: {
    rationale: "Multi-country, pregnancy-complicated malaria prophylaxis is beyond routine over-the-counter travel advice and needs specialist input, not a pre-reg's best guess.",
    A: "Most appropriate — recognises the limits of competence and directs to the right specialist resource. (Golden Rule 3 — never act outside your competence.)",
    B: "Least appropriate — states a sweeping, inaccurate absolute (some antimalarials can be used in pregnancy under specialist guidance) and could unnecessarily alarm or misinform the patient. (Golden Rule 3 — never act outside your competence: giving definitive-sounding advice beyond your knowledge.)",
    C: "Second — safe and doesn't overstate your competence, though less proactive than a direct referral. (Priority Pyramid level 4 — gather information.)",
    D: "Fourth — under-advises on a genuine health risk by dismissing prophylaxis altogether. (Golden Rule 1 — patient safety always comes first: malaria in pregnancy is a serious risk that shouldn't be waved away.)",
    E: "Third — well-intentioned but risks giving incomplete or inaccurate advice on a genuinely complex, high-stakes decision. (Golden Rule 3 — never act outside your competence: this is precisely the situation that rule exists for.)"
  }
},
{
  id: "sjt_042",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A patient tells you she has run out of her regular strong opioid patch (a controlled drug) a day early because the GP surgery is closed until Monday and she is in significant pain.",
  options: {
    A: "Tell her nothing can be done until Monday.",
    B: "Discuss the situation with your supervising pharmacist immediately, as emergency supply of a controlled drug has specific legal requirements that must be judged by a registered pharmacist.",
    C: "Suggest she attend A&E for pain relief instead.",
    D: "Ask her to describe exactly what she takes and when, then wait for your supervisor to be free later in the shift.",
    E: "Supply a small emergency quantity yourself without further discussion since she is clearly in pain."
  },
  correctOrder: ["B", "D", "C", "A", "E"],
  explanation: {
    rationale: "Emergency supply of a controlled drug involves specific legal and clinical judgements that sit with the registered supervising pharmacist, not a pre-registration pharmacist acting alone.",
    A: "Fourth — leaves the patient with unmanaged pain when an appropriate route may exist. (Golden Rule 1 — patient safety always comes first: doing nothing isn't acceptable when options exist.)",
    B: "Most appropriate — escalates promptly to the person with the authority and competence to make this decision. (Golden Rule 9 — supervision: pre-regs are not authorised to make independent clinical decisions.)",
    C: "Third — a genuine safety-net option, though a disproportionate one if the situation can be resolved more directly and quickly within the pharmacy. (Priority Pyramid level 5 — escalate proportionately: A&E is a valid but heavier-handed escalation than necessary as a first step.)",
    D: "Second — gathers useful information while still ensuring the supervisor makes the actual decision, though 'later in the shift' introduces avoidable delay for a patient in pain now. (Priority Pyramid level 4 — gather information.)",
    E: "Least appropriate — supplies a controlled drug independently, which a pre-registration pharmacist is not authorised to decide alone. (Golden Rule 9 — supervision: pre-regs are not authorised to make independent clinical decisions.)"
  }
},
{
  id: "sjt_043",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A man who smells strongly of alcohol and appears unsteady asks to buy a large quantity of co-codamol, more than the pharmacy would normally sell in one transaction.",
  options: {
    A: "Sell the full amount but tell him not to take it all at once.",
    B: "Sell the full quantity requested since co-codamol is available without a prescription.",
    C: "Decline the sale, explain your concern sensitively, and involve your supervising pharmacist to assess the situation and any support the patient may need.",
    D: "Sell a smaller, standard-pack quantity without further discussion.",
    E: "Refuse to serve him at all and ask him to leave the pharmacy."
  },
  correctOrder: ["C", "D", "E", "A", "B"],
  explanation: {
    rationale: "Large-quantity sales of codeine-containing analgesics carry a recognised overdose and dependency risk; presenting intoxicated raises further safety concerns that go beyond a pre-reg's authority to resolve alone.",
    A: "Fourth — supplies the full higher-risk quantity with only verbal caution, which doesn't meaningfully reduce the risk identified. (Golden Rule 1 — patient safety always comes first: a verbal caveat doesn't offset the sale itself.)",
    B: "Least appropriate — sells the maximum quantity to someone showing signs that specifically warrant extra caution, ignoring the safety concern entirely. (Golden Rule 1 — patient safety always comes first.)",
    C: "Most appropriate — declines the higher-risk sale, addresses it sensitively, and brings in the right level of clinical judgement. (Golden Rule 1 — patient safety always comes first.)",
    D: "Second — reduces the immediate risk by limiting quantity, a reasonable safety-conscious compromise, though doesn't address the wider concern raised by his presentation. (Priority Pyramid level 3 — least disruptive action.)",
    E: "Third — protects safety but is more disruptive than necessary and doesn't offer any support or alternative. (Priority Pyramid level 3 — least disruptive action: further along the disruptive end of proportionate responses.)"
  }
},

// ----- RANKING: Professional Integrity & Ethics (2) -----
{
  id: "sjt_044",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A patient's grateful family member tries to hand you a £20 note as a personal thank-you after you spent extra time helping arrange their late father's medicines.",
  options: {
    A: "Accept it and put it in a staff tea fund collection box.",
    B: "Refuse abruptly without any explanation, leaving the family confused.",
    C: "Accept it quietly and put it in your own pocket without mentioning it to anyone.",
    D: "Politely decline, explain that pharmacy professionals cannot accept personal gifts of this kind, and suggest they consider a card or a note of thanks to the pharmacy team instead.",
    E: "Accept it and hand it straight to your supervising pharmacist to decide what to do with it."
  },
  correctOrder: ["D", "A", "E", "B", "C"],
  explanation: {
    rationale: "Accepting personal gifts, even well-intentioned small ones, risks creating or appearing to create a conflict of interest and falls outside professional standards.",
    A: "Second — redirects the money away from personal benefit into a shared, transparent use, though ideally it should be declined outright first. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest.)",
    B: "Fourth — correctly declines but does so in a way that could seem rude and damage the family's trust unnecessarily. (Core theme: Communication.)",
    C: "Least appropriate — personal acceptance of a gift for professional services is a clear conflict-of-interest breach. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest.)",
    D: "Most appropriate — declines clearly, kindly, and offers an appropriate alternative that still acknowledges the family's gratitude. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest.)",
    E: "Third — avoids personal gain but still initially accepts something that should have been declined at the point of offer. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest.)"
  }
},
{
  id: "sjt_045",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "While tidying the dispensary, you find an item with an expired batch still sitting in stock, and it is about to be picked for a patient's prescription by a colleague.",
  options: {
    A: "Tell the colleague after the prescription has already been dispensed.",
    B: "Mention it to the colleague at some point later in the shift.",
    C: "Assume someone else will notice and deal with it.",
    D: "Say nothing and quietly remove just this one item from the shelf later.",
    E: "Immediately stop the colleague from dispensing it, remove the expired stock, and flag it so the wider stock is checked for other expired items."
  },
  correctOrder: ["E", "D", "B", "A", "C"],
  explanation: {
    rationale: "An expired medicine reaching a patient is a preventable safety incident; the priority is stopping it happening now and checking whether it's a wider stock-control failure.",
    A: "Fourth — flags the issue too late, after the patient has already received the expired item. (Golden Rule 1 — patient safety always comes first: intervention after the fact doesn't prevent the harm.)",
    B: "Third — still intervenes eventually but with unnecessary delay for an active, time-critical error. (Priority Pyramid level 1 — immediate safety: too slow for an error in progress.)",
    C: "Least appropriate — takes no action at all on an identified live safety risk, assuming someone else will act. (Golden Rule 1 — patient safety always comes first.)",
    D: "Second — prevents this specific error but misses the chance to check for a wider stock problem, and stays silent about a genuine safety issue. (Priority Pyramid level 1 — immediate safety: the immediate risk is dealt with, just not the systemic one.)",
    E: "Most appropriate — prevents the immediate harm and addresses the root cause so it doesn't recur. (Golden Rule 1 — patient safety always comes first.)"
  }
},

// ----- RANKING: Team Working (2) -----
{
  id: "sjt_046",
  theme: "Team Working",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A new dispensing technician has made two minor labelling errors this week under pressure and seems close to tears at the bench, clearly overwhelmed.",
  options: {
    A: "Quietly check her current work for accuracy, offer to help her catch up, and suggest she take a short break, while ensuring nothing incorrect reaches a patient.",
    B: "Say nothing and let her continue as she is.",
    C: "Tell her bluntly that she needs to be more careful.",
    D: "Take over all her tasks yourself for the rest of the shift without discussing it with her.",
    E: "Report her immediately to the pharmacy manager for underperformance."
  },
  correctOrder: ["A", "D", "C", "B", "E"],
  explanation: {
    rationale: "Supporting a struggling colleague while protecting patient safety in the moment is the priority; disproportionate escalation or ignoring the situation both fail the team and, indirectly, patients.",
    A: "Most appropriate — protects safety immediately and supports the colleague constructively. (Priority Pyramid level 1 — immediate safety, combined with genuine team support.)",
    B: "Fourth — leaves a recognised safety risk unaddressed by taking no action. (Golden Rule 1 — patient safety always comes first.)",
    C: "Third — addresses the issue directly but without the support the situation clearly calls for. (Core theme: Team Working.)",
    D: "Second — protects safety by removing risk, though taking over without discussing it may feel undermining rather than supportive. (Priority Pyramid level 1 — immediate safety.)",
    E: "Least appropriate — jumps to formal escalation for a struggling new colleague before any direct, supportive conversation has happened, which is disproportionate. (Priority Pyramid level 5 — escalate proportionately: this skips several less disruptive steps.)"
  }
},
{
  id: "sjt_047",
  theme: "Team Working",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A locum pharmacist covering for the day makes a clinical decision on a prescription that you believe is incorrect, in front of a queue of patients.",
  options: {
    A: "Say nothing at all, assuming the locum knows best since they are the registered pharmacist.",
    B: "Quietly ask the locum to step aside for a moment to discuss your concern before the prescription is finalised.",
    C: "Wait until the end of the day and mention it in a general team email.",
    D: "Say nothing at the time and mention it privately to the locum once the queue has cleared.",
    E: "Contradict the locum loudly in front of patients to make sure the error doesn't happen."
  },
  correctOrder: ["B", "D", "C", "A", "E"],
  explanation: {
    rationale: "Raising a clinical concern promptly but privately protects both patient safety and professional relationships; public confrontation or silence both carry real risks.",
    A: "Fourth — assumes seniority guarantees correctness and stays silent on a genuine safety concern. (Golden Rule 1 — patient safety always comes first: deferring blindly isn't safe practice.)",
    B: "Most appropriate — addresses the concern before any harm occurs, privately and respectfully. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    C: "Third — eventually raises it, but far too late and in an impersonal way for what may be a safety-critical issue. (Golden Rule 4 — document everything contemporaneously: this substitutes for direct conversation rather than supporting it.)",
    D: "Second — respectful and appropriate in tone, but delaying until after the prescription may be too late if the issue is time-critical. (Priority Pyramid level 1 — immediate safety: less timely than raising it before the decision is finalised.)",
    E: "Least appropriate — public confrontation undermines the colleague, alarms patients, and is a disproportionate way to raise a concern. (Golden Rule 5 — raise concerns directly before going to senior management: this should be done privately, not publicly.)"
  }
},

// ----- RANKING: Communication (3) -----
{
  id: "sjt_048",
  theme: "Communication",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A patient with limited English collects a new prescription for a blood-thinning medication. No professional interpreter is available right now, and her adult son has offered to translate.",
  options: {
    A: "Give the counselling in English at a slower pace and hope she understands.",
    B: "Use the son to translate the full clinical counselling, including bleeding risk and warning signs.",
    C: "Arrange access to a professional telephone interpreting service before giving detailed counselling, using simple gestures and written pictorial information in the meantime.",
    D: "Skip detailed counselling and just hand over the box with the label.",
    E: "Ask the son to translate only the very basic instructions and arrange a professional interpreter callback for the full counselling."
  },
  correctOrder: ["C", "E", "B", "A", "D"],
  explanation: {
    rationale: "Family members are not a substitute for professional interpreting for safety-critical clinical information; a proper interpreting route protects both accuracy and the patient's confidentiality and dignity.",
    A: "Fourth — unlikely to achieve real understanding for a high-risk medicine and doesn't address the language barrier meaningfully. (Priority Pyramid level 2 — patient-centred care: fails to meet the patient's actual communication need.)",
    B: "Third — gets the information across but relies on an untrained interpreter for safety-critical detail, including sensitive bleeding-risk information. (Core theme: Confidentiality & Consent.)",
    C: "Most appropriate — uses a genuine professional route for safety-critical information without unnecessary delay. (Core theme: Communication.)",
    D: "Least appropriate — no counselling at all for a high-risk anticoagulant is a significant safety gap. (Golden Rule 1 — patient safety always comes first.)",
    E: "Second — a reasonable practical compromise, limiting the son's role to basics while still arranging proper counselling. (Priority Pyramid level 3 — least disruptive action.)"
  }
},
{
  id: "sjt_049",
  theme: "Communication",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A patient becomes loud and visibly angry at the counter because his prescription is delayed due to a supply issue, and other customers are starting to look uncomfortable.",
  options: {
    A: "Apologise briefly and explain the delay without moving him away from the busy counter.",
    B: "Call security or the police immediately.",
    C: "Ignore him and continue serving the next person in the queue.",
    D: "Calmly acknowledge his frustration, explain the reason for the delay honestly, and offer to discuss it away from the counter if he is willing.",
    E: "Tell him to calm down or you will refuse to serve him."
  },
  correctOrder: ["D", "A", "C", "E", "B"],
  explanation: {
    rationale: "De-escalation through calm acknowledgement and honest explanation, offered somewhere more private, is proportionate and respects both the patient and the wider pharmacy environment.",
    A: "Second — provides honest information, though staying at a busy counter may prolong the tension for other patients. (Priority Pyramid level 3 — least disruptive action.)",
    B: "Least appropriate — a disproportionate response to a frustrated but not physically threatening patient, and likely to damage trust significantly. (Priority Pyramid level 5 — escalate proportionately: this is a large overreaction to the situation described.)",
    C: "Third — avoids confrontation but also avoids resolving a legitimate concern, which may escalate frustration further. (Core theme: Communication: disengaging isn't the same as de-escalating.)",
    D: "Most appropriate — de-escalates respectfully and offers privacy, reducing tension for everyone. (Core theme: Communication.)",
    E: "Fourth — an ultimatum is likely to escalate rather than de-escalate the situation. (Core theme: Communication.)"
  }
},
{
  id: "sjt_050",
  theme: "Communication",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A patient collecting a repeat prescription for an antidepressant asks bluntly: 'Are these going to make me feel like a zombie?'",
  options: {
    A: "Tell him to read the patient information leaflet at home for the answer.",
    B: "Explain the side effects briefly but in technical language without checking understanding.",
    C: "Avoid answering directly and suggest he ask his GP instead.",
    D: "Say 'no, not at all' to reassure him quickly and move on.",
    E: "Give him an honest, balanced explanation of common early side effects, that they often settle, and what to do if they don't, checking he feels comfortable asking further questions."
  },
  correctOrder: ["E", "B", "A", "C", "D"],
  explanation: {
    rationale: "A direct, honest, and balanced answer builds trust and supports adherence far better than reassurance that may turn out to be untrue, or deflecting a question you are well placed to answer.",
    A: "Third — technically correct information exists in the leaflet, but deflecting a direct question you can answer misses an opportunity to reassure and inform. (Priority Pyramid level 2 — patient-centred care.)",
    B: "Second — gives accurate information but in a way that may not land clearly with the patient. (Core theme: Communication.)",
    C: "Fourth — unnecessarily defers a question well within a pharmacist's competence to answer. (Core theme: Working Within Remit: this is squarely within a pharmacist's role, not a reason to defer.)",
    D: "Least appropriate — a quick, potentially inaccurate reassurance risks the patient feeling misled if side effects do occur, and misses the counselling opportunity entirely. (Core theme: Communication.)",
    E: "Most appropriate — honest, complete, and checks understanding, which is exactly what good counselling looks like. (Core theme: Communication.)"
  }
},

// ----- RANKING: Infection Control & Safety (2) -----
{
  id: "sjt_051",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "During a pharmacy health-promotion event, you notice the lancet device used for finger-prick blood glucose testing is being reused between different members of the public without a fresh, single-use lancet each time.",
  options: {
    A: "Stop the testing immediately, ensure single-use lancets are used from this point, and consider whether anyone tested so far needs to be informed and offered advice.",
    B: "Quietly start using fresh lancets from now on without mentioning the earlier problem to anyone.",
    C: "Mention it to a colleague at the end of the event without stopping the activity first.",
    D: "Continue as normal since no one has complained.",
    E: "Say nothing since the event is nearly finished."
  },
  correctOrder: ["A", "B", "C", "E", "D"],
  explanation: {
    rationale: "Reusing lancets between patients is a genuine cross-infection risk (bloodborne virus transmission); it must be stopped immediately and the safety implications for those already tested properly considered.",
    A: "Most appropriate — stops the immediate risk and considers the safety of everyone already affected. (Core theme: Infection Control & Safety.)",
    B: "Second — fixes the ongoing risk but fails to address whether earlier participants need to be informed of a genuine exposure risk. (Golden Rule 4 — document everything contemporaneously: an undisclosed fix doesn't meet the duty of candour that a safety incident like this calls for.)",
    C: "Third — eventually raises it, but continuing the unsafe practice in the meantime allows further risk to occur. (Priority Pyramid level 1 — immediate safety.)",
    D: "Least appropriate — knowingly continues an unsafe practice with a real transmission risk. (Golden Rule 1 — patient safety always comes first.)",
    E: "Fourth — takes no action on an identified infection control risk. (Core theme: Infection Control & Safety.)"
  }
},
{
  id: "sjt_052",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A patient brings in a bag of unwanted medicines for disposal, which includes several used insulin needles loose in the bag rather than in a sharps bin.",
  options: {
    A: "Refuse to accept any of the bag and send the patient away.",
    B: "Carefully separate out the loose sharps using appropriate precautions, dispose of them via the correct sharps route, accept the rest of the medicines for normal disposal, and advise the patient on using a sharps bin in future.",
    C: "Tip the whole bag directly into the general medicines waste bin without checking it.",
    D: "Accept the bag but ask a colleague to deal with it later.",
    E: "Handle the sharps with bare hands quickly to get it over with."
  },
  correctOrder: ["B", "D", "A", "C", "E"],
  explanation: {
    rationale: "Loose sharps present a genuine needle-stick injury risk to staff; safe handling and correct disposal routes protect the team while still supporting the patient to dispose of their medicines responsibly.",
    A: "Third — avoids the immediate hazard but leaves the patient without a way to dispose of medicines safely, and doesn't address the sharps at all. (Priority Pyramid level 2 — patient-centred care.)",
    B: "Most appropriate — handles the immediate hazard safely and educates the patient to prevent recurrence. (Core theme: Infection Control & Safety.)",
    C: "Fourth — puts sharps into general waste, creating a real injury risk for whoever handles that bin next. (Core theme: Infection Control & Safety.)",
    D: "Second — keeps the sharps out of general handling for now, though delay introduces some ongoing risk while the bag sits unaddressed. (Core theme: Infection Control & Safety.)",
    E: "Least appropriate — handling used sharps without appropriate protection is a direct, avoidable injury and infection risk to yourself. (Golden Rule 1 — patient safety always comes first: this extends to staff safety too.)"
  }
},

// ----- RANKING: Confidentiality & Consent (2) -----
{
  id: "sjt_053",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A school pastoral officer calls asking you to confirm whether a 15-year-old pupil has collected a prescription for the contraceptive pill, saying it's 'for safeguarding record purposes.'",
  options: {
    A: "Tell the caller to ask the pupil directly instead.",
    B: "Confirm the details requested since it's a professional caller with a stated safeguarding reason.",
    C: "Explain that you cannot confirm or deny any patient's attendance or prescriptions without proper consent or a formal safeguarding referral process, and direct the caller to the appropriate formal channel if there's a genuine concern.",
    D: "Refuse to discuss it at all and hang up without explanation.",
    E: "Ask the caller for more details about the safeguarding concern before deciding what to share informally."
  },
  correctOrder: ["C", "A", "E", "D", "B"],
  explanation: {
    rationale: "Patient confidentiality applies regardless of the caller's role; a genuine safeguarding concern has proper formal channels that don't require breaching confidentiality informally over the phone.",
    A: "Second — protects confidentiality, though doesn't offer the caller a constructive next step if there is a real concern. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy.)",
    B: "Least appropriate — confirms a minor's confidential health information based only on an unverified claim, a clear confidentiality breach. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy.)",
    C: "Most appropriate — protects confidentiality while still directing a genuine concern to the correct formal route. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy.)",
    D: "Fourth — protects confidentiality but handles it unprofessionally, potentially missing a genuine safeguarding issue that deserves a proper response. (Core theme: Communication.)",
    E: "Third — engaging further without yet breaching confidentiality is reasonable, but risks sliding towards informal information-sharing. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy: this option edges toward that risk.)"
  }
},
{
  id: "sjt_054",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "An elderly patient's adult daughter, present at the counter, asks for full details of her father's new diagnosis-related medication. The father, who has full mental capacity, is sitting quietly beside her.",
  options: {
    A: "Tell the daughter you cannot discuss it and end the conversation there.",
    B: "Discuss it with the daughter privately, away from her father, to avoid embarrassing him.",
    C: "Give the daughter the full details since she is clearly an involved and caring family member.",
    D: "Ask the father directly, in a way that includes him, whether he is happy for his daughter to be given these details.",
    E: "Give general, non-specific information only, without asking the father anything."
  },
  correctOrder: ["D", "A", "E", "B", "C"],
  explanation: {
    rationale: "A patient with capacity is the person whose consent matters; the appropriate step is to involve him directly in deciding what is shared, not to assume either way.",
    A: "Second — protects confidentiality correctly by default, though doesn't offer the simple, inclusive step of just asking the patient. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy: the same principle of not assuming consent applies to a patient's own family.)",
    B: "Fourth — discussing it behind the patient's back, even with good intentions, bypasses his right to be part of the conversation about his own care. (Core theme: Confidentiality & Consent.)",
    C: "Least appropriate — shares confidential health information based purely on assumed family involvement, without the patient's consent. (Core theme: Confidentiality & Consent.)",
    D: "Most appropriate — respects the patient's autonomy by directly checking his consent, in a way that keeps him included. (Core theme: Confidentiality & Consent.)",
    E: "Third — a reasonable middle ground, though still doesn't involve the patient in the decision. (Core theme: Confidentiality & Consent.)"
  }
},

// ----- RANKING: Personal Development (1) -----
{
  id: "sjt_055",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Reflecting after a near-miss dispensing error, you realise this is the third similar near-miss in the last month, all happening during the same busy period of the day when you feel rushed.",
  options: {
    A: "Try to be more careful without telling anyone or changing anything structurally.",
    B: "Mention it briefly to a colleague in passing.",
    C: "Ask to be moved away from that busy period permanently without any further discussion.",
    D: "Say nothing since none of them reached a patient.",
    E: "Reflect honestly in your portfolio on the pattern, discuss it with your supervising pharmacist, and agree a specific strategy for that busy period (such as an extra check or pacing changes)."
  },
  correctOrder: ["E", "B", "A", "C", "D"],
  explanation: {
    rationale: "A repeating pattern of near-misses is exactly the kind of insight reflective practice and honest supervision exist for — identifying a systemic contributing factor and addressing it properly, not just trying harder.",
    A: "Third — relies on willpower alone for a pattern that has already resisted 'being more careful' three times. (Core theme: Personal Development: doesn't meaningfully change the contributing conditions.)",
    B: "Second — some disclosure is better than none, though informal and unlikely to lead to a structured fix. (Core theme: Personal Development.)",
    C: "Fourth — a reasonable instinct but requesting a structural change without discussion or reflection skips the useful diagnostic step. (Core theme: Personal Development.)",
    D: "Least appropriate — a repeating near-miss pattern is a genuine safety signal; staying silent because no patient was harmed yet ignores a warning that's likely to recur. (Golden Rule 1 — patient safety always comes first.)",
    E: "Most appropriate — genuine reflection, supervisor involvement, and a concrete plan address the root cause. (Golden Rule 10 — professional integrity is about what you do when no one is watching: proactively addressing a pattern nobody else has noticed is exactly this.)"
  }
},

// ----- MULTI_SELECT: Patient-Centred Care (2) -----
{
  id: "sjt_056",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "Mr Doyle, 79, on multiple regular medications, mentions during a routine visit that he has fallen twice at home in the past month and has been feeling increasingly dizzy, especially on standing.",
  options: {
    A: "Tell him falls are a normal part of getting older and there's not much to be done.",
    B: "Review his medication list for drugs that could contribute to dizziness or falls (e.g. antihypertensives, sedatives) and discuss this with him.",
    C: "Advise him to stop any medication he thinks might be responsible, immediately and without further advice.",
    D: "Suggest a blood pressure check, including lying and standing measurements if possible, or refer him for one.",
    E: "Ignore it since he didn't specifically ask for help with the falls.",
    F: "Refer him to his GP for a falls risk assessment given the recurrent falls.",
    G: "Tell him to be more careful when standing up.",
    H: "Record nothing since he seems to be coping and managing at home."
  },
  correctAnswers: ["B", "D", "F"],
  explanation: {
    rationale: "Recurrent falls with postural dizziness in an older patient on multiple medicines warrants a structured medicines review and formal falls risk assessment, not reassurance or unsupervised medication changes.",
    A: "Incorrect — dismisses a genuine, actionable safety concern as inevitable. (Priority Pyramid level 2 — patient-centred care.)",
    B: "Correct — a targeted medicines review is a core, appropriate pharmacist action for falls with possible drug causes. (Core theme: Patient-Centred Care.)",
    C: "Incorrect — unsupervised, patient-led medication stopping risks under-treatment of the original condition and is not a substitute for professional review. (Golden Rule 1 — patient safety always comes first.)",
    D: "Correct — postural blood pressure checking directly investigates a likely cause of his dizziness. (Priority Pyramid level 4 — gather information.)",
    E: "Incorrect — a disclosed safety concern should be acted on, whether or not it was the reason for the visit. (Priority Pyramid level 2 — patient-centred care.)",
    F: "Correct — recurrent falls warrant formal medical assessment beyond what a pharmacy consultation alone can provide. (Priority Pyramid level 5 — escalate proportionately.)",
    G: "Incorrect — generic advice without addressing the likely underlying, modifiable causes. (Priority Pyramid level 2 — patient-centred care.)",
    H: "Incorrect — failing to document a disclosed safety concern breaches good record-keeping practice. (Golden Rule 4 — document everything contemporaneously.)"
  }
},
{
  id: "sjt_057",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A patient brings in a hospital discharge summary listing several medication changes that don't match what she says she has actually been taking at home.",
  options: {
    A: "Dispense everything on the discharge letter without checking anything further, since it's the most recent document.",
    B: "Tell the patient to sort it out herself with her GP before you can help at all.",
    C: "Guess which version is more likely to be correct based on the medicines involved.",
    D: "Dispense exactly what she says she has been taking, since that's what she's used to.",
    E: "Compare the discharge summary carefully against her current medication record to identify the discrepancies.",
    F: "Ignore the discrepancy since the discharge letter is probably just outdated.",
    G: "Contact the GP practice or discharge team to clarify which regimen is actually correct before dispensing anything that's unclear.",
    H: "Discuss the discrepancy directly with the patient to understand what she believes she should be taking and why."
  },
  correctAnswers: ["E", "G", "H"],
  explanation: {
    rationale: "Medicines reconciliation after hospital discharge is a recognised high-risk point for errors; the safe approach is to compare, clarify with the patient, and verify with the prescriber before acting on an unclear regimen.",
    A: "Incorrect — acting on one source alone without reconciling against her actual current use risks error. (Golden Rule 1 — patient safety always comes first.)",
    B: "Incorrect — deflecting the problem back to the patient without any pharmacy support fails the duty of care in this situation. (Priority Pyramid level 2 — patient-centred care.)",
    C: "Incorrect — guessing on a safety-critical medication discrepancy is not an acceptable clinical approach. (Golden Rule 1 — patient safety always comes first.)",
    D: "Incorrect — dispensing based on patient recall alone ignores a documented, potentially safety-critical update. (Golden Rule 1 — patient safety always comes first.)",
    E: "Correct — systematic comparison is the first step in safe medicines reconciliation. (Priority Pyramid level 4 — gather information.)",
    F: "Incorrect — assuming a discrepancy is an error without checking risks missing a genuine, intentional change. (Golden Rule 1 — patient safety always comes first.)",
    G: "Correct — verifying with the clinical team resolves genuine uncertainty about a safety-critical medicines change. (Priority Pyramid level 4 — gather information.)",
    H: "Correct — understanding the patient's perspective is a necessary part of accurate reconciliation. (Priority Pyramid level 2 — patient-centred care.)"
  }
},

// ----- MULTI_SELECT: Working Within Remit (2) -----
{
  id: "sjt_058",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A patient asks you to recommend which of several OTC 'slimming supplements' on the shelf is best for her, some of which have unclear or unregulated ingredient lists.",
  options: {
    A: "Recommend the one that seems most popular, based on sales, without checking its ingredients.",
    B: "Check the ingredients and evidence base of the products available before saying anything definitive.",
    C: "Explain honestly that you can't recommend products with unclear safety evidence, and discuss what is actually known to help with weight management.",
    D: "Ask about her wider health, any medical conditions, and current medications before advising, since interactions are possible.",
    E: "Tell her to just pick whichever one she likes the look of.",
    F: "Refuse to discuss the topic with her at all.",
    G: "Suggest she speaks to her GP or a weight management service if her goals are significant, alongside any advice you can safely give.",
    H: "Recommend the most expensive option, assuming it is likely to be higher quality."
  },
  correctAnswers: ["C", "D", "G"],
  explanation: {
    rationale: "Recommending unregulated supplements without evidence isn't appropriate; the safe approach is honest information, a check for interactions/contraindications, and signposting to evidence-based support where appropriate.",
    A: "Incorrect — popularity isn't a safety or efficacy indicator, and recommending without checking ingredients is not evidence-based practice. (Golden Rule 3 — never act outside your competence.)",
    B: "Incorrect on its own — a reasonable first step, but stopping here without communicating anything to the patient doesn't complete the interaction; it's necessary but not sufficient, so isn't one of the three best 'actions' to take. (Priority Pyramid level 4 — gather information.)",
    C: "Correct — honest, evidence-based communication respects the patient and avoids endorsing something without a good evidence base. (Core theme: Working Within Remit.)",
    D: "Correct — checking for interactions and relevant health conditions is a core pharmacist safety check before any advice. (Golden Rule 1 — patient safety always comes first.)",
    E: "Incorrect — offers no professional input at all on a genuine health decision. (Core theme: Working Within Remit.)",
    F: "Incorrect — refusing to engage entirely misses a chance to give safe, honest advice instead. (Core theme: Communication.)",
    G: "Correct — signposts to appropriate, evidence-based support for a goal that may need more than an OTC product. (Priority Pyramid level 5 — escalate proportionately.)",
    H: "Incorrect — price is not a marker of safety or efficacy and this isn't a sound basis for advice. (Golden Rule 3 — never act outside your competence.)"
  }
},
{
  id: "sjt_059",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A GP practice phones asking you, a pre-registration pharmacist, to co-sign off an urgent, complex insulin dose titration plan for a patient, saying it needs to happen right away.",
  options: {
    A: "Immediately find your supervising pharmacist to take the call and make the clinical decision.",
    B: "Tell the practice to call back another day when it's less busy.",
    C: "Take down the full clinical details accurately so your supervisor has everything needed to decide quickly.",
    D: "Sign it off but ask your supervisor to countersign it later once they're free.",
    E: "Refuse to engage with the call at all and hang up.",
    F: "Offer your own opinion on the correct dose to help speed things along, while making clear it isn't authorised.",
    G: "Agree to sign it off yourself since it is urgent and you don't want to delay patient care.",
    H: "Explain clearly that as a pre-registration pharmacist you are not authorised to sign off this decision independently."
  },
  correctAnswers: ["H", "A", "C"],
  explanation: {
    rationale: "An urgent, complex insulin decision needs a registered pharmacist's authorisation; the right response is honest boundary-setting plus fast, accurate escalation — not independent action or unhelpful delay.",
    A: "Correct — fast escalation to the right decision-maker is the appropriate response to genuine urgency. (Priority Pyramid level 5 — escalate proportionately.)",
    B: "Incorrect — deferring a genuinely urgent clinical matter risks patient harm and is disproportionate when a supervisor may be reachable now. (Golden Rule 1 — patient safety always comes first.)",
    C: "Correct — accurately capturing the clinical details speeds up safe decision-making by the right person. (Priority Pyramid level 4 — gather information.)",
    D: "Incorrect — signing off first and seeking countersignature afterwards is still making the decision independently in the moment. (Golden Rule 9 — supervision: pre-regs are not authorised to make independent clinical decisions.)",
    E: "Incorrect — disengaging entirely from an urgent patient safety call is not an acceptable response. (Golden Rule 1 — patient safety always comes first.)",
    F: "Incorrect — offering an unauthorised clinical opinion on dosing, even with a disclaimer, risks it being acted on inappropriately. (Golden Rule 3 — never act outside your competence.)",
    G: "Incorrect — signing off independently exceeds your current authorisation regardless of urgency. (Golden Rule 9 — supervision: pre-regs are not authorised to make independent clinical decisions.)",
    H: "Correct — clear, honest communication about the limits of your role avoids confusion and delay caused by a false assumption. (Golden Rule 3 — never act outside your competence.)"
  }
},

// ----- MULTI_SELECT: Professional Integrity & Ethics (3) -----
{
  id: "sjt_060",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You discover that during a very busy period, a colleague has been pre-printing and sticking dispensing labels onto bags before the final accuracy check is completed, breaching the pharmacy's standard operating procedure to save time.",
  options: {
    A: "Say nothing since it hasn't caused a known error yet.",
    B: "Raise the concern directly and calmly with the colleague first, explaining why the SOP order matters.",
    C: "Report the practice to your supervising pharmacist, as it is a systemic process breach with patient safety implications.",
    D: "Start doing the same thing yourself since it clearly saves time.",
    E: "Document your concern and the conversation you have about it.",
    F: "Publicly criticise the colleague in front of other staff to make an example of them.",
    G: "Assume it's a one-off and let it go without further thought.",
    H: "Suggest reviewing whether the SOP or workflow needs adjusting if time pressure is a recurring problem."
  },
  correctAnswers: ["B", "C", "E"],
  explanation: {
    rationale: "A process breach that undermines a safety check needs to be raised directly, escalated appropriately, and documented — regardless of whether it has caused harm yet.",
    A: "Incorrect — a process breach that removes a safety check is a risk regardless of whether an error has occurred yet. (Golden Rule 1 — patient safety always comes first.)",
    B: "Correct — raising it directly and constructively with the colleague first is an appropriate, proportionate first step. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    C: "Correct — a systemic SOP breach affecting patient safety should also be raised with the supervising pharmacist. (Golden Rule 1 — patient safety always comes first.)",
    D: "Incorrect — adopting an unsafe shortcut yourself compounds the risk rather than addressing it. (Golden Rule 1 — patient safety always comes first.)",
    E: "Correct — documenting the concern and conversation supports accountability and follow-up. (Golden Rule 4 — document everything contemporaneously.)",
    F: "Incorrect — public criticism is disproportionate, damages team trust, and isn't necessary to address the safety issue. (Golden Rule 5 — raise concerns directly before going to senior management: this should be a direct, respectful conversation, not a public one.)",
    G: "Incorrect — dismissing a genuine process breach without any follow-up risks it continuing or recurring. (Golden Rule 1 — patient safety always comes first.)",
    H: "Incorrect on its own as a top-3 pick — a sensible longer-term idea, but it doesn't address the immediate safety concern or line management response needed right now. (Priority Pyramid level 3 — least disruptive action: a good follow-on, not the priority action.)"
  }
},
{
  id: "sjt_061",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A pharmaceutical representative offers you free branded pens and mugs, plus an invitation to a fully-paid 'educational' weekend conference, shortly before your pharmacy is due to review which brand to stock on its formulary.",
  options: {
    A: "Ask the representative to delay the offer until after the formulary decision is made, then accept it.",
    B: "Accept the small branded items since pens and mugs are trivial and harmless.",
    C: "Decline the fully-paid conference invitation given its timing relative to the formulary decision.",
    D: "Discuss the offer transparently with your supervising pharmacist before responding to the representative.",
    E: "Accept the conference invitation but don't mention it to anyone, since it's your own personal time.",
    F: "Decline all of it to avoid any appearance of a conflict of interest.",
    G: "Accept everything as long as you tell yourself it won't influence your decision.",
    H: "Report the offer as a potential conflict of interest concern if your pharmacy has a policy for this."
  },
  correctAnswers: ["D", "F", "H"],
  explanation: {
    rationale: "Gifts and hospitality tied closely to a pending professional decision carry a real conflict-of-interest risk regardless of the value or your own intentions; transparency and declining is the safe standard.",
    A: "Incorrect — timing acceptance around the decision doesn't remove the conflict of interest, it just tries to disguise it. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest.)",
    B: "Incorrect — even small branded items can create a perception of influence when timed around a related decision. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest.)",
    C: "Incorrect on its own as a top-3 pick — declining the conference specifically is right, but declining everything (E) is the more complete and correct action, making this partially redundant rather than one of the three best answers. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest.)",
    D: "Correct — transparency with your supervisor before responding is good professional practice for any potential conflict of interest. (Golden Rule 5 — raise concerns directly before going to senior management.)",
    E: "Incorrect — accepting without disclosure is exactly the kind of undisclosed conflict of interest professional standards exist to prevent. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    F: "Correct — declining everything avoids any appearance of influence on the pending decision. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest.)",
    G: "Incorrect — good intentions don't remove a genuine conflict-of-interest risk; the appearance of influence matters as much as actual influence. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest.)",
    H: "Correct — using a formal conflict-of-interest process, if available, is the transparent, accountable way to handle this. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)"
  }
},
{
  id: "sjt_062",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "With your portfolio deadline tomorrow, you realise your evidence for one required competency is genuinely weak and incomplete.",
  options: {
    A: "Submit what genuine evidence you do have and explain honestly where the gap is.",
    B: "Ask whether there is a legitimate way to gather the missing evidence, even if it means a short extension.",
    C: "Copy a colleague's portfolio entry and adapt the wording so it looks like your own experience.",
    D: "Say nothing and hope the assessor doesn't look closely at that section.",
    E: "Withdraw from the assessment altogether without discussing it with anyone.",
    F: "Write up the evidence as if the competency were fully met, even though it wasn't.",
    G: "Speak to your training pharmacist or tutor honestly about the gap as soon as possible.",
    H: "Ask a colleague to write a supportive statement describing events that didn't actually happen."
  },
  correctAnswers: ["G", "A", "B"],
  explanation: {
    rationale: "Genuine competency gaps must be handled honestly — falsifying portfolio evidence is a serious professional integrity breach, however tempting a deadline makes it.",
    A: "Correct — submitting genuine evidence with an honest account of the gap maintains integrity even under pressure. (Golden Rule 7 — falsifying records is a fitness to practise matter — always: honesty is the safeguard here.)",
    B: "Correct — seeking a legitimate route to close the gap is a constructive, honest response. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    C: "Incorrect — presenting someone else's experience as your own is a form of falsification. (Golden Rule 7 — falsifying records is a fitness to practise matter — always.)",
    D: "Incorrect — hoping a genuine gap goes unnoticed is not a professional response to a known shortfall. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    E: "Incorrect — an extreme, disproportionate reaction that avoids addressing a fixable, honestly-disclosed problem. (Priority Pyramid level 5 — escalate proportionately.)",
    F: "Incorrect — falsifying portfolio evidence is a serious fitness-to-practise matter. (Golden Rule 7 — falsifying records is a fitness to practise matter — always.)",
    G: "Correct — honest, prompt disclosure to your tutor is the right first step for any genuine competency gap. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    H: "Incorrect — fabricated third-party evidence is falsification, involving a colleague in the same breach. (Golden Rule 7 — falsifying records is a fitness to practise matter — always.)"
  }
},

// ----- MULTI_SELECT: Team Working (2) -----
{
  id: "sjt_063",
  theme: "Team Working",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You notice two colleagues are having a personal disagreement that is starting to make them reluctant to communicate clearly with each other during handovers, risking a gap in dispensing safety checks.",
  options: {
    A: "Quietly double-check handover information yourself where possible until the situation improves.",
    B: "Gossip about the disagreement with other members of staff.",
    C: "Wait and hope the disagreement resolves itself with no further action.",
    D: "Ignore it since it's a personal matter between them.",
    E: "Flag to your supervising pharmacist that handover communication is being affected, without taking sides in the personal dispute.",
    F: "Take sides with whichever colleague you get on with better.",
    G: "Suggest a structured, checklist-based handover process so critical information isn't dependent on informal conversation.",
    H: "Confront both colleagues publicly about their behaviour in front of other staff."
  },
  correctAnswers: ["E", "G", "A"],
  explanation: {
    rationale: "The personal disagreement itself isn't your business to resolve, but its effect on patient-safety-critical communication is — the priority is protecting handover safety while staying neutral.",
    A: "Correct — a practical, immediate safeguard while the underlying issue is being addressed. (Priority Pyramid level 1 — immediate safety.)",
    B: "Incorrect — gossiping about colleagues is unprofessional and doesn't help resolve the safety risk. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    C: "Incorrect — taking no action leaves a known safety-relevant communication gap unaddressed. (Golden Rule 1 — patient safety always comes first.)",
    D: "Incorrect — while the personal dispute isn't yours to manage, its effect on safety-critical communication is a legitimate concern to act on. (Golden Rule 1 — patient safety always comes first.)",
    E: "Correct — raises the safety-relevant impact without overstepping into the personal dispute itself. (Golden Rule 1 — patient safety always comes first.)",
    F: "Incorrect — taking sides worsens the interpersonal situation and does nothing for the safety concern. (Core theme: Team Working.)",
    G: "Correct — a structural fix reduces reliance on strained informal communication. (Priority Pyramid level 3 — least disruptive action.)",
    H: "Incorrect — public confrontation is disproportionate and likely to make the working relationship worse. (Core theme: Team Working.)"
  }
},
{
  id: "sjt_064",
  theme: "Team Working",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "The pharmacy is critically understaffed today, with two colleagues off sick, a long dispensing queue, and several Pharmacy First appointments already booked.",
  options: {
    A: "Speed up dispensing checks to get through the queue faster.",
    B: "Ask if temporary extra support (e.g. calling in relief staff, redistributing tasks) is possible.",
    C: "Say nothing to patients and let them find out about delays on their own.",
    D: "Push through and try to do everything as normal without changing anything.",
    E: "Alert your supervising pharmacist immediately so staffing and workload can be actively managed.",
    F: "Consider whether any non-urgent tasks can be safely deferred to protect time for safety-critical work.",
    G: "Cancel all the Pharmacy First appointments without discussing it with anyone.",
    H: "Communicate honestly with waiting patients about likely delays so they can decide whether to wait."
  },
  correctAnswers: ["E", "F", "B"],
  explanation: {
    rationale: "A genuine safe-staffing risk needs active management — escalation, prioritisation, and seeking extra support — rather than pushing through unchanged or cutting corners on safety checks.",
    A: "Incorrect — rushing safety checks to clear a queue faster directly increases dispensing error risk, which is the opposite of what unsafe staffing calls for. (Golden Rule 1 — patient safety always comes first.)",
    B: "Correct — actively seeking extra support tackles the root capacity problem directly. (Priority Pyramid level 5 — escalate proportionately.)",
    C: "Incorrect — leaving patients uninformed about delays is poor communication and avoidable. (Core theme: Communication.)",
    D: "Incorrect — attempting to maintain normal pace unchanged under genuine unsafe staffing risks errors. (Golden Rule 1 — patient safety always comes first.)",
    E: "Correct — prompt escalation to the person who can actively manage workload and staffing is the right first step. (Priority Pyramid level 5 — escalate proportionately.)",
    F: "Correct — deliberately prioritising safety-critical work over non-urgent tasks is sound workload management under pressure. (Priority Pyramid level 3 — least disruptive action.)",
    G: "Incorrect — unilaterally cancelling booked clinical appointments without proper communication or authorisation isn't an appropriate individual decision. (Golden Rule 9 — supervision: pre-regs are not authorised to make independent clinical decisions.)",
    H: "Incorrect on its own as a top-3 pick — honest communication with patients is good practice, but doesn't by itself solve the underlying capacity problem the way active escalation and support-seeking do. (Core theme: Communication.)"
  }
},

// ----- MULTI_SELECT: Communication (1) -----
{
  id: "sjt_065",
  theme: "Communication",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A patient calls the pharmacy upset because two different staff members gave her confusing, contradictory advice earlier today about the same medicine.",
  options: {
    A: "Tell her to just follow whichever advice she prefers.",
    B: "Blame the confusion on being busy that day without further explanation.",
    C: "Promise it won't happen again without actually finding out what happened.",
    D: "Apologise for the confusion and clarify the correct, consistent advice with her now.",
    E: "Tell her one of the colleagues must have been wrong without checking which one or why.",
    F: "Find out what was actually said by speaking to the colleagues involved, to understand where the inconsistency came from.",
    G: "Dismiss her concern since she probably misunderstood what was said.",
    H: "Consider whether a training or communication gap needs addressing so it doesn't happen to another patient."
  },
  correctAnswers: ["D", "F", "H"],
  explanation: {
    rationale: "Resolving the immediate confusion for the patient, understanding what actually went wrong, and preventing recurrence together address both the individual and the systemic communication issue.",
    A: "Incorrect — leaves the patient to guess between two pieces of advice, at least one of which may be unsafe. (Golden Rule 1 — patient safety always comes first.)",
    B: "Incorrect — offers an excuse rather than a genuine explanation or resolution. (Core theme: Communication.)",
    C: "Incorrect — an empty reassurance without understanding what actually happened isn't a credible or useful response. (Golden Rule 4 — document everything contemporaneously: a genuine fix requires first finding out what happened.)",
    D: "Correct — clarifying the correct advice now resolves the patient's immediate concern. (Core theme: Communication.)",
    E: "Incorrect — assigning blame without checking the facts is unfair and unhelpful. (Golden Rule 4 — document everything contemporaneously: understanding what was actually said should come before any conclusion.)",
    F: "Correct — establishing what was actually said helps understand and prevent the root cause. (Priority Pyramid level 4 — gather information.)",
    G: "Incorrect — dismissing a patient's account of receiving contradictory advice without checking is not a patient-centred response. (Priority Pyramid level 2 — patient-centred care.)",
    H: "Correct — considering whether a systemic gap needs fixing protects future patients from the same confusion. (Core theme: Team Working.)"
  }
},

// ----- MULTI_SELECT: Infection Control & Safety (1) -----
{
  id: "sjt_066",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "During a Pharmacy First consultation, a patient describes symptoms consistent with a notifiable infectious disease.",
  options: {
    A: "Advise the patient on appropriate self-isolation or hygiene measures relevant to the suspected condition.",
    B: "Tell the patient not to worry about telling anyone else, to avoid causing alarm.",
    C: "Refer for confirmatory testing or medical assessment as appropriate for the suspected condition.",
    D: "Say nothing to the patient about the infection control implications to avoid frightening them.",
    E: "Discuss with the patient, sensitively, the importance of informing close contacts if relevant to the specific condition.",
    F: "Dismiss the notifiable-disease possibility since it's statistically uncommon.",
    G: "Treat the presenting symptoms under the relevant pathway without considering the wider public health implications.",
    H: "Follow the appropriate notification process to the relevant public health authority as required."
  },
  correctAnswers: ["H", "A", "C"],
  explanation: {
    rationale: "Suspected notifiable disease has both an individual clinical response and a public health duty attached; both need addressing, not just the presenting symptoms in isolation.",
    A: "Correct — practical self-isolation/hygiene advice reduces onward transmission risk immediately. (Golden Rule 1 — patient safety always comes first: this extends to protecting others from transmission.)",
    B: "Incorrect — actively discouraging appropriate disclosure undermines infection control. (Core theme: Infection Control & Safety.)",
    C: "Correct — confirmatory assessment ensures the patient gets an accurate diagnosis and appropriate care. (Priority Pyramid level 4 — gather information.)",
    D: "Incorrect — withholding relevant infection control information from the patient prevents them from protecting others appropriately. (Core theme: Communication.)",
    E: "Incorrect on its own as a top-3 pick — a genuinely good practice, but the three most essential actions are notification, self-isolation advice, and confirmatory referral; contact-tracing conversations often follow from the confirmed diagnosis route. (Core theme: Infection Control & Safety.)",
    F: "Incorrect — dismissing a clinically suggestive presentation based on rarity risks missing a genuine public health risk. (Golden Rule 1 — patient safety always comes first.)",
    G: "Incorrect — treating symptoms alone ignores the public health dimension of a notifiable condition. (Core theme: Infection Control & Safety.)",
    H: "Correct — statutory notification is a required step for notifiable diseases. (Core theme: Infection Control & Safety.)"
  }
},

// ----- MULTI_SELECT: Confidentiality & Consent (2) -----
{
  id: "sjt_067",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You accidentally send a medication reminder text message to the wrong mobile number, revealing a patient's name and medicine details to a stranger.",
  options: {
    A: "Do nothing since it was an honest mistake.",
    B: "Report the incident as a data breach following your pharmacy's information governance procedure.",
    C: "Contact the unintended recipient, where possible, to ask them to delete the message and not share it further.",
    D: "Inform the affected patient that this has happened, as they have a right to know.",
    E: "Try to quietly delete the sent message from the system so there's no record of it happening.",
    F: "Reflect on how the error occurred and whether a process change could prevent it recurring.",
    G: "Blame the messaging system rather than looking at how the number was selected.",
    H: "Wait to see if anyone complains before taking any action."
  },
  correctAnswers: ["B", "C", "D"],
  explanation: {
    rationale: "An accidental disclosure of personal health information is a data breach requiring formal reporting, direct mitigation with the unintended recipient, and honest disclosure to the affected patient.",
    A: "Incorrect — an honest mistake still constitutes a reportable data breach requiring action. (Golden Rule 4 — document everything contemporaneously.)",
    B: "Correct — formal data breach reporting is required for this kind of confidentiality incident. (Golden Rule 4 — document everything contemporaneously.)",
    C: "Correct — trying to limit further spread of the wrongly-sent information is a reasonable, prompt mitigation step. (Golden Rule 1 — patient safety always comes first: this extends to protecting patient confidentiality as a safety matter.)",
    D: "Correct — the affected patient has a right to know their information was disclosed in error. (Core theme: Confidentiality & Consent.)",
    E: "Incorrect — attempting to erase the record of the incident undermines transparency and accountability. (Golden Rule 7 — falsifying records is a fitness to practise matter — always: concealing an incident is comparable in spirit.)",
    F: "Correct on its own merits but not one of the three priority actions right now — genuinely useful, but secondary to reporting, mitigating and informing the patient, which must happen first. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    G: "Incorrect — deflecting responsibility doesn't address the breach or prevent recurrence. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    H: "Incorrect — a known data breach should be acted on proactively, not left until someone complains. (Golden Rule 4 — document everything contemporaneously.)"
  }
},
{
  id: "sjt_068",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A support worker accompanying a patient with learning disabilities wants to stay in the room and be actively involved in a confidential consultation about the patient's new medication.",
  options: {
    A: "Direct the conversation primarily to the patient, adapting your communication style, while allowing appropriate support worker involvement as the patient wishes.",
    B: "Let the support worker decide unilaterally without involving the patient in that decision at all.",
    C: "Continue exactly as you would with any other patient, making no adjustments to communication.",
    D: "Assume that because a support worker is present, full consent processes don't apply.",
    E: "Assume the patient lacks capacity and let the support worker answer all the questions instead.",
    F: "Assess, or check what is already known about, the patient's capacity to consent to this consultation and to having the support worker present.",
    G: "Ask the patient directly, using accessible communication, whether they are happy for the support worker to stay and be involved.",
    H: "Refuse to allow the support worker in under any circumstances."
  },
  correctAnswers: ["F", "G", "A"],
  explanation: {
    rationale: "Capacity should be assumed and confirmed appropriately, not assumed absent; the patient remains central to consent decisions with adapted communication and appropriate support involvement as they choose.",
    A: "Correct — keeping the patient as the primary focus, with communication adapted to their needs, is the appropriate patient-centred approach. (Priority Pyramid level 2 — patient-centred care.)",
    B: "Incorrect — letting the support worker decide unilaterally bypasses the patient's own consent and involvement. (Core theme: Confidentiality & Consent.)",
    C: "Incorrect — failing to adapt communication for a patient who may need it is not patient-centred care. (Priority Pyramid level 2 — patient-centred care.)",
    D: "Incorrect — the presence of a support worker doesn't remove the need for proper consent processes focused on the patient. (Core theme: Confidentiality & Consent.)",
    E: "Incorrect — capacity should never be assumed absent without proper assessment; this bypasses the patient's own right to be involved. (Core theme: Confidentiality & Consent.)",
    F: "Correct — checking capacity appropriately is the correct starting point for any consent decision. (Golden Rule 8 — Gillick competence applies to under-16s — parental consent is not always required: the underlying principle — capacity determines who consents, not who accompanies the patient — applies broadly here.)",
    G: "Correct — asking the patient directly, in an accessible way, respects their autonomy. (Core theme: Confidentiality & Consent.)",
    H: "Incorrect — refusing support entirely without considering the patient's own wishes may itself be unhelpful and paternalistic. (Core theme: Patient-Centred Care.)"
  }
},

// ----- MULTI_SELECT: Personal Development (2) -----
{
  id: "sjt_069",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "Your end-of-year appraisal feedback says you are clinically strong but need to develop assertiveness when disagreeing with senior colleagues.",
  options: {
    A: "Assume assertiveness can't really be developed and it's just a personality trait.",
    B: "Dismiss the feedback since your clinical knowledge is good.",
    C: "Reflect honestly on specific situations where you held back from raising a concern, to understand the pattern.",
    D: "Ask your tutor or supervisor for concrete examples and suggestions on how to raise concerns more confidently.",
    E: "Practise structured ways of raising a concern (e.g. stating the issue clearly, referencing the specific patient safety reason) in lower-stakes situations first.",
    F: "Decide to challenge every senior decision from now on, regardless of context, to prove you can be assertive.",
    G: "Set a specific, realistic development goal around this area for your next review period.",
    H: "Avoid situations where disagreement might arise altogether."
  },
  correctAnswers: ["D", "E", "G"],
  explanation: {
    rationale: "Genuine skill development needs specific feedback, deliberate practice, and a concrete goal — overcorrecting into confrontation or avoiding the issue both miss the point of the feedback.",
    A: "Incorrect — assertiveness is a learnable communication skill, not a fixed trait, and treating it as fixed blocks any improvement. (Core theme: Personal Development.)",
    B: "Incorrect — dismissing valid developmental feedback without reflection prevents any actual improvement. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    C: "Correct on its own merits, though C, D and F together form the more complete, actionable response — reflection is a helpful precursor rather than one of the three concrete top actions. (Core theme: Personal Development.)",
    D: "Correct — seeking specific, concrete guidance turns general feedback into something actionable. (Core theme: Personal Development.)",
    E: "Correct — deliberate practice in lower-stakes settings is a recognised, effective way to build a skill like this. (Core theme: Personal Development.)",
    F: "Incorrect — overcorrecting into indiscriminate challenge isn't proportionate or professional, and could damage working relationships. (Priority Pyramid level 5 — escalate proportionately.)",
    G: "Correct — a specific, realistic goal makes the development measurable and likely to actually happen. (Core theme: Personal Development.)",
    H: "Incorrect — avoidance is the opposite of the assertiveness development the feedback is asking for. (Core theme: Personal Development.)"
  }
},
{
  id: "sjt_070",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "In the weeks before your final registration assessment, you notice you are feeling persistently anxious and are struggling to sleep.",
  options: {
    A: "Ignore it completely since raising it might make you look less capable.",
    B: "Push through without telling anyone, assuming everyone feels this way before a big assessment.",
    C: "Talk to your training pharmacist or tutor about how you're feeling and how it might be affecting your preparation.",
    D: "Increase your study hours even further to try to feel more prepared, cutting into sleep further.",
    E: "Use any wellbeing support available to you (e.g. occupational health, a GP, a support helpline) if the anxiety is significantly affecting you.",
    F: "Build some structured rest and breaks into your revision plan rather than studying constantly.",
    G: "Isolate yourself from friends and colleagues to focus entirely on revision.",
    H: "Talk to peers who may be feeling similarly, to recognise you're not alone in this."
  },
  correctAnswers: ["C", "E", "F"],
  explanation: {
    rationale: "Persistent anxiety and sleep disruption before a high-stakes assessment is a wellbeing concern worth addressing directly — through support, appropriate structure, and self-care — not something to push through silently.",
    A: "Incorrect — believing that disclosing genuine wellbeing concerns makes you look less capable is exactly the assumption that stops people getting appropriate support in time. (Golden Rule 10 — professional integrity is about what you do when no one is watching.)",
    B: "Incorrect — normalising significant symptoms without any action or support-seeking risks the anxiety worsening unaddressed. (Core theme: Personal Development.)",
    C: "Correct — being honest with your tutor allows appropriate support and adjustment if needed. (Core theme: Personal Development.)",
    D: "Incorrect — further cutting sleep to increase study time is likely to worsen both wellbeing and actual exam performance. (Core theme: Personal Development.)",
    E: "Correct — using available wellbeing support is an appropriate, proactive response to significant anxiety symptoms. (Golden Rule 1 — patient safety always comes first: looking after your own fitness to practise protects future patients too.)",
    F: "Correct — structured rest supports both wellbeing and effective learning, rather than working against them. (Core theme: Personal Development.)",
    G: "Incorrect — isolating from your usual support network is likely to make the anxiety harder to manage, not easier. (Core theme: Personal Development.)",
    H: "Correct on its own merits, though B, D and E form the more complete top-3 response — peer support is valuable but is a supplement to, not a substitute for, professional support and healthier study structure. (Core theme: Team Working.)"
  }
}

);
