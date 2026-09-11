// ===== BATCH 6: Communication top-up (weakness-focused, 77% recorded score) =====
// 6 RANKING (sjt_144-sjt_149) + 4 MULTI_SELECT (sjt_150-sjt_153) = 10 questions
// Appends to SJT_QUESTIONS, declared in questions.js (must load first).

SJT_QUESTIONS.push(

{
  id: "sjt_144",
  theme: "Communication",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mr Ahmed has just been counselled on his new apixaban for atrial fibrillation, covering bleeding risk, the missed-dose rule, and NSAID avoidance. He nods and says: 'OK, sounds fine.'",
  options: {
    A: "Ask him to explain in his own words what he would do if he missed a dose and what warning symptoms should bring him back urgently.",
    B: "Repeat the entire counselling word-for-word a second time before he leaves.",
    C: "Ask him 'Do you understand everything I've told you?' and accept his nod as confirmation that he does.",
    D: "Ask if he has any questions, and if he says no, let him leave.",
    E: "Give him a written apixaban alert card and the patient information leaflet and tell him to read it at home if he has questions."
  },
  correctOrder: ["A", "E", "B", "D", "C"],
  explanation: {
    rationale: "Confirming understanding of anticoagulant counselling requires an active, open method such as teach-back; closed questions and passive nods are not reliable evidence of comprehension.",
    A: "Most appropriate — an open, explain-back question actively tests his understanding of the most safety-critical points. (Golden Rule 7 — check understanding actively: asking him to explain the missed-dose rule and warning signs in his own words is exactly this rule in action.)",
    E: "Second — a written alert card and leaflet are a valuable safety net for a high-risk medicine, though they don't confirm he has understood today. (Priority Pyramid level 2 — patient-centred response: gives him something to fall back on, though it doesn't verify today's understanding.)",
    B: "Third — repeating the counselling word-for-word is well-intentioned but doesn't actively test what he has retained, and risks losing his attention. (Core theme: Communication — repeating information passively doesn't confirm what he has actually taken in.)",
    D: "Fourth — inviting questions sounds supportive but relies on him knowing what he doesn't know; many patients say 'no' even when they haven't understood. (Golden Rule 7 — check understanding actively: an open invitation for questions is not the same as actively testing his understanding.)",
    C: "Least appropriate — asking a closed 'do you understand?' question and accepting a nod as proof is the precise trap this rule warns against for a high-risk anticoagulant. (Golden Rule 7 — check understanding actively: a closed question and a nod are not reliable evidence of understanding, especially for a bleeding-risk medicine.)"
  }
},

{
  id: "sjt_145",
  theme: "Communication",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A ward nurse phones the pharmacy, clearly frustrated, and says loudly: 'This discharge prescription you sent up is wrong again — you're holding up this patient's discharge and it's not the first time!' You have checked and believe the prescription is correct as written.",
  options: {
    A: "End the call and ask your supervising pharmacist to call her back instead.",
    B: "Acknowledge that the delay is frustrating for her and the patient, then calmly explain your understanding of the prescription and offer to go through it with her.",
    C: "Tell her she is mistaken and explain exactly why the prescription is correct as written.",
    D: "Apologise unreservedly for the error and say you will fix it immediately, without checking the prescription first.",
    E: "Ask her to calm down before you will continue the conversation."
  },
  correctOrder: ["B", "C", "A", "D", "E"],
  explanation: {
    rationale: "When a colleague is angry, acknowledging their concern before defending your position is essential to de-escalate and preserve the working relationship, while still ensuring the underlying issue is correctly resolved.",
    B: "Most appropriate — acknowledges her frustration first, then calmly explains your understanding and offers to resolve it together. (Golden Rule 5 — acknowledge before you defend: validating her frustration before explaining is exactly this rule in action.)",
    C: "Second — the explanation itself is calm and factual, but jumping straight to defending the prescription without first acknowledging her frustration risks the conversation escalating further. (Golden Rule 5 — acknowledge before you defend: explaining without acknowledging her frustration first skips a step this rule requires.)",
    A: "Third — handing the call straight to your supervisor may resolve it eventually, but bypasses your own chance to clarify the prescription first. (Priority Pyramid level 3 — resolve at the lowest level: escalating immediately skips the chance to resolve it yourself.)",
    D: "Fourth — apologising unreservedly and promising to fix an error you haven't yet confirmed exists risks admitting fault that isn't yours and could lead to an unnecessary and potentially unsafe change. (Golden Rule 5 — acknowledge before you defend: over-apologising for a fault not yet established is a trap this rule guards against, not the acknowledgement it calls for.)",
    E: "Least appropriate — telling an already upset colleague to calm down is dismissive and confrontational, and is likely to escalate the conflict rather than resolve it. (Golden Rule 5 — acknowledge before you defend: responding to frustration with a demand to calm down does the opposite of acknowledging her concern.)"
  }
},

{
  id: "sjt_146",
  theme: "Communication",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mrs Kowalski arrives at the pharmacy in tears and visibly shaking. She has just been told over the phone by her GP surgery that her routine blood test shows her kidney function has 'dropped significantly', that she must stop her ibuprofen, and that she needs to see a doctor urgently. She doesn't fully understand what this means and is very frightened.",
  options: {
    A: "Tell her not to worry, it's probably nothing serious, and hand her a leaflet on kidney health.",
    B: "Explain the pharmacology of NSAID-induced nephrotoxicity in detail so she fully understands the mechanism.",
    C: "Take her to a private area, speak calmly, check what she has already been told, and explain in plain terms what stopping the ibuprofen means and what happens next.",
    D: "Advise her to sit down in the waiting area and that a pharmacist will be with her when free.",
    E: "Tell her this sounds serious and she should go to A&E immediately."
  },
  correctOrder: ["C", "B", "D", "E", "A"],
  explanation: {
    rationale: "A frightened patient needs calm, private, plain-language communication that addresses both her emotional state and the practical next steps, without minimising her concern or overwhelming her with technical detail.",
    C: "Most appropriate — takes her somewhere private, speaks calmly, checks her existing understanding, and explains the next steps in plain terms. (Golden Rule 7 — check understanding actively: checking what she has already been told before explaining ensures she leaves with a correct picture, not just more words.)",
    B: "Second — accurate and thorough, but a detailed pharmacology explanation is not what a frightened patient needs in this moment and may increase her distress rather than reassure her. (Core theme: Communication — accurate detail delivered without adapting to her emotional state misses what this patient actually needs right now.)",
    D: "Third — leaving a visibly distressed patient alone in a public waiting area fails to address her immediate emotional state, even if a pharmacist eventually attends. (Priority Pyramid level 2 — patient-centred response: leaving her alone and distressed doesn't meet what she needs right now.)",
    E: "Fourth — advising immediate A&E attendance without first establishing more about her situation is a premature and potentially alarming escalation. (Golden Rule 2 — gather before you act: directing her to A&E before gathering more information risks an unnecessary and frightening overreaction.)",
    A: "Least appropriate — false reassurance that directly contradicts what her GP has told her could delay her seeking the urgent follow-up she has been advised to have. (Priority Pyramid level 1 — immediate patient safety: minimising a GP's urgent safety-netting advice could delay care she genuinely needs.)"
  }
},

{
  id: "sjt_147",
  theme: "Communication",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You are counselling Mr Barlow, newly diagnosed with rheumatoid arthritis, on starting methotrexate 7.5mg once weekly plus folic acid on the other six days. Partway through, he says 'once a week, got it' and starts to walk away before you've covered the folic acid timing or the warning signs of toxicity.",
  options: {
    A: "Call him back and quickly mention the folic acid days in passing as he leaves.",
    B: "Let him go since he has understood the key point about weekly dosing.",
    C: "Post him a leaflet covering the missed information rather than calling him back.",
    D: "Call him back, explain that there is more important safety information to cover, and complete the full counselling including folic acid timing and toxicity warning signs before confirming his understanding of all of it.",
    E: "Note in his record that counselling was incomplete and plan to cover the rest at his next visit."
  },
  correctOrder: ["D", "A", "C", "E", "B"],
  explanation: {
    rationale: "Methotrexate is a high-risk medicine where incomplete counselling — particularly around weekly (not daily) dosing, folic acid timing, and toxicity warning signs — has caused patient deaths. Counselling must be completed, not partially delivered.",
    D: "Most appropriate — stops him leaving with incomplete safety information and ensures the full counselling, including toxicity warning signs, is delivered and understood. (Golden Rule 1 — patient safety first, always: methotrexate has caused fatal dosing errors, so completing the safety counselling before he leaves is non-negotiable.)",
    A: "Second — calling him back is the right instinct, but rushing the remaining information as he leaves risks it not being properly absorbed. (Priority Pyramid level 2 — patient-centred response: calling him back is right, but rushing the remaining safety points undermines the point of doing so.)",
    C: "Third — a leaflet eventually delivers the missing information but introduces a dangerous delay for a drug where errors can occur within days. (Core theme: Communication — a posted leaflet is too slow a safety net for a medicine where errors can cause harm within days.)",
    E: "Fourth — deferring safety-critical information to a future visit leaves him unprotected during the period he is most at risk of a dosing error. (Priority Pyramid level 1 — immediate patient safety: deferring toxicity warning signs to a later visit leaves him unprotected right when the risk is highest.)",
    B: "Least appropriate — letting him leave without the folic acid timing and toxicity warning signs is an incomplete counselling of a medicine with a well-documented history of fatal errors. (Golden Rule 1 — patient safety first, always: letting him leave without the toxicity warning signs directly breaches this rule for a drug with a fatal error history.)"
  }
},

{
  id: "sjt_148",
  theme: "Communication",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "A pre-reg on a hospital ward needs to tell Mrs Ojo, who is medically fit and expecting to go home today, that the pharmacy cannot supply her usual brand of insulin pen due to a national shortage, and that getting an alternative approved and her trained on it will delay her discharge until tomorrow.",
  options: {
    A: "Tell her the discharge is delayed but do not explain why, to avoid a longer conversation.",
    B: "Tell her simply that there's a shortage and she'll have to wait until tomorrow.",
    C: "Ask the nurse in charge to tell her, since the delay is a pharmacy supply issue.",
    D: "Delay telling her until the ward round tomorrow, hoping stock arrives overnight.",
    E: "Sit with her, explain the shortage clearly and honestly, acknowledge the disappointment of a delayed discharge, and outline exactly what will happen today to get her home as soon as possible."
  },
  correctOrder: ["E", "B", "A", "C", "D"],
  explanation: {
    rationale: "Delivering unwelcome news honestly, promptly, and with a clear plan preserves trust and allows the patient to plan around the delay; avoidance, omission, or delegating your own team's issue elsewhere all undermine that trust.",
    E: "Most appropriate — honest, empathetic, and gives her a concrete plan, addressing both the news and her likely disappointment. (Golden Rule 5 — acknowledge before you defend: acknowledging how disappointing the delay is before moving to the practical plan is exactly this approach.)",
    B: "Second — honest and prompt, but delivered without acknowledging her disappointment or explaining what happens next, which a patient facing a delayed discharge needs. (Priority Pyramid level 2 — patient-centred response: honest and timely, but misses what she actually needs — reassurance and a plan.)",
    A: "Third — tells her the fact of the delay but withholding the reason leaves her confused and unable to ask informed questions, and risks appearing evasive. (Core theme: Communication — withholding the reason for a decision that affects her directly leaves her without the information she needs to plan.)",
    C: "Fourth — passing a pharmacy-caused delay to the nursing team to explain avoids your own responsibility to communicate an issue from your own service. (Golden Rule 9 — work within your remit: the delay originates in pharmacy's supply chain, so it isn't appropriate to hand the difficult conversation to another team.)",
    D: "Least appropriate — delaying disclosure overnight in the hope that stock arrives deprives her of the time and information she needs to plan, and is a form of avoidance rather than communication. (Golden Rule 8 — don't cover up, address it: hoping the problem resolves itself overnight instead of telling her is avoidance, not communication.)"
  }
},

{
  id: "sjt_149",
  theme: "Communication",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "Dr Whitfield, a consultant, has prescribed high-dose trimethoprim for a patient who is also established on methotrexate — a combination known to significantly increase methotrexate toxicity risk. You page the prescriber, but she is in clinic and a junior colleague tells you she's 'too busy to discuss it now, just dispense it.' The prescription is due within the hour for the patient to take home.",
  options: {
    A: "Withhold the trimethoprim, document your concern, and leave a message for the consultant to call you back when free, without contacting anyone else in the meantime.",
    B: "Contact the consultant directly (or via her team) to explain specifically why this combination is high-risk, propose a safer alternative, and ask her to confirm or amend the prescription before it is dispensed.",
    C: "Dispense the prescription as instructed by the junior colleague since the consultant is unavailable and has effectively authorised it via her colleague.",
    D: "Dispense the prescription but attach a note to the patient's discharge letter flagging the interaction for the GP to review after discharge.",
    E: "Refuse to dispense and tell the patient there's a problem with their prescription that the consultant needs to sort out before they can go home."
  },
  correctOrder: ["B", "A", "E", "D", "C"],
  explanation: {
    rationale: "A significant drug interaction with methotrexate toxicity risk must not be dispensed without prescriber review. The most appropriate response resolves this directly and specifically with the prescribing team while keeping the patient safe, rather than dispensing on an informal authorisation, withholding passively, or leaving the problem for someone else to solve later.",
    B: "Most appropriate — escalates specifically and proportionately to the prescribing team with a clear clinical rationale and a proposed solution, resolving the safety issue before dispensing. (Priority Pyramid level 5 — escalate proportionately: contacting the right person with a specific concern and a proposed alternative is proportionate escalation done well.)",
    A: "Second — correctly withholds the interacting combination and documents the concern, but doesn't proactively pursue an urgent route to the prescriber despite the patient being due to leave within the hour. (Golden Rule 2 — gather before you act: correctly avoids dispensing on incomplete authorisation, though a more urgent situation calls for more active follow-up than a message alone.)",
    E: "Third — correctly declines to dispense an unsafe combination, but making the patient responsible for resolving a clinical disagreement between professionals is not an appropriate way to communicate the issue. (Core theme: Communication — the patient shouldn't be left to relay a clinical safety concern between you and the prescriber.)",
    D: "Fourth — dispensing a combination with a significant, well-recognised toxicity risk and deferring the review to the GP after discharge does not prevent the immediate risk the patient is being sent home with. (Priority Pyramid level 1 — immediate patient safety: a note for later review doesn't remove the toxicity risk she would be exposed to from today.)",
    C: "Least appropriate — a junior colleague saying the consultant is 'too busy' is not a valid clinical authorisation, and dispensing a high-risk interacting combination on that basis is a serious patient safety breach. (Golden Rule 1 — patient safety first, always: dispensing on an informal, unconfirmed instruction rather than genuine prescriber review directly breaches this rule.)"
  }
},

{
  id: "sjt_150",
  theme: "Communication",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "Mr Higgins, 58, has just been given a new prescription for warfarin following a DVT. He tells you he 'never really got on with reading' and looks uncomfortable when you offer him the written anticoagulant alert card and dosing diary. You suspect low health literacy rather than a language barrier.",
  options: {
    A: "Ask him directly, in front of other waiting patients, whether he can read, so you know how to proceed.",
    B: "Use plain, jargon-free spoken language and simple visual aids (such as a dosing chart with symbols) rather than relying on written materials alone.",
    C: "Hand him the standard written leaflet and alert card and tell him it's important he reads them carefully.",
    D: "Use the teach-back method, asking him to explain or show back how he will take his warfarin and what to do about unusual bruising or bleeding.",
    E: "Assume he won't remember anything and arrange for his family to manage his medicines for him instead, without asking him.",
    F: "Arrange a follow-up call or appointment to reinforce the counselling and check his understanding once he's had time to take it in.",
    G: "Speak more loudly and slowly, as this is likely a hearing rather than a literacy difficulty.",
    H: "Note in his records that he 'declined' the written information and move on without adapting your approach."
  },
  correctAnswers: ["B", "D", "F"],
  explanation: {
    rationale: "Low health literacy requires adapting your communication method — plain language, visual aids, teach-back, and reinforcement — rather than relying on written materials, misidentifying the problem, or removing the patient's own involvement in his care.",
    A: "Incorrect — asking about his reading ability within earshot of other patients is embarrassing and breaches his dignity; this should be explored sensitively and privately if needed at all. (Core theme: Communication — a sensitive personal disclosure deserves privacy, not a question asked in front of a waiting room.)",
    B: "Correct — plain spoken language and visual aids adapt to his disclosed difficulty with reading, rather than defaulting to text. (Core theme: Communication — adapting the format itself, not just the volume of information, is what a literacy barrier actually calls for.)",
    C: "Incorrect — handing him standard written materials and telling him to read them carefully ignores the difficulty he has just disclosed. (Core theme: Communication — relying on the exact format he told you he struggles with fails to adapt to his stated need.)",
    D: "Correct — teach-back actively confirms his understanding of the safety-critical points regardless of his reading ability. (Golden Rule 7 — check understanding actively: teach-back verifies real understanding without depending on his literacy at all.)",
    E: "Incorrect — arranging for family to take over his medicines without discussing it with him removes his autonomy over his own care unnecessarily. (Core theme: Communication — assuming incapacity from a literacy difficulty and sidelining him without discussion is not a communication adaptation, it's a removal of his role.)",
    F: "Correct — reinforcing the counselling at a follow-up point helps consolidate understanding that may not stick after a single verbal session. (Priority Pyramid level 2 — patient-centred response: building in reinforcement matches what someone with a literacy barrier is likely to need to retain the information.)",
    G: "Incorrect — a literacy difficulty is not a hearing difficulty; speaking louder and slower doesn't address the actual barrier he described. (Core theme: Communication — misidentifying the barrier means the adaptation doesn't actually help him.)",
    H: "Incorrect — recording that he 'declined' information mischaracterises a disclosed literacy difficulty as a refusal, and fails to adapt your approach at all. (Golden Rule 7 — check understanding actively: mislabelling a literacy barrier as a decline means his understanding is never actually checked.)"
  }
},

{
  id: "sjt_151",
  theme: "Communication",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "A senior pharmacist you are working under says, on her way out to an urgent meeting: 'Sort out the Bay 4 patient's meds before the ward round — you know what needs doing.' You do not actually know the specific plan for this patient, and she has already left the ward.",
  options: {
    A: "Contact or message the senior pharmacist briefly to ask her to clarify exactly what needs doing for the Bay 4 patient, if she is reachable.",
    B: "Do nothing until the ward round, since the instruction was too vague to act on safely.",
    C: "Guess based on what you assume she probably meant and complete the task without checking further.",
    D: "Ask a ward nurse who was not involved in the medicines review to guess what the pharmacist likely meant.",
    E: "Review the patient's notes, drug chart, and recent entries yourself to establish what most likely needs actioning.",
    F: "Complete every possible task you can think of for the patient's medicines, whether needed or not, to make sure nothing was missed.",
    G: "If you cannot clarify the instruction in time, tell the ward round team clearly that the task is outstanding and why, rather than presenting incomplete or guessed work as done.",
    H: "Wait for the senior pharmacist to return from her meeting, however long that takes, before doing anything else."
  },
  correctAnswers: ["A", "E", "G"],
  explanation: {
    rationale: "A vague instruction from a colleague should prompt active clarification and information-gathering, not guesswork, inaction, or over-completion — and if it genuinely cannot be resolved in time, this should be communicated honestly rather than concealed.",
    A: "Correct — going back directly to the person who gave the instruction is the fastest and most reliable way to resolve genuine ambiguity. (Golden Rule 2 — gather before you act: clarifying directly with the source of the instruction is the most reliable way to gather what's actually needed.)",
    B: "Incorrect — doing nothing at all risks the task remaining undone by the ward round with no attempt made to resolve the ambiguity. (Priority Pyramid level 3 — resolve at the lowest level: doing nothing skips any attempt to resolve this yourself before the deadline arrives.)",
    C: "Incorrect — acting on an assumption rather than verified information risks completing the wrong task on a patient's medicines. (Golden Rule 2 — gather before you act: guessing and acting without checking is precisely what this rule warns against.)",
    D: "Incorrect — asking someone who wasn't involved in the medicines review to guess just relocates the guesswork rather than resolving it. (Golden Rule 2 — gather before you act: asking someone else to guess doesn't gather any more reliable information than guessing yourself.)",
    E: "Correct — reviewing the notes and drug chart yourself is a legitimate and often necessary way to establish the clinical picture when the instruction-giver isn't immediately reachable. (Golden Rule 2 — gather before you act: checking the notes and chart yourself gathers the missing information rather than guessing at it.)",
    F: "Incorrect — completing every conceivable task rather than the one actually needed wastes time, may involve unnecessary changes to the patient's medicines, and isn't a substitute for clarifying the real instruction. (Core theme: Communication — over-completing tasks doesn't address the actual ambiguity in what she asked for.)",
    G: "Correct — if the task genuinely cannot be clarified or completed in time, saying so clearly is honest and keeps the wider team safe, rather than letting incomplete or guessed work pass as done. (Golden Rule 8 — don't cover up, address it: flagging an outstanding task honestly is the opposite of covering it up as if it were resolved.)",
    H: "Incorrect — waiting indefinitely for her to return risks missing the ward round deadline entirely when other routes to clarify or gather information were available. (Priority Pyramid level 3 — resolve at the lowest level: waiting indefinitely ignores the other ways this could have been resolved sooner.)"
  }
},

{
  id: "sjt_152",
  theme: "Communication",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "You are discharging Mrs Fenwick, who has had several medicine changes during her admission, including a new anticoagulant and a stopped long-term steroid requiring a tapering plan. Her community pharmacy and GP need accurate information, and Mrs Fenwick herself needs to understand the changes before she leaves.",
  options: {
    A: "Give Mrs Fenwick a verbal explanation of all her medicine changes only, relying on her to pass the details on to her GP and community pharmacist herself.",
    B: "Send only the written discharge summary and assume Mrs Fenwick will read and understand it herself without any verbal discussion.",
    C: "Complete a clear, accurate written discharge summary detailing all medicine changes, including the steroid taper schedule, for the GP and community pharmacy.",
    D: "Skip the written discharge summary since you have already explained everything to Mrs Fenwick verbally.",
    E: "Write the discharge summary but leave out the steroid taper schedule since it was a verbal instruction from the consultant and not formally prescribed.",
    F: "Give Mrs Fenwick a verbal explanation of the key changes, using teach-back to confirm her understanding, in addition to the written summary.",
    G: "Delay the discharge summary until the following day when you have more time to complete it fully and accurately.",
    H: "Telephone the GP practice or community pharmacy directly to flag the anticoagulant and the steroid taper as time-critical changes, in addition to the written summary."
  },
  correctAnswers: ["C", "F", "H"],
  explanation: {
    rationale: "Complex discharge medicine changes need both an accurate written record for professional handover and a verbal explanation with confirmed understanding for the patient — plus proactive direct contact for anything time-critical. Neither channel alone is sufficient, and omissions or delays put the handover at risk.",
    A: "Incorrect — relying on the patient to relay complex changes, including a steroid taper, to her GP and pharmacist herself risks inaccurate or incomplete information reaching them. (Core theme: Communication — asking her to relay clinical detail accurately to two other professionals is not a reliable handover method.)",
    B: "Incorrect — sending only a written summary without any verbal discussion misses the opportunity to confirm Mrs Fenwick's own understanding of her changes before she leaves. (Golden Rule 7 — check understanding actively: a written document alone was never going to confirm what she personally understood.)",
    C: "Correct — an accurate written discharge summary is the primary record the GP and community pharmacy will rely on for ongoing prescribing and monitoring. (Core theme: Communication — a complete written record is what her GP and community pharmacist will actually act on after discharge.)",
    D: "Incorrect — skipping the written discharge summary leaves her GP and community pharmacy with no accurate record of her medicine changes at all. (Core theme: Communication — a verbal conversation with the patient doesn't reach the professionals who need the written record.)",
    E: "Incorrect — omitting the steroid taper schedule from the written summary because it wasn't formally prescribed leaves a safety-critical instruction undocumented for those continuing her care. (Golden Rule 1 — patient safety first, always: leaving a taper schedule undocumented risks an abrupt steroid stop or incorrect continuation after discharge.)",
    F: "Correct — verbal explanation with teach-back ensures Mrs Fenwick herself understands the changes, which a written summary sent to other professionals does not achieve on its own. (Golden Rule 7 — check understanding actively: teach-back confirms she has actually understood her own changes, not just that they were mentioned.)",
    G: "Incorrect — delaying a discharge summary containing a new anticoagulant and a steroid taper risks her community providers being uninformed before her next doses are due. (Priority Pyramid level 1 — immediate patient safety: delaying time-critical information risks doses being given or missed without the receiving team knowing what's changed.)",
    H: "Correct — a direct call flags the most time-critical changes immediately, rather than relying on the written summary being read and actioned before her next doses are due. (Priority Pyramid level 5 — escalate proportionately: a direct call for genuinely time-critical changes is a proportionate extra step, not an overreaction.)"
  }
},

{
  id: "sjt_153",
  theme: "Communication",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A patient returns to the pharmacy annoyed, saying the pharmacy 'gave her the wrong advice' last week about taking her new antibiotic with food, and that she's had stomach problems since. You check the record: the counselling she received was correct and consistent with the label, and her stomach symptoms are a known, common side effect of the antibiotic itself, not related to the advice given.",
  options: {
    A: "Immediately apologise and admit the pharmacy got the advice wrong, to keep her happy, even though the records show otherwise.",
    B: "Apologise sincerely for the unpleasant experience she has had with her stomach, without admitting to an error that the records don't support.",
    C: "Tell her she must be mistaken and that pharmacy staff would never give incorrect advice.",
    D: "Ask her to describe exactly what advice she recalls being given, to understand where the miscommunication may have occurred.",
    E: "Offer to switch her antibiotic to a different one immediately, without first assessing whether her symptoms need any change to treatment.",
    F: "Refuse to discuss it further since the records show the correct advice was given.",
    G: "Explain, calmly and without being defensive, what the original advice was and how it aligns with the label and the medicine's known side effects.",
    H: "Write in her records that she is a difficult patient making unfounded complaints."
  },
  correctAnswers: ["B", "D", "G"],
  explanation: {
    rationale: "When a patient is upset about advice the records show was correct, the appropriate response acknowledges her distress without admitting to a fault that didn't occur, explains calmly, and clarifies what she actually recalls — rather than over-apologising, being defensive, or dismissing her concern.",
    A: "Incorrect — apologising for and admitting an error that the records show did not happen is inaccurate, could trigger an unnecessary investigation, and doesn't actually address her stomach symptoms. (Golden Rule 5 — acknowledge before you defend: admitting a fault that isn't supported by the evidence is the over-apology trap this rule warns against, not genuine acknowledgement.)",
    B: "Correct — acknowledging her distress is appropriate and compassionate, while not admitting to an error the records don't support avoids the over-apology trap. (Golden Rule 5 — acknowledge before you defend: acknowledging her distress without accepting an unfounded fault is exactly the balance this rule calls for.)",
    C: "Incorrect — telling her she 'must be mistaken' is dismissive and defensive, and does nothing to address her ongoing stomach symptoms. (Golden Rule 5 — acknowledge before you defend: leading with a flat denial instead of acknowledging her concern is the opposite of what this rule asks for.)",
    D: "Correct — asking her to describe what she recalls helps identify whether a genuine miscommunication occurred and shows you are taking her concern seriously. (Golden Rule 2 — gather before you act: understanding exactly what she recalls being told gathers the facts before concluding anything either way.)",
    E: "Incorrect — switching her antibiotic immediately without assessing whether her symptoms actually need a treatment change is a premature action based on incomplete information. (Golden Rule 2 — gather before you act: changing treatment before assessing the symptoms properly skips the information-gathering this rule requires.)",
    F: "Incorrect — refusing to discuss it further leaves her concern and her stomach symptoms unaddressed, even if the original advice was correct. (Golden Rule 4 — never leave a patient without a solution: refusing to engage further leaves her with neither an explanation nor a plan for her symptoms.)",
    G: "Correct — explaining the original advice calmly and non-defensively, tied to the label and known side effects, addresses her concern with facts rather than conflict. (Golden Rule 5 — acknowledge before you defend: explaining calmly after acknowledging her distress, rather than leading with defensiveness, is this rule done correctly.)",
    H: "Incorrect — labelling her complaint as unfounded and her as a 'difficult patient' in the records is unprofessional, could bias her future care, and does nothing to resolve today's concern. (Core theme: Communication — a judgmental record entry damages the relationship instead of resolving the concern in front of you.)"
  }
}

);
