// ===== MOCK PAPER 1 — Part B (Communication, Infection Control & Safety, Confidentiality & Consent, Personal Development) =====
// 15 RANKING + 11 MULTI_SELECT = 26 questions. IDs sjt_mock1_027-sjt_mock1_052.
// Combined with mock_paper_1a.js by js/mock_papers.js into SJT_MOCK_PAPERS[0].

const MOCK1_PART_B = [

{
  id: "sjt_mock1_027",
  theme: "Communication",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mrs Yilmaz, 71, is collecting a new Fostair inhaler alongside her existing salbutamol inhaler, both similar in shape. She says: 'I'll just work it out like the last one.'",
  options: {
    A: "Ask her to demonstrate her technique with a placebo device, then correct and confirm her understanding using teach-back before she leaves.",
    B: "Give her the patient information leaflet and tell her to read the technique instructions at home.",
    C: "Tell her the two inhalers work the same way so she'll be fine.",
    D: "Briefly explain the differences between the two inhalers and ask if she has any questions.",
    E: "Ask the pharmacy technician to quickly show her how to use it while you deal with the next customer."
  },
  correctOrder: ["A", "D", "E", "B", "C"],
  explanation: {
    rationale: "Two visually similar inhalers with different techniques are a well-recognised source of technique errors. An active demonstration and teach-back check is needed rather than assuming familiarity.",
    A: "Most appropriate — active demonstration plus teach-back directly confirms she can use the new device correctly. (Golden Rule 7 — check understanding actively: asking her to demonstrate the technique herself is exactly this rule in action.)",
    D: "Second — explains the key difference and invites questions, though it doesn't actively test whether she can use the device correctly. (Priority Pyramid level 2 — patient-centred response: addresses her assumption directly, though a spoken explanation alone doesn't confirm technique.)",
    E: "Third — delegating still gets the counselling delivered, just less directly and without your own check of her understanding. (Core theme: Communication — passing the task on gets it done, but loses the chance to verify her technique yourself.)",
    B: "Fourth — written material alone doesn't confirm she can use a device she's already assumed she knows. (Core theme: Communication — handing over a leaflet doesn't test whether a mistaken assumption has actually been corrected.)",
    C: "Least appropriate — factually incorrect reassurance about two different inhaler types risks her using the wrong technique entirely. (Priority Pyramid level 1 — immediate patient safety: confirming a false assumption about device technique risks a genuine inhaler misuse error.)"
  }
},

{
  id: "sjt_mock1_028",
  theme: "Communication",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mr Dawson, who has disclosed literacy difficulties on his patient record, is being switched from his branded atorvastatin to a generic due to supply issues. He looks anxious when you mention the change.",
  options: {
    A: "Reassure him quickly that 'it's basically the same thing' and move to the next patient.",
    B: "Explain clearly that the active ingredient and dose are unchanged and only the appearance differs, then check his understanding with an open question.",
    C: "Give him a manufacturer's information sheet about generic substitution to read at home.",
    D: "Tell him not to worry, as most patients don't even notice the switch.",
    E: "Ask him if he has any concerns about the switch before he leaves."
  },
  correctOrder: ["B", "E", "C", "A", "D"],
  explanation: {
    rationale: "An anxious patient facing a medicine appearance change needs a clear explanation and an active check of understanding, not a quick reassurance or written material he has already flagged difficulty with.",
    B: "Most appropriate — clear explanation of what has and hasn't changed, plus an open question to confirm his understanding. (Golden Rule 7 — check understanding actively: an open question after the explanation is exactly how understanding should be confirmed.)",
    E: "Second — invites his concerns, though it doesn't proactively confirm what he has understood about the change itself. (Priority Pyramid level 2 — patient-centred response: inviting concerns responds to his visible anxiety, though it's a passive check rather than an active one.)",
    C: "Third — written information may help eventually, but doesn't address a literacy difficulty he has already disclosed. (Core theme: Communication — written material alone doesn't suit a patient with a disclosed reading difficulty.)",
    A: "Fourth — a quick reassurance without explanation doesn't equip him with any understanding of the actual change. (Core theme: Communication — minimising his concern without explaining anything leaves him no better informed.)",
    D: "Least appropriate — a generic dismissive comment gives him no information at all and ignores his visible anxiety about a specific change. (Priority Pyramid level 2 — patient-centred response: dismissing his visible anxiety without addressing it fails what he needs right now.)"
  }
},

{
  id: "sjt_mock1_029",
  theme: "Communication",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "Mr Nowak speaks limited English. His 14-year-old son is interpreting for him during your explanation of a new insulin dose regimen. You are not confident the technical details are being translated accurately.",
  options: {
    A: "Continue the consultation through the son but ask closed yes/no questions to keep it simple.",
    B: "Stop and ask the son to translate exactly what you say, word for word, without simplifying.",
    C: "Arrange a professional interpreter (in person or by phone) for this consultation and pause non-urgent parts until one is available.",
    D: "Use simple diagrams and gestures alongside the son's translation to support the message.",
    E: "Continue the consultation as normal since the son seems to be managing."
  },
  correctOrder: ["C", "D", "B", "A", "E"],
  explanation: {
    rationale: "Insulin dosing is high-risk and depends on accurate understanding. A child is not a reliable or appropriate clinical interpreter, and doubt about translation accuracy should prompt pausing for a professional interpreter rather than pressing on regardless.",
    C: "Most appropriate — pausing non-urgent parts until a professional interpreter is available avoids acting on translation you're not confident is accurate. (Golden Rule 2 — gather before you act: for high-stakes insulin dosing information, waiting for reliable translation prevents acting on unverified information.)",
    D: "Second — visual aids support the message while waiting for a professional interpreter, though they don't replace accurate verbal translation. (Core theme: Communication — visual aids help supplement an uncertain translation, though they aren't a substitute for it.)",
    B: "Third — asking for literal translation is a reasonable attempt at accuracy, but still relies on a 14-year-old for clinical dosing interpretation. (Golden Rule 9 — work within your remit: a child is not a qualified clinical interpreter, and asking for word-for-word translation doesn't remove that limit.)",
    A: "Fourth — closed questions reduce the risk of misunderstanding but also reduce how much safety-critical information the patient actually receives. (Core theme: Communication — simplifying to closed questions limits the information transferred about a safety-critical dose change.)",
    E: "Least appropriate — continuing as normal despite genuine doubt about translation accuracy risks a dosing misunderstanding for a high-risk medicine. (Priority Pyramid level 1 — immediate patient safety: pressing on despite doubt about accurate translation risks a real insulin dosing error.)"
  }
},

{
  id: "sjt_mock1_030",
  theme: "Communication",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mr Reyes, prescribed lisinopril for hypertension, asks to buy ibuprofen at the counter for a headache. He isn't aware that regular NSAID use can affect his blood pressure medicine and kidneys.",
  options: {
    A: "Sell him the ibuprofen as requested without further discussion since it's licensed for OTC sale.",
    B: "Recommend paracetamol instead, without explaining why.",
    C: "Sell him the ibuprofen but tell him to mention it to his GP at his next appointment.",
    D: "Explain simply why regular ibuprofen isn't ideal with his blood pressure tablets, suggest paracetamol as an alternative, and check he's happy with the plan.",
    E: "Refuse to sell him the ibuprofen and explain nothing further, citing pharmacy policy."
  },
  correctOrder: ["D", "B", "C", "E", "A"],
  explanation: {
    rationale: "A patient on an ACE inhibitor requesting regular NSAID use needs the interaction explained and a safe alternative offered, not silent substitution, deferred review, an unexplained refusal, or an unaddressed sale.",
    D: "Most appropriate — explains the reason, offers a safe alternative, and checks his understanding of the plan. (Golden Rule 7 — check understanding actively: explaining the reason and confirming he's happy with the plan is this rule in action.)",
    B: "Second — offers a safer choice, though without explaining why he loses the chance to understand the reasoning behind it. (Core theme: Communication — a safer recommendation without the reasoning still helps him today, but doesn't build his understanding.)",
    C: "Third — selling now and deferring the safety conversation to a future GP appointment delays addressing a real interaction risk. (Golden Rule 1 — patient safety first, always: deferring a known interaction to a future appointment delays addressing a risk that exists from today.)",
    E: "Fourth — blocking the sale without any explanation or alternative leaves him with an unresolved headache and no understanding of why. (Golden Rule 4 — never leave a patient without a solution: refusing the sale without offering any alternative or explanation leaves him without a solution.)",
    A: "Least appropriate — selling without any discussion ignores a genuine NSAID–ACE inhibitor interaction risk to his blood pressure and kidney function. (Priority Pyramid level 1 — immediate patient safety: selling without any check ignores a real interaction risk to his kidneys and blood pressure control.)"
  }
},

{
  id: "sjt_mock1_031",
  theme: "Communication",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "Mr Okafor is profoundly deaf and relies mainly on a BSL interpreting app on his phone. You need to counsel him on starting two new COPD inhalers with different techniques.",
  options: {
    A: "Speak louder and slower, as this usually helps deaf patients understand.",
    B: "Use the BSL interpreting app he has offered, alongside a physical demonstration of both inhaler techniques.",
    C: "Rely solely on written notes for the whole consultation, since he can read English reasonably well.",
    D: "Confirm his understanding using teach-back, asking him to demonstrate the technique back to you via the interpreting app.",
    E: "Ask a nearby relative unfamiliar with BSL to try to relay the information instead.",
    F: "Arrange a follow-up review to check technique and address any problems once he's had chance to practise at home.",
    G: "Assume that because he can lip-read a little, full spoken counselling alone will be sufficient.",
    H: "Skip verbal explanation altogether and just hand him the manufacturer leaflets."
  },
  correctAnswers: ["B", "D", "F"],
  explanation: {
    rationale: "A deaf patient using inhaler technique that must be physically demonstrated needs communication adapted through his chosen interpreting method, an active check of understanding, and reinforcement afterwards, not assumptions about lip-reading or a switch to written-only or untrained-relative communication.",
    A: "Incorrect — speaking louder and slower addresses a hearing difficulty, not a deafness that requires interpretation and demonstration. (Core theme: Communication — this misidentifies the barrier, so the adaptation doesn't actually help him.)",
    B: "Correct — using his own interpreting method alongside a physical demonstration adapts to both his communication need and the physical skill being taught. (Core theme: Communication — combining his chosen interpretation method with a demonstration addresses both what he needs to hear and what he needs to see.)",
    C: "Incorrect — relying solely on written notes ignores that inhaler technique needs a physical demonstration regardless of his reading ability. (Core theme: Communication — inhaler technique can't be taught through text alone, whatever his reading level.)",
    D: "Correct — teach-back via his interpreting app actively confirms his understanding of technique. (Golden Rule 7 — check understanding actively: teach-back through his own interpreting method verifies real understanding of the technique.)",
    E: "Incorrect — an untrained relative is not a reliable substitute for his chosen, functioning interpreting method. (Core theme: Communication — swapping a working interpreting method for an untrained bystander risks losing accuracy for no benefit.)",
    F: "Correct — a follow-up review reinforces technique once he has had a chance to practise independently. (Priority Pyramid level 2 — patient-centred response: building in reinforcement matches what he's likely to need to consolidate a new physical skill.)",
    G: "Incorrect — assuming spoken counselling alone will work despite his disclosed deafness ignores the communication need he has already told you about. (Core theme: Communication — assuming an unreliable workaround is sufficient ignores the barrier he has actually disclosed.)",
    H: "Incorrect — skipping verbal or interpreted explanation and using leaflets alone fails to teach a technique that needs to be seen and demonstrated. (Core theme: Communication — a leaflet can't substitute for demonstrating and checking a physical inhaler technique.)"
  }
},

{
  id: "sjt_mock1_032",
  theme: "Communication",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "A caller phones the pharmacy, raising his voice and swearing because his repeat prescription hasn't been ready as promised. Other calls are on hold.",
  options: {
    A: "Stay calm, acknowledge his frustration, and apologise for the delay without becoming defensive.",
    B: "Match his tone firmly to show you won't be spoken to like that.",
    C: "Explain calmly that you will end the call if the swearing continues, while still trying to help him.",
    D: "Hang up immediately without warning as soon as he swears.",
    E: "Agree to have his prescription ready in five minutes even though you haven't checked if that's realistic.",
    F: "Tell him to calm down before you'll continue speaking to him.",
    G: "Find out specifically what's outstanding and give him a realistic timeframe once you've checked.",
    H: "Put him on hold indefinitely without explanation while you deal with other calls."
  },
  correctAnswers: ["A", "C", "G"],
  explanation: {
    rationale: "De-escalating an angry caller requires acknowledging frustration, setting a calm and proportionate boundary if needed, and gathering accurate information before promising anything, rather than matching his tone, cutting him off abruptly, or overpromising.",
    A: "Correct — staying calm and acknowledging his frustration before addressing the issue is the standard de-escalation approach. (Golden Rule 5 — acknowledge before you defend: acknowledging his frustration and apologising for the delay is exactly this rule in action.)",
    B: "Incorrect — matching his tone is likely to escalate rather than de-escalate the conflict. (Core theme: Communication — responding to anger with a firm counter-tone tends to inflame rather than resolve the situation.)",
    C: "Correct — a calm, proportionate warning while still trying to help sets a professional boundary without abandoning the caller. (Golden Rule 10 — proportionate escalation only: warning him calmly, rather than ending the call outright, is a proportionate response to the swearing.)",
    D: "Incorrect — ending the call immediately without any warning is a disproportionate response that abandons a patient issue mid-conversation. (Golden Rule 10 — proportionate escalation only: hanging up without warning skips the proportionate step of a calm warning first.)",
    E: "Incorrect — promising a specific timeframe you haven't verified risks making an unrealistic commitment you can't keep. (Golden Rule 2 — gather before you act: promising a timeframe before checking what's actually outstanding risks a promise you can't keep.)",
    F: "Incorrect — telling an angry caller to calm down is dismissive and tends to escalate rather than resolve the situation. (Golden Rule 5 — acknowledge before you defend: demanding he calm down does the opposite of acknowledging his frustration.)",
    G: "Correct — checking what's actually outstanding before giving a timeframe ensures the information given is accurate and reliable. (Golden Rule 2 — gather before you act: checking the facts before committing to a timeframe is exactly this rule in practice.)",
    H: "Incorrect — putting him on hold indefinitely without explanation leaves his concern unresolved and is likely to increase his frustration. (Golden Rule 4 — never leave a patient without a solution: an unexplained indefinite hold leaves his issue unresolved and him without any information.)"
  }
},

{
  id: "sjt_mock1_033",
  theme: "Communication",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "Mrs Thomlinson, an older patient, seems increasingly confused about her weekly dosette box, mixing up morning and evening compartments. No family member is present today.",
  options: {
    A: "Assume this is a one-off and dispense as normal without further comment.",
    B: "Gently explore with her how she's been managing her tablets day-to-day, using open questions.",
    C: "Immediately arrange for social services to take over her medicines without discussing it with her first.",
    D: "Tell her firmly that she must sort out her own tablets properly from now on.",
    E: "With her agreement, discuss involving her family or a carer, and consider a referral for a medicines-use review or compliance aid assessment.",
    F: "Increase the label font size on her packaging only, and consider the discussion closed.",
    G: "Report her to the GP as no longer fit to manage her own affairs, without further assessment.",
    H: "Document your concerns clearly and follow up at her next visit to see whether the situation has improved or needs further action."
  },
  correctAnswers: ["B", "E", "H"],
  explanation: {
    rationale: "Signs of medicines confusion should be explored sensitively with the patient herself, followed by agreed, proportionate next steps and documented follow-up, rather than jumping to outside referral, a token fix, or no action at all.",
    A: "Incorrect — assuming a one-off without exploring it further ignores a genuine sign of possible medicines confusion. (Priority Pyramid level 4 — gather information first: dismissing the sign without checking further skips the information-gathering this situation calls for.)",
    B: "Correct — gently exploring how she manages her tablets with open questions gathers the information needed before deciding next steps. (Golden Rule 7 — check understanding actively: open questions actively establish what's actually happening with her medicines routine.)",
    C: "Incorrect — arranging for social services to take over without discussing it with her first bypasses her own involvement in a decision about her care. (Core theme: Confidentiality & Consent: arranging outside involvement in her care without her agreement bypasses her right to be part of that decision.)",
    D: "Incorrect — telling her firmly to sort herself out is unhelpful and doesn't address a genuine difficulty she may be having. (Priority Pyramid level 2 — patient-centred response: a firm instruction doesn't address what she may actually need — support, not blame.)",
    E: "Correct — with her agreement, discussing further support and a formal review is a proportionate next step once confusion has been identified. (Priority Pyramid level 5 — escalate proportionately: a medicines-use review referral, agreed with her, is the right level of response to a genuine concern.)",
    F: "Incorrect — a token change like font size doesn't address a compartment-based dosing confusion and treats the discussion as closed prematurely. (Core theme: Communication — a small labelling tweak doesn't resolve a pattern of confusion about which compartment to take.)",
    G: "Incorrect — reporting her as unfit to manage her affairs without any proper assessment is a disproportionate and premature conclusion. (Golden Rule 10 — proportionate escalation only: declaring her unfit without assessment jumps well past what the situation has actually shown so far.)",
    H: "Correct — documenting the concern and following up at her next visit ensures the issue is tracked rather than forgotten. (Priority Pyramid level 3 — resolve at the lowest level: documenting and reviewing at the next visit resolves this at an appropriate, proportionate level for now.)"
  }
},

{
  id: "sjt_mock1_034",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A dispensing assistant arrives for her shift and mentions she has had diarrhoea and vomiting since the previous evening but feels 'well enough to work.' She is due to handle sterile aseptic preparations today.",
  options: {
    A: "Ask her to wear gloves and continue her normal duties, including aseptic work.",
    B: "Let her carry on as normal since she says she feels well enough.",
    C: "Move her away from aseptic work for the day but let her continue non-clinical dispensary tasks, and inform your supervisor of the reason.",
    D: "Send her home immediately yourself without discussing it with your supervising pharmacist.",
    E: "Explain that D&V symptoms mean she cannot work with sterile products today per infection control policy, and inform your supervising pharmacist so the correct exclusion period and cover can be arranged."
  },
  correctOrder: ["E", "C", "D", "A", "B"],
  explanation: {
    rationale: "Active gastrointestinal symptoms are a recognised infection control exclusion for aseptic work. This needs addressing straightaway and properly, through the supervisor, rather than being minimised, handled unilaterally, or ignored.",
    E: "Most appropriate — removes her from sterile work immediately and loops in the supervisor so the correct exclusion period and cover can be arranged. (Golden Rule 1 — patient safety first, always: aseptic products for vulnerable patients cannot be prepared by someone with an active GI infection, and this addresses that straightaway.)",
    C: "Second — removes her from the highest-risk task and informs the supervisor, though continuing any dispensary duties during active D&V still carries some cross-infection risk. (Priority Pyramid level 1 — immediate patient safety: removes the highest-risk task straightaway, though some residual risk remains from continuing other duties.)",
    D: "Third — the instinct to remove her from risk is right, but deciding unilaterally to send a colleague home exceeds a pre-reg's authority and process. (Golden Rule 9 — work within your remit: deciding alone to send a colleague home is a staffing decision beyond a pre-reg's authority, even with the right underlying instinct.)",
    A: "Fourth — gloves do not address the cross-infection risk of an active gastrointestinal illness in an aseptic environment, so the hazard remains. (Core theme: Infection Control & Safety — gloves alone don't remove the cross-infection risk of an active GI illness in a sterile environment.)",
    B: "Least appropriate — letting her continue as normal, including sterile work, ignores a genuine infection risk to vulnerable patients receiving aseptically prepared products. (Priority Pyramid level 1 — immediate patient safety: allowing normal sterile work to continue disregards a real infection risk to vulnerable patients.)"
  }
},

{
  id: "sjt_mock1_035",
  theme: "Infection Control & Safety",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "During a ward placement, you accidentally sustain a needlestick injury while re-sheathing a used insulin pen needle from a patient with unknown bloodborne virus status.",
  options: {
    A: "Immediately wash the wound with soap and running water, encourage gentle bleeding, and report to occupational health/A&E following local sharps injury protocol without delay.",
    B: "Squeeze the wound hard and suck it to try to remove any contaminated blood.",
    C: "Finish your current task first since the wound seems minor, then mention it to someone later in the day.",
    D: "Wash the wound and tell your supervising pharmacist, planning to report it formally at the end of the shift.",
    E: "Wash the wound and go straight to occupational health, but don't mention it to your supervisor yet."
  },
  correctOrder: ["A", "E", "D", "B", "C"],
  explanation: {
    rationale: "A needlestick injury with unknown bloodborne virus status is time-critical for post-exposure risk assessment and possible prophylaxis, so correct first aid and prompt formal reporting must not be delayed.",
    A: "Most appropriate — correct first aid and immediate reporting through the proper protocol addresses a possible bloodborne virus exposure without delay. (Golden Rule 1 — patient safety first, always: following correct first aid and reporting the injury immediately addresses a time-critical exposure risk without delay.)",
    E: "Second — going straight to occupational health addresses the exposure urgently, though the supervisor should still be told as soon as possible. (Golden Rule 8 — don't cover up, address it: going straight to occupational health addresses the exposure urgently rather than sitting on it.)",
    D: "Third — correct hygiene and telling the supervisor is right, but delaying the formal report to the end of the shift risks missing the window in which prophylaxis is most effective. (Priority Pyramid level 1 — immediate patient safety: delaying formal reporting to the end of shift risks missing the time-critical window for prophylaxis.)",
    B: "Fourth — squeezing and sucking a puncture wound is outdated and potentially harmful first aid, not correct sharps injury management. (Core theme: Infection Control & Safety — squeezing and sucking the wound is not correct first aid and does not reduce the actual exposure risk.)",
    C: "Least appropriate — delaying any response to finish an unrelated task ignores the time-critical nature of a possible bloodborne virus exposure. (Priority Pyramid level 1 — immediate patient safety: delaying a response to finish another task ignores the urgency of a possible bloodborne virus exposure.)"
  }
},

{
  id: "sjt_mock1_036",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "While checking ward stock, you find a box of saline flushes that expired two days ago still stored on the treatment trolley, mixed in with in-date stock.",
  options: {
    A: "Remove the expired flushes yourself and dispose of them safely, without mentioning it to the ward team or checking for other expired stock.",
    B: "Remove and quarantine the expired flushes immediately, label them clearly, inform the nurse in charge, and check the trolley for any other expired items.",
    C: "Leave the flushes on the trolley since they expired only two days ago and are probably still fine.",
    D: "Assume someone else will notice the expired stock and sort it out eventually.",
    E: "Make a mental note to check the trolley again later in your shift, but leave the flushes there for now."
  },
  correctOrder: ["B", "A", "E", "C", "D"],
  explanation: {
    rationale: "Expired sterile stock on an active treatment trolley is an immediate hazard that should be removed, communicated, and checked for recurrence, not left in place, assumed fine, or left for someone else to notice.",
    B: "Most appropriate — removes and quarantines the hazard immediately, informs the nurse in charge, and checks for further expired stock to prevent recurrence. (Golden Rule 1 — patient safety first, always: removing, labelling and reporting the hazard, plus checking for more, addresses both the immediate risk and its recurrence.)",
    A: "Second — removes the immediate hazard, though not communicating with the ward team or checking further stock misses a chance to prevent the same issue recurring. (Priority Pyramid level 1 — immediate patient safety: removes the immediate hazard, though missing the wider check leaves a gap in preventing recurrence.)",
    E: "Third — leaving the expired stock accessible on the trolley 'for now' keeps a hazard in place that should be removed straightaway. (Priority Pyramid level 1 — immediate patient safety: delaying removal leaves an identified hazard accessible on an active treatment trolley.)",
    C: "Fourth — an expiry date has passed, so assuming the product is 'probably fine' is a factually incorrect and risky assumption regardless of how recently it lapsed. (Core theme: Infection Control & Safety — an expired sterile product should never be assumed safe to use, however recently it lapsed.)",
    D: "Least appropriate — assuming someone else will deal with an identified hazard leaves it unresolved and is a form of avoidance, not action. (Golden Rule 8 — don't cover up, address it: assuming someone else will fix a hazard you've already identified is avoidance rather than action.)"
  }
},

{
  id: "sjt_mock1_037",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "There is a norovirus outbreak on the ward you're working on. Pharmacy staff have been asked to continue supporting medicines supply to the ward during the outbreak period.",
  options: {
    A: "Enter the ward as normal without checking current outbreak precautions, since you're only delivering medicines.",
    B: "Refuse to enter the ward at all until the outbreak is completely over, leaving medicines undelivered.",
    C: "Follow the ward's current infection control precautions, including PPE and hand hygiene with soap and water rather than alcohol gel alone, before entering.",
    D: "Use alcohol hand gel only, since it's quicker than washing hands with soap and water.",
    E: "Bring the medicines in through a back entrance to avoid ward staff entirely, without following any precautions.",
    F: "Check with the ward or infection control team whether it's appropriate for you to enter if you have any symptoms yourself, and stay away if you do.",
    G: "Wear gloves only, without any other precautions, since that's sufficient for any infection risk.",
    H: "Minimise time spent on the ward to what's clinically necessary, and avoid unnecessary contact with high-touch surfaces."
  },
  correctAnswers: ["C", "F", "H"],
  explanation: {
    rationale: "Supporting an outbreak ward safely means actively following current outbreak-specific precautions, checking your own fitness to enter, and minimising exposure, not entering unchecked, avoiding the ward entirely, or relying on precautions that don't work against norovirus.",
    A: "Incorrect — entering without checking current precautions risks missing outbreak-specific measures that are in place for good reason. (Core theme: Infection Control & Safety — outbreak precautions can change day to day, so entering without checking risks missing what's currently required.)",
    B: "Incorrect — refusing to enter at all leaves medicines undelivered to patients who still need them, rather than finding a safe way to deliver care. (Golden Rule 4 — never leave a patient without a solution: refusing to enter at all leaves patients on the ward without their medicines.)",
    C: "Correct — following the ward's current precautions, including soap-and-water hand hygiene, is the appropriate way to enter safely during a norovirus outbreak. (Golden Rule 1 — patient safety first, always: following the ward's current outbreak precautions protects both you and other patients.)",
    D: "Incorrect — alcohol gel alone is not fully effective against norovirus, so relying on it instead of soap and water misses the correct precaution. (Core theme: Infection Control & Safety — alcohol gel does not reliably kill norovirus, so it isn't an adequate substitute for handwashing here.)",
    E: "Incorrect — avoiding ward staff and skipping all precautions entirely removes any of the safeguards the outbreak requires. (Core theme: Infection Control & Safety — bypassing staff and precautions altogether removes exactly the safeguards an outbreak requires.)",
    F: "Correct — checking your own fitness to enter, and staying away if symptomatic, prevents you becoming a route of transmission yourself. (Golden Rule 1 — patient safety first, always: checking whether you yourself should enter protects patients from becoming a source of transmission.)",
    G: "Incorrect — gloves alone, without hand hygiene or other precautions, are not sufficient protection against a highly transmissible virus like norovirus. (Core theme: Infection Control & Safety — gloves alone don't replace the full set of precautions needed for a highly transmissible outbreak.)",
    H: "Correct — minimising time on the ward and avoiding unnecessary contact with surfaces reduces your own exposure and transmission risk. (Priority Pyramid level 1 — immediate patient safety: reducing time and surface contact on the ward lowers the risk of spreading or acquiring infection.)"
  }
},

{
  id: "sjt_mock1_038",
  theme: "Infection Control & Safety",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "While working in the aseptic unit, you witness a colleague accidentally spill a small volume of reconstituted cyclophosphamide on the cleanroom floor and continue working without addressing it.",
  options: {
    A: "Stop the colleague, isolate the area, and follow the unit's cytotoxic spillage protocol, including correct PPE, spill kit use, containment, and safe disposal, immediately.",
    B: "Wipe it up quickly with a paper towel and continue working, since cyclophosphamide is only dangerous in large quantities.",
    C: "Say nothing since it's not your job to correct a senior colleague's technique.",
    D: "Report the spillage and the response to it through the unit's incident reporting system, regardless of how it's dealt with in the moment.",
    E: "Leave the room quietly and let your colleague deal with it however they see fit.",
    F: "Assume the extraction and ventilation system will disperse any hazard safely without further action.",
    G: "Check whether the colleague or anyone nearby had any skin, eye, or inhalation exposure, and ensure this is properly assessed.",
    H: "Only mention it informally to a colleague later if it happens to come up."
  },
  correctAnswers: ["A", "D", "G"],
  explanation: {
    rationale: "A cytotoxic spillage is a hazardous materials incident requiring immediate correct protocol, an exposure check, and formal reporting, not a quick wipe-up, silence, or assuming ventilation will handle it.",
    A: "Correct — stopping the colleague and following the correct spillage protocol immediately contains a genuine hazardous drug exposure risk. (Golden Rule 1 — patient safety first, always: following the correct cytotoxic spillage protocol immediately contains a genuine hazardous exposure.)",
    B: "Incorrect — treating cyclophosphamide as only dangerous in large quantities and wiping it up casually underestimates a genuine hazardous drug risk. (Core theme: Infection Control & Safety — cytotoxic drugs carry a real hazard even in small quantities, so a casual wipe-up doesn't contain the risk.)",
    C: "Incorrect — saying nothing because it's a senior colleague leaves an active hazardous spillage unaddressed. (Golden Rule 8 — don't cover up, address it: staying silent about an active spillage because of seniority leaves a genuine hazard unaddressed.)",
    D: "Correct — formal incident reporting ensures the spillage and response are properly recorded regardless of how it was handled at the time. (Golden Rule 8 — don't cover up, address it: formally reporting the incident ensures it's properly recorded and addressed, not quietly absorbed.)",
    E: "Incorrect — leaving the room and letting the colleague handle a cytotoxic spillage alone abandons a hazard that needs a proper joint response. (Core theme: Infection Control & Safety — leaving a colleague to manage a hazardous spillage alone doesn't ensure the correct protocol is actually followed.)",
    F: "Incorrect — assuming ventilation alone will safely disperse a cytotoxic spillage ignores the need for active containment and cleanup. (Core theme: Infection Control & Safety — ventilation does not replace the active containment and cleanup a cytotoxic spillage protocol requires.)",
    G: "Correct — checking for skin, eye, or inhalation exposure ensures anyone actually exposed gets the assessment and care they need. (Priority Pyramid level 1 — immediate patient safety: checking for actual exposure ensures anyone affected gets timely assessment.)",
    H: "Incorrect — mentioning it informally only if it comes up later fails to ensure a hazardous spillage is addressed and reported promptly. (Golden Rule 8 — don't cover up, address it: leaving formal reporting to chance rather than doing it promptly is a form of avoidance.)"
  }
},

{
  id: "sjt_mock1_039",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You find that the pharmacy vaccine fridge has been running at 12°C overnight due to a door left slightly ajar, well outside the 2-8°C safe range. Several boxes of flu and other vaccines are inside.",
  options: {
    A: "Assume the vaccines are still fine since it was 'probably only for a short time' and continue using them as normal.",
    B: "Quarantine all affected stock immediately, clearly label it 'do not use', and do not dispense or administer any of it pending advice.",
    C: "Throw away all the affected stock immediately yourself without seeking further advice, to be on the safe side.",
    D: "Use only the vaccines from the top shelf of the fridge, assuming the temperature breach only affected the bottom shelf.",
    E: "Contact the vaccine manufacturer(s) or the relevant cold chain/immunisation guidance service to get advice on whether the stock remains usable.",
    F: "Restart the fridge and monitor it for a further 24 hours before deciding what to do with the existing stock.",
    G: "Tell your supervising pharmacist verbally but don't document the incident, since the fridge is working again now.",
    H: "Document the incident, including the temperature readings, actions taken, and outcome, as part of the pharmacy's cold chain incident record."
  },
  correctAnswers: ["B", "E", "H"],
  explanation: {
    rationale: "A cold chain breach requires the affected stock to be quarantined immediately, checked against proper guidance before any decision is made, and fully documented, rather than assumed fine, disposed of prematurely, or left undocumented.",
    A: "Incorrect — assuming a short breach is fine ignores that cold chain integrity can't be judged by guesswork alone. (Priority Pyramid level 1 — immediate patient safety: using vaccines of unknown viability risks administering an ineffective or unsafe product.)",
    B: "Correct — quarantining and clearly labelling the affected stock immediately prevents it being used before its status is confirmed. (Golden Rule 1 — patient safety first, always: quarantining the stock immediately prevents any use before its viability is confirmed.)",
    C: "Incorrect — disposing of the stock yourself without seeking advice may be unnecessary and skips the proper cold chain assessment process. (Golden Rule 2 — gather before you act: disposing of stock before seeking advice skips the assessment that should inform the decision.)",
    D: "Incorrect — assuming only the bottom shelf was affected is a guess, not a verified fact about how the temperature breach distributed through the fridge. (Golden Rule 2 — gather before you act: assuming only part of the fridge was affected is a guess rather than a checked fact.)",
    E: "Correct — checking with the manufacturer or cold chain guidance service gives an informed answer on whether the stock remains usable. (Golden Rule 2 — gather before you act: getting manufacturer or cold chain guidance is the correct way to establish whether the stock is safe to use.)",
    F: "Incorrect — restarting and monitoring the fridge doesn't resolve what to do with stock whose viability is already in question. (Priority Pyramid level 1 — immediate patient safety: monitoring the fridge doesn't address the immediate question of whether the existing stock is safe.)",
    G: "Incorrect — telling the supervisor verbally but not documenting the incident leaves no formal record of a genuine cold chain breach. (Golden Rule 8 — don't cover up, address it: failing to formally document a cold chain breach leaves it unrecorded and unaddressed.)",
    H: "Correct — full documentation of readings, actions, and outcome creates a proper record of how the incident was managed. (Golden Rule 8 — don't cover up, address it: documenting the incident fully ensures it's properly addressed rather than quietly forgotten.)"
  }
},

{
  id: "sjt_mock1_040",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A man calls the pharmacy saying he is Mrs Ellery's son and asks you to confirm what medicines she's currently on because he's 'sorting out her care.' Mrs Ellery is not present and there is no note of consent on file.",
  options: {
    A: "Refuse to discuss anything at all and hang up abruptly without explanation or alternative options.",
    B: "Ask him a few security questions, like her date of birth, and if he answers correctly, share the full list.",
    C: "Explain that you cannot share her medication details without her consent, and suggest he asks her directly or arranges for her to authorise this with the pharmacy.",
    D: "Tell him you'll call her to confirm she's happy for you to discuss this with him, then call back if she agrees.",
    E: "Give him a general summary of her medicines without going into full detail, since he sounds genuine and is trying to help."
  },
  correctOrder: ["C", "D", "B", "A", "E"],
  explanation: {
    rationale: "Sharing a patient's medicines with a relative requires her consent, which should be explained clearly with a legitimate route forward, not assumed from informal identity checks or a caller's apparent good intentions.",
    C: "Most appropriate — clearly explains the confidentiality position and offers a legitimate route to share information appropriately. (Golden Rule 6 — confidentiality requires consent: explaining the position and directing him to a proper consent route is exactly this rule in action.)",
    D: "Second — verifying consent directly with the patient before sharing anything is the correct process, though it introduces a short delay for the caller. (Golden Rule 6 — confidentiality requires consent: verifying directly with the patient before sharing anything follows the correct consent process.)",
    B: "Third — informal security questions like a date of birth are not genuine identity verification or consent, and can create a false sense of security around what is still a breach. (Core theme: Confidentiality & Consent: a date of birth is not real consent verification, even though it feels like a safeguard.)",
    A: "Fourth — refusing to engage at all, without explaining why or offering any legitimate route forward, is unhelpfully blunt even though protecting confidentiality is correct. (Golden Rule 4 — never leave a patient without a solution: refusing to engage without offering any alternative route leaves the caller with no way forward.)",
    E: "Least appropriate — sharing even a general summary of her medicines without her consent is still an unauthorised disclosure, regardless of good intentions. (Golden Rule 6 — confidentiality requires consent: a 'general' summary shared without consent is still an unauthorised disclosure.)"
  }
},

{
  id: "sjt_mock1_041",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You overhear a dispensing colleague telling another colleague, within earshot of waiting patients, that 'the man in the blue jacket who just left is on treatment for HIV.'",
  options: {
    A: "Say nothing, since it's not your place to correct a more senior colleague.",
    B: "Report the incident straight to the GPhC without speaking to the colleague first.",
    C: "Mention it to another colleague later to see if they think it's a big deal.",
    D: "Speak to the colleague privately and promptly, explain that this breaches patient confidentiality and could have been overheard, and ask them not to discuss patient details like this again.",
    E: "Wait to see if the patient complains before doing anything."
  },
  correctOrder: ["D", "B", "E", "C", "A"],
  explanation: {
    rationale: "A confidentiality breach overheard in a public area should be addressed directly and promptly with the colleague involved, at the lowest appropriate level, rather than escalated straight past them, spread further, or ignored.",
    D: "Most appropriate — raising it directly and promptly with the colleague themselves is the correct first step before any further escalation. (Golden Rule 3 — lowest level first: raising it directly with the colleague is the correct first step before any escalation.)",
    B: "Second — going straight to the GPhC for a first, addressable incident skips the lower-level step that should come first. (Golden Rule 10 — proportionate escalation only: escalating straight to the GPhC for a first incident skips the proportionate lower-level step.)",
    E: "Third — waiting passively to see if the patient complains delays addressing a breach you've already witnessed yourself. (Golden Rule 8 — don't cover up, address it: waiting to see if a complaint materialises delays addressing a breach you already know happened.)",
    C: "Fourth — mentioning the patient's HIV status to yet another colleague to 'see what they think' repeats the same breach rather than addressing it. (Golden Rule 6 — confidentiality requires consent: sharing the same sensitive detail with a further colleague repeats the breach rather than resolving it.)",
    A: "Least appropriate — saying nothing at all leaves a genuine confidentiality breach completely unaddressed and likely to recur. (Golden Rule 8 — don't cover up, address it: saying nothing leaves a witnessed breach entirely unaddressed and likely to happen again.)"
  }
},

{
  id: "sjt_mock1_042",
  theme: "Confidentiality & Consent",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "Two weeks after you provided a confidential consultation to a 15-year-old assessed as Gillick competent, her mother comes into the pharmacy and asks directly whether her daughter 'came in for anything' recently, looking concerned.",
  options: {
    A: "Tell the mother you can't discuss it, without any further explanation, and end the conversation.",
    B: "Confirm to the mother that her daughter came in, and briefly explain what the consultation was about, since she's a worried parent.",
    C: "Avoid answering directly by changing the subject, hoping she'll stop asking.",
    D: "Ask the mother to wait while you check whether the daughter left any instructions about what could be shared, even though nothing was documented.",
    E: "Politely explain that you're not able to confirm or discuss any details of who has or hasn't attended the pharmacy or what for, due to patient confidentiality, and suggest she speaks with her daughter directly if she has concerns."
  },
  correctOrder: ["E", "A", "D", "C", "B"],
  explanation: {
    rationale: "A Gillick competent young person's consultation is confidential from her parents unless she consents to disclosure. This should be explained clearly and constructively, not disclosed, evaded, or handled inconsistently.",
    E: "Most appropriate — clearly maintains the young person's confidentiality while pointing the mother towards her daughter directly. (Golden Rule 6 — confidentiality requires consent: maintaining the Gillick competent patient's confidentiality while offering a constructive route forward is exactly this rule in action.)",
    A: "Second — correctly maintains the boundary, though refusing without any explanation is more abrupt than necessary for an understandably worried parent. (Core theme: Confidentiality & Consent: maintaining the boundary is correct, though an explanation would handle a worried parent's concern more constructively.)",
    D: "Third — checking for any recorded instruction is a reasonable instinct, though acting as if permission might exist when nothing was documented risks confusing the situation further. (Golden Rule 2 — gather before you act: checking for a recorded instruction is reasonable, though nothing being documented means it doesn't actually resolve the question.)",
    C: "Fourth — deflecting rather than directly addressing the request leaves the situation unresolved and can come across as evasive rather than professional. (Core theme: Confidentiality & Consent: deflecting the question avoids resolving it and can seem evasive rather than transparently professional.)",
    B: "Least appropriate — disclosing that a Gillick competent young person attended, and why, without her consent is a clear breach of her confidentiality rights. (Golden Rule 6 — confidentiality requires consent: disclosing details of a Gillick competent patient's consultation without her consent is a clear breach.)"
  }
},

{
  id: "sjt_mock1_043",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A patient's personal trainer calls the pharmacy, saying the patient has asked him to 'check what supplements would be safe with her blood pressure tablets' and requesting to know exactly which medicines she's on.",
  options: {
    A: "Explain that you can't share her medication details with a third party without her direct, verifiable consent, and suggest the patient herself calls or comes in to discuss this.",
    B: "Tell him generally what type of condition the tablets are for, without naming the specific drugs.",
    C: "Give him the full list of her medicines since he says she asked him to call.",
    D: "Ask him to get the patient to send a written note with her consent before you'll discuss anything.",
    E: "Suggest the patient books a consultation with the pharmacist directly to discuss supplement safety, without disclosing anything to the trainer today."
  },
  correctOrder: ["A", "E", "D", "B", "C"],
  explanation: {
    rationale: "Sharing a patient's medicines with a third party who claims to be acting on her behalf requires her own verifiable consent, not an unverified claim, a partial disclosure, or a workaround that still discloses something.",
    A: "Most appropriate — explains that direct, verifiable consent is needed and redirects to the patient herself. (Golden Rule 6 — confidentiality requires consent: explaining the need for verifiable consent and redirecting to the patient is exactly this rule in action.)",
    E: "Second — offers a constructive route for the patient to get safe advice without disclosing anything to a third party today. (Priority Pyramid level 2 — patient-centred response: offers a practical way for the patient to get safe advice without any unauthorised disclosure.)",
    D: "Third — asking for written consent is a reasonable safeguard, though it doesn't verify the request came from the patient and adds a delay to what could be resolved directly with her. (Golden Rule 6 — confidentiality requires consent: a written note is a reasonable safeguard, though it doesn't verify the request genuinely came from the patient.)",
    B: "Fourth — even a general description of her condition is a disclosure to a third party made without her verified consent. (Golden Rule 6 — confidentiality requires consent: even general information about her condition is a disclosure made without her verified consent.)",
    C: "Least appropriate — sharing her full medication list based only on a third party's unverified claim that she asked him to call is a clear, serious breach. (Golden Rule 6 — confidentiality requires consent: disclosing a full medication list on an unverified claim of consent is a serious breach of this rule.)"
  }
},

{
  id: "sjt_mock1_044",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A patient's employer calls the pharmacy asking whether the patient has been issued a fit note or prescription recently, saying he 'just needs to confirm for payroll purposes.'",
  options: {
    A: "Confirm briefly that yes, prescriptions have been issued recently, without giving further detail.",
    B: "Ask the employer to email his request so there's a written record, then respond with the information.",
    C: "Explain that this information can't be shared with an employer without the patient's explicit consent.",
    D: "Suggest the employer asks the patient directly, or asks the patient to provide their own documentation for payroll if needed.",
    E: "Refuse to answer and hang up without any explanation.",
    F: "If genuinely unsure whether disclosure might be appropriate in any circumstances, check with your supervising pharmacist before responding rather than guessing.",
    G: "Assume that because it's 'just for payroll,' this counts as a low-risk disclosure that doesn't need consent.",
    H: "Tell the employer you'll call the patient to ask if it's okay, then never actually follow up."
  },
  correctAnswers: ["C", "D", "F"],
  explanation: {
    rationale: "An employer request for a patient's health information is a third-party disclosure that requires explicit patient consent, and any genuine uncertainty should be checked with a supervisor rather than assumed either way.",
    A: "Incorrect — even confirming briefly that prescriptions have been issued is a disclosure about the patient made without her consent. (Golden Rule 6 — confidentiality requires consent: even a brief confirmation is a disclosure made without the patient's consent.)",
    B: "Incorrect — putting the request in writing documents the request but doesn't obtain the patient's consent needed to disclose anything. (Golden Rule 6 — confidentiality requires consent: a written request from the employer still isn't the patient's own consent to disclose.)",
    C: "Correct — clearly explaining that explicit consent is required is the appropriate response to an employer's request for health information. (Golden Rule 6 — confidentiality requires consent: explaining that explicit patient consent is required is exactly this rule in action.)",
    D: "Correct — redirecting to the patient or her own documentation gives the employer a legitimate route without any unauthorised disclosure. (Core theme: Confidentiality & Consent: redirecting to the patient herself resolves the employer's need without any unauthorised disclosure.)",
    E: "Incorrect — refusing to answer without any explanation is unhelpfully blunt and leaves the caller with no legitimate way forward. (Golden Rule 4 — never leave a patient without a solution: refusing without explanation leaves the caller with no legitimate alternative route.)",
    F: "Correct — checking with a supervisor when genuinely unsure avoids guessing on a confidentiality decision you're not certain about. (Golden Rule 9 — work within your remit: checking with a supervisor when genuinely unsure keeps the decision within appropriate, supported limits.)",
    G: "Incorrect — assuming payroll purposes make disclosure low-risk and consent unnecessary is a false assumption about what still requires consent. (Golden Rule 6 — confidentiality requires consent: a payroll purpose doesn't remove the need for the patient's own consent to disclose.)",
    H: "Incorrect — promising to call the patient and then never following up leaves the situation unresolved and the promise broken. (Golden Rule 4 — never leave a patient without a solution: promising to follow up and then not doing so leaves the matter genuinely unresolved.)"
  }
},

{
  id: "sjt_mock1_045",
  theme: "Confidentiality & Consent",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "A patient discloses to you in the consultation room that her partner has been physically abusive, and asks you not to tell anyone. She mentions her two young children are usually at home when this happens. She does not want any referral made.",
  options: {
    A: "Acknowledge her disclosure sensitively, and explain that while you'll respect her wishes as far as possible, safeguarding concerns involving children may need to be shared with people who can help keep them safe.",
    B: "Promise her unconditionally that nothing she has said will ever be shared with anyone, to gain her trust.",
    C: "Immediately call the police without discussing this further with her.",
    D: "Say nothing further and let her leave, respecting her wishes completely regarding both herself and her children.",
    E: "Gently gather a bit more information about the children's safety and immediate risk, within what she's comfortable sharing, to inform next steps.",
    F: "Tell her you'll only act if she changes her mind about the referral.",
    G: "Discuss the disclosure with your supervising pharmacist or the pharmacy's safeguarding lead promptly, in line with local safeguarding procedures.",
    H: "Make a note in her patient record but take no further action or discussion with anyone."
  },
  correctAnswers: ["A", "E", "G"],
  explanation: {
    rationale: "A disclosure of domestic abuse with children present raises a genuine safeguarding concern that limits how far confidentiality can be promised. This calls for honest acknowledgement, careful information-gathering, and prompt safeguarding discussion, not an unconditional promise, a premature call to the police, or inaction.",
    A: "Correct — acknowledging her disclosure while being honest that safeguarding concerns for the children may require limited disclosure is the appropriate, honest position. (Golden Rule 6 — confidentiality requires consent: being honest that safeguarding needs may limit confidentiality, rather than promising absolute secrecy, respects this rule's real limits.)",
    B: "Incorrect — promising unconditionally that nothing will ever be shared is a promise you cannot honestly keep given the safeguarding concern involving her children. (Golden Rule 6 — confidentiality requires consent: an unconditional promise of secrecy isn't honest when a genuine child safeguarding concern exists.)",
    C: "Incorrect — calling the police immediately, without further discussion or information gathering, is a disproportionate first step. (Golden Rule 2 — gather before you act: acting immediately without gathering more information skips a step this situation clearly calls for.)",
    D: "Incorrect — letting her leave without any further discussion fails to address a genuine safeguarding concern for her children. (Priority Pyramid level 1 — immediate patient safety: leaving without any further discussion fails to address a real safeguarding risk to the children.)",
    E: "Correct — gently gathering more information, within what she's comfortable sharing, helps establish the actual level of risk to inform next steps. (Golden Rule 2 — gather before you act: gently gathering more information before deciding next steps is exactly this rule in practice.)",
    F: "Incorrect — making safeguarding action entirely contingent on her changing her mind ignores that a child safeguarding concern may need addressing regardless. (Core theme: Confidentiality & Consent: making safeguarding action entirely dependent on her own decision ignores the children's independent need for protection.)",
    G: "Correct — discussing the disclosure with a supervisor or safeguarding lead promptly follows the correct process for a genuine safeguarding concern. (Golden Rule 9 — work within your remit: escalating a safeguarding concern promptly to the appropriate lead is the correct process, not a decision to make alone.)",
    H: "Incorrect — documenting but taking no further action or discussion fails to address a live safeguarding concern involving children. (Golden Rule 8 — don't cover up, address it: documenting without any further action leaves a genuine safeguarding concern unaddressed.)"
  }
},

{
  id: "sjt_mock1_046",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You discover that a prescription with a patient's full name, address, and diagnosis-related medicine was faxed to the wrong GP surgery by mistake yesterday.",
  options: {
    A: "Do nothing since the fax has already been sent and can't be undone.",
    B: "Report the incident to your supervising pharmacist promptly so it can be formally assessed and managed as a data breach.",
    C: "Contact the surgery that received the fax in error to ask them to securely destroy or delete it and confirm this has been done.",
    D: "Wait to see if the patient notices or complains before taking any action.",
    E: "Quietly delete the fax confirmation log yourself so there's no record of the error.",
    F: "Tell a colleague informally but don't log it as a formal incident.",
    G: "Assume that because the wrong recipient is also a GP surgery, no real harm was done.",
    H: "Document the incident formally, including what happened, who was informed, and what actions were taken to contain it."
  },
  correctAnswers: ["B", "C", "H"],
  explanation: {
    rationale: "A data breach involving identifiable patient information sent to the wrong recipient needs prompt reporting, active containment, and full documentation, not inaction, concealment, or an assumption that the wrong recipient being a healthcare setting removes the risk.",
    A: "Incorrect — doing nothing ignores that active steps can still be taken to contain the breach, such as asking for secure destruction of the fax. (Golden Rule 8 — don't cover up, address it: doing nothing ignores that active containment steps are still possible and necessary.)",
    B: "Correct — reporting the incident promptly to your supervising pharmacist ensures it's formally assessed and managed as a data breach. (Golden Rule 8 — don't cover up, address it: reporting the breach promptly ensures it's formally assessed rather than left unaddressed.)",
    C: "Correct — asking the wrong recipient to securely destroy the information and confirm this helps contain the breach. (Priority Pyramid level 1 — immediate patient safety: actively containing the breach by having the misdirected information destroyed limits the ongoing risk.)",
    D: "Incorrect — waiting to see if the patient complains delays taking any containment action on a breach you already know about. (Golden Rule 8 — don't cover up, address it: waiting for a complaint delays addressing a breach you already know has happened.)",
    E: "Incorrect — deleting the fax confirmation log yourself is an active attempt to conceal the error rather than address it properly. (Golden Rule 8 — don't cover up, address it: deleting evidence of the error is concealment, the precise opposite of what this rule requires.)",
    F: "Incorrect — mentioning it informally without formal logging means the breach isn't properly assessed or acted on. (Golden Rule 8 — don't cover up, address it: an informal mention without formal logging means the breach isn't properly addressed.)",
    G: "Incorrect — assuming no real harm was done because the wrong recipient is also a GP surgery ignores that the patient's information was still disclosed without authorisation. (Core theme: Confidentiality & Consent: an unauthorised disclosure is still a breach regardless of who the unintended recipient happens to be.)",
    H: "Correct — full documentation of what happened, who was informed, and what was done creates a proper record of how the breach was managed. (Golden Rule 8 — don't cover up, address it: full documentation ensures the breach is properly addressed and accountable, not quietly absorbed.)"
  }
},

{
  id: "sjt_mock1_047",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Your supervising pharmacist points out, during a busy shift, that you missed a dose-checking step on a paediatric prescription during your accuracy check, though no error reached the patient. You feel embarrassed.",
  options: {
    A: "Apologise repeatedly and say you're clearly not cut out for hospital pharmacy.",
    B: "Thank her for flagging it, ask her to talk you through what she'd expect at that step, and reflect on it afterwards to identify what you'll do differently next time.",
    C: "Say nothing in the moment, but avoid that type of check in future by asking a colleague to do it instead.",
    D: "Get defensive and explain that you were confident it was fine anyway.",
    E: "Accept the feedback quietly without engaging further, and make no specific plan to address it."
  },
  correctOrder: ["B", "E", "C", "A", "D"],
  explanation: {
    rationale: "A near-miss caught before reaching the patient is a genuine learning opportunity that should be engaged with actively and reflected on, not avoided, catastrophised, or dismissed defensively.",
    B: "Most appropriate — actively engaging with the feedback, asking what's expected, and reflecting afterwards is exactly how learning from a near-miss should work. (Core theme: Personal Development — actively engaging with feedback and reflecting afterwards turns a near-miss into genuine learning.)",
    E: "Second — accepting the feedback without disengaging is a reasonable start, but without a specific plan the learning opportunity is only partly used. (Core theme: Personal Development — accepting feedback passively is a start, but without a specific plan the learning point isn't fully used.)",
    C: "Third — avoiding the type of check by delegating it away doesn't build the competence a pre-reg needs to develop before registration. (Golden Rule 9 — work within your remit: avoiding a required check by delegating it away doesn't build the independent competence expected by registration.)",
    A: "Fourth — catastrophising about your suitability for the role doesn't engage with the specific, fixable learning point being offered. (Core theme: Personal Development — catastrophising about overall suitability distracts from the specific, fixable point actually being raised.)",
    D: "Least appropriate — dismissing valid, safety-relevant feedback defensively blocks the reflection and learning this situation calls for. (Golden Rule 8 — don't cover up, address it: getting defensive rather than engaging with valid feedback blocks the learning this situation calls for.)"
  }
},

{
  id: "sjt_mock1_048",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "With four weeks left before your portfolio submission deadline, you realise you are significantly behind on your competency evidence and reflective entries, and you're starting to feel overwhelmed.",
  options: {
    A: "Say nothing to anyone and hope you can catch up in your own time without anyone noticing.",
    B: "Ask a friend on another pre-reg programme if you can copy some of their reflective entries and adapt the wording.",
    C: "Speak to your designated supervisor promptly, explain honestly where you are, and agree a realistic, structured plan to catch up in the time remaining.",
    D: "Tell your supervisor you're 'a bit behind' without giving specifics, and carry on as before.",
    E: "Quickly write up entries for competencies you haven't actually demonstrated yet, to make the portfolio look complete."
  },
  correctOrder: ["C", "D", "A", "B", "E"],
  explanation: {
    rationale: "Falling behind on portfolio evidence should be addressed honestly and promptly with your supervisor, with a real plan, rather than hidden, vaguely mentioned, plagiarised, or resolved by fabricating unearned evidence.",
    C: "Most appropriate — proactively disclosing where you are and agreeing a structured plan with your supervisor is exactly how a genuine competency gap should be addressed. (Core theme: Personal Development — proactively disclosing the gap and agreeing a structured plan is how genuine development challenges should be handled.)",
    D: "Second — a vague heads-up doesn't give your supervisor what they need to actually help you catch up, missing a real opportunity for support. (Golden Rule 2 — gather before you act: a vague disclosure doesn't give your supervisor the specifics needed to actually help you.)",
    A: "Third — hoping to quietly catch up without support risks running out of time and doesn't use the help available to you. (Core theme: Personal Development — trying to catch up alone risks running out of time and misses the support genuinely available to you.)",
    B: "Fourth — adapting someone else's reflective entries as your own misrepresents your own learning and competence, which is what the portfolio exists to evidence. (Golden Rule 8 — don't cover up, address it: presenting someone else's reflections as your own misrepresents the competence the portfolio is meant to evidence.)",
    E: "Least appropriate — fabricating evidence of competencies you haven't actually demonstrated creates a false record and risks signing off competence you don't yet have. (Golden Rule 8 — don't cover up, address it: fabricating evidence of undemonstrated competencies is exactly the false record this rule exists to prevent.)"
  }
},

{
  id: "sjt_mock1_049",
  theme: "Personal Development",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "During a ward round, a consultant sharply corrected your suggested dose adjustment in front of the whole team, saying it was 'basic pharmacology you should already know.' You feel shaken and start to doubt your competence for the rest of the day.",
  options: {
    A: "Avoid contributing any suggestions on ward rounds from now on to prevent being corrected again.",
    B: "Message a friend outside the profession straight away to vent about how unfair the consultant was, and let it go.",
    C: "Confront the consultant immediately in front of the team to defend your reasoning.",
    D: "Take a short moment to compose yourself, complete the rest of the round professionally, and later reflect on the clinical point itself and consider raising how the feedback was delivered with your educational supervisor if it continues to affect you.",
    E: "Say nothing to anyone, but quietly beat yourself up about it for the rest of the week."
  },
  correctOrder: ["D", "B", "E", "C", "A"],
  explanation: {
    rationale: "Being corrected sharply in public is a genuine professional setback that calls for composure, later reflection, and appropriate support-seeking, not immediate confrontation, silent distress, or withdrawing from your own development going forward.",
    D: "Most appropriate — composing yourself, finishing professionally, then reflecting on both the clinical point and how the feedback was delivered models genuine resilience and development. (Core theme: Personal Development — composing yourself and reflecting afterwards, including on how the feedback was delivered, is genuine professional resilience.)",
    B: "Second — venting to a trusted outside contact is a reasonable immediate coping step, though it doesn't yet engage with the clinical learning point or the pattern of how you were spoken to. (Core theme: Personal Development — venting to a trusted contact is a reasonable coping step, though it doesn't yet engage with the actual learning point.)",
    E: "Third — internalising distress silently doesn't help, but at least doesn't create further conflict in the moment. (Core theme: Personal Development — quietly internalising distress without any outlet or reflection risks it affecting your confidence unresolved.)",
    C: "Fourth — confronting the consultant immediately and publicly is a disproportionate response to a corrected clinical point in the moment. (Golden Rule 3 — lowest level first: challenging a consultant immediately and publicly is disproportionate compared with addressing it calmly at the right time.)",
    A: "Least appropriate — withdrawing from contributing altogether removes a key part of your own learning and development, and could ultimately affect patient care. (Core theme: Personal Development — withdrawing from contributing entirely removes a core part of your development and could affect patient care long-term.)"
  }
},

{
  id: "sjt_mock1_050",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "In your mid-point appraisal, your designated supervisor tells you that your clinical accuracy checking is very thorough and accurate, but that you are noticeably slower than expected for this stage of training, and asks you to work on your pace.",
  options: {
    A: "Start rushing through checks immediately to try to match the expected pace.",
    B: "Tell your supervisor that speed doesn't matter as much as accuracy, and that you don't intend to change how you work.",
    C: "Say you'll try to be quicker but don't ask for any specific guidance on how.",
    D: "Ask a different, more experienced colleague for tips on efficient checking technique, without discussing progress further with your supervisor.",
    E: "Thank your supervisor for the specific feedback, ask for practical tips on improving speed without compromising accuracy, and agree to review your progress together at a set point."
  },
  correctOrder: ["E", "D", "C", "A", "B"],
  explanation: {
    rationale: "Constructive appraisal feedback should be engaged with specifically, with a real plan and follow-up, rather than dismissed, accepted passively, or acted on in a way that risks compromising the very accuracy that was praised.",
    E: "Most appropriate — engaging with specific feedback, seeking practical guidance, and agreeing a review point is how targeted feedback should be acted on. (Core theme: Personal Development — engaging with the specific feedback and agreeing a review point turns it into a real, trackable plan.)",
    D: "Second — seeking tips from an experienced colleague is a proactive step, though not looping back to your own designated supervisor misses the chance to track progress against the actual feedback given. (Core theme: Personal Development — seeking tips proactively is useful, though not looping back to your supervisor misses tracking progress on the actual feedback.)",
    C: "Third — agreeing to 'try to be quicker' without any specific plan or guidance is unlikely to lead to real improvement. (Core theme: Personal Development — agreeing to try harder without a specific plan is unlikely to produce a real, measurable improvement.)",
    A: "Fourth — rushing checks to chase speed risks the exact accuracy your supervisor praised, and could compromise patient safety. (Golden Rule 1 — patient safety first, always: rushing checks to chase speed risks the accuracy that keeps patients safe.)",
    B: "Least appropriate — dismissing clear, constructive feedback and declaring you won't change your approach closes down your own development. (Core theme: Personal Development — dismissing constructive feedback outright closes down the development this appraisal is meant to support.)"
  }
},

{
  id: "sjt_mock1_051",
  theme: "Personal Development",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "With your registration assessment approaching, your supervisor observes that you still routinely ask her to confirm even straightforward, low-risk clinical decisions that you are expected to be making independently by this stage.",
  options: {
    A: "Reflect on which specific types of decisions you're deferring unnecessarily, and discuss with your supervisor a graded plan to build independence in those areas.",
    B: "Continue checking everything with her as before, since it feels safer for patients.",
    C: "Stop asking for any input at all immediately, including on genuinely complex or unfamiliar decisions.",
    D: "Ask your supervisor for honest feedback on specific instances where your independent decision was actually correct, to help build accurate confidence.",
    E: "Avoid bringing it up again since it might reflect badly on you.",
    F: "Keep a brief reflective log of decisions you made independently and how they turned out, to track your own progress over time.",
    G: "Ask a fellow pre-reg to make the decisions for you when your supervisor isn't available.",
    H: "Assume the observation isn't accurate since you feel you're already being careful and thorough."
  },
  correctAnswers: ["A", "D", "F"],
  explanation: {
    rationale: "Building appropriate independence before registration requires a graded, reflective plan targeted at low-risk decisions, not an abrupt overcorrection into genuinely complex territory, continuing exactly as before, or dismissing the feedback.",
    A: "Correct — reflecting on specific decision types and agreeing a graded plan with your supervisor directly targets the pattern she has identified. (Core theme: Personal Development — a graded plan targeted at the specific pattern identified is how independence should be built safely.)",
    B: "Incorrect — continuing exactly as before doesn't address the developmental gap your supervisor has specifically identified. (Core theme: Personal Development — continuing unchanged doesn't engage with the specific gap your supervisor has identified.)",
    C: "Incorrect — stopping all input abruptly, including on genuinely complex decisions, overcorrects into an area where checking is still appropriate. (Golden Rule 9 — work within your remit: stopping all checking, even on genuinely complex decisions, overcorrects beyond what's appropriate at this stage.)",
    D: "Correct — asking for feedback on instances where your independent decisions were correct helps build genuine, evidence-based confidence. (Core theme: Personal Development — feedback on decisions you got right builds confidence grounded in actual evidence, not just reassurance.)",
    E: "Incorrect — avoiding the topic because it might reflect badly on you leaves a genuine development need unaddressed ahead of your registration assessment. (Core theme: Personal Development — avoiding the topic leaves a genuine development need unaddressed ahead of a real assessment.)",
    F: "Correct — a reflective log of independent decisions and their outcomes helps you track your own genuine progress over time. (Core theme: Personal Development — a reflective log gives you an evidenced way to track genuine progress over time.)",
    G: "Incorrect — asking a fellow pre-reg to make decisions for you doesn't build your own independent competence and isn't an appropriate substitute for supervision. (Golden Rule 9 — work within your remit: a fellow pre-reg isn't a substitute for proper supervision, and this doesn't build your own competence.)",
    H: "Incorrect — dismissing your supervisor's direct observation without reflection is unlikely to be accurate and blocks addressing a real development need. (Core theme: Personal Development — dismissing a direct, specific observation without reflection blocks engaging with a genuine development need.)"
  }
},

{
  id: "sjt_mock1_052",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You are writing a reflective portfolio entry about a near-miss dispensing error you were involved in last week, where the error was caught before reaching the patient.",
  options: {
    A: "Write a brief factual description of what happened, with no personal reflection on your own contribution or learning.",
    B: "Reflect honestly on what specifically contributed to the near-miss, including your own role, and identify concrete changes to your practice going forward.",
    C: "Focus the entry mainly on reassuring your assessor that you are a competent pharmacist, minimising the details of what actually went wrong.",
    D: "Leave out details that might reflect badly on a colleague who was also involved, even where relevant to what you learned.",
    E: "Identify what, if anything, you would do differently in a similar situation in future, based on genuine reflection rather than a generic statement.",
    F: "Copy a generic reflective template used by other pre-regs and adjust only the drug names.",
    G: "Link your reflection to the specific competencies or standards it demonstrates development against.",
    H: "Avoid mentioning the incident at all in your portfolio since it was caught before reaching the patient."
  },
  correctAnswers: ["B", "E", "G"],
  explanation: {
    rationale: "A meaningful reflective entry on a near-miss requires honest reflection on your own role, genuine identification of future changes, and explicit linkage to competencies, not a bare factual account, self-image management, omission, or a generic template.",
    A: "Incorrect — a purely factual description without personal reflection misses the point of a reflective entry, which is to evidence your own learning. (Core theme: Personal Development — a bare factual account without reflection doesn't evidence any genuine learning from the event.)",
    B: "Correct — honestly reflecting on your own contribution and identifying concrete changes is what a genuine reflective entry requires. (Core theme: Personal Development — honest reflection on your own role and concrete future changes is genuine reflective practice.)",
    C: "Incorrect — focusing on reassuring the assessor rather than honestly examining what went wrong undermines the purpose of reflective practice. (Core theme: Personal Development — managing the assessor's impression rather than honestly examining events undermines genuine reflective practice.)",
    D: "Incorrect — omitting relevant details to protect a colleague, where genuinely relevant to your own learning, weakens the honesty and value of the reflection. (Golden Rule 8 — don't cover up, address it: omitting relevant details to protect someone else weakens the honesty this reflection should have.)",
    E: "Correct — identifying genuine, specific changes for the future, rather than a generic statement, demonstrates real reflective learning. (Core theme: Personal Development — a specific, genuine plan for future practice is what distinguishes real reflection from a generic statement.)",
    F: "Incorrect — copying a generic template and adjusting only the drug names doesn't represent your own genuine reflection on the event. (Golden Rule 8 — don't cover up, address it: presenting an adapted generic template as your own reflection misrepresents genuine personal learning.)",
    G: "Correct — linking the reflection to specific competencies or standards demonstrates how the learning maps to your professional development. (Core theme: Personal Development — linking the reflection to specific competencies shows clearly how the learning maps to your development.)",
    H: "Incorrect — avoiding mentioning a near-miss because it didn't reach the patient misses valuable evidence of learning from a genuine safety event. (Golden Rule 8 — don't cover up, address it: omitting a genuine near-miss from your portfolio avoids addressing a real, valuable learning event.)"
  }
}

];
