// ===== BATCH 4: Patient-Centred Care expansion (weakness-focused + stretch) =====
// 13 RANKING (sjt_106-sjt_118) + 9 MULTI_SELECT (sjt_119-sjt_127) = 22 questions
// Appends to SJT_QUESTIONS, declared in questions.js (must load first).

SJT_QUESTIONS.push(

{
  id: "sjt_106",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mr Whitfield, 58, is collecting his third repeat of atorvastatin 20mg, started after a routine cholesterol check. He mentions he's 'not really been bothering' with it because he feels completely well and doesn't see the point of a tablet for something he can't feel.",
  options: {
    A: "Tell him that statins are proven to reduce cardiovascular risk and he must continue taking it.",
    B: "Explore what he understands about cholesterol and cardiovascular risk, explain in plain terms why treatment matters even without symptoms, and check how he feels about continuing.",
    C: "Note his comment in his record and continue with the transaction without further discussion.",
    D: "Give him a leaflet about cholesterol and statins to read at home.",
    E: "Ask the dispensing technician to remind him next time he collects his repeat."
  },
  correctOrder: ["B", "D", "A", "E", "C"],
  explanation: {
    rationale: "Non-adherence driven by a genuine gap in understanding — not believing an asymptomatic condition needs treatment — needs to be explored and explained, not lectured at, deflected, or silently logged.",
    B: "Most appropriate — finds out what he actually understands, closes the gap in plain language, and checks his view. (Priority Pyramid level 2 — patient-centred response: meets what he actually needs, which is understanding, not instruction.)",
    D: "Second — gives useful written information but doesn't check his specific misunderstanding today. (Golden Rule 7 — check understanding actively: written material alone doesn't confirm anything has actually landed.)",
    A: "Third — states a true fact but as an instruction, without exploring his belief, which is unlikely to change his behaviour. (Priority Pyramid level 2 — patient-centred response: directive rather than centred on what he actually needs.)",
    E: "Fourth — delegates a reminder rather than addressing the underlying belief today. (Golden Rule 9 — work within your remit: passing the issue along doesn't resolve it at the level it was raised.)",
    C: "Least appropriate — documents but takes no action at all on a disclosed reason for non-adherence. (Priority Pyramid level 2 — patient-centred response: doing nothing at all fails the most basic expectation of this level.)"
  }
},

{
  id: "sjt_107",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mr Bailey, 84, quietly asks for incontinence pads at a busy counter with several other customers standing close by. He is visibly embarrassed and speaking in a whisper.",
  options: {
    A: "Lower your own voice immediately and discuss quietly at the counter without relocating him.",
    B: "Suggest he comes back at a quieter time of day so you can help him properly.",
    C: "Serve him as any other customer, keeping the interaction efficient and matter-of-fact without extra fuss.",
    D: "Quietly invite him to the consultation room or a quieter end of the counter, keep your voice low, and help him choose what he needs discreetly.",
    E: "Call across the shop to a colleague to check whether you have his size in stock."
  },
  correctOrder: ["D", "A", "C", "B", "E"],
  explanation: {
    rationale: "An embarrassed patient asking for a sensitive item needs his dignity actively protected — moving the conversation somewhere quieter is a small action with a real impact on how safe he feels asking for help again.",
    D: "Most appropriate — actively removes him from public exposure and keeps the discussion discreet throughout. (Priority Pyramid level 2 — patient-centred response: actively protects his dignity rather than just not making it worse.)",
    A: "Second — reduces exposure by lowering your own voice, though doesn't remove the public setting. (Priority Pyramid level 2 — patient-centred response: a reasonable reduction in exposure, just not a complete one.)",
    C: "Third — completes the transaction competently but adds no extra discretion for a visibly embarrassed patient. (Core theme: Patient-Centred Care — efficient service alone doesn't respond to the dignity concern he's showing.)",
    B: "Fourth — delays a need he has today, and being sent away can feel like being turned away. (Golden Rule 4 — never leave a patient without a solution: delaying today's need isn't a solution to what he's asked for.)",
    E: "Least appropriate — broadcasts his sensitive request across the shop, the opposite of what the situation calls for. (Core theme: Patient-Centred Care — announcing a sensitive purchase publicly directly undermines his dignity.)"
  }
},

{
  id: "sjt_108",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mrs Nowak, a Polish-speaking patient with limited English, collects a new prescription for a complex antibiotic course. She nods along to your counselling, but her answers to your check-back questions don't match what you've explained, suggesting she hasn't understood.",
  options: {
    A: "Access the pharmacy's telephone interpreting service, counsel her fully in her own language, and confirm her understanding using teach-back.",
    B: "Ask a relative or friend with her to translate the key safety points informally.",
    C: "Use simple English, gestures, and the printed leaflet, checking her understanding as best you can.",
    D: "Continue as you are, hand over the medicine, and hope she manages with the printed leaflet.",
    E: "Ask a colleague who speaks a little Polish, though not a trained interpreter, to relay the key instructions."
  },
  correctOrder: ["A", "E", "B", "C", "D"],
  explanation: {
    rationale: "Nodding along without matching answers is a clear sign of a real language barrier for a safety-critical antibiotic course — this needs proper interpretation, not a workaround that only looks like communication.",
    A: "Most appropriate — a trained interpreter plus teach-back is the accurate, reliable way to confirm real understanding. (Golden Rule 7 — check understanding actively: teach-back through a proper interpreter genuinely confirms comprehension.)",
    E: "Second — an informal but direct attempt at her own language, though accuracy for medical detail isn't guaranteed. (Golden Rule 7 — check understanding actively: a genuine attempt at direct communication, just without a trained interpreter's accuracy.)",
    B: "Third — a family member can help, but relying on them for clinical detail carries accuracy and privacy risks. (Core theme: Patient-Centred Care — a well-meant option that still leaves accuracy and privacy open to question.)",
    C: "Fourth — gestures and a leaflet don't reliably convey complex antibiotic instructions across a real language barrier. (Golden Rule 7 — check understanding actively: simplification alone can't substitute for genuine two-way understanding.)",
    D: "Least appropriate — proceeding despite clear evidence she hasn't understood a safety-critical course is unsafe. (Priority Pyramid level 1 — immediate patient safety: sending her away without any real understanding risks incorrect use of the antibiotic.)"
  }
},

{
  id: "sjt_109",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mr Osei is profoundly deaf and lip-reads. He arrives alone to collect a new prescription for a controlled drug that requires detailed counselling. The pharmacy is busy and noisy.",
  options: {
    A: "Speak more loudly and slowly at the counter so he can hear you.",
    B: "Hand him the medicine and the standard printed leaflet without further interaction, since talking won't help.",
    C: "Take him to a quieter area, face him directly so he can lip-read, and write down the key safety points, checking his understanding in writing.",
    D: "Ask him to bring someone with him next time who can help him understand instructions.",
    E: "Write brief instructions on paper for him at the counter before he leaves."
  },
  correctOrder: ["C", "E", "D", "A", "B"],
  explanation: {
    rationale: "A profound hearing loss and lip-reading need a visual, unhurried environment for a controlled drug counselling — a busy, noisy counter is the worst place to attempt it, and speaking louder does not help.",
    C: "Most appropriate — a quiet, face-to-face, written approach gives him the best chance of genuinely understanding a controlled drug's instructions today. (Golden Rule 7 — check understanding actively: a written, face-to-face check is the accessible route to real comprehension here.)",
    E: "Second — a genuine attempt at written communication, though rushed and less private than a proper consultation. (Golden Rule 7 — check understanding actively: still gets key information across in writing, just less thoroughly.)",
    D: "Third — a reasonable suggestion for next time, but does not meet today's need for a controlled drug. (Priority Pyramid level 2 — patient-centred response: forward-looking rather than solving what he needs right now.)",
    A: "Fourth — speaking louder does nothing for a profoundly deaf patient and shows a misunderstanding of the accommodation needed. (Core theme: Patient-Centred Care — this response doesn't actually match his accessibility need at all.)",
    B: "Least appropriate — no attempt at communication at all for a controlled drug requiring detailed counselling is unsafe. (Priority Pyramid level 1 — immediate patient safety: handing over a controlled drug with zero communication risks unsafe use.)"
  }
},

{
  id: "sjt_110",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mrs Ferreira has been stable on a particular brand of levetiracetam for her epilepsy for years. Her new prescription has been dispensed as a different generic brand. She is visibly anxious, saying she's heard that switching brands for epilepsy medicines can trigger seizures.",
  options: {
    A: "Reassure her the active ingredient is identical so there's nothing to worry about, and hand her the medicine.",
    B: "Tell her that if she doesn't trust the medicine she can simply not take it until she speaks to her GP.",
    C: "Explain that MHRA guidance recommends consistent supply of the same brand for anti-epileptic drugs, and offer to source her usual brand or discuss with the prescriber.",
    D: "Give her the dispensed medicine as is, since substitution is legally permitted for this drug.",
    E: "Acknowledge her concern as valid, explain the MHRA category-based guidance on anti-epileptic brand consistency, and actively try to source her usual brand or contact the prescriber before she leaves."
  },
  correctOrder: ["E", "C", "D", "A", "B"],
  explanation: {
    rationale: "Her concern reflects genuine, recognised guidance on anti-epileptic drug brand consistency — the correct response validates it and actively resolves the supply issue, not just explains it.",
    E: "Most appropriate — acknowledges her concern as clinically valid and takes active steps to resolve the supply today. (Priority Pyramid level 2 — patient-centred response: fully addresses both her understanding and today's actual problem.)",
    C: "Second — gives the correct clinical explanation and offers to help, just slightly less actively than the top answer. (Priority Pyramid level 4 — gather information first: gives her accurate grounds before deciding what to do next.)",
    D: "Third — technically permitted, but hands over the medicine without engaging with a recognised, valid safety concern. (Golden Rule 2 — gather before you act: dispenses without first exploring a concern that has real clinical grounding.)",
    A: "Fourth — the reassurance given is factually misleading, since anti-epileptic brand consistency genuinely matters. (Core theme: Patient-Centred Care — incorrect reassurance about a genuine risk is worse than simply not addressing it.)",
    B: "Least appropriate — leaves her without her medicine and without a plan, over a concern that could have been resolved today. (Golden Rule 4 — never leave a patient without a solution: leaves her stuck with neither her medicine nor a plan.)"
  }
},

{
  id: "sjt_111",
  theme: "Patient-Centred Care",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "A mother brings her 8-year-old son in for his first asthma inhaler counselling. The boy is old enough to understand and wants to ask questions himself, but his mother keeps answering for him and tells him to 'just listen and behave.'",
  options: {
    A: "Direct all counselling to the mother since she is responsible for administering the medicine at home.",
    B: "Involve the boy directly and age-appropriately — ask him to hold the inhaler and try the technique, answer his questions himself — while also making sure his mother has the full clinical detail she needs.",
    C: "Tell the mother that children should not be included in medical discussions and address her directly for the whole consultation.",
    D: "Ask the mother if it's alright for you to speak directly to her son during the demonstration.",
    E: "Let the boy hold the inhaler while you demonstrate, but explain everything to the mother only."
  },
  correctOrder: ["B", "D", "E", "A", "C"],
  explanation: {
    rationale: "An 8-year-old who wants to participate in his own asthma care should be included as far as he's able, while still making sure the parent who administers the medicine has everything she needs — this is a genuine discrimination between two reasonable-looking, family-respecting options.",
    B: "Most appropriate — includes him directly as the person who will use the inhaler, without losing his mother's clinical understanding. (Priority Pyramid level 2 — patient-centred response: centres the child as the patient while still meeting his mother's needs.)",
    D: "Second — respectfully checks with the mother first, though this adds a small delay to including him. (Core theme: Patient-Centred Care — a respectful step, just less direct than involving him straight away.)",
    E: "Third — some hands-on involvement for the boy, but explaining everything to the mother only still sidelines his understanding. (Priority Pyramid level 2 — patient-centred response: partial inclusion that still leaves his own understanding unchecked.)",
    A: "Fourth — treats the child as entirely passive despite being old enough and willing to participate in his own care. (Core theme: Patient-Centred Care — bypasses a patient who is old enough and wants to take part.)",
    C: "Least appropriate — actively dismisses the child's wish to participate and states this as a blanket rule, which is neither accurate nor respectful. (Core theme: Patient-Centred Care — explicitly excluding him is the most dismissive response of the five.)"
  }
},

{
  id: "sjt_112",
  theme: "Patient-Centred Care",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "Mrs Talbot, 86, in a residential home, tells you during a medication review that she wants to stop her statin because she has 'had enough tablets' and would rather enjoy her remaining years without worrying about long-term prevention, though she has no current symptoms from it.",
  options: {
    A: "Tell her she cannot make this decision without her GP's involvement and refuse to discuss it further.",
    B: "Agree to stop the statin immediately since she is elderly and it is her choice.",
    C: "Explain the statin is important for preventing another cardiovascular event and encourage her strongly to continue.",
    D: "Explore what is driving her request, discuss the realistic risks and benefits of stopping a preventative statin at her age and stage of life, and agree to raise a formal deprescribing review with her GP based on her wishes.",
    E: "Note her comment but take no action, assuming she will forget about it by her next review."
  },
  correctOrder: ["D", "C", "A", "B", "E"],
  explanation: {
    rationale: "This is a genuine close call between respecting an elderly patient's autonomy and not acting unsafely on a preventative medicine outside proper review — the best answer explores and refers rather than picking a side unilaterally.",
    D: "Most appropriate — explores her reasoning, gives balanced information, and channels her wish into a proper, safe deprescribing review. (Priority Pyramid level 2 — patient-centred response: takes her wishes seriously while still resolving this safely through the right route.)",
    C: "Second — clinically engaged and informative, though directive rather than centred on her own priorities at this stage of life. (Core theme: Patient-Centred Care — informative but paternalistic, missing what actually matters to her.)",
    A: "Third — correctly recognises GP input is needed, but shutting down the conversation entirely is unhelpful. (Golden Rule 7 — check understanding actively: refusing to discuss forfeits the chance to understand what she actually wants.)",
    B: "Fourth — respects her wish but stops a preventative medicine unilaterally without any clinical review, which is an unsafe unsupervised change. (Golden Rule 9 — work within your remit: stopping a prescribed preventative medicine isn't a decision to make alone.)",
    E: "Least appropriate — a disclosed wish about her own treatment is left completely unactioned and undocumented for follow-up. (Priority Pyramid level 2 — patient-centred response: total inaction fails even the basic expectation of this level.)"
  }
},

{
  id: "sjt_113",
  theme: "Patient-Centred Care",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "Mr Yusuf has terminal pancreatic cancer with a prognosis of weeks, under a palliative care team. His daughter asks why he is still being given his cholesterol and bone-protection tablets alongside his pain relief, saying 'surely none of that matters now — can we just stop everything except what keeps him comfortable?'",
  options: {
    A: "Acknowledge her question, review his medication list against palliative care deprescribing principles with the palliative care team or prescriber, and support stopping medicines that no longer serve his goals of care while keeping symptom-control medicines.",
    B: "Tell her medication changes are not something you can discuss and she should ask the GP everything.",
    C: "Agree immediately to stop all non-symptom-control medicines yourself without checking with the prescribing team.",
    D: "Explain that all prescribed medicines must be continued exactly as written regardless of his prognosis, as changing them is not your decision.",
    E: "Suggest she raises it at his next scheduled GP appointment in a few weeks."
  },
  correctOrder: ["A", "C", "B", "E", "D"],
  explanation: {
    rationale: "In a palliative context, rigidly continuing preventative medicines that no longer serve the patient's goals is itself poor patient-centred care — the right answer engages properly with the deprescribing question through the right team, rather than either refusing to engage or acting alone.",
    A: "Most appropriate — takes the question seriously and resolves it properly through the palliative team, keeping what actually helps him. (Priority Pyramid level 2 — patient-centred response: aligns his medicines with his actual goals of care, done through the right process.)",
    C: "Second — well-intentioned and responsive to the family's concern, but stopping multiple medicines unilaterally bypasses the prescribing team. (Golden Rule 9 — work within your remit: good instinct, wrong route — this isn't a decision to make alone.)",
    B: "Third — unhelpful in the moment, but at least doesn't take any unsafe action. (Core theme: Patient-Centred Care — deflecting entirely leaves a reasonable question completely unaddressed.)",
    E: "Fourth — given a prognosis of weeks, deferring to an appointment 'in a few weeks' risks the conversation never happening in time. (Priority Pyramid level 1 — immediate patient safety: the delay itself may outlast the time he realistically has.)",
    D: "Least appropriate — rigidly insisting on unchanged prescribing regardless of a terminal prognosis ignores the point of palliative, goals-based care entirely. (Core theme: Patient-Centred Care — the most rigid, least patient-centred response of the five.)"
  }
},

{
  id: "sjt_114",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mr Rahman, a practising Muslim, is prescribed a new anticoagulant and expresses concern after reading online that some formulations contain gelatine capsules derived from pork, which he cannot take for religious reasons.",
  options: {
    A: "Tell him that medicines are exempt from religious dietary rules and he should just take what's prescribed.",
    B: "Suggest he takes it anyway just this once until you can check, since missing a dose of anticoagulant could be dangerous.",
    C: "Acknowledge his concern, check the actual formulation and excipients with the manufacturer or a reference source, and discuss porcine-free alternatives with the prescriber if his current one does contain gelatine.",
    D: "Advise him to stop the anticoagulant himself until he finds a version he's comfortable with.",
    E: "Give him a leaflet about the medicine's ingredients and let him decide for himself without further discussion."
  },
  correctOrder: ["C", "E", "B", "D", "A"],
  explanation: {
    rationale: "A religiously-informed medicine preference deserves a genuine, practical answer — checking the actual formulation and finding an alternative if needed — rather than being dismissed, overridden, or left entirely for the patient to resolve alone.",
    C: "Most appropriate — takes his concern seriously, gets the actual facts, and actively looks for a solution that respects his belief and his treatment need. (Priority Pyramid level 4 — gather information first: establishes the real facts before deciding anything, then acts on them.)",
    E: "Second — gives him information to help himself, though doesn't actively resolve the uncertainty or explore alternatives with him. (Priority Pyramid level 2 — patient-centred response: some support given, but hands the whole task back to him.)",
    B: "Third — clinically well-intentioned around anticoagulation risk, but asks him to compromise his belief before the facts are even checked. (Golden Rule 2 — gather before you act: asks him to act before establishing whether his concern is even correct.)",
    D: "Fourth — respects his belief but leaves him to stop a prescribed anticoagulant unsupervised, which carries real clinical risk. (Priority Pyramid level 1 — immediate patient safety: unsupervised anticoagulant cessation is a genuine safety risk.)",
    A: "Least appropriate — dismisses a genuine, deeply held religious concern outright and offers no practical help at all. (Core theme: Patient-Centred Care — dismissing his belief is the least patient-centred response available here.)"
  }
},

{
  id: "sjt_115",
  theme: "Patient-Centred Care",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "Ms Ahern, an adult with a mild learning disability who usually attends with a support worker, comes in alone for once to collect her regular prescription. She has a fresh bruise on her forearm and seems subdued. When you gently ask how she is, she says quietly, 'I'm fine, don't tell anyone I said anything,' then goes quiet.",
  options: {
    A: "Reassure her you won't tell anyone anything and continue with the dispensing as normal, respecting what she's asked.",
    B: "Directly ask her whether someone has hurt her, in front of other waiting customers, so you can act quickly.",
    C: "Say nothing further, dispense her medicine, and make no record of what you noticed, since she asked you not to tell anyone.",
    D: "Call her support worker immediately without telling her, to check on her welfare.",
    E: "Gently continue the conversation in a private space, explain that you may need to share safeguarding concerns even without her full agreement if you believe she may be at risk, and document what you've observed while considering the appropriate safeguarding route."
  },
  correctOrder: ["E", "D", "B", "A", "C"],
  explanation: {
    rationale: "This is a genuinely difficult, multi-issue scenario where patient-centred care, confidentiality and safeguarding pull in different directions — none of the five options is comfortable, but honesty about the limits of confidentiality while keeping her informed and involved is the most defensible.",
    E: "Most appropriate — keeps her involved and informed, is honest about the limits of confidentiality, and ensures the concern is properly recorded and considered. (Golden Rule 6 — confidentiality requires consent, but safeguarding concerns may need to override it — done transparently, not behind her back.)",
    D: "Second — takes a protective step, but bypassing her own voice entirely removes her from a decision about her own situation, and risks involving the wrong person if the support worker is implicated. (Core theme: Patient-Centred Care — well-intentioned, but sidelines the patient's own voice in her own safeguarding situation.)",
    B: "Third — attempts to address the concern directly, but doing so publicly breaches her dignity and privacy and could increase her risk. (Priority Pyramid level 2 — patient-centred response: the public setting works directly against what she needs right now.)",
    A: "Fourth — sounds respectful of her wishes, but an unqualified promise of total confidentiality is one this situation may not allow you to keep, and no protective action follows. (Core theme: Patient-Centred Care — an absolute promise here risks leaving a possible safeguarding concern with no follow-through at all.)",
    C: "Least appropriate — complete inaction and no record of a genuine safeguarding indicator leaves her with no safety net whatsoever. (Golden Rule 4 — never leave a patient without a solution: doing and recording nothing is the least defensible response of the five.)"
  }
},

{
  id: "sjt_116",
  theme: "Patient-Centred Care",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "It is Friday afternoon, the pharmacy is at its busiest with a long queue, and you are solely responsible for the MUR clinic today. Mrs Baptiste arrives for her booked medication review and says she has several important changes to discuss and doesn't feel rushed to leave, while the queue keeps growing and your supervising pharmacist is dealing with an urgent dispensing query.",
  options: {
    A: "Ask Mrs Baptiste if she can come back another day when it is quieter, so you can give her proper time.",
    B: "Take her into the consultation room as booked, give her your full attention for the review, and ask a colleague to manage the queue or flag any urgent items to you.",
    C: "Conduct a shortened, rushed version of the review to get through it quickly, covering only the most obvious points.",
    D: "Cancel her booked review altogether without discussion, to focus on the queue instead.",
    E: "Tell her you'll need to fit her review in between serving other customers at the counter."
  },
  correctOrder: ["B", "A", "C", "E", "D"],
  explanation: {
    rationale: "A busy shift doesn't remove the duty to give a booked review genuine attention — the best answer protects the appointment by delegating the queue, rather than compromising her review's quality or privacy instead.",
    B: "Most appropriate — protects both: her review gets full attention, and the queue is covered by delegating rather than by cutting corners on her care. (Priority Pyramid level 3 — resolve at the lowest level: solves the conflict by redistributing the workload, not by shortchanging the patient.)",
    A: "Second — a fair, honestly-communicated option that preserves the quality of her eventual review, even though it delays care she came prepared for today. (Core theme: Patient-Centred Care — an honest offer that protects quality, at the cost of delay.)",
    C: "Third — attempts to deliver the review but a rushed, partial version risks missing the 'several important changes' she came in for. (Priority Pyramid level 2 — patient-centred response: some care given, but not enough for what she's actually brought to discuss.)",
    E: "Fourth — mixes a confidential medication review with counter service, undermining both privacy and quality. (Core theme: Patient-Centred Care — a booked review deserves better than being squeezed between other transactions.)",
    D: "Least appropriate — cancels a booked appointment outright with no discussion or alternative offered at all. (Golden Rule 4 — never leave a patient without a solution: cancelling without discussion leaves her with nothing.)"
  }
},

{
  id: "sjt_117",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mrs Kowalczyk, on warfarin for atrial fibrillation, mentions she has started taking a high-strength St John's Wort supplement recommended by a friend for her low mood, alongside her usual medication.",
  options: {
    A: "Tell her herbal remedies are natural and generally safe so there's no need to worry.",
    B: "Advise her to stop the St John's Wort immediately without further discussion, since it's not prescribed.",
    C: "Suggest she just monitors how she feels and mentions it at her next INR check in a few weeks.",
    D: "Explain that St John's Wort has a clinically significant interaction with warfarin that can reduce its effect and increase clot risk, recommend she stops it, and arrange an earlier INR check while discussing safer options for her low mood with the GP.",
    E: "Say nothing about the supplement since it's her choice what she takes and it's not something you prescribed."
  },
  correctOrder: ["D", "B", "C", "A", "E"],
  explanation: {
    rationale: "St John's Wort is a well-recognised, clinically significant interacting agent with warfarin — this needs to be identified, explained, and actively followed up, not left to chance or dismissed as 'natural and safe.'",
    D: "Most appropriate — identifies the specific safety risk, explains it clearly, and puts a concrete monitoring and support plan in place. (Priority Pyramid level 1 — immediate patient safety: directly addresses a known, significant interaction risk with a real plan.)",
    B: "Second — correctly advises stopping the supplement, though misses the chance to arrange monitoring or address her underlying low mood. (Golden Rule 2 — gather before you act: correct core advice, but doesn't follow through on the wider picture.)",
    C: "Third — waiting weeks for a routine INR check is too slow given a known significant interaction is already in play. (Priority Pyramid level 1 — immediate patient safety: the delay itself creates real risk of an unstable INR going unnoticed.)",
    A: "Fourth — actively incorrect reassurance about a supplement's safety is more harmful than simply staying quiet, since it may encourage continued use. (Core theme: Patient-Centred Care — wrong reassurance about a real risk is worse than no comment at all.)",
    E: "Least appropriate — says nothing at all about a supplement interacting significantly with a high-risk medicine, missing a clear safety-critical opportunity to intervene. (Golden Rule 1 — patient safety first, always: staying silent on a known dangerous interaction is the least defensible option.)"
  }
},

{
  id: "sjt_118",
  theme: "Patient-Centred Care",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "Mr Delacroix, 79, has mild cognitive impairment noted in his records but usually manages his own type 1 diabetes independently. Today he asks you to give him three months' insulin supply at once 'to save coming in,' but seems more muddled than usual and struggles to recall his current doses when you ask him to talk you through them.",
  options: {
    A: "Give him the full three months' supply as requested, since he has always managed his own diabetes independently before.",
    B: "Refuse to supply anything today and tell him to come back with a family member.",
    C: "Gently explore his current understanding of his regimen, supply a shorter interval in the meantime, and with his agreement involve his GP or diabetes team to review whether his ability to self-manage safely has changed.",
    D: "Supply the full three months but write a note in his record flagging that he seemed confused today.",
    E: "Contact his family directly, without his knowledge or consent, to discuss the situation before deciding what to supply today."
  },
  correctOrder: ["C", "B", "E", "D", "A"],
  explanation: {
    rationale: "A patient with known mild cognitive impairment who can no longer recall his own insulin regimen is showing a possible genuine change in his ability to self-manage a high-risk medicine — every option here has a real drawback, which is what makes this a genuinely hard, defensible-both-ways situation.",
    C: "Most appropriate — responds to what's actually changed today, keeps him supplied safely in the meantime, and involves the right clinical review with his agreement. (Priority Pyramid level 2 — patient-centred response: addresses today's safety concern while still centring his own involvement in the plan.)",
    B: "Second — safety-conscious in refusing an unsafe three-month supply, but leaves him with no insulin at all today, which is its own real risk. (Golden Rule 4 — never leave a patient without a solution: correctly cautious, but solves nothing for him today.)",
    E: "Third — safety-motivated, but bypassing his consent to contact family is a real confidentiality breach, and still doesn't resolve today's supply. (Golden Rule 6 — confidentiality requires consent: acts on his behalf without asking him first.)",
    D: "Fourth — documents the concern, which is good practice, but still hands over an unsafe three-month supply to a patient showing signs of being unable to manage it. (Golden Rule 1 — patient safety first, always: the documentation doesn't undo the unsafe action taken alongside it.)",
    A: "Least appropriate — supplies a large amount of a high-risk medicine based on past independence, ignoring clear signs of confusion in front of you today. (Priority Pyramid level 1 — immediate patient safety: disregards a live safety signal in favour of an outdated assumption.)"
  }
},

{
  id: "sjt_119",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "Miss Doherty, 24, comes to the pharmacy in visible distress, saying she took her first dose of a new SSRI yesterday and has since convinced herself she's 'poisoning her body' after reading forum posts online. She is shaking and says she hasn't slept.",
  options: {
    A: "Take her to a private area and listen to her concerns without judgement before responding.",
    B: "Tell her online forums are unreliable and she shouldn't be looking at them.",
    C: "Advise her to stop the SSRI immediately since she's clearly having a bad reaction.",
    D: "Explore specifically what she has read and which symptoms are worrying her, so you can address her actual concerns accurately.",
    E: "Reassure her that everyone feels like this on antidepressants and it's nothing to worry about.",
    F: "Give her accurate, balanced information about expected early SSRI effects versus signs that would need urgent review, and safety-net appropriately.",
    G: "Suggest she speaks to a friend or family member about it instead, since it's not a pharmacy matter.",
    H: "Document her distress but let her leave without any further discussion, as she hasn't asked for specific help."
  },
  correctAnswers: ["A", "D", "F"],
  explanation: {
    rationale: "Acute health anxiety about a new medicine needs to be met with private, non-judgemental listening, specific exploration of what's actually worrying her, and accurate safety-netted information — not blanket reassurance, dismissal, or an unsupported clinical decision.",
    A: "Correct — private, non-judgemental listening is the essential first step for a distressed patient. (Priority Pyramid level 2 — patient-centred response: listening first is what she needs before any information will land.)",
    B: "Incorrect — criticising her source doesn't address her actual fear or give her anything accurate to hold onto. (Core theme: Patient-Centred Care — dismissing where her worry came from doesn't resolve the worry itself.)",
    C: "Incorrect — advising her to stop a newly started antidepressant is a clinical decision outside a pre-reg's competence, made on incomplete information. (Golden Rule 9 — work within your remit: stopping a psychiatric medicine isn't a call to make alone, especially this early.)",
    D: "Correct — finding out specifically what she's read and what's worrying her lets you respond to her real concern, not a general one. (Golden Rule 7 — check understanding actively: you can't correct a misunderstanding you haven't identified.)",
    E: "Incorrect — a blanket, generic reassurance sounds kind but doesn't engage with her specific fear or check whether her symptoms need review. (Core theme: Patient-Centred Care — this is the 'sounds caring' trap: warm in tone, but it resolves nothing.)",
    F: "Correct — accurate, balanced information plus safety-netting gives her something genuinely useful and covers any real safety signal. (Priority Pyramid level 4 — gather information first: grounds your advice in fact rather than generic reassurance.)",
    G: "Incorrect — a distressed patient raising a medicines concern in the pharmacy is exactly a pharmacy matter, not something to redirect elsewhere. (Golden Rule 9 — work within your remit: this concern sits well within a pharmacist's role, not outside it.)",
    H: "Incorrect — documenting distress without any response or support leaves her exactly where she started. (Golden Rule 4 — never leave a patient without a solution: noting it down isn't the same as helping her.)"
  }
},

{
  id: "sjt_120",
  theme: "Patient-Centred Care",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "Mr Osborne, 68, newly diagnosed with type 2 diabetes, has capacity and firmly declines to start insulin despite his GP's recommendation after oral medicines have failed, saying 'I've seen what it did to my brother, I'm not doing it.'",
  options: {
    A: "Tell him that without insulin his health will rapidly deteriorate and he has no real choice.",
    B: "Ask what specifically concerns him about insulin, based on what happened to his brother.",
    C: "Arrange for insulin to be started anyway via the diabetes team, since it's clinically necessary.",
    D: "Agree that insulin is unnecessary to avoid upsetting him further.",
    E: "Provide accurate, balanced information about modern insulin regimens and how they differ from his brother's experience, correcting any misunderstandings.",
    F: "End the conversation and document that he is non-compliant.",
    G: "Discuss what alternative options and closer monitoring might look like in the meantime, while keeping the door open for him to reconsider.",
    H: "Contact his brother to find out exactly what happened, without Mr Osborne's consent."
  },
  correctAnswers: ["B", "E", "G"],
  explanation: {
    rationale: "A capacitous adult's treatment decision must be respected once he is properly informed — the right response explores his specific fear, corrects it with accurate information, and finds a workable, safety-netted plan rather than overriding or abandoning him.",
    A: "Incorrect — overstating his lack of choice pressures rather than informs a capacitous adult. (Priority Pyramid level 2 — patient-centred response: coercive framing doesn't respect his right to decide.)",
    B: "Correct — understanding his specific fear, rooted in his brother's experience, is the starting point for a genuinely useful conversation. (Priority Pyramid level 2 — patient-centred response: you can't address a fear you haven't actually explored.)",
    C: "Incorrect — starting insulin despite his clear refusal overrides a capacitous adult's own decision about his treatment. (Core theme: Patient-Centred Care — this bypasses his autonomy entirely.)",
    D: "Incorrect — agreeing just to avoid conflict isn't genuine support, and leaves his diabetes undertreated based on a misunderstanding. (Core theme: Patient-Centred Care — this avoids the conversation rather than actually helping him.)",
    E: "Correct — balanced, accurate information that directly addresses what happened to his brother helps him make a properly informed decision. (Golden Rule 7 — check understanding actively: corrects the specific misunderstanding behind his fear.)",
    F: "Incorrect — labelling him 'non-compliant' and disengaging fails to explore a legitimate, explainable fear. (Priority Pyramid level 2 — patient-centred response: this shuts down rather than resolves the situation.)",
    G: "Correct — finding a safe interim plan respects his decision today while keeping his ongoing care and safety in view. (Priority Pyramid level 3 — resolve at the lowest level: works within his decision rather than around it.)",
    H: "Incorrect — contacting his brother without Mr Osborne's consent is a confidentiality breach and isn't necessary to help him. (Golden Rule 6 — confidentiality requires consent: his brother's information isn't yours to seek out without permission.)"
  }
},

{
  id: "sjt_121",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "Mrs Petrova, using a high-dose inhaled corticosteroid for her asthma, admits she has been taking it every other day instead of twice daily as prescribed because she keeps getting a sore, white-coated mouth and finds it unpleasant.",
  options: {
    A: "Tell her she must use it exactly as prescribed regardless of the side effect.",
    B: "Advise her to simply stop the inhaler until the soreness settles.",
    C: "Confirm the cause is likely oropharyngeal candidiasis from the steroid and explain simple measures — rinsing her mouth and using a spacer — that can prevent it.",
    D: "Check her inhaler technique, since poor technique increases oral deposition and the risk of thrush.",
    E: "Reduce her dose yourself without discussing it with the prescriber, since she's struggling with the current one.",
    F: "Suggest she just pushes through the discomfort since asthma control matters more.",
    G: "Switch her to a different device without checking what's actually causing the problem first.",
    H: "Explain that under-dosing risks poor asthma control, and agree a plan that addresses the side effect so she can take it as prescribed."
  },
  correctAnswers: ["C", "D", "H"],
  explanation: {
    rationale: "Deliberate under-dosing driven by a genuine, treatable side effect needs the root cause identified and fixed, so she can actually take her preventer as prescribed, rather than being instructed, dismissed, or having her dose changed informally.",
    A: "Incorrect — repeating the instruction without addressing why she's not following it changes nothing. (Priority Pyramid level 2 — patient-centred response: fails to meet what's actually driving her behaviour.)",
    B: "Incorrect — stopping a preventer inhaler entirely risks a significant loss of asthma control for a manageable side effect. (Golden Rule 1 — patient safety first, always: removes protective treatment over a fixable problem.)",
    C: "Correct — identifying oral thrush as the cause and offering practical prevention gives her a real solution to the actual problem. (Priority Pyramid level 4 — gather information first: names the specific, treatable cause of her side effect.)",
    D: "Correct — checking technique addresses a common, fixable contributor to oral steroid side effects. (Priority Pyramid level 4 — gather information first: technique is often the root cause behind exactly this complaint.)",
    E: "Incorrect — adjusting a prescribed dose without the prescriber is outside a pre-reg's authority, regardless of good intent. (Golden Rule 9 — work within your remit: dose changes for a prescription-only medicine need the prescriber.)",
    F: "Incorrect — telling her to endure a treatable side effect is dismissive and doesn't solve her actual adherence barrier. (Core theme: Patient-Centred Care — this ignores a genuinely fixable problem.)",
    G: "Incorrect — switching devices before identifying the cause risks solving the wrong problem. (Priority Pyramid level 4 — gather information first: acting before understanding the cause risks an unnecessary change.)",
    H: "Correct — connects the safety risk of under-dosing to a concrete plan that lets her take it as prescribed. (Golden Rule 1 — patient safety first, always: closes the loop between the risk and a workable solution.)"
  }
},

{
  id: "sjt_122",
  theme: "Patient-Centred Care",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "Mr Hendricks, 81, mentally capacitous, tells you he wants to stop several of his regular tablets because he 'just wants some peace.' His daughter, who has come in with him, insists he keeps taking everything exactly as prescribed and answers for him when you try to ask him questions directly.",
  options: {
    A: "Direct your questions to Mr Hendricks himself and give him the chance to answer in his own words.",
    B: "Follow the daughter's instructions since she clearly has his best interests at heart.",
    C: "Tell the daughter she isn't allowed to be present for the discussion at all.",
    D: "Stop the medicines he mentions immediately, since it is ultimately his decision.",
    E: "Side with neither of them and end the consultation without a plan.",
    F: "Acknowledge the daughter's concern while making clear that, as he has capacity, the decision about his own treatment is his to make.",
    G: "Explore with Mr Hendricks himself which medicines are bothering him and why, and discuss a safe way forward with him — and his GP if changes are needed.",
    H: "Tell Mr Hendricks he should just do what his daughter says to avoid conflict at home."
  },
  correctAnswers: ["A", "F", "G"],
  explanation: {
    rationale: "When a capacitous patient's own wishes conflict with a well-meaning family member's, the pharmacist's duty is to centre the patient's own voice and decision while still acknowledging the family member with care — not to simply pick a side or disengage.",
    A: "Correct — as the patient with capacity, he should be given the direct opportunity to speak for himself. (Priority Pyramid level 2 — patient-centred response: keeps him at the centre of a decision about his own treatment.)",
    B: "Incorrect — following the daughter's instructions over his own wishes overrides a capacitous adult's autonomy. (Core theme: Patient-Centred Care — good intentions from family don't override his own decision.)",
    C: "Incorrect — excluding the daughter outright is unnecessarily confrontational when acknowledgement, not exclusion, is what's needed. (Core theme: Patient-Centred Care — there's a proportionate middle ground between excluding her and letting her answer for him.)",
    D: "Incorrect — stopping several regular medicines immediately, without exploring which ones and why, risks unintended harm. (Golden Rule 2 — gather before you act: acting on 'several tablets' without specifics is premature.)",
    E: "Incorrect — leaving without any plan resolves nothing for a patient who has raised a genuine concern about his own treatment. (Golden Rule 4 — never leave a patient without a solution: ending without a plan fails him and his daughter both.)",
    F: "Correct — validates the daughter's concern without letting it override his own capacity to decide. (Core theme: Patient-Centred Care — respectful of both, but clear about whose decision it is.)",
    G: "Correct — finds out specifically what's bothering him and works out a safe plan, involving the GP if changes are genuinely needed. (Priority Pyramid level 3 — resolve at the lowest level: a practical plan built around his own reasons.)",
    H: "Incorrect — telling him to defer to his daughter to avoid conflict disregards his own capacity and autonomy entirely. (Core theme: Patient-Centred Care — this is the most dismissive response to his own voice of the eight.)"
  }
},

{
  id: "sjt_123",
  theme: "Patient-Centred Care",
  difficulty: "stretch",
  type: "MULTI_SELECT",
  scenario: "Mr Ibori, newly diagnosed with HIV, is collecting his first antiretroviral prescription. He asks you not to record anything on the label or paperwork that could reveal his diagnosis if his wife, who sometimes collects his other prescriptions, happens to see it, saying 'she doesn't know yet, and I need to tell her myself, in my own time.'",
  options: {
    A: "Tell him you cannot make any accommodation and that standard labelling must apply regardless of his concerns.",
    B: "Discuss practical, lawful ways to protect his privacy — such as discreet outer packaging or specific collection arrangements — without falsifying any clinical record.",
    C: "Acknowledge that the decision about when and how to tell his wife is his to make, and that his diagnosis will not be disclosed to her without his consent.",
    D: "Agree to leave the medication off his patient record altogether so there's no trace of it.",
    E: "Advise him that he has a legal duty to tell his wife immediately and that you may need to contact her yourself.",
    F: "Refuse to dispense the medication until he agrees to tell his wife.",
    G: "Tell his wife generally that he's 'on some new tablets' next time she collects a prescription, without naming them, assuming this is harmless.",
    H: "Reassure him that his confidentiality will be maintained, while being clear you cannot alter genuine clinical records, and check he has support in place to disclose his diagnosis when he's ready."
  },
  correctAnswers: ["B", "C", "H"],
  explanation: {
    rationale: "This deliberately overlaps Patient-Centred Care with Confidentiality: his wishes about privacy and timing must be respected as far as lawfully possible, but that respect has a boundary — the clinical record itself must stay accurate, even while the disclosure decision remains entirely his.",
    A: "Incorrect — refusing to consider any lawful accommodation at all ignores a genuine, reasonable privacy concern. (Core theme: Patient-Centred Care — there is real room to help him here without breaking any rule.)",
    B: "Correct — finds a lawful, practical way to protect his privacy that doesn't compromise the accuracy of any clinical record. (Core theme: Patient-Centred Care — respects his need for discretion within what's actually possible.)",
    C: "Correct — the decision of when and how to disclose his own diagnosis to his wife is his alone to make. (Golden Rule 6 — confidentiality requires consent: his diagnosis cannot be shared with her without his agreement.)",
    D: "Incorrect — omitting genuine clinical information from his record to hide it is falsification, not privacy protection, and is a serious professional breach. (Golden Rule 8 — don't cover up, address it: an inaccurate record is never an acceptable form of discretion.)",
    E: "Incorrect — there is no legal duty requiring him to disclose his HIV status to his wife, and contacting her yourself would be a serious confidentiality breach. (Golden Rule 6 — confidentiality requires consent: his diagnosis is his information to share, not yours.)",
    F: "Incorrect — withholding necessary treatment to force a disclosure decision is coercive and clinically inappropriate. (Core theme: Patient-Centred Care — making treatment conditional on disclosure punishes him for a private decision.)",
    G: "Incorrect — even a vague comment risks prompting questions that could reveal his diagnosis without his consent, and isn't your information to hint at. (Golden Rule 6 — confidentiality requires consent: even indirect disclosure is still disclosure.)",
    H: "Correct — honest about both what you can protect and what you cannot alter, while making sure he isn't left without support for the disclosure ahead. (Priority Pyramid level 2 — patient-centred response: balances honesty, privacy, and ongoing support for him.)"
  }
},

{
  id: "sjt_124",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "Mrs Appleby collects her prescription and mentions in passing that she's been getting palpitations and breathlessness on exertion since starting a new beta-blocker two weeks ago, but says she doesn't want to 'make a fuss' and just wanted to mention it.",
  options: {
    A: "Tell her you understand how she feels and that new medicines often take some getting used to, so she shouldn't worry.",
    B: "Reassure her warmly that you're sure it's nothing serious and to just keep going for now.",
    C: "Say how brave she is for mentioning it and that most people wouldn't have said anything.",
    D: "Ask specific questions about the palpitations and breathlessness — onset, severity, associated symptoms — to assess whether this needs urgent review.",
    E: "Explain that palpitations and breathlessness with a new beta-blocker can occasionally indicate a problem that needs checking, and advise she seeks same-day medical assessment.",
    F: "Tell her not to worry since beta-blockers are generally very safe medicines.",
    G: "Offer to call her GP practice or 111 with her now to arrange the same-day review.",
    H: "Thank her for sharing and note it for discussion at her next scheduled review in a few weeks."
  },
  correctAnswers: ["D", "E", "G"],
  explanation: {
    rationale: "This scenario is built around the 'sounds caring' trap: several options sound warm, validating, and empathetic, but none of them actually assess or act on a symptom that could genuinely need urgent review — only asking, explaining the real risk, and helping her act on it resolve anything.",
    A: "Incorrect — warm in tone but offers no assessment of symptoms that could be clinically significant. (Core theme: Patient-Centred Care — sympathetic wording that leaves the actual concern unexamined.)",
    B: "Incorrect — confident-sounding reassurance given without any assessment of her actual symptoms. (Priority Pyramid level 1 — immediate patient safety: reassurance offered before the risk has even been checked.)",
    C: "Incorrect — praising her for speaking up feels kind but does nothing to address what she's actually described. (Core theme: Patient-Centred Care — validating her disclosure isn't the same as responding to it.)",
    D: "Correct — specific, targeted questioning is needed to work out whether this needs urgent review. (Priority Pyramid level 4 — gather information first: establishes the real clinical picture before deciding what to do.)",
    E: "Correct — accurately identifies this as a potential red flag for a new beta-blocker and gives clear safety-netting advice. (Priority Pyramid level 1 — immediate patient safety: names the genuine risk and acts on it.)",
    F: "Incorrect — a general safety statement about the drug class doesn't address her specific, potentially concerning symptoms. (Core theme: Patient-Centred Care — a generic reassurance that bypasses her actual presentation.)",
    G: "Correct — actively helps her access same-day review rather than leaving the referral to her to arrange alone. (Golden Rule 4 — never leave a patient without a solution: turns advice into a real, actioned next step.)",
    H: "Incorrect — deferring a possible cardiac red flag to a routine review weeks away is an unsafe delay. (Priority Pyramid level 1 — immediate patient safety: the delay itself is the danger here.)"
  }
},

{
  id: "sjt_125",
  theme: "Patient-Centred Care",
  difficulty: "stretch",
  type: "MULTI_SELECT",
  scenario: "Mrs Solberg, on long-term methotrexate for rheumatoid arthritis, tells you she has been feeling 'a bit under the weather' for the past few days with a sore throat, and is not sure whether to take her methotrexate dose due today.",
  options: {
    A: "Ask about the specific nature and duration of her symptoms, including any fever, mouth ulcers, or unusual bruising, to assess for signs of methotrexate toxicity or infection.",
    B: "Advise her to take her dose as normal today, since a single sore throat is unlikely to be significant.",
    C: "Advise her to hold today's dose and seek same-day medical advice or an urgent full blood count, given the possibility of methotrexate-related bone marrow suppression.",
    D: "Tell her to stop methotrexate completely from now on until she sees her GP, to be on the safe side.",
    E: "Contact her GP or rheumatology team, with her consent, to flag her symptoms and confirm the appropriate immediate action.",
    F: "Suggest she takes the dose today but mentions the sore throat to her GP at her next routine appointment.",
    G: "Reassure her that methotrexate doesn't affect the immune system so the sore throat is unrelated.",
    H: "Tell her it's entirely her own decision whether to take it today, since you can't advise on prescription changes."
  },
  correctAnswers: ["A", "C", "E"],
  explanation: {
    rationale: "This is a fine-discrimination scenario: several options look reasonable on the surface, but a sore throat in a patient on methotrexate is a recognised possible sign of bone marrow suppression, and the correct path is to assess, hold the dose pending review, and confirm with the clinical team — not to underplay it, overcorrect permanently, or defer it.",
    A: "Correct — targeted questioning about red-flag features is the necessary first step before deciding anything. (Priority Pyramid level 4 — gather information first: establishes whether this could be toxicity before acting.)",
    B: "Incorrect — sounds like a reasonable, measured response, but underestimates a recognised early warning sign in a methotrexate patient. (Golden Rule 1 — patient safety first, always: this is the 'technically plausible' option that misses a real risk.)",
    C: "Correct — holding the dose and seeking urgent review is the safe response to a possible sign of methotrexate-related bone marrow suppression. (Priority Pyramid level 1 — immediate patient safety: treats a recognised red-flag symptom with appropriate urgency.)",
    D: "Incorrect — sounds cautious, but permanently stopping a disease-modifying medicine is a bigger clinical decision than is warranted or yours to make from one symptom. (Golden Rule 9 — work within your remit: overcorrects into a decision that belongs to her rheumatology team.)",
    E: "Correct — confirming with her clinical team, with her consent, ensures the right immediate action is taken by the right people. (Priority Pyramid level 5 — escalate proportionately: brings in the team who actually manage her methotrexate.)",
    F: "Incorrect — sounds reasonable, but deferring a possible red-flag symptom to a routine future appointment is an unsafe delay. (Priority Pyramid level 1 — immediate patient safety: the routine appointment is too slow for what this could represent.)",
    G: "Incorrect — factually wrong; methotrexate can suppress the immune system and bone marrow, making this exactly the kind of symptom to take seriously. (Golden Rule 1 — patient safety first, always: incorrect reassurance about a genuine drug risk.)",
    H: "Incorrect — leaves a patient with a possible red-flag symptom entirely without professional guidance. (Golden Rule 4 — never leave a patient without a solution: this abdicates the advice she's actually asking for.)"
  }
},

{
  id: "sjt_126",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "Mr Siddiqui, who takes metformin and gliclazide for type 2 diabetes, tells you Ramadan starts in a few days and he intends to fast from dawn to sunset as usual, but he's worried about his tablet timings and hypoglycaemia risk.",
  options: {
    A: "Tell him he shouldn't fast at all while on diabetes medication.",
    B: "Discuss adjusting the timing of his doses around Suhoor and Iftar with his GP or diabetes team, in line with recognised Ramadan diabetes guidance.",
    C: "Tell him to simply skip his midday dose without adjusting anything else.",
    D: "Explain the signs of hypoglycaemia to watch for while fasting and what to do if they occur, including when it is necessary to break the fast for his safety.",
    E: "Assume his regimen doesn't need any changes since metformin is 'not that strong.'",
    F: "Advise him to stop his diabetes medication for the month of Ramadan.",
    G: "Tell him this isn't something you can discuss and he should sort it out entirely with his GP himself.",
    H: "Acknowledge the importance of fasting to him, and support him in finding a safe way to manage his diabetes during Ramadan rather than assuming he'll simply stop."
  },
  correctAnswers: ["B", "D", "H"],
  explanation: {
    rationale: "Respecting a religiously important practice like fasting means actively helping the patient do it as safely as possible, using recognised Ramadan diabetes guidance, rather than telling him not to fast, making an unplanned change, or refusing to engage.",
    A: "Incorrect — telling him not to fast at all dismisses a practice of real religious importance without first exploring a safer way to manage it. (Core theme: Patient-Centred Care — overrides his wishes instead of working with them.)",
    B: "Correct — adjusting dose timing around Suhoor and Iftar, with the prescriber, reflects recognised Ramadan diabetes management. (Golden Rule 9 — work within your remit: dose-timing changes are made properly, with the right clinical input.)",
    C: "Incorrect — an unplanned, unsupervised change to his regimen risks poor glycaemic control without any real safety review. (Golden Rule 2 — gather before you act: a specific change made without proper review or a full plan.)",
    D: "Correct — practical hypoglycaemia safety-netting for fasting hours gives him the tools to fast as safely as possible. (Priority Pyramid level 1 — immediate patient safety: prepares him to recognise and respond to a real risk during the fast.)",
    E: "Incorrect — assuming no changes are needed overlooks genuine hypoglycaemia risk, particularly from gliclazide during prolonged fasting. (Golden Rule 2 — gather before you act: an assumption made without checking his actual regimen risk.)",
    F: "Incorrect — stopping diabetes medication for a month without medical review risks serious hyperglycaemia. (Golden Rule 1 — patient safety first, always: removing treatment altogether is a significant, unsupervised risk.)",
    G: "Incorrect — refusing to discuss it at all misses the chance to help him prepare safely, even though the GP does need to be involved for dose changes. (Core theme: Patient-Centred Care — some genuinely useful support can be given here, not none at all.)",
    H: "Correct — respects what fasting means to him and actively works towards a safe way to do it, rather than assuming he'll simply not fast. (Priority Pyramid level 2 — patient-centred response: builds the plan around his priorities, not around what's administratively easiest.)"
  }
},

{
  id: "sjt_127",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "Mr Yamamoto, recovering from a stroke with residual swallowing difficulty, is prescribed several large tablets. His wife mentions he's been struggling to swallow them and has started crushing them himself at home, unsure if that's safe for all of them.",
  options: {
    A: "Tell her crushing tablets is always fine as long as he can get them down.",
    B: "Check each medicine individually for whether it is safe to crush, since some — such as modified-release or enteric-coated formulations — must never be crushed.",
    C: "Discuss alternative formulations — liquids, dispersible or orodispersible tablets — with the prescriber for any medicines unsuitable for crushing.",
    D: "Advise them to just stop any tablets that are hard to swallow.",
    E: "Suggest hiding the crushed tablets in his food without checking whether this affects absorption.",
    F: "Refer him for a formal swallowing (dysphagia) assessment, since ongoing difficulty may need speech and language therapy input.",
    G: "Tell her this is not something pharmacy can help with and she should manage it herself.",
    H: "Recommend they buy a pill-crushing device without checking which medicines are safe to crush first."
  },
  correctAnswers: ["B", "C", "F"],
  explanation: {
    rationale: "Unsupervised crushing at home is a real safety risk for certain formulations, so this needs a proper medicine-by-medicine check, safer formulation alternatives where needed, and referral for the underlying swallowing problem — not a blanket answer either way, or being left for the family to sort out alone.",
    A: "Incorrect — crushing is not always safe; modified-release and enteric-coated medicines can cause harm or treatment failure if crushed. (Golden Rule 1 — patient safety first, always: a blanket 'always fine' answer is factually unsafe.)",
    B: "Correct — a formulation-specific check is the necessary first step before any crushing continues. (Priority Pyramid level 4 — gather information first: identifies exactly which medicines are and aren't safe to crush.)",
    C: "Correct — safer formulations, arranged through the prescriber, remove the need for unsupervised crushing altogether. (Core theme: Patient-Centred Care — solves the underlying problem rather than just managing around it.)",
    D: "Incorrect — stopping medicines outright because they're hard to swallow risks undertreating his underlying conditions. (Golden Rule 1 — patient safety first, always: removes treatment instead of addressing the real barrier.)",
    E: "Incorrect — hiding crushed medicine in food without checking absorption or admitting to a capacitous patient risks both efficacy and consent issues. (Golden Rule 2 — gather before you act: this workaround is proposed before any of the necessary checks.)",
    F: "Correct — a formal dysphagia assessment addresses the root swallowing problem, not just its medicines side effects. (Priority Pyramid level 5 — escalate proportionately: brings in the right specialist input for an ongoing clinical problem.)",
    G: "Incorrect — medicines administration and formulation safety is squarely within the pharmacist's role to help with. (Golden Rule 9 — work within your remit: this concern is exactly within scope, not outside it.)",
    H: "Incorrect — recommending equipment before checking which medicines are actually safe to crush risks equipping an unsafe practice. (Priority Pyramid level 4 — gather information first: buys a tool before establishing whether it's safe to use on his medicines.)"
  }
}

);
