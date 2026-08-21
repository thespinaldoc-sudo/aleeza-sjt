const SJT_QUESTIONS = [

// ===== PART 1: RANKING (Q1–Q20) =====
// Rank A–E from most (1) to least (5) appropriate.

{
  id: "sjt_001",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You are a pre-registration pharmacist in a busy community pharmacy. Mrs Ahmed collects her warfarin and mentions she has felt dizzy and unwell for two days. She wonders if her medication is the cause.",
  options: {
    A: "Finish dispensing the next three prescriptions in the queue, then speak to Mrs Ahmed in detail.",
    B: "Take Mrs Ahmed to the consultation room immediately, take a brief history, assess for signs of bleeding, and involve your supervising pharmacist now.",
    C: "Tell Mrs Ahmed that dizziness is not a known warfarin side effect and suggest she sees her GP if worried.",
    D: "Alert your supervising pharmacist to the situation right now and hand over clinical assessment.",
    E: "Advise Mrs Ahmed to stop her warfarin until she has seen her GP, as it may be causing her symptoms."
  },
  correctOrder: ["B", "D", "A", "E", "C"],
  explanation: {
    rationale: "A patient on warfarin describing dizziness and feeling unwell may have a supratherapeutic INR or be bleeding. Immediate assessment and supervisor involvement is the priority.",
    B: "Most appropriate — direct patient assessment, involves supervisor immediately, addresses safety urgently. (Priority Pyramid level 1 — immediate safety: acting on a possible bleeding risk right away is the top priority.)",
    D: "Second — immediate escalation to supervisor is correct, though slightly less active than a combined approach. (Priority Pyramid level 5 — escalate proportionately: involving the supervisor immediately is the right next step once safety is addressed.)",
    A: "Third — returns to the patient but introduces unnecessary delay while others wait. (Priority Pyramid level 1 — immediate safety: delaying a possible safety issue for queue order works against the top priority.)",
    E: "Fourth — advising to stop anticoagulation without clinical review is potentially dangerous. (Golden Rule 3 — never act outside your competence: advising to stop anticoagulation is a clinical decision outside a pre-reg's authority.)",
    C: "Least appropriate — factually incorrect (dizziness can indicate anticoagulant toxicity) and dismissive of a genuine safety concern. (Priority Pyramid level 1 — immediate safety: dismissing a possible safety symptom skips the first check entirely.)"
  }
},

{
  id: "sjt_002",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "On your hospital placement, a junior doctor asks you to verify a chemotherapy regimen for a patient. You are unfamiliar with this type of chemotherapy and the specialist oncology pharmacist is not available.",
  options: {
    A: "Verify the regimen as best you can and sign it off — the doctor is confident it is correct.",
    B: "Ask the ward nurse whether the dose looks correct for this patient.",
    C: "Explain to the doctor that chemotherapy verification is beyond your current competence as a pre-reg and ask them to wait for the specialist oncology pharmacist or your supervising pharmacist.",
    D: "Contact your supervising pharmacist by phone, explain the situation, and ask for guidance.",
    E: "Look the regimen up in a reference source and verify it if the dose matches."
  },
  correctOrder: ["C", "D", "E", "B", "A"],
  explanation: {
    rationale: "Chemotherapy verification requires specialist competence. A pre-reg must recognise this limit and escalate rather than act independently.",
    C: "Most appropriate — clearly identifies the competence boundary and directs to the right resource. (Golden Rule 3 — never act outside your competence: naming the limit and directing to the right person is exactly this rule in action.)",
    D: "Second — involves the supervisor, appropriate escalation when specialist is unavailable. (Priority Pyramid level 5 — escalate proportionately: phoning the supervisor for guidance is the correct escalation route.)",
    E: "Third — attempts to research but still acts at the edge of competence for a high-risk drug; better than guessing. (Golden Rule 3 — never act outside your competence: researching helps, but doesn't remove the need to escalate a high-risk decision.)",
    B: "Fourth — asking a nurse for clinical verification is inappropriate clinical governance. (Golden Rule 9 — supervision: pre-regs are not authorised to make independent clinical decisions, and neither is asking a nurse to substitute for one.)",
    A: "Least appropriate — signing off a chemotherapy regimen outside your competence is dangerous and a serious professional breach. (Golden Rule 3 — never act outside your competence: signing off outside your competence is the exact breach this rule exists to prevent.)"
  }
},

{
  id: "sjt_003",
  theme: "Communication",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mr Patel has collected his new prescription for metformin 500mg twice daily. As he leaves, you realise he seems confused about how to take it — he says: 'So I just take these whenever I feel my blood sugar going up?'",
  options: {
    A: "Call after him and hand him the written patient information leaflet without further verbal explanation.",
    B: "Ask Mr Patel to return to the consultation area, explain how metformin works and when to take it with meals, and check he has understood.",
    C: "Tell him the instructions are on the label and he should read it when he gets home.",
    D: "Note in the dispensing record that counselling was given and take no further action.",
    E: "Ask the dispensing technician to explain the medication to him as you are busy."
  },
  correctOrder: ["B", "E", "A", "C", "D"],
  explanation: {
    rationale: "Metformin is a scheduled medicine requiring effective counselling. The patient has clearly misunderstood the mechanism and dosing schedule — this must be addressed.",
    B: "Most appropriate — full counselling, correct information, comprehension check. (Core theme: Communication — full counselling plus a comprehension check is the standard for a scheduled medicine.)",
    E: "Second — delegates but ensures counselling still happens rather than leaving the patient without information. (Core theme: Communication — delegating still gets the counselling delivered, just less directly.)",
    A: "Third — provides written information which is partial, though it does not confirm understanding. (Core theme: Communication — written information alone doesn't confirm the patient has understood.)",
    C: "Fourth — deflects to the label without confirming the patient can use it effectively. (Core theme: Communication — deflecting to the label doesn't address a confusion you've already noticed.)",
    D: "Least appropriate — creating a false record of counselling that was not meaningfully given is a professional and legal breach. (Golden Rule 7 — falsifying records is a fitness to practise matter: recording counselling that didn't meaningfully happen is exactly this breach.)"
  }
},

{
  id: "sjt_004",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Miss Carter quietly asks if she can speak to a pharmacist about emergency contraception. The pharmacy is busy and several customers nearby could overhear.",
  options: {
    A: "Invite Miss Carter to the private consultation room immediately.",
    B: "Ask her to wait until the counter is quieter, then discuss at the dispensing counter.",
    C: "Hand her the emergency contraception pack from behind the counter without further engagement.",
    D: "Take a brief history at the counter to understand her situation, then move to the consultation room for the full discussion.",
    E: "Ask her to come back when the pharmacy is less busy so you can give her proper attention."
  },
  correctOrder: ["A", "D", "E", "B", "C"],
  explanation: {
    rationale: "Emergency contraception consultations require privacy from the outset. Delaying or conducting them in a public space fails the patient's dignity and may deter help-seeking.",
    A: "Most appropriate — immediate privacy, respects dignity, enables proper consultation. (Priority Pyramid level 2 — patient-centred care: immediate privacy respects what the patient needs right now.)",
    D: "Second — attempts to help, moves to consultation room, though brief counter discussion should ideally be avoided. (Priority Pyramid level 2 — patient-centred care: still gets her to the consultation room, just via a brief counter step first.)",
    E: "Third — acknowledges the need for privacy and proper time, though delay introduces clinical risk. (Priority Pyramid level 2 — patient-centred care: acknowledges the need for privacy, though the delay introduces its own risk.)",
    B: "Fourth — waits but keeps the discussion at the counter, breaching privacy. (Priority Pyramid level 2 — patient-centred care: keeping the discussion at the counter fails the patient's need for privacy.)",
    C: "Least appropriate — no consultation, no safety netting, no clinical check; potentially unsafe. (Priority Pyramid level 1 — immediate safety: no consultation means no safety netting or clinical check at all.)"
  }
},

{
  id: "sjt_005",
  theme: "Team Working",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You overhear a heated call between your supervising pharmacist and a GP. The GP hangs up. Your supervisor is visibly upset and says the GP is 'incompetent and dangerous.' A patient is waiting to be seen.",
  options: {
    A: "Tell the supervising pharmacist to calm down in front of the waiting patient.",
    B: "Report your supervising pharmacist's comment to the pharmacy manager immediately.",
    C: "Once the patient has been attended to, privately check in with your supervising pharmacist and ask if they need support or a short break.",
    D: "Mention the comment to the GP receptionist when you next call the practice.",
    E: "Offer to cover the counter briefly so your supervising pharmacist can compose themselves."
  },
  correctOrder: ["C", "E", "A", "B", "D"],
  explanation: {
    rationale: "The immediate priority is ensuring the waiting patient is seen. Afterwards, supporting your supervisor privately is professional and appropriate. Escalating or gossiping based on a single comment in a stressful moment is disproportionate.",
    C: "Most appropriate — private, supportive, appropriately timed after patient care. (Priority Pyramid level 3 — least disruptive action: private, low-key support after the patient is seen resolves this at the right level.)",
    E: "Second — practical immediate support, enables your supervisor to recover. (Priority Pyramid level 3 — least disruptive action: a practical, low-key offer that doesn't escalate the situation.)",
    A: "Third — public correction is inappropriate but at least addresses the immediate patient need indirectly. (Core theme: Team Working: correcting a colleague publicly undermines them even while trying to help.)",
    B: "Fourth — escalating a single frustrated comment is disproportionate as a first response. (Golden Rule 5 — raise concerns directly before going to senior management: escalating a single frustrated comment skips the direct conversation this rule expects first.)",
    D: "Least appropriate — sharing a colleague's comment with another professional outside the team breaches confidentiality and professional trust. (Core theme: Confidentiality & Consent: repeating a colleague's private comment outside the team breaches professional trust.)"
  }
},

{
  id: "sjt_006",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "At the end of your shift, you discover you dispensed amoxicillin to a patient who was prescribed co-amoxiclav. The patient has already left. Your supervising pharmacist is still on duty.",
  options: {
    A: "Document the error in the incident log and contact the patient yourself to advise them.",
    B: "Immediately tell your supervising pharmacist about the error so they can contact the patient, assess the clinical risk, and manage the incident appropriately.",
    C: "Decide not to report it — the two antibiotics are similar and the patient is unlikely to come to serious harm.",
    D: "Call the patient yourself first to explain the error before telling your supervisor.",
    E: "Add a note to the dispensing record and leave a written message for the morning pharmacist to follow up."
  },
  correctOrder: ["B", "A", "D", "E", "C"],
  explanation: {
    rationale: "Dispensing errors must be disclosed promptly. The supervisor must be involved to manage clinical risk — a pre-reg should not take sole responsibility for patient-facing error management.",
    B: "Most appropriate — immediate disclosure to supervisor who can lead the clinical risk assessment and patient contact. (Priority Pyramid level 5 — escalate proportionately: immediate disclosure to the supervisor gets the right person managing the risk straight away.)",
    A: "Second — documents and contacts patient, but bypasses supervisor involvement which is inappropriate for a pre-reg. (Golden Rule 9 — supervision: pre-regs are not authorised to make independent clinical decisions, so contacting the patient yourself bypasses that.)",
    D: "Third — contacts patient before supervisor, placing you in a clinical lead role you are not trained for. (Golden Rule 9 — supervision: contacting the patient before the supervisor puts you in a clinical lead role you're not trained for.)",
    E: "Fourth — delay to the next shift is clinically unsafe and amounts to concealment. (Golden Rule 1 — patient safety always comes first: leaving the error for the next shift delays a safety response overnight.)",
    C: "Least appropriate — deliberate suppression of a dispensing error is professional misconduct regardless of perceived clinical impact. (Golden Rule 7 — falsifying records is a fitness to practise matter: deliberately not reporting a known error is the same kind of concealment.)"
  }
},

{
  id: "sjt_007",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You are in a hospital pharmacy. A ward sister urgently asks for verbal advice on whether two IV medications can safely be given simultaneously through the same line for a critically ill patient.",
  options: {
    A: "Give your best assessment based on your training, telling the ward sister you are fairly confident they are compatible.",
    B: "Look up the compatibility in the IV drug guide and give an answer based on what you find.",
    C: "Explain that IV compatibility assessment for a critically ill patient requires a registered pharmacist, and immediately go to find your supervising pharmacist.",
    D: "Tell the ward sister you cannot advise and that she should contact the supervising or on-call pharmacist directly, while you go to alert your supervisor.",
    E: "Tell the ward sister you are just a pre-reg and have no idea, and suggest she asks the doctor."
  },
  correctOrder: ["C", "D", "B", "A", "E"],
  explanation: {
    rationale: "IV compatibility in critically ill patients is a high-risk clinical decision requiring a registered pharmacist. The pre-reg must escalate, not act independently.",
    C: "Most appropriate — correctly identifies the competence limit, actively escalates to supervisor. (Golden Rule 3 — never act outside your competence: naming the limit and actively finding the supervisor is the rule applied correctly.)",
    D: "Second — appropriate redirection and escalation, though slightly less active than C. (Priority Pyramid level 5 — escalate proportionately: redirecting to the right pharmacist while also alerting your own supervisor covers both bases.)",
    B: "Third — research is better than guessing, but using a reference source alone does not make this decision safe for a pre-reg on a critical patient. (Golden Rule 3 — never act outside your competence: research alone doesn't make a high-risk decision safe for a pre-reg to sign off.)",
    A: "Fourth — expressing confidence about IV compatibility outside your competence is dangerous. (Golden Rule 3 — never act outside your competence: expressing confidence about a clinical judgement outside your competence is exactly what this rule warns against.)",
    E: "Least appropriate — completely unhelpful and abdicates professional responsibility. (Golden Rule 9 — supervision: 'I have no idea' abdicates the responsibility to redirect properly, even though it correctly recognises the limit.)"
  }
},

{
  id: "sjt_008",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "During a medication use review with Mr Okafor (72, type 2 diabetes), he discloses that he has not been taking his insulin as prescribed because he is afraid of needles and finds injections unbearable.",
  options: {
    A: "Document his non-adherence in the review record and inform the GP without discussing it further with Mr Okafor.",
    B: "Acknowledge his fear, explore what specifically he finds difficult, and discuss needle-free or less painful alternatives.",
    C: "Empathise with Mr Okafor, explore his concerns in detail, explain the risks of uncontrolled diabetes, discuss all available options including injection technique support, and arrange follow-up with his diabetes nurse.",
    D: "Provide him with leaflets about diabetes management and suggest he discusses needle phobia with his GP.",
    E: "Advise Mr Okafor that he must take his insulin as prescribed and that the risks of not doing so are very serious."
  },
  correctOrder: ["C", "B", "D", "E", "A"],
  explanation: {
    rationale: "Non-adherence driven by needle phobia requires an empathetic, patient-centred response. The patient needs to feel heard before behaviour can change.",
    C: "Most appropriate — comprehensive, empathetic, holistic; addresses fear, risks, options, and follow-up. (Priority Pyramid level 2 — patient-centred care: comprehensive, empathetic, and covers risks, options, and follow-up.)",
    B: "Second — good empathetic exploration and discussion, though less complete than C. (Priority Pyramid level 2 — patient-centred care: good empathetic exploration, just less complete than the fullest response.)",
    D: "Third — provides some support and directs appropriately, but hands off without resolving the immediate barrier. (Priority Pyramid level 2 — patient-centred care: some support given, but hands off without resolving the immediate barrier.)",
    E: "Fourth — directive and not patient-centred; may increase anxiety and worsen adherence. (Priority Pyramid level 2 — patient-centred care: directive rather than centred on what the patient needs, which can worsen adherence.)",
    A: "Least appropriate — bypasses the patient entirely; informs GP without the patient's knowledge or engagement. (Priority Pyramid level 2 — patient-centred care: bypassing the patient entirely fails the most basic expectation of this level.)"
  }
},

{
  id: "sjt_009",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A colleague pre-reg tells you she has been signing off prescription endorsements she is not authorised to do because the duty pharmacist is always too busy. She says 'it speeds things up and no one's noticed.'",
  options: {
    A: "Agree it is a pragmatic solution and begin doing the same to help with workload.",
    B: "Explain to your colleague that this is a serious regulatory breach, that it puts patient safety and both your registrations at risk, and that the workload problem must be raised through proper channels.",
    C: "Report your colleague to your pre-reg tutor without speaking to her first.",
    D: "Tell your colleague you cannot do the same yourself, and encourage her to raise the workload issue with the pharmacist or manager.",
    E: "Ignore the situation — it is not your problem and you do not want to get involved."
  },
  correctOrder: ["B", "D", "C", "E", "A"],
  explanation: {
    rationale: "Unauthorised endorsements are a regulatory breach. As a professional, you must not participate or remain passive — and you should address the root cause (workload) through legitimate channels.",
    B: "Most appropriate — directly addresses the breach, explains consequences, redirects to a proper solution. (Golden Rule 3 — never act outside your competence: naming the breach and its risk, then redirecting the workload issue properly, addresses both the immediate and root problem.)",
    D: "Second — refuses to participate and encourages the right channel, though less direct about the professional risk. (Golden Rule 3 — never act outside your competence: refusing to participate yourself is correct, though less direct about the risk to your colleague.)",
    C: "Third — reporting without speaking to your colleague first is disproportionate as a first step, but is preferable to inaction. (Golden Rule 5 — raise concerns directly before going to senior management: reporting before speaking to your colleague first skips the direct step this rule expects.)",
    E: "Fourth — wilful ignorance of a known professional breach falls below GPhC standards. (Golden Rule 10 — professional integrity is about what you do when no one is watching: choosing not to get involved in a known breach falls short of this standard.)",
    A: "Least appropriate — actively participating in the breach is professional misconduct. (Golden Rule 3 — never act outside your competence: actively joining the unauthorised practice is a direct breach of this rule.)"
  }
},

{
  id: "sjt_010",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A man calls the pharmacy asking whether his elderly mother, Mrs Singh, collected her prescription today and whether she is on dementia medication. He says he is her main carer and is worried she may have forgotten.",
  options: {
    A: "Confirm that Mrs Singh did collect a prescription today, but do not disclose the specific medication.",
    B: "Give full details of Mrs Singh's prescription and collection time, as he is her carer and she has dementia.",
    C: "Explain that you cannot confirm or deny whether any individual collected a prescription due to patient confidentiality, and suggest he contact her GP if he has safeguarding concerns.",
    D: "Ask the man for his name and number and say you will ask Mrs Singh to call him when she is next in.",
    E: "Confirm that Mrs Singh was in today but explain you cannot give medication details without her consent."
  },
  correctOrder: ["C", "A", "E", "B", "D"],
  explanation: {
    rationale: "Patient confidentiality applies even to carers unless the patient has consented or there is an overriding safeguarding concern. The correct default is 'cannot confirm or deny.'",
    C: "Most appropriate — correct application of confidentiality; directs to proper safeguarding channel. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy: this is the textbook correct response.)",
    A: "Second — partial disclosure (confirms collection, not medication); still a breach, but less severe. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy: confirming collection alone is still a partial breach of this rule.)",
    E: "Third — confirms attendance, which is also a breach, but withholds clinical details. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy: confirming she was in is still a breach, even without medication detail.)",
    B: "Fourth — full disclosure to an unverified carer without patient consent is a serious confidentiality breach. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy: full disclosure without consent is a serious breach of this rule.)",
    D: "Least appropriate — commits Mrs Singh to an action without her consent, leaves a confused patient without support, and may facilitate tracking of a vulnerable person. (Core theme: Confidentiality & Consent: commits the patient to a call-back without her consent and leaves a vulnerable person unsupported.)"
  }
},

// ===== Q11-Q20 =====

{
  id: "sjt_011",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A teenage girl, approximately 15–16 years old, comes in alone asking for emergency contraception. She seems anxious and has the money to pay. No parent is present.",
  options: {
    A: "Refuse to provide emergency contraception to a minor without parental consent.",
    B: "Take her to the consultation room, conduct a full assessment including time since unprotected sex, current medications, and contraindications. Apply Fraser guidelines and proceed if she is Gillick competent.",
    C: "Take her to the consultation room, carry out the full assessment, and at the end advise her to also see her GP or a sexual health clinic for ongoing contraceptive support.",
    D: "Provide the emergency contraception after a brief check that it is appropriate, skipping a full consultation to reduce her embarrassment.",
    E: "Call your supervising pharmacist to conduct the consultation as you feel uncomfortable assessing a minor."
  },
  correctOrder: ["B", "C", "D", "E", "A"],
  explanation: {
    rationale: "Gillick competence allows under-16s to consent to treatment. Refusing to provide emergency contraception without parental consent is clinically and legally incorrect.",
    B: "Most appropriate — full assessment, correct legal framework applied, comprehensive care. (Golden Rule 8 — Gillick competence applies to under-16s: full assessment applying the correct legal framework.)",
    C: "Second — full consultation plus appropriate ongoing referral, but marginally less complete than B. (Golden Rule 8 — Gillick competence applies to under-16s: correct framework applied, plus appropriate onward referral.)",
    D: "Third — provides EHC but an inadequate assessment creates clinical risk. (Golden Rule 8 — Gillick competence applies to under-16s: providing EHC is legally correct here, but skipping the full consultation creates clinical risk.)",
    E: "Fourth — delegating to avoid discomfort delays care and falls below professional standards. (Priority Pyramid level 3 — least disruptive action: delegating to avoid discomfort delays care rather than resolving it at the right level.)",
    A: "Least appropriate — incorrect application of consent law; refusing care to a Gillick-competent young person. (Golden Rule 8 — Gillick competence applies to under-16s: refusing care to a Gillick-competent young person misapplies consent law.)"
  }
},

{
  id: "sjt_012",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You are helping to prepare IV medications in a hospital pharmacy. Your colleague is about to handle a sterile medication for a post-operative patient and you notice they have not washed their hands between patients.",
  options: {
    A: "Immediately and calmly say to your colleague: 'Just before you go ahead — have you had a chance to wash your hands? It's needed before handling sterile meds.'",
    B: "Wash your own hands visibly to prompt your colleague to notice and do the same.",
    C: "Say nothing, as it might embarrass your colleague and they are more senior than you.",
    D: "Wait until the procedure is finished, then privately mention the issue to your supervisor.",
    E: "Briefly point out the oversight to your colleague and offer them the hand sanitiser."
  },
  correctOrder: ["A", "E", "B", "D", "C"],
  explanation: {
    rationale: "Infection control in aseptic preparation is non-negotiable. Patient safety must override concerns about seniority or embarrassment — speak up before harm can occur.",
    A: "Most appropriate — direct, immediate, respectful; prevents the safety breach from occurring. (Priority Pyramid level 1 — immediate safety: speaking up immediately prevents the safety breach before it happens.)",
    E: "Second — direct and immediate, though slightly less complete than A. (Priority Pyramid level 1 — immediate safety: also direct and immediate, just slightly less complete than the top answer.)",
    B: "Third — indirect prompting; may not work and delays action. (Priority Pyramid level 1 — immediate safety: an indirect prompt may not work and delays addressing the risk.)",
    D: "Fourth — waiting until after the procedure means the breach has already occurred. (Priority Pyramid level 1 — immediate safety: by the time this is raised, the breach has already happened.)",
    C: "Least appropriate — inaction in the face of a patient safety risk is never justified by concerns about seniority. (Golden Rule 1 — patient safety always comes first, no exception: seniority is never a reason to stay silent about a safety breach.)"
  }
},

{
  id: "sjt_013",
  theme: "Team Working",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Your supervising pharmacist asks you to check a large batch of blister packs for a care home. Halfway through, you realise you were also supposed to assist with a patient counselling session that started five minutes ago.",
  options: {
    A: "Quickly finish the section of blister packs you are on, then go to the counselling session and explain the brief delay.",
    B: "Abandon the blister pack checking immediately to attend the counselling session without telling anyone.",
    C: "Stop, let your supervising pharmacist know about the conflict, ask which is the higher priority, and proceed accordingly.",
    D: "Continue with the blister packs and ask someone to send apologies to the patient waiting for counselling.",
    E: "Do neither task and explain to both parties that you are too overwhelmed to continue."
  },
  correctOrder: ["C", "A", "B", "D", "E"],
  explanation: {
    rationale: "When tasks conflict, involve your supervisor to set the priority. Acting unilaterally on either task without communication risks both the patient and the dispensing workflow.",
    C: "Most appropriate — escalates the conflict to the right person, gets a clear priority decision. (Priority Pyramid level 5 — escalate proportionately: asking your supervisor to set the priority resolves the conflict at the right level.)",
    A: "Second — a reasonable compromise with transparency, though the counselling patient is already waiting. (Priority Pyramid level 3 — least disruptive action: a reasonable compromise, though the waiting patient is still delayed.)",
    B: "Third — attends to the patient but abandons a clinical task without communication. (Core theme: Team Working: attends the patient but abandons a task without telling anyone.)",
    D: "Fourth — unilateral decision; the counselling patient is left without direct communication. (Core theme: Communication: leaves the waiting patient without any direct communication about the delay.)",
    E: "Least appropriate — complete task abandonment is unprofessional and fails all parties. (Golden Rule 1 — patient safety always comes first: abandoning both tasks fails everyone involved.)"
  }
},

{
  id: "sjt_014",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A patient asks you directly whether the antibiotic cream they were prescribed is strong enough or whether they really need an oral antibiotic. They describe their wound as 'quite red and a bit puffy' but not spreading. They want a definitive answer.",
  options: {
    A: "Explain that you cannot assess their wound remotely, counsel them on the correct use of the topical antibiotic, and advise them to return to their GP or attend urgent care if symptoms worsen.",
    B: "Tell the patient that topical antibiotics are almost always sufficient for minor wound infections and they do not need to worry.",
    C: "Prescribe an oral antibiotic as it seems clinically warranted from their description.",
    D: "Call the GP practice on the patient's behalf, with their consent, to ask whether an oral antibiotic is warranted.",
    E: "Explain you will consult with your supervising pharmacist about this and ask the patient to wait briefly."
  },
  correctOrder: ["E", "A", "D", "B", "C"],
  explanation: {
    rationale: "Assessing wound severity and deciding between topical and systemic antibiotics is a clinical decision. Involve your supervisor or redirect appropriately.",
    E: "Most appropriate — involves supervisor while keeping the patient engaged, appropriate first step. (Golden Rule 3 — never act outside your competence: involving the supervisor while keeping the patient engaged is the right first move.)",
    A: "Second — correct explanation of limits, useful safety netting, though it does not involve a supervisor. (Priority Pyramid level 4 — gather information: explains limits clearly and safety-nets, though doesn't loop in a supervisor.)",
    D: "Third — proactive GP liaison is appropriate, though may be unnecessary depending on clinical picture. (Priority Pyramid level 4 — gather information: proactively seeks more information from the GP before deciding.)",
    B: "Fourth — false reassurance beyond competence could delay treatment of a deteriorating wound. (Golden Rule 3 — never act outside your competence: reassurance beyond your competence risks delaying treatment of a worsening wound.)",
    C: "Least appropriate — pharmacists cannot prescribe; this would be illegal and dangerous. (Golden Rule 3 — never act outside your competence: pharmacists cannot prescribe — this is both outside remit and illegal.)"
  }
},

{
  id: "sjt_015",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You discover that a patient has been receiving medication from a batch that has just been recalled due to potential contamination. Some of the recalled batch is still on the pharmacy shelf.",
  options: {
    A: "Immediately alert your supervising pharmacist and pharmacy manager, quarantine the recalled stock, and begin checking dispensing records to identify all patients who received it.",
    B: "Remove the recalled stock from the shelf and put it in the returns area, intending to mention it at the end of the day.",
    C: "Remove the recalled stock but consider it someone else's responsibility to identify affected patients.",
    D: "Inform your supervising pharmacist and wait for their instructions before taking any further action.",
    E: "Alert your supervising pharmacist immediately, quarantine the recalled stock, and ask about next steps for contacting affected patients."
  },
  correctOrder: ["A", "E", "D", "C", "B"],
  explanation: {
    rationale: "A drug recall involving patients already dispensed requires immediate, comprehensive action. Delays or partial responses put patients at risk.",
    A: "Most appropriate — comprehensive, immediate, multi-pronged response including patient identification. (Priority Pyramid level 1 — immediate safety: comprehensive, immediate action including identifying affected patients.)",
    E: "Second — immediate escalation and quarantine, asks about next steps; slightly less autonomous than A. (Priority Pyramid level 1 — immediate safety: immediate escalation and quarantine, just slightly less autonomous than the top answer.)",
    D: "Third — escalates correctly but waits passively rather than quarantining while doing so. (Priority Pyramid level 5 — escalate proportionately: escalates correctly but waits passively instead of quarantining stock in the meantime.)",
    C: "Fourth — removes the stock but refuses to take responsibility for identifying affected patients. (Golden Rule 1 — patient safety always comes first: removing stock but refusing responsibility for patient follow-up leaves the job half-done.)",
    B: "Least appropriate — delay in reporting a drug recall to a supervisor is clinically and legally unacceptable. (Priority Pyramid level 1 — immediate safety: delaying a recall report until end of day is not acceptable when patients may already be affected.)"
  }
},

{
  id: "sjt_016",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A mother brings her 4-year-old into the pharmacy and asks for the strongest cough medicine available OTC because 'nothing else has worked.' The child has had a cough and runny nose for several days.",
  options: {
    A: "Supply a strong cough linctus without a full consultation, as the mother knows her child best.",
    B: "Recommend a honey and lemon preparation and send them on their way without exploring the symptoms.",
    C: "Explain that OTC cough medicines are not recommended for children under 6, explore symptoms in detail, offer appropriate supportive advice (fluids, honey if over 1 year, vapour rub), and advise her to see a GP if symptoms persist beyond 10 days or worsen.",
    D: "Recommend saline nasal drops and paracetamol for comfort and explain when to see a GP.",
    E: "Conduct a brief consultation, advise against OTC cough medicines in under-6s, and suggest she see her GP given the persistence of symptoms."
  },
  correctOrder: ["C", "E", "D", "B", "A"],
  explanation: {
    rationale: "MHRA guidance: OTC cough and cold medicines must not be used in children under 6. The pharmacist must advise correctly and provide safety netting.",
    C: "Most appropriate — follows MHRA guidance, thorough assessment, appropriate alternatives, safety netting. (Golden Rule 1 — patient safety always comes first: follows the MHRA restriction and safety-nets thoroughly.)",
    E: "Second — correct refusal with GP referral, appropriate given symptom duration. (Golden Rule 1 — patient safety always comes first: correctly declines the unsafe option and refers on given symptom duration.)",
    D: "Third — offers supportive treatment with safety netting, but misses the opportunity to explain the MHRA restriction. (Priority Pyramid level 2 — patient-centred care: offers supportive treatment and safety netting, but misses explaining the restriction itself.)",
    B: "Fourth — insufficient assessment, no safety netting, does not address concerns about symptom duration. (Priority Pyramid level 4 — gather information: doesn't explore symptoms enough or safety-net before sending them off.)",
    A: "Least appropriate — supplies a medicine that is contraindicated in this age group; directly breaches MHRA guidance. (Golden Rule 1 — patient safety always comes first: supplying a contraindicated medicine directly breaches MHRA guidance.)"
  }
},

{
  id: "sjt_017",
  theme: "Communication",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mr Williams is visually impaired and has come to collect his prescription. He tells you he struggles to read medication labels and has been confused about his dosing schedule.",
  options: {
    A: "Ask Mr Williams about his specific needs, offer large-print labels, explore options such as a dosette box or blister pack service, and arrange a medication management review.",
    B: "Tell Mr Williams to ask a family member to read the label to him.",
    C: "Provide the medication with standard labelling and suggest he uses a magnifying glass.",
    D: "Offer large-print labels today and suggest a follow-up appointment to discuss additional support.",
    E: "Offer large-print labels and give him a full verbal explanation of each medication and his dosing schedule today."
  },
  correctOrder: ["A", "D", "E", "C", "B"],
  explanation: {
    rationale: "Pharmacists must make reasonable adjustments for patients with disabilities. Multiple solutions exist and should be explored rather than simply redirected.",
    A: "Most appropriate — person-centred, explores needs, offers multiple solutions, arranges formal review. (Core theme: Communication: explores his specific needs and offers multiple solutions plus a formal review.)",
    D: "Second — immediate practical help plus structured follow-up. (Core theme: Communication: immediate practical help plus a structured follow-up.)",
    E: "Third — immediate practical help and verbal support, though no formal review or longer-term planning. (Core theme: Communication: immediate help and verbal support, though without a longer-term plan.)",
    C: "Fourth — inadequate adjustment; suggesting a magnifying glass does not address the root problem. (Core theme: Communication: a magnifying glass doesn't actually solve the root problem he described.)",
    B: "Least appropriate — delegating the patient's care to a family member undermines his independence and does not fulfil the pharmacy's duty of care. (Priority Pyramid level 2 — patient-centred care: handing his care to a family member undermines his independence rather than adjusting for his needs.)"
  }
},

{
  id: "sjt_018",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Near the end of your afternoon shift, an elderly man, Mr Chen, comes into the pharmacy confused. He cannot remember where he lives, how he got there, or any family members to contact. He has no medication or ID on him.",
  options: {
    A: "Ask Mr Chen to wait in the dispensary and continue your shift, planning to deal with it once finished.",
    B: "Call 999 and stay with Mr Chen until help arrives, informing your supervising pharmacist.",
    C: "Offer Mr Chen a glass of water and suggest he waits to see if he feels better.",
    D: "Ask Mr Chen if he has a bus pass or any ID with an address and suggest he tries to find his way home.",
    E: "Immediately alert your supervising pharmacist, ensure one team member stays with Mr Chen at all times, and call emergency services."
  },
  correctOrder: ["E", "B", "A", "C", "D"],
  explanation: {
    rationale: "An acutely confused elderly person who cannot identify where they live or who they are is a medical emergency. Calling emergency services while ensuring safety is the correct response.",
    E: "Most appropriate — involves supervisor, maintains continuous supervision, calls emergency services. (Priority Pyramid level 1 — immediate safety: supervisor involved, continuous supervision maintained, emergency services called.)",
    B: "Second — calls emergency services and stays with Mr Chen; correct but less structured than E. (Priority Pyramid level 1 — immediate safety: correctly calls emergency services and stays with him, just less structured than the top answer.)",
    A: "Third — keeps patient in pharmacy (safe) but introduces unacceptable delay to emergency response. (Priority Pyramid level 1 — immediate safety: keeps him safe in the pharmacy but delays the emergency response unacceptably.)",
    C: "Fourth — does not recognise the medical emergency; water and waiting is wholly inadequate. (Priority Pyramid level 1 — immediate safety: fails to recognise this as a medical emergency at all.)",
    D: "Least appropriate — sending a confused and potentially physically unwell person out alone is dangerous and could be fatal. (Priority Pyramid level 1 — immediate safety: sending a confused, possibly unwell person out alone could be fatal.)"
  }
},

{
  id: "sjt_019",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A heavily pregnant woman comes in very distressed. She has had a severe headache, blurred vision, and swelling in her hands and face for the past hour. She has come to buy paracetamol.",
  options: {
    A: "Sell her the paracetamol as she requested and advise her to rest.",
    B: "Advise her not to buy paracetamol but go straight to the maternity unit or A&E — explain that her symptoms may be serious.",
    C: "Suggest she takes paracetamol and calls her midwife later if still worried.",
    D: "Recognise the symptoms as potential pre-eclampsia, explain these are emergency symptoms, advise her to call 999 or go immediately to A&E, and offer to call for her.",
    E: "Immediately recognise these as red flags for pre-eclampsia, involve your supervising pharmacist, advise her to call 999, offer to call for her, and ensure she does not leave unaccompanied until help is arranged."
  },
  correctOrder: ["E", "D", "B", "C", "A"],
  explanation: {
    rationale: "Severe headache, visual disturbance, and facial/hand oedema in pregnancy are classic pre-eclampsia red flags. This is a life-threatening emergency requiring immediate 999 response.",
    E: "Most appropriate — immediate recognition, supervisor involved, emergency services called, patient not left alone. (Priority Pyramid level 1 — immediate safety: immediate recognition, supervisor involved, emergency services called, patient not left alone.)",
    D: "Second — correct emergency recognition and action, though supervisor not explicitly involved. (Priority Pyramid level 1 — immediate safety: correct emergency recognition and action, though the supervisor isn't explicitly brought in.)",
    B: "Third — correct direction, but less active and does not recognise the severity of the emergency. (Priority Pyramid level 1 — immediate safety: correct direction, but less active than fully recognising the severity.)",
    C: "Fourth — minimises a potentially fatal emergency; paracetamol does not address the underlying crisis. (Priority Pyramid level 1 — immediate safety: minimises a potentially fatal emergency.)",
    A: "Least appropriate — selling paracetamol and advising rest in the context of possible pre-eclampsia could directly contribute to maternal or foetal death. (Priority Pyramid level 1 — immediate safety: selling paracetamol here could directly contribute to a maternal or foetal death.)"
  }
},

{
  id: "sjt_020",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You receive feedback from your pre-registration tutor stating that your clinical knowledge in dermatology is below the expected standard at this stage of training. Your assessment is in six weeks.",
  options: {
    A: "Thank your tutor for the feedback, create a structured study plan for dermatology using the GPhC framework, identify specific knowledge gaps, and arrange a progress review with your tutor in two weeks.",
    B: "Reassure your tutor you will look into it when you have more time, as your current placement is very busy.",
    C: "Focus on self-directed reading about dermatology and mention your progress at your next scheduled tutorial.",
    D: "Ignore the feedback as you feel your clinical knowledge is adequate and your tutor is being overly critical.",
    E: "Ask your tutor for specific resources and guidance on priority areas, and set a personal learning target for the next two weeks."
  },
  correctOrder: ["A", "E", "C", "B", "D"],
  explanation: {
    rationale: "Receiving and acting on feedback is a GPhC standard. Responding with a structured, time-bound plan demonstrates professional accountability.",
    A: "Most appropriate — structured plan, uses the GPhC framework, builds in a scheduled review with the tutor. (Core theme: Personal Development: structured, framework-based plan with a scheduled review is the strongest response to feedback.)",
    E: "Second — seeks targeted guidance and sets a learning goal; proactive but lacks the formal plan and review. (Core theme: Personal Development: proactive and goal-setting, though lacking the formal plan and review point.)",
    C: "Third — self-directed effort without a framework or scheduled check-in; better than ignoring but insufficiently structured. (Core theme: Personal Development: self-directed effort is good but lacks structure or a scheduled check-in.)",
    B: "Fourth — defers the response with minimal commitment; does not demonstrate professional engagement. (Core theme: Personal Development: minimal commitment doesn't demonstrate real professional engagement with the feedback.)",
    D: "Least appropriate — dismissing professional feedback from your trainer fails GPhC continuing professional development standards. (Core theme: Personal Development: dismissing feedback from your trainer fails the GPhC expectation to act on development needs.)"
  }
},

// ===== PART 2: MULTI_SELECT (Q21–Q35) =====
// Select exactly 3 of the options A–H.

{
  id: "sjt_021",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You discover that the pharmacy's controlled drug stock has not been reconciled correctly for the past month. There is a significant discrepancy. When you raise it with your supervising pharmacist, they say: 'Don't worry about it, I'll sort it out eventually.'",
  options: {
    A: "Accept your supervisor's response and do not raise it further.",
    B: "Correct the controlled drug register yourself without informing anyone.",
    C: "Document your concern in writing and record the response you received from your supervisor.",
    D: "Report the pharmacy directly to the GPhC online before taking any internal steps.",
    E: "Escalate to the pharmacy owner or superintendent pharmacist, as this involves patient safety and legal compliance.",
    F: "Seek guidance from your pre-registration tutor on how to handle this situation professionally.",
    G: "Ask the dispensing technician to deal with it as it is not your responsibility.",
    H: "Wait one week to see if your supervisor resolves it before taking any further action."
  },
  correctAnswers: ["C", "E", "F"],
  explanation: {
    rationale: "A significant controlled drug discrepancy is a legal and patient safety matter. You must document, escalate internally, and seek guidance — not correct records yourself or delay action.",
    A: "Incorrect — accepting complacency about a CD discrepancy falls below professional standards. (Golden Rule 1 — patient safety always comes first: accepting complacency about a safety/legal issue falls below this standard.)",
    B: "Incorrect — altering the CD register without authorisation is illegal. (Golden Rule 7 — falsifying records is a fitness to practise matter: altering the register yourself without authorisation is exactly this kind of breach.)",
    C: "Correct — contemporaneous documentation of your concern and the response received is essential. (Golden Rule 4 — document everything contemporaneously.)",
    D: "Incorrect — GPhC reporting without exhausting internal escalation first is premature. (Golden Rule 5 — raise concerns directly before going to senior management: GPhC reporting before exhausting internal escalation is premature.)",
    E: "Correct — the pharmacy owner or superintendent pharmacist is the appropriate escalation for a CD compliance failure. (Golden Rule 5 — raise concerns directly before going to senior management: this is the correct internal escalation route for a CD compliance failure.)",
    F: "Correct — your pre-reg tutor can provide professional guidance on navigating this difficult situation. (Golden Rule 3 — never act outside your competence: seeking guidance from your tutor is the right move when navigating a difficult situation alone.)",
    G: "Incorrect — CD governance is not a dispensing technician responsibility and cannot be delegated to them. (Golden Rule 9 — supervision: CD governance is a pharmacist responsibility, not something to delegate to a technician.)",
    H: "Incorrect — a CD discrepancy is a legal matter; a week's delay is not acceptable. (Golden Rule 1 — patient safety always comes first: a week's delay on a legal/safety matter is not acceptable.)"
  }
},

{
  id: "sjt_022",
  theme: "Team Working",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You are on a hospital ward and notice a nurse has transcribed 'Methotrexate 2.5mg daily' on a patient's drug chart when the intended dose is 2.5mg weekly. The nurse is busy but the dose has not yet been administered.",
  options: {
    A: "Wait until the nurse is less busy before mentioning it.",
    B: "Correct the drug chart yourself as the error is obvious.",
    C: "Alert the nurse immediately and calmly to the transcription error, explaining the risk of daily methotrexate dosing.",
    D: "Ensure the medication is not administered until the prescriber has formally corrected the chart.",
    E: "Escalate to your supervising pharmacist and the prescribing doctor to have the chart corrected through the proper clinical channel.",
    F: "Note the near-miss in your reflective log and continue with your other tasks.",
    G: "Report the nurse to the ward manager before speaking to her.",
    H: "Contact the patient's family to inform them of the error."
  },
  correctAnswers: ["C", "D", "E"],
  explanation: {
    rationale: "Methotrexate prescribed daily instead of weekly is a known life-threatening error. It must be intercepted before administration and corrected through the proper prescribing authority.",
    A: "Incorrect — any delay when a patient is at risk of receiving daily methotrexate is unacceptable. (Golden Rule 1 — patient safety always comes first: any delay when a patient is at risk of a dangerous dose is unacceptable.)",
    B: "Incorrect — only the prescriber can formally correct a drug chart. (Golden Rule 9 — supervision: only the prescriber can formally correct a drug chart.)",
    C: "Correct — immediate, direct communication with the nurse prevents the error being administered. (Priority Pyramid level 1 — immediate safety: direct, immediate communication with the nurse prevents the error being given.)",
    D: "Correct — the medication must be held until the chart is formally corrected by the prescriber. (Priority Pyramid level 1 — immediate safety: holding the dose until the chart is formally corrected keeps the patient safe in the meantime.)",
    E: "Correct — your supervisor and the prescriber must be involved to authorise the formal correction. (Priority Pyramid level 5 — escalate proportionately: involves your supervisor and the prescriber to authorise the correction properly.)",
    F: "Incorrect — documenting without acting on an active patient safety risk is insufficient. (Golden Rule 1 — patient safety always comes first: documenting without acting on an active risk isn't enough.)",
    G: "Incorrect — escalating to management before speaking to the nurse directly is disproportionate as a first step. (Golden Rule 5 — raise concerns directly before going to senior management: escalating to management before speaking to the nurse directly is disproportionate as a first step.)",
    H: "Incorrect — family notification is not appropriate at this stage and is not your decision to make. (Core theme: Confidentiality & Consent: contacting the family isn't appropriate at this stage and isn't your decision to make.)"
  }
},

{
  id: "sjt_023",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A patient with confirmed Clostridioides difficile (C. diff) infection has been admitted to the ward. You need to visit the ward to assist with medication supply.",
  options: {
    A: "Follow enhanced contact precautions: wear gloves and apron on the ward, and wash hands with soap and water (not alcohol gel) when leaving.",
    B: "Familiarise yourself with the hospital's C. diff isolation policy before entering the ward.",
    C: "Remind any colleagues accompanying you that C. diff requires soap and water for hand hygiene — alcohol gel is ineffective against C. diff spores.",
    D: "Decline to attend the ward as visiting isolation rooms is not in your pre-reg job description.",
    E: "Use alcohol hand gel as this is sufficient for all hospital-acquired infections.",
    F: "Ask the nurse to bring the patient to the pharmacy so you can avoid the isolation area.",
    G: "Attend the ward in your normal uniform without additional precautions — C. diff is only spread by direct contact with faeces.",
    H: "Ask your supervisor to go instead as you are not vaccinated against C. diff."
  },
  correctAnswers: ["A", "B", "C"],
  explanation: {
    rationale: "C. diff spores are resistant to alcohol-based hand gels. Soap and water, appropriate PPE, and knowledge of isolation policy are all essential before entering the ward.",
    A: "Correct — correct PPE and soap/water hand hygiene for C. diff isolation. (Core theme: Infection Control & Safety: correct PPE and soap/water hygiene for C. diff isolation.)",
    B: "Correct — knowing the isolation policy before entering protects both you and other patients. (Priority Pyramid level 4 — gather information: knowing the isolation policy before entering protects you and other patients.)",
    C: "Correct — educating colleagues about the soap/water requirement is an important safety step. (Core theme: Infection Control & Safety: educating colleagues about the soap/water requirement helps prevent a wider breach.)",
    D: "Incorrect — refusing is inappropriate and would leave patients without timely medication. (Golden Rule 1 — patient safety always comes first: refusing to attend leaves patients without timely medication.)",
    E: "Incorrect — alcohol gel does not kill C. diff spores; this is a critical infection control point. (Core theme: Infection Control & Safety: alcohol gel does not kill C. diff spores — a critical infection control fact.)",
    F: "Incorrect — moving an isolated patient outside their room risks spreading C. diff. (Golden Rule 1 — patient safety always comes first: moving an isolated patient risks spreading the infection.)",
    G: "Incorrect — C. diff is spread via the faecal-oral route, including environmental surfaces; PPE is necessary. (Core theme: Infection Control & Safety: C. diff spreads via the faecal-oral route including surfaces, so PPE is necessary.)",
    H: "Incorrect — there is no vaccine for C. diff; this is not a valid reason to decline. (Core theme: Infection Control & Safety: there is no vaccine for C. diff, so this isn't a valid reason to decline.)"
  }
},

{
  id: "sjt_024",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A patient presents with a new prescription for lithium 400mg twice daily. As a pre-registration pharmacist, you are about to dispense it.",
  options: {
    A: "Confirm the patient has been counselled on lithium toxicity signs (tremor, nausea, confusion) and the importance of stable fluid and salt intake.",
    B: "Check whether the patient has a lithium monitoring booklet and that recent lithium levels, renal function, and thyroid function have been checked.",
    C: "Verify with your supervising pharmacist before dispensing, as lithium is a narrow therapeutic index drug requiring additional clinical checks.",
    D: "Dispense without additional checks as the prescription has been signed by a GP.",
    E: "Check only that the dose is within the BNF range and dispense.",
    F: "Ask the patient if they have taken lithium before; if so, dispense without further checks.",
    G: "Counsel the patient on all side effects listed in the BNF regardless of time constraints.",
    H: "Withhold dispensing entirely until the patient provides a complete list of their other medications."
  },
  correctAnswers: ["A", "B", "C"],
  explanation: {
    rationale: "Lithium is a narrow therapeutic index drug requiring specific counselling, monitoring checks, and appropriate supervision before dispensing.",
    A: "Correct — toxicity counselling is a mandatory safety step for every lithium dispensing. (Golden Rule 1 — patient safety always comes first: toxicity counselling is a mandatory safety step for every lithium dispensing.)",
    B: "Correct — lithium monitoring booklet and recent blood results must be checked; dispensing without them is unsafe. (Priority Pyramid level 4 — gather information: checking the monitoring booklet and recent results is essential before dispensing an NTI drug.)",
    C: "Correct — for a narrow therapeutic index drug, supervisor involvement is appropriate for a pre-reg. (Golden Rule 3 — never act outside your competence: involving your supervisor for a narrow therapeutic index drug is the right call.)",
    D: "Incorrect — a GP signature alone does not fulfil the pharmacist's clinical check responsibilities for NTI drugs. (Golden Rule 3 — never act outside your competence: a GP signature alone doesn't fulfil the pharmacist's own clinical check.)",
    E: "Incorrect — dose range alone is insufficient; monitoring status must also be verified. (Priority Pyramid level 4 — gather information: dose range alone is insufficient without checking monitoring status.)",
    F: "Incorrect — previous lithium use does not remove the obligation to check current monitoring. (Priority Pyramid level 4 — gather information: previous use doesn't remove the need to check current monitoring.)",
    G: "Incorrect — listing all 20+ BNF side effects is not targeted and reduces the impact of the key safety messages. (Core theme: Communication: listing every side effect isn't targeted and dilutes the key safety messages.)",
    H: "Incorrect — withholding without a specific clinical reason is overly restrictive and delays care. (Priority Pyramid level 3 — least disruptive action: withholding without a specific clinical reason is overly restrictive.)"
  }
},

{
  id: "sjt_025",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You are performing medicines reconciliation for Mr Blackwell, a newly admitted elderly patient on 12 regular medications. He is confused and has no medication list with him. You are having difficulty obtaining an accurate history.",
  options: {
    A: "Document what Mr Blackwell tells you and proceed with the admission without further checks.",
    B: "Write 'unable to obtain history' and skip the medicines reconciliation.",
    C: "Contact Mr Blackwell's usual community pharmacy and request a current medication list.",
    D: "Ask Mr Blackwell's family member or carer (if contactable) whether they can provide or photograph his medications.",
    E: "Assume his medications match a typical 80-year-old with similar conditions and proceed.",
    F: "Use only the GP referral letter as the medication list without cross-referencing.",
    G: "Document the list as complete even though you know information is missing.",
    H: "Escalate to your supervising pharmacist, explain the difficulty, and ask for guidance on completing the reconciliation safely."
  },
  correctAnswers: ["C", "D", "H"],
  explanation: {
    rationale: "Medicines reconciliation is a patient safety process. When primary sources are unavailable, use secondary sources (community pharmacy, carer) and involve your supervisor — never document incomplete information as complete.",
    A: "Incorrect — an incomplete history accepted without follow-up could lead to missed interactions or omissions. (Priority Pyramid level 4 — gather information: accepting an incomplete history without further checks risks missed interactions.)",
    B: "Incorrect — skipping medicines reconciliation entirely fails the duty of care to the patient. (Golden Rule 1 — patient safety always comes first: skipping reconciliation entirely fails the duty of care.)",
    C: "Correct — the community pharmacy holds an authoritative, up-to-date medication list. (Priority Pyramid level 4 — gather information: the community pharmacy holds an authoritative, current medication list.)",
    D: "Correct — family or carers often hold or can retrieve current medication information. (Priority Pyramid level 4 — gather information: family or carers can often retrieve accurate medication information.)",
    E: "Incorrect — assuming medication profiles based on demographics is dangerous. (Priority Pyramid level 4 — gather information: assuming a medication profile from demographics is dangerous, not gathering real information.)",
    F: "Incorrect — GP referral letters are frequently incomplete; cross-referencing is essential. (Priority Pyramid level 4 — gather information: a referral letter alone is frequently incomplete without cross-referencing.)",
    G: "Incorrect — falsifying a clinical record is a fitness to practise matter. (Golden Rule 7 — falsifying records is a fitness to practise matter: documenting an incomplete list as complete is exactly this.)",
    H: "Correct — escalating to your supervisor when you encounter difficulty is the appropriate professional response. (Golden Rule 9 — supervision: escalating when you hit difficulty is the appropriate professional response.)"
  }
},

{
  id: "sjt_026",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "An 18-year-old man, Tyler, asks to speak to a pharmacist privately. He discloses that he has been experiencing thoughts of self-harm and feels hopeless. He has not told anyone else.",
  options: {
    A: "Tell Tyler that the pharmacy is not a mental health service and suggest he comes back another time.",
    B: "Take Tyler to the consultation room immediately and listen to him without judgement.",
    C: "Ask Tyler if he is in immediate danger and whether he has access to means to harm himself.",
    D: "Signpost Tyler to appropriate support — Samaritans, his GP, or a local mental health crisis line — and offer to call together if helpful.",
    E: "Tell Tyler that feeling hopeless is normal at his age and he will feel better soon.",
    F: "Call 999 immediately without first assessing whether Tyler is in immediate danger.",
    G: "Document the conversation and return to your other customers.",
    H: "Suggest Tyler speak to a family member rather than a pharmacist."
  },
  correctAnswers: ["B", "C", "D"],
  explanation: {
    rationale: "A disclosure of self-harm ideation requires a non-judgemental response, a brief risk assessment, and appropriate signposting — not dismissal, minimisation, or disproportionate escalation.",
    A: "Incorrect — dismissing a person disclosing self-harm thoughts is harmful and a professional failure. (Priority Pyramid level 1 — immediate safety: dismissing a disclosure of self-harm thoughts is a serious professional failure.)",
    B: "Correct — immediate private, empathetic listening is the foundation of a safe response. (Priority Pyramid level 2 — patient-centred care: immediate, private, non-judgemental listening is the foundation of a safe response.)",
    C: "Correct — assessing immediate risk is essential before deciding on the appropriate response. (Priority Pyramid level 1 — immediate safety: a brief risk assessment is essential before deciding what happens next.)",
    D: "Correct — appropriate signposting with active support (offering to call together) is best practice. (Priority Pyramid level 5 — escalate proportionately: appropriate signposting with active support is best practice here.)",
    E: "Incorrect — minimising a disclosure of self-harm thoughts can prevent the person from seeking help. (Priority Pyramid level 1 — immediate safety: minimising his disclosure could stop him seeking help again.)",
    F: "Incorrect — calling 999 before any risk assessment may be disproportionate and could deter future disclosure. (Priority Pyramid level 5 — escalate proportionately: calling 999 before any risk assessment may be disproportionate and could deter future disclosure.)",
    G: "Incorrect — documenting without acting is not a safe or appropriate response. (Priority Pyramid level 1 — immediate safety: documenting without acting isn't a safe response to a disclosure like this.)",
    H: "Incorrect — delegating to a family member is not appropriate; the pharmacist has a duty of care. (Core theme: Patient-Centred Care: delegating to a family member doesn't meet the pharmacist's own duty of care.)"
  }
},

{
  id: "sjt_027",
  theme: "Communication",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You counsel Mrs Walker, 65, who is starting a new inhaler regime for COPD. She has never used an inhaler before. At the end, she says 'yes, I understand' when asked if she has questions. You are not confident she has truly understood.",
  options: {
    A: "Use the teach-back method — ask Mrs Walker to demonstrate the inhaler technique to you.",
    B: "Ask Mrs Walker to explain in her own words when she would use each inhaler and what each one is for.",
    C: "Accept her answer and document that counselling has been completed.",
    D: "Offer Mrs Walker a follow-up appointment in 1–2 weeks to check her technique and how she is getting on.",
    E: "Provide a written information sheet and tell her to read it at home if she has questions.",
    F: "Invite her family member waiting outside to come in and receive the counselling instead.",
    G: "Give her the pharmacy helpline number and end the consultation.",
    H: "Tell her that if she says she understands, you must accept that and move on."
  },
  correctAnswers: ["A", "B", "D"],
  explanation: {
    rationale: "Verbal assent alone is not evidence of understanding, especially for new inhaler technique. Teach-back and explain-back methods are the gold standard for confirming comprehension.",
    A: "Correct — teach-back via demonstration is the gold standard for inhaler technique assessment. (Core theme: Communication: teach-back via demonstration is the gold standard for confirming inhaler technique.)",
    B: "Correct — verbal explain-back confirms understanding of dosing schedule and purpose. (Core theme: Communication: explain-back confirms understanding of dosing and purpose.)",
    C: "Incorrect — documenting counselling as complete when understanding has not been verified is unsafe. (Core theme: Communication: accepting verbal assent as proof of understanding is unsafe for a new technique like this.)",
    D: "Correct — a scheduled follow-up is important for COPD management and technique reinforcement. (Core theme: Communication: a scheduled follow-up reinforces technique and supports ongoing COPD management.)",
    E: "Incorrect — providing written information without verifying understanding is insufficient. (Core theme: Communication: written information alone doesn't verify she has actually understood.)",
    F: "Incorrect — counselling a carer instead of the competent patient is not appropriate. (Core theme: Communication: counselling a family member instead of the competent patient bypasses her own understanding.)",
    G: "Incorrect — ending the consultation without confirming understanding fails the duty of care. (Core theme: Communication: ending the consultation without confirming understanding fails the duty of care.)",
    H: "Incorrect — verbal assent does not equal comprehension; accepting it without checking is below professional standards. (Core theme: Communication: verbal assent alone was never reliable evidence of comprehension.)"
  }
},

{
  id: "sjt_028",
  theme: "Confidentiality & Consent",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A man telephones the pharmacy claiming to be a police officer. He states he needs to know whether a named patient, Mr Davidson, has been prescribed methadone, saying time is critical and he cannot go through official channels.",
  options: {
    A: "Decline to provide any patient information and explain that patient records are confidential.",
    B: "Provide the requested information as you believe it is a genuine police enquiry.",
    C: "Explain that disclosing prescription information requires a formal written request and valid legal authority such as a court order or police production order.",
    D: "Ask your supervising pharmacist to confirm whether verbal police requests override patient confidentiality.",
    E: "Offer to call the police back on an independently verified number, and then share the information if confirmed.",
    F: "Consult your supervising pharmacist immediately about the call before taking any further action.",
    G: "Note the caller's details and promise to call them back, then log the call in the dispensary records.",
    H: "Explain that you personally cannot help and provide the supervising pharmacist's mobile number."
  },
  correctAnswers: ["A", "C", "F"],
  explanation: {
    rationale: "Patient confidentiality cannot be waived by a verbal police request, however urgent. Formal legal authority is required, and a pre-reg must involve their supervisor before taking any action.",
    A: "Correct — the immediate response to any verbal request for confidential patient data is to decline. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy: the correct default response to any verbal request.)",
    B: "Incorrect — providing information on a verbal request, even to police, is a serious confidentiality breach. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy: a verbal request, even from someone claiming to be police, is a serious breach if acted on.)",
    C: "Correct — explaining the correct legal process (production order, court order) is appropriate. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy: explaining the correct legal process for disclosure is appropriate.)",
    D: "Incorrect — this is factually misframed; verbal police requests never override confidentiality. Asking supervisor in this way could create confusion. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy: verbal police requests never override confidentiality, so this framing is itself misleading.)",
    E: "Incorrect — even a verified phone call to police does not authorise informal verbal disclosure. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy: even a verified call doesn't authorise informal verbal disclosure.)",
    F: "Correct — immediate supervisor involvement before any action is taken is essential. (Golden Rule 9 — supervision: bringing in your supervisor before taking any action is essential here.)",
    G: "Incorrect — logging without protecting confidentiality risks the call becoming a de facto disclosure. (Golden Rule 2 — you cannot confirm or deny whether any patient attended a pharmacy: logging details without protecting confidentiality risks becoming a disclosure in itself.)",
    H: "Incorrect — providing the supervisor's personal mobile number is inappropriate. (Core theme: Confidentiality & Consent: sharing a supervisor's personal mobile number is inappropriate regardless of the caller's claims.)"
  }
},

{
  id: "sjt_029",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A doctor asks you to authorise a dose change on the hospital system for a drug with dose-dependent toxicity. The doctor is about to go to theatre and says the nurse agrees. You are a pre-registration pharmacist.",
  options: {
    A: "Authorise the dose change as the doctor has requested it and the nurse agrees.",
    B: "Make the change but add a note that it was at the doctor's verbal request.",
    C: "Decline to make the change, explaining that as a pre-reg you are not authorised to make independent prescribing decisions.",
    D: "Ask the nurse to make the change as she is a qualified clinician.",
    E: "Contact the on-call pharmacist or your supervising pharmacist immediately to take over.",
    F: "Wait until the doctor returns from theatre before taking any action.",
    G: "Document that you were asked and refused, then leave without ensuring the issue is escalated.",
    H: "Alert the ward sister to the situation and the delay in getting the dose change authorised, so appropriate patient monitoring can continue in the interim."
  },
  correctAnswers: ["C", "E", "H"],
  explanation: {
    rationale: "A pre-reg cannot authorise prescribing decisions. The correct response is to decline, escalate to a registered pharmacist, and ensure patient safety is maintained during the delay.",
    A: "Incorrect — authorising a prescribing decision outside your competence is dangerous and professionally unacceptable. (Golden Rule 9 — supervision: pre-regs are not authorised to make independent prescribing decisions, regardless of who agrees.)",
    B: "Incorrect — making the change regardless of the note still puts you outside your remit. (Golden Rule 9 — supervision: adding a note doesn't change that the decision itself is outside your remit.)",
    C: "Correct — clearly declining with a clear explanation of your scope is the right first step. (Golden Rule 3 — never act outside your competence: clearly declining and explaining your scope is the right first step.)",
    D: "Incorrect — nurses are not authorised to make independent prescribing decisions either. (Golden Rule 9 — supervision: nurses aren't authorised to make independent prescribing decisions either.)",
    E: "Correct — immediate escalation to a registered pharmacist is essential. (Priority Pyramid level 5 — escalate proportionately: immediate escalation to a registered pharmacist is essential.)",
    F: "Incorrect — waiting without escalation or monitoring plan risks patient harm. (Golden Rule 1 — patient safety always comes first: waiting without escalating or a monitoring plan risks harm in the meantime.)",
    G: "Incorrect — declining without ensuring escalation has taken place fails the patient. (Priority Pyramid level 5 — escalate proportionately: declining without ensuring escalation happens still fails the patient.)",
    H: "Correct — informing the ward sister ensures monitoring continues and patient safety is maintained while the prescribing issue is resolved. (Golden Rule 1 — patient safety always comes first: keeping the ward sister informed maintains monitoring while the prescribing issue is resolved.)"
  }
},

{
  id: "sjt_030",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You witness your supervising pharmacist dispensing opioid medication to a new patient without conducting a consultation, without checking the medication history, and while taking a personal phone call. You are concerned the dispensing fell below professional standards.",
  options: {
    A: "Make a contemporaneous note of what you observed, including the date, time, and specific concerns.",
    B: "Raise your concerns directly with the supervising pharmacist at an appropriate moment, framing it as seeking to understand the process.",
    C: "Tell the patient that the pharmacist dispensed their medication incorrectly.",
    D: "File a complaint directly with the GPhC without any other steps.",
    E: "Assume the pharmacist knows what they are doing and it is not your place to question them.",
    F: "Tell other staff members what you observed before speaking to the pharmacist.",
    G: "If your concern is not addressed after raising it directly, escalate through the pharmacy's governance structure — pharmacy owner or superintendent pharmacist.",
    H: "Ask the patient to return so you can repeat the dispensing check yourself."
  },
  correctAnswers: ["A", "B", "G"],
  explanation: {
    rationale: "Witnessing potential sub-standard practice requires documentation, direct conversation first, and structured escalation if unresolved — not gossip, external reporting without internal steps, or undermining the pharmacist to patients.",
    A: "Correct — contemporaneous documentation of observed concerns is essential. (Golden Rule 4 — document everything contemporaneously.)",
    B: "Correct — raising the concern directly and professionally with the pharmacist is the appropriate first step. (Golden Rule 5 — raise concerns directly before going to senior management: speaking to the pharmacist directly first is the correct first step.)",
    C: "Incorrect — undermining the supervising pharmacist to the patient is inappropriate and could harm trust. (Core theme: Confidentiality & Consent: undermining a colleague to the patient is inappropriate and could damage trust.)",
    D: "Incorrect — GPhC reporting without prior internal escalation is premature for a single observed incident. (Golden Rule 5 — raise concerns directly before going to senior management: GPhC reporting before any internal step is premature for a single observed incident.)",
    E: "Incorrect — deferring to seniority when you have genuine concerns about patient safety is a professional failure. (Golden Rule 10 — professional integrity is about what you do when no one is watching: deferring to seniority when you have a genuine safety concern falls short of this standard.)",
    F: "Incorrect — discussing the incident with other staff before speaking to the pharmacist is gossip, not governance. (Golden Rule 5 — raise concerns directly before going to senior management: discussing it with other staff first is gossip, not proper governance.)",
    G: "Correct — if the direct conversation does not resolve the concern, structured internal escalation is the appropriate next step. (Golden Rule 5 — raise concerns directly before going to senior management: this is the correct next step if the direct conversation doesn't resolve it.)",
    H: "Incorrect — repeating the dispensing check yourself is outside your remit and may cause confusion for the patient. (Golden Rule 9 — supervision: repeating the dispensing check yourself is outside your remit and could confuse the patient.)"
  }
},

{
  id: "sjt_031",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "During a medicines use review, Mr Grant, 78, becomes tearful and discloses that he has been very lonely since his wife died six months ago and sometimes forgets his tablets because he sees no point. He is not expressing suicidal ideation.",
  options: {
    A: "Redirect Mr Grant back to the medication discussion as that is the purpose of the appointment.",
    B: "Acknowledge Mr Grant's grief and loneliness with empathy, and listen without rushing him.",
    C: "Prescribe an antidepressant as his low mood is likely affecting medication adherence.",
    D: "Signpost Mr Grant to appropriate social support — Age UK, bereavement counselling, or his GP for mental health support.",
    E: "Gently explore his non-adherence and discuss whether a dosette box or carer support might help.",
    F: "Document 'non-compliant' and end the review.",
    G: "Call his family without his consent to inform them he is struggling.",
    H: "Tell him many people feel this way after bereavement and that he should focus on his medication."
  },
  correctAnswers: ["B", "E", "D"],
  explanation: {
    rationale: "A patient disclosing loneliness and grief during a medicines review deserves empathetic acknowledgement. Practical adherence support and appropriate signposting are both part of person-centred care.",
    A: "Incorrect — ignoring a significant psychosocial disclosure is dismissive and fails the whole-person approach. (Priority Pyramid level 2 — patient-centred care: redirecting away from a significant disclosure ignores what the patient needs right now.)",
    B: "Correct — empathetic listening is the foundation of a therapeutic relationship and must come first. (Priority Pyramid level 2 — patient-centred care: empathetic listening has to come first before anything else.)",
    C: "Incorrect — pharmacists cannot prescribe medications. (Golden Rule 3 — never act outside your competence: pharmacists cannot prescribe medications.)",
    D: "Correct — appropriate signposting to social and mental health support is within the pharmacist's role. (Priority Pyramid level 5 — escalate proportionately: signposting to social and mental health support is within the pharmacist's role.)",
    E: "Correct — practical adherence support addresses the direct medication safety concern while respecting the patient's situation. (Priority Pyramid level 2 — patient-centred care: practical adherence support addresses the safety concern while respecting his situation.)",
    F: "Incorrect — labelling a patient as 'non-compliant' without understanding the reason reflects poor practice. (Priority Pyramid level 2 — patient-centred care: labelling him 'non-compliant' without understanding why is the opposite of person-centred care.)",
    G: "Incorrect — calling family without the patient's consent is a confidentiality breach. (Core theme: Confidentiality & Consent: calling family without his consent is a confidentiality breach.)",
    H: "Incorrect — minimising grief and redirecting to medication is dismissive and therapeutically counterproductive. (Priority Pyramid level 2 — patient-centred care: minimising his grief and redirecting to medication is dismissive.)"
  }
},

{
  id: "sjt_032",
  theme: "Team Working",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A locum pharmacist covering the past two days has been rude to dispensing technicians and counter staff, making derogatory comments about their competence in front of patients. Staff morale is visibly low. The locum is due in tomorrow.",
  options: {
    A: "Confront the locum in the dispensary in front of other staff and tell them their behaviour is unacceptable.",
    B: "Speak privately to your pre-registration tutor or a trusted supervisor about the situation.",
    C: "Tell the affected staff members to toughen up as workplace conflict is normal.",
    D: "Document specific incidents you have witnessed, including dates and what was said.",
    E: "Ignore the situation as the locum is temporary and will be gone soon.",
    F: "Report the behaviour to the pharmacy owner or manager, providing specific examples of what you observed.",
    G: "Confront the locum publicly at the start of their next shift to prevent further incidents.",
    H: "Ask all staff to collectively refuse to work with the locum tomorrow."
  },
  correctAnswers: ["B", "D", "F"],
  explanation: {
    rationale: "Bullying and unprofessional behaviour must be addressed formally with documentation. Pre-regs should seek guidance and use proper reporting channels rather than public confrontation or informal collective action.",
    A: "Incorrect — public confrontation escalates conflict and is not a professional approach. (Golden Rule 5 — raise concerns directly before going to senior management: public confrontation escalates conflict rather than resolving it properly.)",
    B: "Correct — seeking guidance from your tutor or supervisor is appropriate for a pre-reg navigating a difficult situation. (Golden Rule 5 — raise concerns directly before going to senior management: seeking guidance from your tutor first is appropriate.)",
    C: "Incorrect — normalising bullying dismisses the genuine impact on staff and fails the duty to maintain a safe working environment. (Core theme: Team Working: normalising bullying dismisses its real impact on staff.)",
    D: "Correct — detailed contemporaneous documentation of specific incidents is essential for any formal complaint. (Golden Rule 4 — document everything contemporaneously.)",
    E: "Incorrect — ignoring ongoing bullying allows a toxic culture to persist and fails your professional responsibilities. (Golden Rule 1 — patient safety always comes first — and staff wellbeing matters too: ignoring ongoing bullying lets a toxic culture persist.)",
    F: "Correct — reporting to the pharmacy owner or manager with specific evidence is the appropriate formal step. (Golden Rule 5 — raise concerns directly before going to senior management: reporting with specific evidence is the correct formal step.)",
    G: "Incorrect — public confrontation is professionally inappropriate and likely to make the situation worse. (Golden Rule 5 — raise concerns directly before going to senior management: public confrontation is professionally inappropriate.)",
    H: "Incorrect — encouraging collective unofficial action bypasses formal processes and may have legal implications. (Core theme: Team Working: encouraging collective unofficial action bypasses formal processes.)"
  }
},

{
  id: "sjt_033",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A pharmaceutical sales representative visits the pharmacy and offers to take the whole team for an expensive dinner as a 'thank you for prescribing volumes.' They also leave a large hamper of food and alcohol addressed to the supervising pharmacist personally.",
  options: {
    A: "Accept the dinner invitation — it is normal business practice and will not affect your professional judgement.",
    B: "Decline the dinner invitation, citing professional guidelines on inappropriate hospitality from industry.",
    C: "Accept the hamper as it is addressed to the supervising pharmacist, not to you personally.",
    D: "Ask the sales rep to return when the pharmacist is present and make no comment.",
    E: "Alert your supervising pharmacist to both the dinner offer and the hamper, and discuss how they should be handled according to professional standards.",
    F: "Keep the hamper privately as no one will notice.",
    G: "Review the GPhC standards on conflicts of interest and relationships with the pharmaceutical industry.",
    H: "Accept both the dinner and the hamper on the basis that neither will personally affect your clinical decisions."
  },
  correctAnswers: ["B", "E", "G"],
  explanation: {
    rationale: "GPhC standards require pharmacists to avoid conflicts of interest. Expensive hospitality and personal gifts from pharmaceutical companies are considered inducements, regardless of the stated intention.",
    A: "Incorrect — 'no impact on judgement' is precisely the rationalisation that professional standards warn against. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest: 'it won't affect my judgement' is exactly the rationalisation this rule exists to prevent.)",
    B: "Correct — declining inappropriate hospitality and citing the professional reason is the correct response. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest: declining and citing the guideline is the correct response.)",
    C: "Incorrect — the hamper is addressed to your supervisor but is still an inducement to prescribing behaviours; ignoring it is not appropriate. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest: who it's addressed to doesn't change that it's still an inducement.)",
    D: "Incorrect — deferral without principle fails to address the professional issue. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest: deferral without addressing the principle doesn't resolve the issue.)",
    E: "Correct — informing your supervisor and discussing professional standards is the right approach to the hamper. (Golden Rule 9 — supervision: informing your supervisor and discussing the professional standard is the right approach.)",
    F: "Incorrect — concealing the receipt of an inducement is professional misconduct. (Golden Rule 7 — falsifying records is a fitness to practise matter — and concealing a gift is a similar kind of dishonesty.)",
    G: "Correct — proactively reviewing relevant GPhC standards demonstrates professional self-regulation. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest: proactively reviewing the relevant standards shows good self-regulation.)",
    H: "Incorrect — accepting both is a clear conflict of interest, regardless of personal conviction that it will not influence decisions. (Golden Rule 6 — do not accept hospitality or gifts that could create a conflict of interest: accepting both is a clear conflict regardless of personal conviction.)"
  }
},

{
  id: "sjt_034",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You are completing your pre-registration training portfolio for review. You realise you have not attended several mandatory clinical placements that you are supposed to tick off as completed. A colleague says: 'Just mark them as done — everyone does it and no one checks.'",
  options: {
    A: "Follow your colleague's advice and mark the placements as completed.",
    B: "Mark only the placements where you attended for at least part of the session as completed.",
    C: "Ask your colleague to put her suggestion in writing so you have documentation if questioned.",
    D: "Refuse to falsify the portfolio entries under any circumstances.",
    E: "Speak to your pre-reg tutor only if there is a realistic chance of being caught.",
    F: "Speak honestly to your pre-reg tutor about the missed placements and work out a plan to complete them or find equivalent learning.",
    G: "Complete the remaining placements but back-date them in the portfolio to fill the gaps.",
    H: "Understand that falsifying a GPhC portfolio is a fitness to practise matter that could result in removal from the register."
  },
  correctAnswers: ["D", "F", "H"],
  explanation: {
    rationale: "Falsifying a GPhC pre-registration portfolio is fraud. The only appropriate response is to refuse, disclose honestly to your tutor, and understand the professional consequences.",
    A: "Incorrect — falsifying the portfolio is fraud and a fitness to practise matter. (Golden Rule 7 — falsifying records is a fitness to practise matter: marking placements as done when they weren't is exactly this.)",
    B: "Incorrect — partial attendance misrepresented as completion is still falsification. (Golden Rule 7 — falsifying records is a fitness to practise matter: partial attendance recorded as completion is still falsification.)",
    C: "Incorrect — attempting to obtain a colleague's incriminating statement is manipulative and inappropriate. (Golden Rule 10 — professional integrity is about what you do when no one is watching: trying to get a colleague's suggestion in writing is manipulative, not principled.)",
    D: "Correct — refusing to falsify records is a non-negotiable professional obligation. (Golden Rule 7 — falsifying records is a fitness to practise matter: refusing to falsify records is non-negotiable.)",
    E: "Incorrect — integrity is not conditional on the probability of being caught. (Golden Rule 10 — professional integrity is about what you do when no one is watching: integrity can't be conditional on the odds of getting caught.)",
    F: "Correct — honest disclosure to your pre-reg tutor and a remediation plan is the only appropriate course. (Golden Rule 10 — professional integrity is about what you do when no one is watching: honest disclosure and a remediation plan is the only appropriate course.)",
    G: "Incorrect — backdating entries in a GPhC portfolio is fraudulent record-keeping. (Golden Rule 7 — falsifying records is a fitness to practise matter: backdating entries is fraudulent record-keeping.)",
    H: "Correct — awareness of the professional consequences is part of professional identity and reinforces why integrity matters. (Golden Rule 7 — falsifying records is a fitness to practise matter: understanding the consequences reinforces why the rule matters.)"
  }
},

{
  id: "sjt_035",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You are nearing the end of your pre-registration year. Your training pharmacist asks if you feel ready for your competency sign-off. You feel confident in most areas but genuinely uncertain about your clinical pharmacy services competence. Your assessment is in two weeks.",
  options: {
    A: "Be honest with your training pharmacist that you feel uncertain in clinical pharmacy services and discuss how to address the gap before sign-off.",
    B: "Sign off all competencies regardless of your uncertainty, to avoid any risk of delaying your progress.",
    C: "Ask a colleague pre-reg for feedback on your clinical pharmacy performance instead of raising it with your trainer.",
    D: "Avoid the conversation with your training pharmacist and hope the uncertainty resolves before the assessment.",
    E: "Identify specific clinical pharmacy areas where you feel most uncertain and create a focused two-week learning plan.",
    F: "Discuss your uncertainty only with patients to get informal feedback on your skills.",
    G: "Request additional supervised clinical pharmacy sessions with your training pharmacist to address the gap before assessment.",
    H: "Sign off the competencies you are confident about now and push the clinical pharmacy ones to just before the deadline without informing your trainer."
  },
  correctAnswers: ["A", "E", "G"],
  explanation: {
    rationale: "Professional self-awareness and honesty with your trainer are core GPhC standards. Falsifying or avoiding a known competency gap is a professional failure; addressing it directly demonstrates maturity.",
    A: "Correct — honest disclosure to your training pharmacist enables a supervised, structured response. (Golden Rule 10 — professional integrity is about what you do when no one is watching: honest disclosure enables a proper supervised response.)",
    B: "Incorrect — signing off competencies you have not achieved is falsification. (Golden Rule 7 — falsifying records is a fitness to practise matter: signing off competencies you haven't achieved is falsification.)",
    C: "Incorrect — peer feedback alone is insufficient for formal competency assessment. (Golden Rule 9 — supervision: peer feedback alone can't substitute for a formal competency assessment.)",
    D: "Incorrect — avoidance of a known development gap is a professional failure. (Golden Rule 10 — professional integrity is about what you do when no one is watching: avoiding a known gap is itself a professional failure.)",
    E: "Correct — a focused, time-bound learning plan targeting the identified gaps is excellent professional practice. (Core theme: Personal Development: a focused, time-bound learning plan is excellent professional practice.)",
    F: "Incorrect — informal patient feedback does not address the development need or satisfy GPhC requirements. (Golden Rule 9 — supervision: informal patient feedback doesn't meet the GPhC's formal assessment requirements.)",
    G: "Correct — requesting additional supervised sessions is the most direct way to address a clinical competency gap. (Golden Rule 9 — supervision: requesting supervised sessions is the most direct way to close a competency gap.)",
    H: "Incorrect — deferring without informing your trainer is not transparent and could result in inadequately assessed competencies being signed off. (Golden Rule 10 — professional integrity is about what you do when no one is watching: deferring without telling your trainer isn't transparent.)"
  }
}

]; // end SJT_QUESTIONS
