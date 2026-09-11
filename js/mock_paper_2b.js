// ===== MOCK PAPER 2 — Part B (Communication, Infection Control & Safety, Confidentiality & Consent, Personal Development) =====
// Harder paper — closer discrimination, multi-issue scenarios, subtler traps.
// 15 RANKING + 11 MULTI_SELECT = 26 questions. IDs sjt_mock2_027-sjt_mock2_052.
// Combined with mock_paper_2a.js by js/mock_papers.js into SJT_MOCK_PAPERS[1].

const MOCK2_PART_B = [

{
  id: "sjt_mock2_027",
  theme: "Communication",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "Mr Whitfield, who is profoundly deaf and lip-reads, comes to collect a new inhaler and needs counselling on technique. There's no hearing loop and it's midday with four people queuing behind him. He seems to be missing parts of what you say whenever you turn away to demonstrate the device.",
  options: {
    A: "Move to the consultation room, face him directly at all times so he can lip-read, speak clearly at a normal pace, and use the physical device plus a written or pictorial step sheet to demonstrate technique.",
    B: "Speak more loudly and slowly at the counter so he can hear you better.",
    C: "Write down the full instructions on a piece of paper and hand it to him without further discussion, since he can read it in his own time.",
    D: "Ask the next person in the queue to wait while you go through the technique fully but stay at the counter, turning away as needed to reach for stock.",
    E: "Call over a colleague to demonstrate the inhaler technique for you as you are needed elsewhere."
  },
  correctOrder: ["A", "D", "E", "B", "C"],
  explanation: {
    rationale: "Effective communication with a deaf, lip-reading patient about a device-based technique requires facing him directly, visual demonstration, and privacy from counter distractions — volume is not the barrier here, visibility and clarity are.",
    A: "Most appropriate — private, faces him throughout so he can lip-read, demonstrates the device with a visual aid. (Golden Rule 7 — check understanding actively: facing him and using a step sheet lets you confirm he's actually followed the technique.)",
    D: "Second — commits to full counselling but the counter setting and turning away for stock breaks his ability to lip-read at points. (Core theme: Communication — good intent undone by an environment that keeps interrupting his ability to follow you.)",
    E: "Third — ensures someone competent still delivers the counselling, though handing off removes your own continuity with him. (Core theme: Communication — the technique still gets taught, just not by you.)",
    B: "Fourth — sounds like it helps, but speaking louder addresses a hearing problem he may not have in that form; it does nothing for lip-reading and could come across as patronising. (Core theme: Communication — assumes volume is the barrier when clarity and visibility are what he actually needs.)",
    C: "Least appropriate — inhaler technique is a physical skill that cannot be safely taught by handing over a note, and there's no check that he can actually use the device. (Golden Rule 7 — check understanding actively: a written note with no demonstration or check leaves a device-technique gap unaddressed.)"
  }
},

{
  id: "sjt_mock2_028",
  theme: "Communication",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "You're counselling Mrs Okonkwo, whose first language is not English, about starting warfarin. Her adult son, who normally translates for her, is not present today; she's brought her teenage granddaughter, who is fairly fluent in English but looks uncomfortable being asked medical questions. Mrs Okonkwo insists she understands enough and wants to get going as she has a taxi waiting.",
  options: {
    A: "Proceed with counselling in English at a slightly slower pace, checking her understanding of the key warfarin safety points as you go, since she says she understands.",
    B: "Gently explain to Mrs Okonkwo that warfarin counselling covers important safety information, and offer to book a follow-up phone consultation with an accredited interpreter or her son present, giving her only the essential immediate safety point (what to do if she notices bleeding) today so she isn't left without cover in the meantime.",
    C: "Use the granddaughter as interpreter for the full counselling since she is available and fluent enough.",
    D: "Dispense the medication today without full counselling, telling Mrs Okonkwo to look up warfarin advice online herself since she is in a hurry.",
    E: "Ask Mrs Okonkwo to wait until her son can attend another day before dispensing anything today."
  },
  correctOrder: ["B", "A", "C", "E", "D"],
  explanation: {
    rationale: "This stacks a language barrier, an inappropriate informal interpreter (a minor), and patient time pressure onto warfarin counselling — a high-risk medicine where genuine understanding matters, not just getting through the consultation.",
    B: "Most appropriate — gives her the one safety point she needs today, doesn't rely on an unsuitable interpreter, and books proper interpreted counselling rather than skipping it. (Priority Pyramid level 2 — patient-centred response: meets today's essential need while arranging a solution that will actually work for her.)",
    A: "Second — attempts full counselling and checks understanding, which is the right instinct, but a genuine language barrier on a high-risk drug means a 'checked' understanding may not be a real one. (Golden Rule 7 — check understanding actively: the check itself is good practice, but it can't overcome a language barrier this significant.)",
    C: "Third — gets some information across through a fluent relative, but using a teenage granddaughter to translate sensitive clinical safety information is not an appropriate substitute for accredited interpretation. (Core theme: Communication — an informal, uncomfortable interpreter is not a reliable channel for high-risk safety information.)",
    E: "Fourth — protects the principle of proper interpreted counselling, but leaves her with no anticoagulant and no interim safety information at all today. (Golden Rule 4 — never leave a patient without a solution: correctly cautious about the interpreter issue, but solves nothing for her today.)",
    D: "Least appropriate — dispenses a high-risk medicine with no counselling at all and redirects a vulnerable patient to self-research online, an active abdication of professional responsibility. (Golden Rule 1 — patient safety first, always: no counselling plus self-directed research on warfarin is a genuine safety gap.)"
  }
},

{
  id: "sjt_mock2_029",
  theme: "Communication",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "Mr Bianchi, an elderly patient with mild age-related hearing loss (presbycusis) and no other complicating factors, is collecting a new prescription for amlodipine. He keeps saying 'yes, yes' to your questions but his answers don't match what you're asking, suggesting he hasn't actually heard you.",
  options: {
    A: "Repeat the same question again at the same volume and pace, assuming he'll catch it the second time.",
    B: "Give up trying to counsel him verbally and just hand him the patient information leaflet.",
    C: "Move to a quieter area away from background noise, face him directly, lower the pitch of your voice rather than just raising volume, and use open questions to check he has actually understood, adjusting your approach as needed.",
    D: "Ask a family member who has come with him to help answer the questions on his behalf instead.",
    E: "Speak much louder in the middle of the shop so he can hear over the background noise."
  },
  correctOrder: ["C", "D", "A", "B", "E"],
  explanation: {
    rationale: "Mild age-related hearing loss typically affects high-pitched sounds more than volume — the right response is a quieter setting, a lower-pitched voice, and active confirmation of understanding, not simply speaking louder.",
    C: "Most appropriate — addresses the actual nature of presbycusis (pitch, not just volume), removes background noise, and checks understanding with open questions. (Golden Rule 7 — check understanding actively: open questions confirm he's genuinely followed you, not just nodded along.)",
    D: "Second — draws on the family member present to help support communication, though the patient himself should still be the primary focus wherever possible. (Core theme: Communication — practical support from someone he trusts, though it shouldn't fully replace addressing him directly.)",
    A: "Third — a natural first instinct, but repeating at the same volume and pace without adjusting technique is unlikely to solve a pitch-related hearing issue. (Core theme: Communication — repetition without adapting your approach rarely fixes a communication barrier.)",
    B: "Fourth — falls back to written information without any further attempt to verbally confirm his understanding of a new cardiovascular medicine. (Golden Rule 7 — check understanding actively: a leaflet alone gives no way to confirm he has actually understood.)",
    E: "Least appropriate — shouting in a public area breaches his dignity and privacy, and is based on a misunderstanding of what presbycusis actually affects. (Core theme: Communication — raising volume in public misreads the problem and compromises his privacy in the process.)"
  }
},

{
  id: "sjt_mock2_030",
  theme: "Communication",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "A patient, Mrs Yardley, arrives confused and upset because the GP surgery told her over the phone that her new prescription 'has been sent to the pharmacy and is ready,' but pharmacy records show nothing has arrived, and it's now 20 minutes before the surgery closes for the weekend. She's near tears, saying she needs her steroid tablets before a flight tomorrow.",
  options: {
    A: "Tell her matter-of-factly that the surgery clearly made an error and there's nothing you can do until the prescription actually arrives.",
    B: "Apologise for the mix-up on behalf of 'the system' and give her a leaflet on how to make a complaint to the surgery.",
    C: "Ask her to keep calling the surgery herself while you continue with other patients, since it isn't a pharmacy error.",
    D: "Acknowledge how stressful this is for her, phone the surgery directly yourself while she's still there to try to resolve the mix-up before it closes, and explain clearly what you're doing and what she can expect next.",
    E: "Tell her you'll sort it out and ask her to come back in an hour, without contacting the surgery yourself in the meantime."
  },
  correctOrder: ["D", "B", "C", "E", "A"],
  explanation: {
    rationale: "This stacks distress, a genuine cross-organisational mix-up, and a hard deadline (the surgery closing, and her flight tomorrow) — the best response takes ownership of resolving it now rather than reassuring her, deflecting to her, or blaming another organisation.",
    D: "Most appropriate — acknowledges her distress, takes direct action to resolve it herself while there's still time before the surgery closes, and keeps her informed throughout. (Golden Rule 5 — acknowledge before you defend: pairs genuine acknowledgement with immediate, visible action rather than just words.)",
    B: "Second — apologises and offers her something to do about the underlying issue, though a complaint leaflet doesn't help resolve today's urgent deadline. (Core theme: Communication — the apology is genuine, but the response is aimed at the wrong problem for right now.)",
    C: "Third — technically correct that it isn't a pharmacy error, but leaving a distressed patient to keep chasing the surgery alone while you move on to others doesn't meet her immediate need. (Priority Pyramid level 2 — patient-centred response: correct about whose error it is, but doesn't actually help her with what she needs in the next 20 minutes.)",
    E: "Fourth — sounds reassuring, but promising to 'sort it out' without actually contacting the surgery risks the deadline passing with nothing resolved. (Golden Rule 4 — never leave a patient without a solution: a reassuring promise isn't a solution if no action follows it before the surgery closes.)",
    A: "Least appropriate — factually correct about where the error originated, but delivered without any acknowledgement of her distress or any attempt to help, leaving her with nothing. (Golden Rule 5 — acknowledge before you defend: correct facts delivered with no empathy and no help is the least defensible response here.)"
  }
},

{
  id: "sjt_mock2_031",
  theme: "Communication",
  difficulty: "stretch",
  type: "MULTI_SELECT",
  scenario: "Mr Okafor arrives to collect his son's epilepsy medication (sodium valproate liquid) and you discover the usual brand is out of stock nationally, with an alternative manufacturer's version available that looks different and has a different flavour. He is anxious, says his son 'gets very distressed by any change' and is due a dose within the hour.",
  options: {
    A: "Explain clearly and honestly that the usual brand is unavailable, why an alternative is being offered, and reassure him it contains the same active ingredient at the same dose.",
    B: "Tell him not to worry, all valproate liquids are basically identical, and send him away without further explanation.",
    C: "Check with him what specifically tends to distress his son about changes (taste, appearance, routine) so you can prepare him with practical, tailored advice for managing the switch.",
    D: "Insist he go to a different pharmacy to find the original brand, since switching is best avoided altogether.",
    E: "Give him the alternative brand silently, without mentioning the switch, assuming it's simpler not to raise the issue.",
    F: "Offer to write a short note or provide packaging he can show his son in advance, and safety-net by explaining what to do if the son refuses to take the new version.",
    G: "Tell him this is a manufacturer issue and there's nothing the pharmacy can do to help beyond dispensing what's in stock.",
    H: "Suggest he simply crush or dilute the new brand to disguise the taste difference without telling his son what he's doing."
  },
  correctAnswers: ["A", "C", "F"],
  explanation: {
    rationale: "A necessary but distressing medicine switch for a child with epilepsy who struggles with change needs honest explanation, practical tailored preparation, and safety-netting — not concealment, dismissal, or an unhelpful non-solution.",
    A: "Correct — honest, clear explanation of the switch and reassurance about clinical equivalence respects his right to accurate information. (Golden Rule 7 — check understanding actively: honest, plain explanation is the basis for him being able to prepare his son properly.)",
    B: "Incorrect — dismissing his specific worry about his son's distress with a generic reassurance doesn't address what he's actually concerned about. (Core theme: Communication — brushing past a specific, legitimate worry isn't the same as addressing it.)",
    C: "Correct — finding out exactly what triggers his son's distress lets you give advice that's actually useful for this switch, not generic advice. (Priority Pyramid level 2 — patient-centred response: tailors the help to what this particular family actually needs.)",
    D: "Incorrect — sending him elsewhere for a clinically equivalent product adds delay and stress for a dose due within the hour, without solving anything. (Golden Rule 4 — never leave a patient without a solution: redirecting him elsewhere doesn't actually solve today's dose.)",
    E: "Incorrect — supplying a different-looking, different-tasting medicine without explanation risks the son reacting badly at home with no preparation, and withholds information the father is entitled to. (Golden Rule 7 — check understanding actively: no explanation given means no chance for him to prepare his son at all.)",
    F: "Correct — practical preparation materials plus a safety-net plan for if the switch doesn't go smoothly is genuinely useful, patient-centred support. (Golden Rule 4 — never leave a patient without a solution: gives him a concrete plan for what to do if things go wrong at home.)",
    G: "Incorrect — technically true that the shortage itself isn't the pharmacy's fault, but this response offers no help at all with the situation in front of you. (Core theme: Communication — technically accurate but leaves a worried parent with nothing useful.)",
    H: "Incorrect — covertly altering how a medicine is given without proper consent is deceptive and could affect the medicine's efficacy or safety. (Golden Rule 8 — don't cover up, address it: disguising a medicine covertly is a form of concealment, not an honest solution.)"
  }
},

{
  id: "sjt_mock2_032",
  theme: "Communication",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "A patient, Miss Truong, asks you to explain why her new blood pressure tablets (ramipril) have been started, as her GP appointment was brief and she left without fully understanding why.",
  options: {
    A: "Tell her the GP would have explained everything and she should just trust the prescription.",
    B: "Explain in plain language what ramipril does and why it's commonly used for her condition, avoiding unnecessary jargon.",
    C: "Suggest she looks it up herself online when she gets home, since you're not the prescriber.",
    D: "Check what she already understands first, then fill in the gaps rather than repeating information she may already know.",
    E: "Give a long, detailed pharmacological explanation covering the full mechanism of action and receptor pharmacology.",
    F: "Tell her not to worry about the details, as long as she takes it as directed it doesn't matter why.",
    G: "Use a teach-back approach, asking her to explain in her own words what she'll do with the tablets and when.",
    H: "Refer her back to the GP surgery to ask the question again, since it's not something a pharmacist should answer."
  },
  correctAnswers: ["B", "D", "G"],
  explanation: {
    rationale: "A patient who left a brief GP appointment without understanding her new medicine needs plain, tailored explanation that starts from what she already knows and checks she's actually taken it in — this is well within a pharmacist's role.",
    A: "Incorrect — deflecting back to trusting the prescriber doesn't answer the question she's actually asking you right now. (Core theme: Communication — a genuine question deserves a genuine answer, not a deflection.)",
    B: "Correct — plain-language explanation without unnecessary jargon is exactly what she's asking for. (Core theme: Communication — clear, jargon-free explanation meets her where she actually is.)",
    C: "Incorrect — sending her away to research it herself misses an opportunity you're well placed to address directly and immediately. (Golden Rule 4 — never leave a patient without a solution: she came to you with the question, and this leaves it unanswered.)",
    D: "Correct — checking her existing understanding first avoids over- or under-explaining and makes the conversation efficient and relevant. (Golden Rule 7 — check understanding actively: starting from her baseline makes the explanation actually land.)",
    E: "Incorrect — a full pharmacological explanation is more detail than she needs and risks confusing rather than informing her. (Core theme: Communication — matching the level of detail to the patient is as important as being accurate.)",
    F: "Incorrect — telling her the reasons don't matter undermines her right to understand her own treatment and may reduce her adherence. (Core theme: Communication — understanding why she's taking something supports adherence, not just being told to comply.)",
    G: "Correct — asking her to explain it back in her own words is a reliable way to confirm she's genuinely understood, not just heard. (Golden Rule 7 — check understanding actively: teach-back is the clearest way to confirm real understanding.)",
    H: "Incorrect — explaining a commonly prescribed medicine's purpose is well within a pharmacist's role and doesn't need referring elsewhere. (Golden Rule 9 — work within your remit: this question is squarely within what a pharmacist is equipped to answer.)"
  }
},

{
  id: "sjt_mock2_033",
  theme: "Communication",
  difficulty: "stretch",
  type: "MULTI_SELECT",
  scenario: "Mr Gallagher storms up to the counter, raising his voice, saying he's been 'fobbed off for the third time' about a delayed prescription and demands to know 'which useless member of staff' lost his paperwork, while other patients are watching.",
  options: {
    A: "Stay calm, lower your own voice, and invite him to a private area to discuss the issue away from the queue.",
    B: "Match his tone firmly to show you won't be spoken to like that, so he backs down.",
    C: "Tell him loudly, in front of the queue, exactly which staff member handled his prescription so he knows who to blame.",
    D: "Tell him to calm down or you won't help him at all.",
    E: "Listen fully to what's gone wrong without interrupting, then acknowledge his frustration is understandable given three delays, before explaining what you'll do now to sort it out.",
    F: "Ignore his tone completely and robotically read out the standard prescription-delay script regardless of what he's actually saying.",
    G: "Ask him to leave and come back when he's calmer, without addressing the underlying issue.",
    H: "Investigate what's actually happened to the prescription, give him a clear, honest update, and a realistic timeframe for resolution, rather than vague reassurance."
  },
  correctAnswers: ["A", "E", "H"],
  explanation: {
    rationale: "An angry patient in public needs de-escalation into a private, calmer space, genuine listening and acknowledgement, and then an honest, concrete update — not a power struggle, public blame, or a robotic script that ignores what he's actually saying.",
    A: "Correct — moving to privacy and staying calm removes the public audience and starts de-escalating rather than escalating the confrontation. (Priority Pyramid level 2 — patient-centred response: privacy and a calm approach are what actually de-escalates this.)",
    B: "Incorrect — matching his tone turns this into a confrontation rather than a resolution, and is likely to escalate rather than calm him. (Golden Rule 5 — acknowledge before you defend: meeting anger with anger skips acknowledgement entirely.)",
    C: "Incorrect — publicly naming a colleague to an angry patient exposes them to potential hostility and breaches professional courtesy, without actually fixing anything. (Core theme: Communication — public blame doesn't solve his problem and unfairly exposes a colleague.)",
    D: "Incorrect — conditioning help on him calming down first, without any acknowledgement, is likely to inflame rather than de-escalate a frustrated patient. (Golden Rule 5 — acknowledge before you defend: an ultimatum with no acknowledgement rarely calms an angry patient.)",
    E: "Correct — genuine listening and acknowledging legitimate frustration before moving to solutions is the right sequence for de-escalation. (Golden Rule 5 — acknowledge before you defend: listening and acknowledging first is exactly what this rule asks for.)",
    F: "Incorrect — a robotic standard script that ignores what he's actually saying will read as dismissive and is unlikely to resolve a third repeated failure. (Core theme: Communication — a script that ignores the specific complaint won't land as genuine engagement.)",
    G: "Incorrect — sending him away without addressing the actual prescription issue leaves the underlying problem completely unresolved. (Golden Rule 4 — never leave a patient without a solution: dismissing him without addressing the prescription solves nothing.)",
    H: "Correct — an honest investigation and a realistic timeframe address the substance of a legitimate, repeated complaint rather than just soothing the tone. (Golden Rule 8 — don't cover up, address it: a genuine investigation and honest timeframe address the real issue, not just his mood.)"
  }
},

{
  id: "sjt_mock2_034",
  theme: "Infection Control & Safety",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "A colleague comes to work coughing and looking unwell during flu season, saying they 'just have a cold' but you notice they're not washing hands between handling different patients' items and are due to prepare a compounded product for an immunocompromised patient.",
  options: {
    A: "Say nothing, since it's not your place to comment on a colleague's health.",
    B: "Report the colleague directly to the GPhC for infection control concerns.",
    C: "Wait until the end of the shift to mention it privately, since it's only a cold.",
    D: "Publicly announce in front of other staff that this colleague shouldn't be handling patient items.",
    E: "Speak to your colleague privately and promptly, raise the hand hygiene and the immunocompromised patient's product specifically, and if unresolved, escalate to your supervising pharmacist before the compounding goes ahead."
  },
  correctOrder: ["E", "D", "C", "A", "B"],
  explanation: {
    rationale: "This stacks a colleague's ambiguous illness, poor hand hygiene, and a product for an immunocompromised patient — timing matters as much as tone, since the compounding is about to happen and delay itself carries risk.",
    E: "Most appropriate — addresses it privately, promptly, and specifically, with escalation only if the concern isn't resolved before the compounding happens. (Golden Rule 3 — lowest level first: raises it directly with the colleague before escalating, and only goes further if needed.)",
    D: "Second — gets the safety issue raised before the compounding happens, though doing so publicly is disrespectful and unnecessarily exposes your colleague. (Priority Pyramid level 1 — immediate patient safety: stops the unsafe compounding in time, even though the delivery is poor.)",
    C: "Third — intends to raise it, but waiting until the end of shift means the immunocompromised patient's product will already have been prepared by then. (Priority Pyramid level 1 — immediate patient safety: the delay defeats the purpose, since the risk has already passed by the time it's raised.)",
    A: "Fourth — staying silent entirely leaves a real infection control risk to a vulnerable patient completely unaddressed. (Golden Rule 1 — patient safety first, always: saying nothing at all lets a genuine risk go unchallenged.)",
    B: "Least appropriate — jumping straight to the GPhC for a hand hygiene concern that hasn't even been raised with the colleague first is a wildly disproportionate first response. (Golden Rule 10 — proportionate escalation only: skips every lower-level step in favour of the most extreme one available.)"
  }
},

{
  id: "sjt_mock2_035",
  theme: "Infection Control & Safety",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "During a busy MDS (monitored dosage system) preparation session, you experience a sharps-related injury from a blister pack cutter, drawing a small amount of blood. Your supervising pharmacist is mid-way through a time-critical discharge medicines reconciliation for a patient being collected by ambulance transport in 15 minutes, and there's no one else immediately available to cover.",
  options: {
    A: "Stop immediately, wash the wound under running water, follow the sharps injury protocol (report, first aid, occupational health or A&E assessment as per policy), and briefly inform your supervising pharmacist what's happened so cover can be arranged, even though it interrupts their task.",
    B: "Wrap the wound in a glove and carry on working through the MDS batch, planning to deal with it once the discharge medicines are sorted.",
    C: "Say nothing and quietly deal with it yourself later, not wanting to interrupt the discharge process.",
    D: "Interrupt your supervising pharmacist immediately and insist they stop the discharge reconciliation right now to deal with your injury personally, even though it isn't itself an emergency requiring another qualified person to physically assist.",
    E: "Finish the specific pack you're working on first since it's almost done, then attend to the wound."
  },
  correctOrder: ["A", "E", "B", "D", "C"],
  explanation: {
    rationale: "A sharps injury needs prompt first aid and protocol-following regardless of what else is happening, but the right response also avoids needlessly derailing a genuinely time-critical task elsewhere — proportion matters in both directions here.",
    A: "Most appropriate — stops for essential first aid and follows the sharps protocol immediately, while informing the supervisor proportionately rather than demanding they personally intervene. (Golden Rule 1 — patient safety first, always: your own safety and correct incident protocol take priority, addressed without unnecessary disruption elsewhere.)",
    E: "Second — a short delay to finish an almost-complete pack before attending to the wound, though even a brief delay to first aid after a sharps injury isn't ideal. (Priority Pyramid level 1 — immediate patient safety: the delay is brief, but a sharps injury still deserves faster attention than 'nearly done.')",
    B: "Third — covers the wound and works on, avoiding the interruption, but a longer delay before proper first aid and protocol increases both personal risk and reporting delay. (Golden Rule 1 — patient safety first, always: an extended delay to your own first aid is a bigger compromise than a brief one.)",
    D: "Fourth — safety-conscious in raising it immediately, but insisting the supervisor personally abandon a time-critical discharge task for an injury that doesn't require their physical intervention is a disproportionate demand. (Golden Rule 10 — proportionate escalation only: the injury needs protocol and cover, not necessarily the supervisor's own hands right now.)",
    C: "Least appropriate — saying nothing and dealing with it alone later skips the sharps injury protocol entirely, including the occupational health assessment that exists precisely for this kind of injury. (Golden Rule 8 — don't cover up, address it: an unreported sharps injury misses a protocol that exists for a real reason.)"
  }
},

{
  id: "sjt_mock2_036",
  theme: "Infection Control & Safety",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "You find the pharmacy vaccine fridge has been reading 12°C on the max/min thermometer overnight (outside the 2-8°C safe range), and the log for the two prior nights is missing entries altogether, though today's stock includes several boxes of a high-cost travel vaccine due to be used in clinics this afternoon. Your supervising pharmacist is off-site until later and a locum, unfamiliar with your fridge protocol, is on duty.",
  options: {
    A: "Assume the reading is probably a one-off fridge glitch and continue using the stock as normal, since throwing it away would be wasteful.",
    B: "Quarantine all the affected stock immediately, do not use or supply any of it, and contact your supervising pharmacist or the relevant manufacturer or health protection guidance to establish whether it's safe to use before this afternoon's clinics.",
    C: "Ask the locum to make the call on whether the stock is usable, since they are the qualified pharmacist on duty today.",
    D: "Use the stock as planned for this afternoon's clinics since discarding it would mean cancelling patient appointments, and make a note to check with your supervisor tomorrow.",
    E: "Discard all the stock immediately without further checks, to be completely safe, and inform your supervisor after the clinics are done."
  },
  correctOrder: ["B", "C", "E", "A", "D"],
  explanation: {
    rationale: "A fridge excursion with missing log entries and vaccines due for same-day use needs a stock quarantine and a genuine check with the right source before any decision to use or discard — this is a gather-before-you-act situation, not a guess in either direction.",
    B: "Most appropriate — quarantines the stock immediately and gets a definitive answer from the right source before this afternoon's clinics, rather than guessing. (Golden Rule 2 — gather before you act: verifies with the manufacturer or health protection guidance rather than assuming either way.)",
    C: "Second — delegates the clinical decision to the qualified pharmacist on duty, which is appropriate, though their unfamiliarity with your specific fridge protocol is a real limitation on how well-informed that decision will be. (Golden Rule 9 — work within your remit: correctly hands a clinical call to the pharmacist authorised to make it.)",
    E: "Third — errs towards patient safety by not using the stock, but discarding it outright without checking manufacturer or health protection guidance first wastes potentially usable high-cost vaccine unnecessarily. (Golden Rule 2 — gather before you act: skips the verification step that could have told you whether disposal was actually necessary.)",
    A: "Fourth — assumes the excursion is inconsequential and continues supplying vaccine of unverified potency to patients, a real clinical safety risk. (Golden Rule 1 — patient safety first, always: continuing to supply without any verification risks giving patients vaccine that may not protect them.)",
    D: "Least appropriate — knowingly uses unverified stock for today's clinics and defers reporting until tomorrow, actively administering compromised vaccine to patients before the concern is even raised. (Golden Rule 1 — patient safety first, always: proceeding despite a known excursion, and delaying the report, is the most serious breach here.)"
  }
},

{
  id: "sjt_mock2_037",
  theme: "Infection Control & Safety",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "You are preparing an extemporaneous oral suspension in the dispensary. Partway through, you're interrupted to handle an unrelated query at the counter, then return to continue preparing the suspension.",
  options: {
    A: "Continue straight back into compounding without washing your hands again, since you were only away briefly.",
    B: "Wash your hands and, if needed, re-glove before resuming the preparation, since you handled other surfaces and materials while away.",
    C: "Check that your workspace and equipment weren't contaminated or disturbed while you were away before continuing.",
    D: "Assume the original preparation area is still fine since nobody else touched it.",
    E: "Finish the counter query faster next time so this doesn't happen again, but don't change anything about today's preparation.",
    F: "If there's any doubt about contamination, discard the partially prepared batch and start again with fresh materials and equipment.",
    G: "Spray the equipment with a surface cleaner without checking manufacturer guidance on compatibility with what you're compounding.",
    H: "Ask a colleague to quickly check the batch looks fine before continuing, as a substitute for proper hand hygiene and workspace checks."
  },
  correctAnswers: ["B", "C", "F"],
  explanation: {
    rationale: "Stepping away mid-compounding to handle an unrelated task breaks the clean sequence of a sterile-conscious process — the safe response is to treat your return as a fresh start: re-hygiene, re-check the workspace, and discard rather than guess if there's genuine doubt.",
    A: "Incorrect — resuming without re-washing your hands after handling other surfaces risks introducing contamination into the preparation. (Golden Rule 1 — patient safety first, always: skipping hand hygiene after an interruption is a preventable contamination risk.)",
    B: "Correct — re-washing and re-gloving after handling other surfaces protects the preparation from contamination you may have picked up while away. (Core theme: Infection Control & Safety — treating the return as a fresh hygiene start is the safe default.)",
    C: "Correct — checking the workspace wasn't disturbed or contaminated during the interruption is a necessary step before resuming. (Golden Rule 2 — gather before you act: confirming the workspace is still safe before continuing avoids acting on an assumption.)",
    D: "Incorrect — assuming nothing happened without checking is exactly the kind of unverified assumption that risks an undetected contamination. (Golden Rule 2 — gather before you act: an assumption isn't a substitute for actually checking.)",
    E: "Incorrect — a plan for next time doesn't address whether today's specific batch is still safe to continue. (Priority Pyramid level 1 — immediate patient safety: a future fix does nothing for the batch in front of you right now.)",
    F: "Correct — when there's genuine doubt about contamination, discarding and restarting is the safer choice over continuing an uncertain batch. (Golden Rule 1 — patient safety first, always: starting fresh removes any uncertainty rather than gambling on an uncertain batch.)",
    G: "Incorrect — applying a surface cleaner without checking it's compatible with the preparation risks introducing a new contaminant or chemical interaction. (Golden Rule 2 — gather before you act: using an unchecked product on compounding equipment risks creating a new problem.)",
    H: "Incorrect — a quick visual check by a colleague is not an adequate substitute for your own proper hand hygiene and workspace verification. (Core theme: Infection Control & Safety — a glance from someone else doesn't replace the actual hygiene steps needed.)"
  }
},

{
  id: "sjt_mock2_038",
  theme: "Infection Control & Safety",
  difficulty: "stretch",
  type: "MULTI_SELECT",
  scenario: "Two members of staff report diarrhoea and vomiting symptoms within the same 24 hours, consistent with a possible norovirus-type illness, while the pharmacy is already short-staffed. The duty manager is under pressure to keep the pharmacy fully open and suggests staff 'push through' if they feel 'mostly OK' by mid-shift.",
  options: {
    A: "Allow symptomatic staff to keep working handling medicines and patient consultations as long as they feel 'mostly OK.'",
    B: "Tell affected staff to just wash their hands more frequently and continue their usual duties as normal.",
    C: "Reduce opening hours informally without telling anyone, hoping nobody notices the change.",
    D: "Exclude symptomatic staff from patient-facing and dispensing duties in line with standard infection control guidance (typically until 48 hours symptom-free), even if this creates a staffing gap.",
    E: "Ask the symptomatic staff to only handle non-sterile, low-risk items so it's 'probably fine.'",
    F: "Say nothing to the duty manager about the guidance and just do what they suggest, since they're in charge.",
    G: "Escalate the staffing conflict to your supervising pharmacist or area manager so a proper decision about safe staffing levels or temporary closure or reduced service can be made.",
    H: "Ensure enhanced cleaning of frequently touched surfaces and consider signage or temporary changes to reduce cross-contamination risk while staffing is resolved."
  },
  correctAnswers: ["D", "G", "H"],
  explanation: {
    rationale: "A likely norovirus-type illness in staff creates a genuine cross-contamination risk to patients and colleagues that staffing pressure doesn't override — the correct response follows standard exclusion guidance, escalates the staffing conflict properly, and adds practical infection control measures in the meantime.",
    A: "Incorrect — allowing symptomatic staff to continue patient-facing and dispensing duties risks spreading a gastrointestinal illness to patients and colleagues. (Golden Rule 1 — patient safety first, always: 'feeling mostly OK' doesn't remove the transmission risk of a GI illness.)",
    B: "Incorrect — extra hand washing alone doesn't address the underlying exclusion guidance for suspected norovirus-type illness. (Core theme: Infection Control & Safety — hygiene alone is not a substitute for the standard exclusion period.)",
    C: "Incorrect — quietly changing hours without telling anyone is a form of concealment rather than a transparent, accountable decision. (Golden Rule 8 — don't cover up, address it: an unannounced, hidden change avoids the honest conversation this situation needs.)",
    D: "Correct — following standard exclusion guidance protects patients and colleagues even though it creates a genuine staffing problem. (Golden Rule 1 — patient safety first, always: exclusion guidance exists specifically to stop this kind of transmission risk.)",
    E: "Incorrect — restricting to 'low-risk' items doesn't remove the cross-contamination risk of a symptomatic staff member on-site handling anything patient-facing. (Core theme: Infection Control & Safety — there's no genuinely low-risk role for a symptomatic staff member in a patient-facing environment.)",
    F: "Incorrect — going along with pressure to ignore standard guidance without raising it is a failure to advocate for a safety standard you know applies. (Golden Rule 1 — patient safety first, always: staying silent lets a known safety guideline be overridden by staffing pressure.)",
    G: "Correct — escalating the genuine staffing conflict to someone who can make a proper decision is the right route once the problem exceeds what you can resolve yourself. (Priority Pyramid level 5 — escalate proportionately: staffing versus safety trade-offs need a decision-maker with the right authority.)",
    H: "Correct — practical measures like enhanced cleaning reduce ongoing risk while the staffing situation is being properly resolved. (Core theme: Infection Control & Safety — practical interim measures reduce risk while the bigger staffing decision is worked out.)"
  }
},

{
  id: "sjt_mock2_039",
  theme: "Infection Control & Safety",
  difficulty: "stretch",
  type: "MULTI_SELECT",
  scenario: "A patient empties a carrier bag onto the counter containing several used insulin pen needles loose (not in a sharps bin), along with unused test strips and out-of-date medicines for disposal, while her young child reaches toward the counter.",
  options: {
    A: "Immediately move the loose sharps out of the child's reach and handle them using a sharps-safe technique (e.g., tongs or careful pen-by-pen handling) rather than bare-handed.",
    B: "Tell the patient loose sharps aren't accepted and hand the whole bag back to her as it is.",
    C: "Provide the patient with a proper sharps bin for future use and explain simply why loose needles shouldn't be brought in like this, without shaming her.",
    D: "Leave the sharps on the counter until you finish serving the current transaction, since nothing has happened yet.",
    E: "Dispose of the sharps via the correct clinical waste or sharps disposal route according to your pharmacy's policy, separately from the general out-of-date medicines.",
    F: "Ask the child's mother to hold the needles herself while you deal with the other items first.",
    G: "Put the loose needles into the general medicines-return bin along with the out-of-date medicines, since they're all being disposed of anyway.",
    H: "Say nothing about the loose needles and just process the return as normal, prioritising not causing awkwardness."
  },
  correctAnswers: ["A", "C", "E"],
  explanation: {
    rationale: "Loose sharps on a counter with a young child nearby need immediate safe handling, correct disposal, and a supportive explanation for the future — not judgement, a bare hand-back, or letting the immediate risk sit unaddressed.",
    A: "Correct — moving the sharps out of the child's reach and handling them safely addresses the immediate injury risk first. (Priority Pyramid level 1 — immediate patient safety: a loose sharp within a child's reach is an urgent risk that needs addressing before anything else.)",
    B: "Incorrect — handing the bag straight back still leaves loose sharps in circulation and doesn't resolve the immediate risk or help her dispose of them safely. (Golden Rule 4 — never leave a patient without a solution: refusing outright solves nothing for the sharps already on your counter.)",
    C: "Correct — providing a proper sharps bin and a non-judgemental explanation helps her dispose of future sharps safely without shaming her for today's mistake. (Core theme: Infection Control & Safety — practical support plus a kind explanation is more effective than blame.)",
    D: "Incorrect — leaving loose sharps sitting on the counter, especially with a child nearby, delays addressing a live safety risk for no good reason. (Priority Pyramid level 1 — immediate patient safety: an active risk in reach of a child shouldn't wait for the transaction to finish.)",
    E: "Correct — sharps need to go through the correct clinical waste route, separately from general medicines returns, to protect anyone handling the waste afterwards. (Core theme: Infection Control & Safety — correct segregated disposal protects everyone downstream who handles pharmacy waste.)",
    F: "Incorrect — asking the mother to hold used needles herself doesn't remove the risk and puts the safe handling responsibility on an unprotected bystander. (Priority Pyramid level 1 — immediate patient safety: transferring the sharps to an unprotected person doesn't make them safe.)",
    G: "Incorrect — mixing sharps into general medicines waste creates a serious injury risk for whoever handles that waste stream next. (Golden Rule 1 — patient safety first, always: sharps in general waste is a real, preventable injury risk further down the line.)",
    H: "Incorrect — saying nothing to avoid awkwardness misses a genuine opportunity to prevent this from happening again and leaves the immediate handling risk unaddressed. (Golden Rule 8 — don't cover up, address it: avoiding the conversation doesn't make the safety issue go away.)"
  }
},

{
  id: "sjt_mock2_040",
  theme: "Confidentiality & Consent",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "Mr Reyes calls the pharmacy asking whether his wife has 'picked up her HRT prescription yet, and if she's on anything else I should know about,' explaining he's 'just trying to help her manage things.'",
  options: {
    A: "Refuse to speak to him at all and hang up immediately, without offering any way for him or his wife to follow up.",
    B: "Confirm what medicines she's collected and explain what each one is for, since he's clearly a supportive spouse trying to help.",
    C: "Explain that you're not able to share details of another person's prescriptions without their consent, and offer to pass on a message or have her call him back if she'd like to include him.",
    D: "Tell him only that she's 'on a few things at the moment' without giving specifics, thinking this is a safe middle ground.",
    E: "Ask him a few security-style questions about his wife's date of birth and address, and treat correct answers as sufficient authorisation to share her full medication list."
  },
  correctOrder: ["C", "A", "D", "B", "E"],
  explanation: {
    rationale: "A spouse asking about another adult's prescriptions, however well-meaning, still needs her consent before any details are shared — the safest response protects her information while still giving him a way to reconnect with her about it.",
    C: "Most appropriate — protects her confidentiality while still offering a genuine way forward, without shutting the caller down. (Golden Rule 6 — confidentiality requires consent: nothing about her prescriptions is shared without her agreement, and a real solution is still offered.)",
    A: "Second — correctly protects her confidentiality by disclosing nothing, though hanging up abruptly with no alternative offered is unhelpful and unnecessarily blunt. (Golden Rule 4 — never leave a patient without a solution: the confidentiality principle is upheld, but the caller is left with nowhere to go.)",
    D: "Third — attempts a cautious middle ground, but confirming even vaguely that she has multiple prescriptions is still an unconsented disclosure about her health. (Golden Rule 6 — confidentiality requires consent: even a vague confirmation is still information shared without her agreement.)",
    B: "Fourth — a warm, well-intentioned response, but fully disclosing her prescriptions and their purposes to a third party without her consent is a clear confidentiality breach. (Golden Rule 6 — confidentiality requires consent: good intentions from the caller don't create consent from the patient.)",
    E: "Least appropriate — dresses up a breach as a verification process; easily-known personal details like date of birth and address are not the same as her actual consent to share her health information. (Golden Rule 6 — confidentiality requires consent: only she can authorise disclosure of her own health information, and knowing her date of birth isn't that.)"
  }
},

{
  id: "sjt_mock2_041",
  theme: "Confidentiality & Consent",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "A 15-year-old girl, Freya, attends alone asking for the emergency contraceptive pill, telling you she does not want her parents to know, and mentions in passing that the sexual partner is 'a bit older, maybe about 20.' She seems otherwise composed and clear about her decision.",
  options: {
    A: "Supply the emergency contraception without further discussion, since she has asked for it and it's not your place to question her relationship.",
    B: "Refuse to supply anything and insist she brings a parent before you'll discuss it further.",
    C: "Tell her you'll need to inform her parents regardless of what she wants, since she's under 16.",
    D: "Assess her understanding and maturity (Gillick competence and Fraser guidelines), explore the relationship and age gap sensitively as part of a normal safeguarding conversation, supply the emergency contraception if appropriate to do so, and document your assessment and reasoning.",
    E: "Supply the emergency contraception but tell her that because of what she's told you about her partner's age, you are now legally obliged to report this to the police immediately."
  },
  correctOrder: ["D", "E", "B", "C", "A"],
  explanation: {
    rationale: "A 15-year-old requesting emergency contraception with a disclosed age gap to her partner is a genuine safeguarding-and-confidentiality crossover — Fraser guidelines exist precisely for this, and the right response assesses her competence and the safeguarding picture together, rather than defaulting to either blanket confidentiality or blanket disclosure.",
    D: "Most appropriate — properly assesses her Gillick competence and the safeguarding picture together, supplies if appropriate, and documents the reasoning, following the guidance that exists for exactly this situation. (Golden Rule 6 — confidentiality requires consent: a proper Fraser assessment respects her right to confidential care while still addressing the safeguarding factor.)",
    E: "Second — supplies the medicine she needs today, but the claim of being legally obliged to report immediately is an overstated, inaccurate framing of a nuanced safeguarding judgement. (Golden Rule 2 — gather before you act: announces a conclusion about mandatory reporting before any real assessment has been made.)",
    B: "Third — a cautious instinct, but insisting on a parent before any further discussion leaves her without time-critical emergency contraception and skips the Fraser assessment she's entitled to. (Golden Rule 4 — never leave a patient without a solution: withholds a time-sensitive medicine without attempting the proper assessment first.)",
    C: "Fourth — pre-committing to inform her parents regardless overrides her right to confidential care under Fraser guidance without any attempt at a competence assessment. (Golden Rule 6 — confidentiality requires consent: overriding her confidentiality by default, before any assessment, isn't what the guidance allows.)",
    A: "Least appropriate — supplies without any assessment at all, disregarding a genuine safeguarding indicator (a notable age gap in a 15-year-old's relationship) entirely. (Golden Rule 1 — patient safety first, always: ignoring a real safeguarding red flag in front of you is the most serious failure of the five.)"
  }
},

{
  id: "sjt_mock2_042",
  theme: "Confidentiality & Consent",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "A care home support worker phones asking for a full list of a resident's current medicines 'for our records,' but doesn't mention which resident's own consent or best-interests authorisation is behind the request, and you don't recognise this particular caller from previous contact with the home.",
  options: {
    A: "Provide the full list straight away since care homes routinely need this information for residents in their care.",
    B: "Give the caller the full list, and also ask them not to mention to the resident that the pharmacy was the source, to keep things simple.",
    C: "Give a partial list of the 'main' medicines only, assuming this is a reasonable compromise.",
    D: "Ask the caller for a callback number and ring the care home's main line yourself to verify their identity before continuing.",
    E: "Verify the caller's identity and role through a known contact route, confirm the appropriate consent or authorisation basis for the request (e.g., resident or proxy consent, or best interests), and share the information through the home's secure or established channel once confirmed."
  },
  correctOrder: ["E", "D", "C", "A", "B"],
  explanation: {
    rationale: "A request for a resident's full medicines list needs the caller's identity and the right consent or authorisation basis confirmed before anything is shared — routine-sounding requests from care settings still need proper verification, not just an assumption of legitimacy.",
    E: "Most appropriate — verifies who's asking, confirms the correct basis for disclosure, and uses a secure route, covering every part of a proper information-governance process. (Golden Rule 6 — confidentiality requires consent: confirms both identity and the authorisation basis before anything is shared.)",
    D: "Second — verifying identity through the home's main line is a solid safeguard, though it stops short of explicitly confirming the consent or best-interests basis for the request. (Golden Rule 2 — gather before you act: checks who's calling, though the authorisation basis itself is still unconfirmed.)",
    C: "Third — attempts a cautious compromise by limiting what's shared, but sharing any part of a confidential medicines list to an unverified caller is still a disclosure without proper basis. (Golden Rule 6 — confidentiality requires consent: even a partial list is still personal health information shared without verification.)",
    A: "Fourth — assumes legitimacy because the request sounds routine, and discloses the full list without any verification at all. (Golden Rule 6 — confidentiality requires consent: routine-sounding requests still need the same verification as any other.)",
    B: "Least appropriate — discloses the full list without verification and then asks the caller to conceal the source from the resident, compounding a confidentiality breach with an active cover-up. (Golden Rule 8 — don't cover up, address it: asking for concealment on top of an unverified disclosure is the most serious combination here.)"
  }
},

{
  id: "sjt_mock2_043",
  theme: "Confidentiality & Consent",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "While covering the pharmacy's shared email inbox, you notice an email clearly meant for a colleague, Priya, containing details of her occupational health referral for a mental health-related absence. Priya is a close friend of yours outside work and has always been open with you about her struggles. Later that day she asks casually, 'did anything come through for me today?'",
  options: {
    A: "Tell her only that there is something in the inbox addressed to her that you haven't read beyond seeing who it was for, and let her access it herself through the proper channel.",
    B: "Since she's a close friend and usually tells you everything anyway, mention gently that you saw something about occupational health and ask if she's okay.",
    C: "Forward the email to her personal phone so she can see it privately as soon as possible, since you're trying to help.",
    D: "Say nothing about the email at all, even that something has arrived for her, and leave her to eventually find out herself.",
    E: "Tell her you can't discuss the inbox at all, without confirming or denying anything has arrived for her."
  },
  correctOrder: ["A", "E", "D", "B", "C"],
  explanation: {
    rationale: "This overlaps a genuine confidentiality boundary (a colleague's occupational health information) with a close personal friendship — the right response respects that Priya is entitled to access her own official correspondence through the proper channel, without you disclosing what you happened to see.",
    A: "Most appropriate — confirms something has arrived for her without disclosing its content, and directs her to access it through the proper channel herself. (Golden Rule 6 — confidentiality requires consent: gives her a clear next step without revealing content you weren't meant to read.)",
    E: "Second — protects the content fully, though declining to even confirm or deny leaves her without a clear next step to access her own correspondence. (Golden Rule 6 — confidentiality requires consent: content is protected, but the total non-answer is less helpful than it needs to be.)",
    D: "Third — says nothing at all, which protects confidentiality but leaves her completely unprompted to check for something that has genuinely arrived for her. (Golden Rule 4 — never leave a patient without a solution: silence protects the content but offers her no route to it either.)",
    B: "Fourth — the friendship makes it feel natural, but disclosing what you saw in a confidential occupational health referral, even kindly, is still sharing information you weren't meant to read further into. (Golden Rule 6 — confidentiality requires consent: a close friendship doesn't create consent to disclose confidential workplace correspondence.)",
    C: "Least appropriate — forwarding sensitive occupational health information to a personal phone moves confidential data onto an unofficial, insecure channel without authorisation. (Golden Rule 6 — confidentiality requires consent: an unauthorised transfer to a personal device is a serious information-security breach on top of the confidentiality issue.)"
  }
},

{
  id: "sjt_mock2_044",
  theme: "Confidentiality & Consent",
  difficulty: "stretch",
  type: "MULTI_SELECT",
  scenario: "Mrs Whitlock asks to collect her repeat prescription early because she says she is 'staying with her sister for a bit' and asks you specifically not to give her husband, who sometimes collects on her behalf and who she says 'gets funny about things,' any information about what she's collecting or that she came in today, without disclosing more than that.",
  options: {
    A: "Tell her you'll need her husband's agreement too since he's also authorised to collect on her behalf.",
    B: "Ask her gently and privately whether she feels safe and whether she'd like information about support services, without pressing her to explain more than she's comfortable with, while reassuring her nothing she shares will be passed to her husband without her consent.",
    C: "Refuse to dispense today's prescription early, since it's outside the usual timeframe, regardless of what she's told you.",
    D: "Make a note that if her husband collects on her behalf in future, no details beyond a general acknowledgement should be shared without her express agreement each time.",
    E: "Call her husband afterwards to check whether everything is alright at home, since he's the more familiar face at the pharmacy.",
    F: "Dispense to her today as requested, and document in line with your SOP that only she should receive information about her prescriptions going forward.",
    G: "Mention to her husband next time he's in that his wife 'seemed a bit off' recently, to see if he knows what's going on.",
    H: "Tell her you understand, but say you can't act on verbal requests like this and she'll need to fill out a formal data-restriction form before anything changes, with no interim protection today."
  },
  correctAnswers: ["B", "D", "F"],
  explanation: {
    rationale: "A woman asking for her prescription details to be kept from her regular collector, alongside a vague reference to staying elsewhere, is a possible safeguarding indicator as much as a confidentiality request — the right response combines a gentle safety check, respecting her explicit wishes, and a practical, lasting note on her record, without demanding she explain herself or contacting anyone without her consent.",
    A: "Incorrect — a patient's own prescription information is hers to control; requiring her husband's agreement to restrict what's shared about her own care is not appropriate. (Golden Rule 6 — confidentiality requires consent: her consent governs her own information, not a second person's agreement.)",
    B: "Correct — a gentle, private safety check alongside a clear confidentiality reassurance addresses both the possible safeguarding concern and her explicit request without pressuring her. (Priority Pyramid level 2 — patient-centred response: checks on her welfare in a way that respects exactly how much she's chosen to share.)",
    C: "Incorrect — technically enforcing the usual timeframe rule while ignoring the context in front of you risks leaving her without medication she may urgently need. (Golden Rule 4 — never leave a patient without a solution: rigid rule-following here ignores a patient who may be in a genuinely difficult situation.)",
    D: "Correct — a lasting note that requires her agreement each time protects her ongoing privacy from her husband without you needing to make a judgement call every time he asks. (Golden Rule 6 — confidentiality requires consent: sets up a durable system that requires her active agreement each time information is shared.)",
    E: "Incorrect — contacting her husband afterwards, even with good intentions, directly contradicts her explicit request and could put her at further risk. (Golden Rule 6 — confidentiality requires consent: acting against her stated wishes undermines the exact protection she asked for.)",
    F: "Correct — dispensing today and documenting the restriction properly gives her both immediate help and a lasting record of her wishes. (Golden Rule 6 — confidentiality requires consent: records her wishes formally so they're respected going forward, not just today.)",
    G: "Incorrect — sharing your own observation about her with her husband, especially given what she's just told you, is a serious and potentially dangerous breach of her confidentiality. (Golden Rule 6 — confidentiality requires consent: passing on an observation about her to the person she's asked to be protected from is a serious breach.)",
    H: "Incorrect — sounds procedurally correct, but demanding formal paperwork before offering any interim protection leaves her unprotected today, when the request was clear and reasonable. (Golden Rule 4 — never leave a patient without a solution: bureaucratic delay leaves her without protection for a request that could be honoured today.)"
  }
},

{
  id: "sjt_mock2_045",
  theme: "Confidentiality & Consent",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "You are helping put together a discharge medicines summary to send to a patient's GP practice as part of routine post-discharge care, which is standard practice for continuity of care.",
  options: {
    A: "Send the summary to the GP practice without giving it any particular thought, since this kind of sharing never needs consent.",
    B: "Withhold the summary entirely unless the patient signs a specific written consent form for this particular transfer.",
    C: "Include unrelated details from the patient's file that aren't relevant to this discharge, since more information is generally better for the GP.",
    D: "Send the summary to whichever email address you find fastest, without checking it's the correct, secure route for the GP practice.",
    E: "Recognise that sharing relevant clinical information with the patient's own GP for continuity of care is a normal part of the implied consent within the care relationship, provided the patient hasn't specifically objected.",
    F: "Ask a family member to pass the summary to the GP practice informally, since it's quicker than the official route.",
    G: "Send only the information that is relevant to continuing the patient's care, rather than the entire record.",
    H: "Use the correct, secure, established channel (e.g., an NHS-approved secure email or system) for transferring the information to the GP practice."
  },
  correctAnswers: ["E", "G", "H"],
  explanation: {
    rationale: "Sharing relevant clinical information with a patient's own GP for continuity of care is generally covered by implied consent within the care relationship, but that doesn't mean anything goes — only relevant information should be shared, and only through a proper secure channel.",
    A: "Incorrect — 'never needs consent' overstates it; sharing is generally justified by implied consent for continuity of care, not because consent doesn't apply at all. (Golden Rule 6 — confidentiality requires consent: even implied consent is still a form of consent, with its own limits.)",
    B: "Incorrect — demanding a specific written form for a routine, expected part of continuity of care isn't necessary and could delay information the GP needs for safe ongoing prescribing. (Golden Rule 4 — never leave a patient without a solution: overly rigid process here risks delaying information that supports the patient's ongoing care.)",
    C: "Incorrect — including unrelated details goes beyond what's needed for this purpose and breaches the principle of sharing only relevant information. (Golden Rule 6 — confidentiality requires consent: implied consent for continuity of care doesn't extend to unrelated information.)",
    D: "Incorrect — sending sensitive information via an unchecked, unverified route risks it reaching the wrong destination entirely. (Core theme: Confidentiality & Consent — a legitimate purpose still needs a secure, verified channel to actually be secure.)",
    E: "Correct — recognising implied consent within an ongoing care relationship, while still respecting any specific objection, correctly reflects how routine clinical information sharing for continuity of care works. (Golden Rule 6 — confidentiality requires consent: implied consent for continuity of care is a recognised basis, not an assumption-free pass.)",
    F: "Incorrect — routing sensitive clinical information through a family member informally bypasses the secure, professional channel this information needs. (Core theme: Confidentiality & Consent — an informal route isn't an appropriate substitute for the proper secure channel.)",
    G: "Correct — limiting what's shared to what's actually relevant for continuing care reflects the principle of sharing only what's needed for the purpose. (Golden Rule 6 — confidentiality requires consent: relevance limits what implied consent actually covers.)",
    H: "Correct — using the correct secure, established channel is essential to keeping sensitive information protected in transit. (Core theme: Confidentiality & Consent — a legitimate reason to share still requires a genuinely secure method of sharing.)"
  }
},

{
  id: "sjt_mock2_046",
  theme: "Confidentiality & Consent",
  difficulty: "stretch",
  type: "MULTI_SELECT",
  scenario: "Mr Farrow, 81, has a formal diagnosis of mild cognitive impairment but has not been assessed as lacking capacity for medicines-related decisions. His daughter, who has a Lasting Power of Attorney (LPA) for property and finance only (not health and welfare), asks you to start giving her all details of his prescriptions and to 'let her make the decisions from now on, to keep him safe,' saying he 'isn't really with it these days.'",
  options: {
    A: "Recognise that a property-and-finance LPA does not, by itself, authorise decisions about his health or entitle her to his confidential health information without his consent.",
    B: "Assess (or seek assessment of) Mr Farrow's own capacity to make decisions about his medicines specifically, rather than assuming incapacity based on a general diagnosis or a family member's impression.",
    C: "Continue to involve Mr Farrow directly in decisions about his own medicines for as long as he has capacity to make them, even while welcoming his daughter's support and involvement with his agreement.",
    D: "Since she has an LPA and is clearly trying to help, start routing all medicines information and decisions through her from now on.",
    E: "Tell the daughter that because she has an LPA, she is automatically also his health and welfare attorney and can act accordingly.",
    F: "Refuse to speak to the daughter at all under any circumstances, given the type of LPA she holds.",
    G: "Assume he lacks capacity because of the diagnosis alone and start making decisions in his best interests without further assessment.",
    H: "Avoid raising the subject of his daughter's involvement directly with him at all, to sidestep any awkwardness within the family, and just wait for one of them to bring it up."
  },
  correctAnswers: ["A", "B", "C"],
  explanation: {
    rationale: "A property-and-finance LPA doesn't extend to health decisions, and a diagnosis alone doesn't remove capacity — the right response keeps Mr Farrow himself at the centre of his own medicines decisions unless and until a proper capacity assessment says otherwise, while still making room for his daughter's genuine support.",
    A: "Correct — a property-and-finance LPA has no authority over health decisions or entitlement to health information without his consent, and this needs to be clearly understood before anything changes. (Golden Rule 6 — confidentiality requires consent: the wrong type of LPA doesn't create consent to share his health information.)",
    B: "Correct — capacity is decision-specific and must be properly assessed rather than assumed from a diagnosis or a relative's impression. (Golden Rule 2 — gather before you act: a proper capacity assessment, not an assumption, should decide who makes these decisions.)",
    C: "Correct — keeping him involved for as long as he has capacity, while welcoming his daughter's support with his agreement, respects his autonomy without shutting her out. (Priority Pyramid level 2 — patient-centred response: keeps him at the centre of his own care while still making room for family support.)",
    D: "Incorrect — routing decisions through her regardless of the type of LPA she holds or his own capacity bypasses his rights entirely. (Golden Rule 6 — confidentiality requires consent: the wrong LPA type being used as if it were the right one is a real overreach.)",
    E: "Incorrect — a property-and-finance LPA does not automatically extend to health and welfare; these are legally separate types of attorney. (Golden Rule 9 — work within your remit: giving inaccurate legal information about what her LPA actually covers is outside what should be stated as fact.)",
    F: "Incorrect — refusing to engage with her at all is unnecessarily rigid; there's a proper, limited way to involve her without overstepping. (Core theme: Confidentiality & Consent — a blanket refusal misses the legitimate, limited role she can still play with his consent.)",
    G: "Incorrect — assuming incapacity from a diagnosis alone, without assessment, skips the process that exists specifically to protect his right to make his own decisions. (Golden Rule 2 — gather before you act: a diagnosis alone is not the same as an assessed lack of capacity.)",
    H: "Incorrect — avoiding the conversation with him entirely leaves his own wishes about his daughter's involvement unaddressed indefinitely. (Priority Pyramid level 2 — patient-centred response: sidestepping the conversation leaves his own preference unheard rather than actively supporting his choice.)"
  }
},

{
  id: "sjt_mock2_047",
  theme: "Personal Development",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "During a routine supervision meeting, your supervising pharmacist gives you feedback that your clinical checking has been slower than expected for this stage of training, and that a couple of recent checks missed minor labelling errors.",
  options: {
    A: "Explain that you've been busy with other tasks and it's not really a fair comparison to other pre-regs.",
    B: "Listen fully, ask for specific examples so you understand exactly what to improve, and agree a short plan (e.g., extra practice checks, a follow-up review date) to address it.",
    C: "Agree politely in the moment but privately dismiss the feedback as unfair, since you feel you're doing fine.",
    D: "Argue that your checking is fine and ask them to reconsider the feedback, since you feel it's an overreaction to two minor errors.",
    E: "Say nothing in the meeting, then spend a few evenings independently trying to improve without mentioning it again."
  },
  correctOrder: ["B", "E", "A", "C", "D"],
  explanation: {
    rationale: "Constructive feedback about a training gap deserves genuine engagement — understanding the specifics and agreeing a concrete plan is far more useful than silent effort, polite deflection, private dismissal, or outright pushback.",
    B: "Most appropriate — genuinely engages with the feedback, seeks specifics, and agrees a concrete plan to address it. (Core theme: Personal Development — turning feedback into a specific, actionable plan is what real development looks like.)",
    E: "Second — shows initiative to improve, but working on it silently without confirming the specifics with your supervisor risks improving the wrong thing or missing a shared understanding of progress. (Core theme: Personal Development — good intent, but improvement without a shared plan is harder to track or confirm.)",
    A: "Third — a mild deflection that shifts focus to workload rather than engaging directly with the substance of the feedback. (Golden Rule 5 — acknowledge before you defend: reaching for an explanation before acknowledging the feedback undercuts genuine engagement.)",
    C: "Fourth — outwardly compliant but privately dismissing the feedback means nothing about your practice is actually likely to change. (Core theme: Personal Development — agreeing without genuine reflection blocks any real development from happening.)",
    D: "Least appropriate — directly disputing accurate, specific feedback about a genuine training gap is the least receptive response of the five. (Golden Rule 5 — acknowledge before you defend: outright arguing against the feedback is the furthest thing from acknowledging it.)"
  }
},

{
  id: "sjt_mock2_048",
  theme: "Personal Development",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "You receive conflicting feedback from two different supervising pharmacists on the same rotation: one tells you that your consultation skills are 'one of the strongest they've seen at this stage,' while the other, reviewing a different set of your consultations, says you rush patients and don't always check understanding properly. Your annual review, which will inform your final sign-off, is in a week.",
  options: {
    A: "Dismiss the second pharmacist's feedback since the first pharmacist's view is more encouraging and you'd rather focus on your strengths going into the review.",
    B: "Tell the second pharmacist their feedback doesn't match what you've heard elsewhere and ask them to reconsider it.",
    C: "Reflect honestly on both pieces of feedback, ask the second pharmacist for specific examples of when you rushed or didn't check understanding, and use the week before the review to actively practise the areas they've flagged.",
    D: "Raise the conflicting feedback with your training programme lead and ask them to resolve which assessment is 'correct' before your review.",
    E: "Decide that conflicting feedback probably cancels out and that your consultation skills are likely fine overall, without changing your approach."
  },
  correctOrder: ["C", "B", "D", "A", "E"],
  explanation: {
    rationale: "Conflicting feedback ahead of a sign-off review is genuinely uncomfortable, but the flagged issue (rushing, not checking understanding) touches patient safety — the right response takes it seriously and does something concrete with the week available, rather than picking the version that feels better.",
    C: "Most appropriate — takes the harder feedback seriously, seeks specifics, and uses the time available to actually address it, rather than just processing it emotionally. (Golden Rule 7 — check understanding actively: seeking specific examples is exactly how you turn vague feedback into something you can actually fix.)",
    B: "Second — engages directly with the pharmacist who raised the concern, which is the right level to raise it at, though asking them to 'reconsider' leans towards disputing rather than exploring the feedback. (Golden Rule 3 — lowest level first: raises it directly with the person who gave the feedback, even if the framing is a bit defensive.)",
    D: "Third — surfaces the conflict to someone senior, but asking them to declare which feedback is 'correct' skips trying to resolve or act on it yourself first. (Golden Rule 10 — proportionate escalation only: reaches for a referee before attempting to reconcile the feedback at your own level.)",
    A: "Fourth — selectively keeping the feedback that feels better going into a sign-off review, while dismissing a specific, patient-safety-adjacent concern, is a risky approach right before a decision about your competence. (Golden Rule 5 — acknowledge before you defend: picking only the comfortable feedback is a subtle form of not acknowledging the harder point at all.)",
    E: "Least appropriate — assuming the feedback cancels out with no reflection or change in practice ignores a specific, credible concern about rushing patients right before your final sign-off. (Core theme: Personal Development — treating a specific concern as noise, with no action taken, is the least developmentally engaged response of the five.)"
  }
},

{
  id: "sjt_mock2_049",
  theme: "Personal Development",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "With your registration exam three weeks away, you've been working full pre-reg hours, revising most evenings, and have started making small dispensing errors you wouldn't normally make. Your supervising pharmacist asks if you're coping, and you're aware you haven't slept properly in days.",
  options: {
    A: "Tell them you're completely fine and push through as normal, not wanting to seem like you can't cope this close to the exam.",
    B: "Ask for a full week off work entirely to focus solely on revision and rest, without discussing what level of support might actually help.",
    C: "Mention you're a bit tired but change the subject quickly, keeping working exactly as before.",
    D: "Be honest that you're finding the workload and lack of sleep difficult, and discuss with your supervisor practical adjustments (e.g., protected revision time, an extra check on your dispensing for now, realistic expectations in the run-up).",
    E: "Tell your supervisor you think you might need to delay sitting the exam altogether, based on how you're feeling this week."
  },
  correctOrder: ["D", "B", "E", "C", "A"],
  explanation: {
    rationale: "New dispensing errors combined with an exhausted pre-reg three weeks from a registration exam is a genuine safety signal, not just a personal struggle — the best response is honest about the difficulty and works with the supervisor on proportionate, practical adjustments, rather than denying it, overcorrecting, or making a major decision in the heat of a bad week.",
    D: "Most appropriate — honest about the real difficulty and works collaboratively on specific, practical adjustments that address both wellbeing and the safety concern. (Golden Rule 8 — don't cover up, address it: naming the difficulty openly, alongside a practical plan, is exactly what this rule calls for.)",
    B: "Second — honest that support is needed, but asking for a full week off without discussing what would actually help skips exploring more proportionate options first. (Priority Pyramid level 4 — gather information first: jumps to a specific large request before working out together what's actually needed.)",
    E: "Third — shows real self-awareness that something needs to change, but proposing to delay the exam itself is a major, hard-to-reverse decision to reach for based on how one difficult week feels. (Golden Rule 10 — proportionate escalation only: a major decision reached for before trying smaller adjustments first.)",
    C: "Fourth — a small admission, but changing the subject and continuing exactly as before does nothing to address dispensing errors that are a genuine safety concern. (Golden Rule 1 — patient safety first, always: brushing past new dispensing errors leaves a real safety signal unaddressed.)",
    A: "Least appropriate — actively denies a real difficulty despite dispensing errors already occurring, concealing a safety-relevant struggle from the person best placed to help. (Golden Rule 8 — don't cover up, address it: outright denial in the face of a direct, caring question is the clearest concealment of the five.)"
  }
},

{
  id: "sjt_mock2_050",
  theme: "Personal Development",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "During a ward round, in front of the wider medical team, a consultant remarks that your drug history-taking 'took far too long and missed the obvious things,' in a tone you find humiliating. Your supervising pharmacist, present at the time, says nothing in the moment but later privately tells you they thought the feedback had a fair point buried in an unnecessarily harsh delivery.",
  options: {
    A: "Confront the consultant directly in front of the same team next time you see them, to 'set the record straight' about how the comment made you feel.",
    B: "Avoid drug histories in front of that consultant from now on, delegating them to someone else whenever possible.",
    C: "Complain formally about the consultant's conduct to the training programme without first reflecting on whether there was a genuine point in the feedback.",
    D: "Say nothing to anyone, quietly feel embarrassed, and hope it isn't repeated.",
    E: "Privately process the embarrassment, then separately reflect with your supervising pharmacist on both the delivery (which was unnecessarily harsh) and the substance (whether there is a genuine gap in your drug-history technique worth addressing)."
  },
  correctOrder: ["E", "D", "C", "A", "B"],
  explanation: {
    rationale: "Harsh, public feedback with a genuine point buried inside it is uncomfortable to sit with, but the professionally mature response separates processing the delivery from honestly examining the substance — not avoiding the skill altogether, escalating without reflection, or re-creating the conflict publicly.",
    E: "Most appropriate — processes the embarrassment separately from the substance, and genuinely examines whether there's a real technique gap worth addressing, using the right person (your supervisor) to do it with. (Core theme: Personal Development — separating the delivery from the substance lets you actually learn from a harshly-delivered but potentially valid point.)",
    D: "Second — doesn't make anything worse, but staying silent and just hoping it isn't repeated misses the chance to process the delivery or examine whether the substance has real value. (Core theme: Personal Development — a passive response that neither resolves the discomfort nor develops the underlying skill.)",
    C: "Third — raises a legitimate concern about the delivery, but going straight to a formal complaint without first reflecting on your own technique skips both self-reflection and the lower-level conversation that should come first. (Golden Rule 3 — lowest level first: a formal complaint as the very first step skips levels that should come before it.)",
    A: "Fourth — understandable in the moment, but publicly confronting the consultant in front of the same team risks recreating the exact public conflict that caused the original harm, and is unlikely to land well professionally. (Core theme: Personal Development — meeting a public humiliation with another public confrontation rarely produces a constructive outcome.)",
    B: "Least appropriate — permanently avoiding drug histories in front of that consultant sidesteps developing a core clinical skill out of discomfort, which does lasting harm to your own training. (Core theme: Personal Development — long-term avoidance of a core skill is the most professionally damaging response of the five.)"
  }
},

{
  id: "sjt_mock2_051",
  theme: "Personal Development",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "You've just finished a placement rotation in which you struggled with confidence during patient consultations. Your next placement starts in two weeks.",
  options: {
    A: "Avoid mentioning the struggle to your new supervising pharmacist, hoping to start with a 'clean slate.'",
    B: "Assume confidence will naturally improve over time without doing anything specific about it.",
    C: "Ask to be excused from patient consultations at the start of the new placement until you feel ready.",
    D: "Write a brief, honest reflection on what specifically made consultations difficult (e.g., a particular type of scenario, a specific skill gap) to identify concrete areas to work on.",
    E: "Compare yourself unfavourably to peers who seemed more confident, and conclude you may not be suited to patient-facing roles.",
    F: "Identify one or two specific, achievable actions to take in the next two weeks (e.g., practising a consultation structure, watching an experienced colleague, requesting early feedback) before the new placement starts.",
    G: "Mention the specific area you're working on to your new supervising pharmacist early on, so they can support you appropriately and give targeted feedback.",
    H: "Wait until your new supervisor raises consultations as a concern before mentioning anything about it yourself."
  },
  correctAnswers: ["D", "F", "G"],
  explanation: {
    rationale: "A specific, honest reflection on what exactly made consultations difficult, translated into a couple of concrete actions, and shared early with your new supervisor, turns a struggle into a genuine development plan — rather than hiding it, waiting passively, or spiralling into self-doubt.",
    A: "Incorrect — hiding a known development area from a new supervisor removes their ability to support you effectively from the start. (Core theme: Personal Development — a clean-slate approach denies your new supervisor the context they need to actually help.)",
    B: "Incorrect — assuming confidence will improve on its own, without any specific action, is unlikely to address the actual skill gap involved. (Core theme: Personal Development — vague hope isn't a substitute for a concrete plan.)",
    C: "Incorrect — avoiding patient consultations entirely delays developing the exact skill you need practice with, rather than building confidence through supported exposure. (Core theme: Personal Development — avoidance of the skill itself rarely builds the confidence needed to do it well.)",
    D: "Correct — a specific, honest reflection on what exactly was difficult turns a vague feeling of struggle into something concrete you can actually work on. (Core theme: Personal Development — specificity is what turns a general struggle into an actionable development area.)",
    E: "Incorrect — unfavourable comparison to peers, without addressing the specific skill gap, is more likely to undermine confidence further than to build it. (Core theme: Personal Development — comparison without a concrete plan tends to erode confidence rather than build it.)",
    F: "Correct — identifying one or two specific, achievable actions before the new placement starts gives you real preparation time rather than just good intentions. (Core theme: Personal Development — small, concrete actions in the two weeks available are genuinely achievable preparation.)",
    G: "Correct — telling your new supervisor early means they can give targeted support and feedback from day one, rather than you working on it invisibly. (Golden Rule 7 — check understanding actively: sharing this openly lets your supervisor actively check in and support the specific area, not just guess.)",
    H: "Incorrect — waiting for your new supervisor to raise it themselves misses the chance to get proactive, targeted support from the start of the placement. (Core theme: Personal Development — waiting to be found out is a passive stance where proactive disclosure would serve you better.)"
  }
},

{
  id: "sjt_mock2_052",
  theme: "Personal Development",
  difficulty: "stretch",
  type: "MULTI_SELECT",
  scenario: "With your registration exam three weeks away, your supervising pharmacist asks if you'd like to take the lead on presenting a complex clinical case at the next multidisciplinary team meeting — a good development opportunity, but one that would need several hours of preparation this week, on top of your revision and normal duties.",
  options: {
    A: "Discuss honestly with your supervisor how the timing sits against your exam preparation, and explore together whether the opportunity could be scaled back, delayed, or shared, rather than declining outright or over-committing silently.",
    B: "Agree immediately without raising the timing concern, not wanting to seem uncommitted so close to qualifying.",
    C: "Decline outright without explanation, assuming your supervisor will understand given the exam is close.",
    D: "Agree to do it, but plan to prepare a minimal, underdeveloped presentation given the time pressure, without telling anyone your preparation will be limited.",
    E: "Recognise that taking on a valuable development opportunity and protecting focused exam preparation can both matter, and look for a way to reconcile them rather than assuming it has to be one or the other.",
    F: "Take it on in full as originally proposed, and quietly plan to cut back on revision hours this week to make time, without mentioning this trade-off to anyone.",
    G: "Ask a fellow pre-reg to prepare and deliver the presentation on your behalf without telling your supervisor this is what happened.",
    H: "If a genuine reduced-scope version isn't possible, be honest that you'd rather focus fully on your imminent exam this time, while expressing genuine interest in taking on a similar opportunity afterwards."
  },
  correctAnswers: ["A", "E", "H"],
  explanation: {
    rationale: "This is a real trade-off between a genuine development opportunity and protecting focused exam preparation three weeks out — the mature response is an honest conversation that looks for a way to reconcile both, with honest decline as a legitimate fallback if a workable middle ground genuinely isn't available.",
    A: "Correct — an honest conversation about the timing, exploring whether the opportunity can flex, respects both your development and your exam preparation. (Core theme: Personal Development — raising the tension openly is what lets a workable solution actually be found.)",
    B: "Incorrect — silently over-committing to avoid seeming uncommitted risks both a rushed presentation and compromised exam preparation, without your supervisor even knowing there's a conflict. (Golden Rule 8 — don't cover up, address it: hiding the real conflict prevents anyone from helping you resolve it properly.)",
    C: "Incorrect — declining outright without any explanation assumes your supervisor will read your mind, and forgoes a genuine development opportunity without even exploring whether it could be adjusted. (Core theme: Personal Development — an unexplained decline closes off a genuine opportunity that might have been workable with adjustment.)",
    D: "Incorrect — secretly planning a minimal effort while appearing to commit fully is dishonest to your supervisor and to the team relying on the presentation. (Golden Rule 8 — don't cover up, address it: an unspoken plan to underdeliver is a form of concealment, not a genuine compromise.)",
    E: "Correct — recognising that both priorities can genuinely matter, rather than treating it as an all-or-nothing choice, opens up the possibility of a real solution. (Core theme: Personal Development — reframing a false either/or is often what makes a good outcome possible.)",
    F: "Incorrect — quietly sacrificing exam revision time without telling anyone hides a real trade-off that your supervisor would likely want to know about and could help you avoid. (Golden Rule 8 — don't cover up, address it: an invisible trade-off against your own exam prep is a risk nobody else can help you manage.)",
    G: "Incorrect — passing the task to a colleague without telling your supervisor misrepresents what actually happened and is dishonest about your own involvement. (Golden Rule 8 — don't cover up, address it: concealing who actually did the work is a straightforward honesty breach.)",
    H: "Correct — a genuinely honest decline, offered as a fallback once a workable middle ground has actually been explored, is a legitimate and mature outcome. (Core theme: Personal Development — an honest not-this-time is a legitimate answer once genuine alternatives have actually been considered.)"
  }
}

];
