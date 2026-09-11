// ===== MOCK PAPER 1 — Part A (Patient-Centred Care, Working Within Remit, Professional Integrity & Ethics, Team Working) =====
// 15 RANKING + 11 MULTI_SELECT = 26 questions. IDs sjt_mock1_001-sjt_mock1_026.
// Combined with mock_paper_1b.js by js/mock_papers.js into SJT_MOCK_PAPERS[0].

const MOCK1_PART_A = [

{
  id: "sjt_mock1_001",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mrs Doyle, 79, collects a new prescription for a fentanyl 25microgram/hour patch, switched today from her regular oral morphine. As you hand it over she says, 'So I stick this on and carry on taking my morphine tablets whenever the pain's bad, like before?'",
  options: {
    A: "Tell her that's correct as long as she doesn't exceed the maximum daily dose printed on the morphine box.",
    B: "Explain clearly that the patch replaces her regular oral morphine, provide patch-specific safety counselling on application, disposal, and signs of overdose, and check her understanding before she leaves.",
    C: "Confirm the patch is now her main pain relief and let her continue with whatever amount of morphine feels comfortable to her.",
    D: "Give her the patient information leaflet for the patch and ask her to read the disposal and dosing instructions carefully at home.",
    E: "Ask her to sit down while you page your supervising pharmacist to repeat the switch counselling in full."
  },
  correctOrder: ["B", "E", "D", "A", "C"],
  explanation: {
    rationale: "A patient switching from oral morphine to a fentanyl patch who believes she should keep taking both is at real risk of fatal overdose — she needs clear, active counselling that closes this exact misunderstanding, not a leaflet or a vague reassurance.",
    B: "Most appropriate — directly corrects the dangerous misunderstanding, covers patch-specific safety points, and actively checks she has understood. (Golden Rule 7 — check understanding actively: an open check-back is the only way to confirm this dangerous belief has actually changed.)",
    E: "Second — recognises this needs proper, thorough counselling and brings in the right person, though it delays the correction slightly. (Golden Rule 3 — lowest level first: involving your supervisor for a complex opioid switch is a reasonable, proportionate step.)",
    D: "Third — gives her accurate written information but doesn't actively confirm she has understood the switch today. (Golden Rule 7 — check understanding actively: written material alone doesn't confirm a dangerous misunderstanding has been corrected.)",
    A: "Fourth — implies a 'maximum daily dose' safety net that doesn't actually address the core danger of combining patch and tablets. (Priority Pyramid level 1 — immediate patient safety: this answer leaves the real overdose risk essentially unaddressed.)",
    C: "Least appropriate — explicitly endorses continuing unlimited additional morphine alongside the patch, directly enabling a fatal overdose risk. (Priority Pyramid level 1 — immediate patient safety: this actively confirms the dangerous behaviour rather than correcting it.)"
  }
},

{
  id: "sjt_mock1_002",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "On your hospital ward placement, a staff nurse asks you to advise on adjusting a patient's insulin sliding scale rate because the on-call doctor is stuck in theatre and 'you probably know this stuff better than any of us.' The patient's blood glucose is trending down.",
  options: {
    A: "Use your clinical knowledge to suggest a reduced sliding scale rate yourself, since the situation is time-pressured.",
    B: "Tell the nurse you're not able to help and to keep monitoring until the doctor is free.",
    C: "Explain that adjusting an insulin sliding scale is a prescribing decision outside your remit as a pre-reg, and immediately contact your supervising pharmacist or the on-call pharmacist to review the patient with the nurse.",
    D: "Suggest the nurse pages a different doctor on the ward to make the decision instead.",
    E: "Look up standard sliding scale adjustment guidance and pass on what you find as a suggestion for the nurse to act on."
  },
  correctOrder: ["C", "D", "E", "B", "A"],
  explanation: {
    rationale: "A falling glucose on an insulin sliding scale is a genuine, time-pressured safety issue, but it is still a prescribing decision — the correct response names that boundary and gets a registered decision-maker involved fast, rather than acting on it yourself.",
    C: "Most appropriate — names the remit boundary clearly and actively gets a registered pharmacist involved without delay. (Golden Rule 9 — work within your remit: naming the limit and escalating immediately is this rule applied correctly under pressure.)",
    D: "Second — a reasonable alternative route to a registered decision-maker when the usual doctor is unavailable. (Priority Pyramid level 5 — escalate proportionately: finding another appropriate prescriber keeps this at the right level.)",
    E: "Third — research is a genuine attempt to help, but passing on a suggestion for the nurse to act on still edges into an unsupervised clinical recommendation. (Golden Rule 9 — work within your remit: guidance you've looked up still isn't the same as a proper clinical decision.)",
    B: "Fourth — safe in that no incorrect advice is given, but offers no active help at all for a trending, time-pressured situation. (Golden Rule 4 — never leave a patient without a solution: 'keep monitoring' isn't a plan for a glucose that is actively falling.)",
    A: "Least appropriate — making an independent insulin dosing decision as a pre-reg is a direct patient safety risk regardless of the time pressure. (Priority Pyramid level 1 — immediate patient safety: an unsupervised insulin decision here could cause real harm.)"
  }
},

{
  id: "sjt_mock1_003",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A drug company representative visiting your pharmacy gives you a personal gift voucher 'as a thank you' after you mention you've been recommending their new OTC supplement range to customers this week.",
  options: {
    A: "Accept the voucher quietly and continue recommending the range as you have been.",
    B: "Accept the voucher but stop actively recommending the range from now on.",
    C: "Politely decline the voucher and tell the representative you'll continue recommending products based only on clinical suitability.",
    D: "Politely decline the voucher, explain that accepting it would create a conflict of interest, and report the offer to your supervising pharmacist in line with the pharmacy's policy.",
    E: "Accept the voucher and give it to a colleague instead, so you personally haven't kept it."
  },
  correctOrder: ["D", "C", "B", "A", "E"],
  explanation: {
    rationale: "A personal gift tied directly to your promotional behaviour is a textbook conflict of interest — the right response declines it, names why, and reports it, rather than keeping it quietly, passing it on, or letting it influence what you recommend.",
    D: "Most appropriate — declines, explains the conflict of interest clearly, and reports it transparently through the proper process. (Golden Rule 8 — don't cover up, address it: naming and reporting the offer openly is exactly this rule in practice.)",
    C: "Second — declines and separates the gift from future recommendations, though doesn't flag it to anyone else. (Core theme: Professional Integrity & Ethics — declining and staying clinically led is the right instinct, just without the transparency step.)",
    B: "Third — recognises the influence risk by stopping the recommendations, but has still kept an inducement tied to past promotional behaviour. (Core theme: Professional Integrity & Ethics — a partial fix that leaves the original conflict of interest unresolved.)",
    A: "Fourth — keeps the gift and continues the very behaviour it was linked to, a clear ongoing conflict of interest. (Core theme: Professional Integrity & Ethics — this is the conflict of interest playing out exactly as intended by the offer.)",
    E: "Least appropriate — still accepts an inducement tied to sales behaviour, passes it on without transparency, and now involves a colleague in an unreported conflict of interest. (Golden Rule 8 — don't cover up, address it: quietly redirecting the gift avoids addressing the conflict rather than resolving it.)"
  }
},

{
  id: "sjt_mock1_004",
  theme: "Team Working",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You notice a fellow pre-registration trainee on placement with you has been quietly staying very late each night to finish accuracy-checking tasks, and today he snaps at a dispenser over a minor mistake, which is out of character for him.",
  options: {
    A: "Privately ask your fellow trainee if he's doing okay, and listen to whether workload or something else is behind the change in his behaviour.",
    B: "Report his outburst to the training pharmacist straight away without speaking to him first.",
    C: "Say nothing, assuming he'll sort himself out once the workload eases.",
    D: "Tell him in front of the dispenser that his reaction was unprofessional and needs to stop.",
    E: "Offer to take on some of his accuracy-checking tasks for the rest of the week without discussing why."
  },
  correctOrder: ["A", "E", "D", "C", "B"],
  explanation: {
    rationale: "An out-of-character outburst from someone quietly overworking himself is a sign worth checking on directly — the right response is a private, supportive conversation, not silence, public correction, or escalating over his head before speaking to him.",
    A: "Most appropriate — a private, listening conversation addresses the person and the likely underlying cause directly. (Golden Rule 3 — lowest level first: checking in with him yourself is the right first step before involving anyone else.)",
    E: "Second — a practical, supportive offer, though it doesn't open a conversation about what's actually going on. (Core theme: Team Working — genuinely helpful support, just without the conversation that might address the root cause.)",
    D: "Third — addresses the outburst itself, but doing so publicly in front of the dispenser adds to his embarrassment rather than helping him. (Core theme: Team Working — correcting a struggling colleague in public undermines rather than supports him.)",
    C: "Fourth — takes no action at all despite a visible change in a colleague's behaviour and wellbeing. (Golden Rule 3 — lowest level first: this skips even the simplest, lowest-level step of just checking in.)",
    B: "Least appropriate — escalates a single frustrated moment to the training pharmacist without ever speaking to him directly, disproportionate and unsupportive. (Golden Rule 10 — proportionate escalation only: jumping straight past your colleague to report him is not a proportionate first response.)"
  }
},

{
  id: "sjt_mock1_005",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mr Kalu, registered blind, comes to collect a new repeat prescription. He normally has his son read him his dosage instructions, but today he is alone. The pharmacy is quiet.",
  options: {
    A: "Read out the instructions quickly at the counter and let him leave since he seems to manage well normally.",
    B: "Tell him to come back with his son next time so instructions can be explained properly.",
    C: "Give him the box and suggest he uses a phone app to scan the barcode for instructions when he gets home.",
    D: "Offer to write the instructions in large print and hand them over without checking whether he can actually read large print himself.",
    E: "Take him to the consultation room, read through each medicine's instructions clearly, offer to arrange audio or braille labelling for future prescriptions, and check he has understood and can identify each medicine."
  },
  correctOrder: ["E", "A", "C", "B", "D"],
  explanation: {
    rationale: "A registered blind patient attending alone today needs his medicines made genuinely accessible right now, plus a proper plan for future prescriptions — not a rushed read-through, a deferred visit, or a written solution that doesn't actually suit his need.",
    E: "Most appropriate — thorough today, accessible, and sets up a lasting solution for future visits with his consent. (Priority Pyramid level 2 — patient-centred response: meets what he actually needs today and going forward, not just this one visit.)",
    A: "Second — still gives him the information verbally today, even if rushed and without a longer-term plan. (Golden Rule 7 — check understanding actively: a rushed verbal read-through is incomplete but still genuine communication.)",
    C: "Third — offers a practical alternative, but doesn't confirm he can actually use it or resolve his need before he leaves. (Priority Pyramid level 2 — patient-centred response: hands the task back to him rather than resolving it today.)",
    B: "Fourth — leaves him without his medicines information today and turns him away rather than solving it now. (Golden Rule 4 — never leave a patient without a solution: sending him away unhelped fails this rule directly.)",
    D: "Least appropriate — offering large print to a registered blind patient reveals a fundamental misunderstanding of his actual need, and gives him no genuinely accessible solution. (Core theme: Patient-Centred Care — this response doesn't actually match his accessibility need at all.)"
  }
},

{
  id: "sjt_mock1_006",
  theme: "Working Within Remit",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "You are asked to dispense and counsel a patient on a specials-order unlicensed liquid formulation of a cardiac medicine that you have never handled before. Your supervising pharmacist is on annual leave and a locum pharmacist you don't know well is covering today.",
  options: {
    A: "Dispense it based on the prescription details alone, since the doctor has already decided the dose is correct.",
    B: "Introduce yourself to the locum pharmacist, explain you haven't handled this specials formulation before, and ask them to check the product details and counsel the patient with you or lead the consultation.",
    C: "Dispense and counsel the patient using only the information on the specials manufacturer's datasheet, without further discussion with the locum.",
    D: "Ask a senior dispenser who has worked there longer whether the formulation and strength look right.",
    E: "Delay the patient's supply until your usual supervising pharmacist returns from leave."
  },
  correctOrder: ["B", "D", "E", "A", "C"],
  explanation: {
    rationale: "An unfamiliar unlicensed cardiac formulation calls for real supervision, and a registered locum is available in the building even though you don't know them well — the right answer uses that supervision rather than working around it.",
    B: "Most appropriate — actively brings in the registered pharmacist who is present, naming your unfamiliarity honestly. (Golden Rule 9 — work within your remit: using the supervision that is actually available is exactly what this rule asks for.)",
    D: "Second — seeks a second opinion, though a senior dispenser isn't the right clinical authority for this decision. (Golden Rule 3 — lowest level first: a reasonable extra check, even though it isn't the ideal source of clinical sign-off.)",
    E: "Third — avoids an unsafe action, but leaves the patient without their cardiac medicine for a potentially lengthy period. (Golden Rule 4 — never leave a patient without a solution: safe, but doesn't resolve today's genuine need.)",
    A: "Fourth — dispenses purely on trust in the prescriber with no independent check of an unfamiliar high-risk formulation. (Priority Pyramid level 1 — immediate patient safety: skips any real verification of an unfamiliar cardiac product.)",
    C: "Least appropriate — completes the whole task independently using only a datasheet, despite a registered pharmacist being available and simply not consulted. (Golden Rule 9 — work within your remit: bypassing accessible supervision entirely is the clearest breach of this rule here.)"
  }
},

{
  id: "sjt_mock1_007",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You are completing a controlled drugs balance check with a colleague and discover a discrepancy of two missing diazepam tablets from the register. Your colleague suggests just adjusting the running balance figure to match the physical count 'so we don't have to fill in the incident paperwork today.'",
  options: {
    A: "Adjust the balance figure as your colleague suggests, since the discrepancy is small and paperwork can be time-consuming.",
    B: "Say nothing about the suggestion, complete the check some other way, and quietly report the discrepancy to your supervising pharmacist later that day.",
    C: "Explain to your colleague that discrepancies must be recorded accurately as found and investigated properly, and report the discrepancy to your supervising pharmacist straight away, following the CD standard operating procedure.",
    D: "Recount the tablets yourselves several times to try to make the numbers match before involving anyone else.",
    E: "Tell your colleague you're not comfortable with that, but leave the register as it is and mention it next time your supervisor is free."
  },
  correctOrder: ["C", "D", "B", "E", "A"],
  explanation: {
    rationale: "A CD discrepancy must be recorded accurately and investigated through the proper procedure — adjusting the figures to make them match is falsification, and even honest discomfort with that idea still needs to translate into a prompt, correct report.",
    C: "Most appropriate — explains why accuracy matters, declines the suggestion, and reports immediately through the correct SOP. (Golden Rule 8 — don't cover up, address it: recording the true figure and reporting it straight away addresses the discrepancy head-on.)",
    D: "Second — a legitimate verification step, provided it's an honest recount rather than an attempt to force the numbers to agree. (Golden Rule 2 — gather before you act: recounting to establish the true figure is a reasonable step before reporting.)",
    B: "Third — does get the discrepancy reported, but working around the colleague's suggestion silently and reporting only later adds unnecessary delay. (Golden Rule 1 — patient safety first, always: a same-day report is safer than one deferred to later in the shift.)",
    E: "Fourth — correctly refuses to falsify the record, but 'next time supervisor is free' is a vague, avoidable delay for a CD safety issue. (Golden Rule 10 — proportionate escalation only: a genuine CD discrepancy warrants a prompt report, not an open-ended delay.)",
    A: "Least appropriate — deliberately falsifying the CD register to avoid paperwork is a serious integrity breach and a fitness to practise matter. (Golden Rule 8 — don't cover up, address it: altering the figures to hide the discrepancy is the exact breach this rule exists to prevent.)"
  }
},

{
  id: "sjt_mock1_008",
  theme: "Team Working",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A new pharmacy technician has just joined the team and is visibly nervous, double- and triple-checking everything, which is slowing the dispensing queue on a busy Monday morning. Another colleague mutters within earshot that 'she's too slow for this job.'",
  options: {
    A: "Say nothing, since it's not your place to intervene between two colleagues.",
    B: "Tell the technician privately that she needs to work faster to keep up with the queue.",
    C: "Agree with your colleague that the pace is a problem and suggest management reassign her elsewhere.",
    D: "Reassure the new technician that thoroughness matters more than speed while she's learning, offer to help her prioritise the queue, and separately ask your colleague privately to be more supportive of a new team member.",
    E: "Repeat your colleague's comment to the new technician so she knows to work faster."
  },
  correctOrder: ["D", "B", "A", "C", "E"],
  explanation: {
    rationale: "A new team member being careful while she learns needs support and a fair chance to settle in, not pressure from an unkind comment — the right response protects both her confidence and the unhelpful colleague's behaviour, addressed constructively.",
    D: "Most appropriate — supports the new technician directly, offers practical help, and addresses the colleague's unhelpful comment privately. (Core theme: Team Working — this supports the newest, most vulnerable member of the team while also addressing the source of the problem.)",
    B: "Second — well-intentioned but pressures her to go faster rather than supporting her while she learns to be safely thorough. (Priority Pyramid level 2 — patient-centred response: misses that thoroughness while learning is actually the safer priority here.)",
    A: "Third — avoids making things worse, but a bystander response leaves both the unkind comment and the new technician's struggle unaddressed. (Core theme: Team Working — staying out of it entirely helps no one in a situation you've clearly noticed.)",
    C: "Fourth — actively agrees with an unfair comment about a colleague who is simply being careful while new, and suggests removing her. (Core theme: Team Working — siding with an unkind judgement about a new starter undermines rather than supports the team.)",
    E: "Least appropriate — directly repeats a hurtful comment to the person it was about, causing real and unnecessary distress. (Core theme: Team Working — passing on a colleague's unkind remark is actively harmful, not neutral.)"
  }
},

{
  id: "sjt_mock1_009",
  theme: "Patient-Centred Care",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "Chloe, 15, asks to speak to you privately about the pharmacy's emergency hormonal contraception service, without her mother, who is waiting just outside browsing the shelves.",
  options: {
    A: "Take Chloe to the consultation room alone, assess her using a Fraser guidelines framework, ensure she understands the advice given, and support her right to a confidential consultation unless a safeguarding concern arises.",
    B: "Ask her mother to join the consultation since Chloe is under 16 and her mother is right there.",
    C: "Speak to Chloe briefly at the counter in a lowered voice so as not to alert her mother.",
    D: "Tell Chloe you can only discuss this with her if her mother is present, given her age.",
    E: "Refuse to discuss anything with Chloe and suggest she speaks to her GP instead."
  },
  correctOrder: ["A", "C", "E", "D", "B"],
  explanation: {
    rationale: "An under-16 requesting a confidential consultation about emergency contraception has a recognised right to that confidentiality if properly assessed as competent — the correct response protects that right in a private, structured way, not by involving her mother without her agreement.",
    A: "Most appropriate — a proper private assessment respects her right to confidential care while still applying the correct clinical framework and safety net. (Golden Rule 6 — confidentiality requires consent: Chloe's consultation stays hers to consent to, assessed and supported properly.)",
    C: "Second — the intention to keep it private is right, but a lowered voice at the counter doesn't give her genuine privacy for a sensitive consultation. (Priority Pyramid level 2 — patient-centred response: the right instinct toward privacy, let down by an unsuitable setting.)",
    E: "Third — doesn't breach her confidentiality, but leaves her without today's solution for a time-critical request. (Golden Rule 4 — never leave a patient without a solution: emergency contraception is time-sensitive, and this offers no help today.)",
    D: "Fourth — incorrectly states that parental presence is required for a competent under-16 to access this service. (Golden Rule 6 — confidentiality requires consent: this treats her mother's presence as compulsory when it isn't.)",
    B: "Least appropriate — brings her mother into a confidential consultation without Chloe's consent, breaching her right to a private assessment. (Golden Rule 6 — confidentiality requires consent: involving a third party without asking her first is the clearest breach of this rule here.)"
  }
},

{
  id: "sjt_mock1_010",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A regular customer shows you a new mole that has changed shape and asks if you think it's 'nothing to worry about' before she 'wastes the GP's time.'",
  options: {
    A: "Reassure her it's probably fine since most moles are harmless, to save her worrying unnecessarily.",
    B: "Tell her you're not able to look at it and she should just make a GP appointment if she's concerned.",
    C: "Examine the mole yourself and give your honest opinion on whether it looks concerning.",
    D: "Suggest she uses an online skin-checking symptom tool instead of seeing anyone in person.",
    E: "Explain that assessing a changing mole is outside a pharmacist's remit, take her description seriously, and actively encourage and help her arrange an urgent GP appointment given the recognised warning signs she has described."
  },
  correctOrder: ["E", "B", "C", "A", "D"],
  explanation: {
    rationale: "A changed mole is a recognised red-flag symptom that needs proper in-person assessment — the right answer names the remit boundary clearly while actively helping her get seen urgently, rather than diagnosing it yourself or offering a weaker substitute.",
    E: "Most appropriate — correctly identifies the remit limit, takes her red-flag description seriously, and actively helps her get urgent care. (Golden Rule 9 — work within your remit: naming the limit while still actively helping her get seen is this rule done well.)",
    B: "Second — correctly declines to assess it, though less proactive in helping her actually get seen urgently. (Golden Rule 9 — work within your remit: correctly recognises the limit, just with less active support to act on it.)",
    C: "Third — examining and giving an opinion on a changing mole is outside a pharmacist's diagnostic remit, even if well-intentioned. (Golden Rule 9 — work within your remit: assessing a red-flag skin change isn't a pharmacist's clinical decision to make.)",
    A: "Fourth — gives false reassurance about a described red-flag symptom without any examination at all. (Priority Pyramid level 1 — immediate patient safety: dismissing a changing mole outright risks delaying a serious diagnosis.)",
    D: "Least appropriate — actively substitutes an unreliable online tool for proper in-person assessment of a genuine red-flag symptom. (Priority Pyramid level 1 — immediate patient safety: this actively discourages the urgent in-person care she actually needs.)"
  }
},

{
  id: "sjt_mock1_011",
  theme: "Professional Integrity & Ethics",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "Your supervising pharmacist, who is under pressure with short staffing, asks you to sign the second-check box on a dispensed controlled drug prescription that you did not actually independently check yourself, 'just this once, to save time.'",
  options: {
    A: "Refuse outright and tell your supervising pharmacist you will be reporting this request to the superintendent pharmacist immediately.",
    B: "Explain that you're not comfortable signing for a check you haven't personally carried out, and offer to check it properly now so the sign-off is genuine.",
    C: "Sign it as asked, since your supervising pharmacist is experienced and you trust their original check was accurate.",
    D: "Quietly decline to sign it yourself but say nothing further, leaving the box unsigned without explanation.",
    E: "Sign it but mention to a colleague afterwards that you weren't comfortable doing so."
  },
  correctOrder: ["B", "D", "A", "E", "C"],
  explanation: {
    rationale: "Being asked to sign for a check you haven't done is a request to falsify a CD record — the right answer declines clearly but constructively, offering a genuine solution, rather than complying, staying silent, or escalating disproportionately for a single pressured request.",
    B: "Most appropriate — declines the false record while offering a real, practical solution that still helps under time pressure. (Golden Rule 8 — don't cover up, address it: addressing it directly and offering a genuine check resolves the problem properly.)",
    D: "Second — correctly avoids the false sign-off, but leaving it unexplained is unclear and doesn't actually resolve the situation. (Golden Rule 8 — don't cover up, address it: declining is right, though without an explanation the issue is left unresolved.)",
    A: "Third — correctly refuses to falsify the record, but escalating straight to the superintendent over a single pressured request is disproportionate as a first response. (Golden Rule 10 — proportionate escalation only: this jumps past addressing it directly with your own supervisor first.)",
    E: "Fourth — signs the false record anyway, and voicing discomfort afterwards doesn't undo having done it. (Golden Rule 8 — don't cover up, address it: raising it after the fact doesn't change that the false record now exists.)",
    C: "Least appropriate — signs a CD second-check record for work you didn't actually do, a serious falsification regardless of how trustworthy the original check may have been. (Golden Rule 8 — don't cover up, address it: this is the exact false record this rule is designed to prevent.)"
  }
},

{
  id: "sjt_mock1_012",
  theme: "Team Working",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "During a ward round, your supervising pharmacist recommends a dose of an antibiotic that you believe, based on the patient's renal function results you've just seen, may need adjusting. She has already told the doctor the dose is fine and moved on to the next patient.",
  options: {
    A: "Say nothing for now since she's more experienced and has already given her recommendation to the doctor.",
    B: "Wait until the ward round has finished, then mention it to a different pharmacist for a second opinion.",
    C: "Politely and privately flag the renal function result to your supervising pharmacist as soon as possible, in case it changes her recommendation.",
    D: "Tell the doctor directly that you think the dose needs adjusting, without speaking to your supervising pharmacist first.",
    E: "Raise it publicly during the ward round so the doctor hears the concern directly from you."
  },
  correctOrder: ["C", "E", "D", "B", "A"],
  explanation: {
    rationale: "A renal dosing concern is time-sensitive and best resolved by promptly telling the person who made the recommendation, in a way that respects the team while still getting the safety point across without unnecessary delay.",
    C: "Most appropriate — a prompt, private word with your supervisor gives her the new information to act on quickly and respectfully. (Golden Rule 3 — lowest level first: raising it directly and privately with the decision-maker is the right first step.)",
    E: "Second — gets the safety concern raised immediately, though doing so publicly during the round risks undermining your supervisor in front of the doctor. (Priority Pyramid level 1 — immediate patient safety: prioritises speed on a genuine renal dosing risk, at some cost to team tact.)",
    D: "Third — gets a potential safety issue to the prescriber promptly, but bypasses your supervising pharmacist entirely. (Golden Rule 3 — lowest level first: skips the person best placed to actually reconsider the recommendation first.)",
    B: "Fourth — seeks a second opinion, but the delay and indirect route don't address the dose in time for this patient today. (Golden Rule 1 — patient safety first, always: a renal dosing concern needs raising promptly, not routed via someone else later.)",
    A: "Least appropriate — says nothing at all about a genuine renal dosing safety concern you've identified yourself. (Priority Pyramid level 1 — immediate patient safety: staying silent on a real safety signal is the least defensible option here.)"
  }
},

{
  id: "sjt_mock1_013",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Mrs Adeyemi arrives for her travel vaccination appointment with her young children in tow, and admits she's terrified of needles, saying she nearly cancelled twice already.",
  options: {
    A: "Tell her that the injection will only take a second and she'll be fine, then proceed straight away.",
    B: "Suggest she reschedules for a day when she can come without her children so she can focus.",
    C: "Give her some general relaxation tips from a leaflet before proceeding as planned.",
    D: "Acknowledge her anxiety, explain what to expect step by step, offer distraction techniques and a numbing option if available, let her set the pace, and check in with her throughout.",
    E: "Proceed with the injection without further discussion since she has already attended and presumably consented by coming."
  },
  correctOrder: ["D", "C", "A", "B", "E"],
  explanation: {
    rationale: "Genuine needle phobia disclosed just before a vaccination deserves a paced, supportive response that gives her real control over the process, not a rushed reassurance or an assumption that turning up equals full readiness.",
    D: "Most appropriate — acknowledges her fear directly, explains the process, offers real options, and lets her set the pace throughout. (Priority Pyramid level 2 — patient-centred response: fully meets what she actually needs, which is reassurance backed by real control.)",
    C: "Second — offers some support, though generic leaflet tips are a weaker response than genuinely pacing the consultation with her. (Priority Pyramid level 2 — patient-centred response: a reasonable but fairly passive attempt to help.)",
    A: "Third — well-meant, but rushing past a disclosed phobia with brief reassurance doesn't actually address her anxiety. (Priority Pyramid level 2 — patient-centred response: this is the 'sounds caring' trap — warm in tone, but doesn't resolve anything.)",
    B: "Fourth — delays a travel vaccination she may need on a schedule, without offering any help for today's visit. (Golden Rule 4 — never leave a patient without a solution: rescheduling doesn't solve what she came in for today.)",
    E: "Least appropriate — proceeds with the injection with no acknowledgement of the terror she has just disclosed, ignoring a clear disclosed concern entirely. (Priority Pyramid level 2 — patient-centred response: disregarding a directly disclosed fear is the least patient-centred option here.)"
  }
},

{
  id: "sjt_mock1_014",
  theme: "Working Within Remit",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "The pharmacy owner, who is not a pharmacist, tells you to release an emergency supply of a patient's regular antipsychotic without following the legal emergency supply criteria, because 'she's a loyal customer and it's a quiet way to keep her happy.'",
  options: {
    A: "Explain to the owner that emergency supply can only be made if it meets the legal criteria, assess the patient properly against those criteria yourself, and only supply if she genuinely qualifies.",
    B: "Follow the owner's instruction and supply it, since they run the business and you don't want to cause tension.",
    C: "Tell the owner you'll think about it and quietly decide not to supply without explaining why.",
    D: "Refuse to supply at all and tell the patient to come back with a prescription, without assessing whether she meets emergency supply criteria.",
    E: "Supply half the normal quantity as a compromise between the owner's request and your concerns."
  },
  correctOrder: ["A", "D", "C", "E", "B"],
  explanation: {
    rationale: "A non-clinical owner directing you to bypass legal emergency supply criteria is exactly the kind of pressure a pharmacy professional must resist — the right answer applies the actual legal framework properly rather than complying, refusing outright, or improvising a compromise.",
    A: "Most appropriate — applies the correct legal process and lets your own professional judgement, not the owner's instruction, decide the outcome. (Golden Rule 9 — work within your remit: following the legal criteria yourself is the professionally correct response to non-clinical pressure.)",
    D: "Second — avoids an unlawful supply, but turning her away without even assessing the criteria may unnecessarily deny a genuinely eligible patient. (Golden Rule 4 — never leave a patient without a solution: a proper assessment might have found a lawful way to help her today.)",
    C: "Third — avoids the unsafe supply, but the lack of any explanation leaves the situation unresolved and unclear for everyone involved. (Golden Rule 8 — don't cover up, address it: the right decision made without being addressed openly still leaves the underlying pressure unaddressed.)",
    E: "Fourth — an arbitrary compromise not grounded in the actual legal criteria is still an unsafe, inconsistent basis for supply. (Golden Rule 2 — gather before you act: a quantity chosen to split the difference isn't based on any proper clinical assessment.)",
    B: "Least appropriate — bypasses legal requirements entirely on the instruction of a non-clinical owner, the clearest breach of professional remit here. (Golden Rule 9 — work within your remit: complying with non-clinical pressure over your own professional obligations is the most serious failure here.)"
  }
},

{
  id: "sjt_mock1_015",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You realise you've given a patient the wrong verbal advice about how to take a course of steroids about ten minutes after they've left the counter, but you still have their phone number on file from a previous query.",
  options: {
    A: "Wait to see if the patient calls back with questions before doing anything.",
    B: "Make a note in their record for next time in case anyone else can correct it later.",
    C: "Ask a colleague to call the patient instead of doing it yourself, since you'd rather not admit the mistake directly.",
    D: "Decide the difference is minor and not worth troubling the patient with a call.",
    E: "Call the patient straight away, honestly explain the correct information, apologise for the confusion, and check they now understand how to take the steroids correctly."
  },
  correctOrder: ["E", "C", "B", "A", "D"],
  explanation: {
    rationale: "Realising you've given incorrect steroid counselling calls for prompt, honest correction directly with the patient — the right answer fixes it yourself right away, rather than avoiding the conversation, delaying, or deciding it doesn't matter.",
    E: "Most appropriate — corrects the misinformation immediately, is honest about the mistake, and checks the patient now understands correctly. (Golden Rule 5 — acknowledge before you defend: an honest apology plus the correct information is exactly this rule in action.)",
    C: "Second — still gets the correct information to the patient promptly, though avoiding making the call yourself avoids personal accountability. (Golden Rule 5 — acknowledge before you defend: the correction happens, just without you personally owning the mistake.)",
    B: "Third — documents the error for the future, but does nothing to fix today's actual misinformation the patient is currently acting on. (Golden Rule 1 — patient safety first, always: a note for next time doesn't correct what she's about to do today.)",
    A: "Fourth — takes no action and simply hopes the patient notices something is wrong and calls back herself. (Golden Rule 1 — patient safety first, always: leaving a known error uncorrected relies on the patient catching your mistake.)",
    D: "Least appropriate — actively decides not to correct a genuine dosing misinformation, treating a real safety-relevant error as unimportant. (Golden Rule 8 — don't cover up, address it: deciding not to fix a known error is the clearest failure of this rule here.)"
  }
},

{
  id: "sjt_mock1_016",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "Mrs Higgins, 71, collects her monthly repeat prescriptions and mentions, almost in passing, that her husband of 45 years died three weeks ago and she 'doesn't really see the point of taking all these tablets anymore.'",
  options: {
    A: "Acknowledge her loss with genuine sympathy and gently ask how she's coping with everything at the moment.",
    B: "Tell her that stopping her tablets suddenly could be dangerous and she must keep taking them.",
    C: "Explore what she means by 'not seeing the point,' checking for any signs of low mood or risk that might need further support.",
    D: "Quickly process the prescriptions as normal so as not to intrude on her grief.",
    E: "Suggest she speaks to a bereavement charity leaflet you have on the counter and say nothing further.",
    F: "Ask if she has support at home and gently signpost her to her GP or a bereavement service if she seems to want that, while making sure today's medicines are safely sorted.",
    G: "Tell her that grief is a normal part of life and she'll feel better in time.",
    H: "Avoid raising the comment further since it's not really a pharmacy matter."
  },
  correctAnswers: ["A", "C", "F"],
  explanation: {
    rationale: "A recently bereaved patient questioning the point of her medicines needs genuine, unhurried acknowledgement, an honest exploration of what she means, and a practical plan that both supports her and keeps her medicines safe — not silence, a lecture, or generic dismissal.",
    A: "Correct — genuine sympathy and an open question about how she's coping is the right way to start with a recently bereaved patient. (Priority Pyramid level 2 — patient-centred response: listening first is what she needs before anything else can help.)",
    B: "Incorrect — leads with a warning rather than acknowledging what she's just told you, and doesn't explore what she actually means. (Golden Rule 5 — acknowledge before you defend: responding with a warning first skips acknowledging her loss.)",
    C: "Correct — 'not seeing the point' after a bereavement can be a genuine risk indicator worth exploring properly. (Golden Rule 7 — check understanding actively: you need to know what she actually means before you can respond helpfully.)",
    D: "Incorrect — rushing through to avoid intruding leaves a disclosed, potentially significant comment completely unaddressed. (Priority Pyramid level 2 — patient-centred response: avoiding the topic doesn't protect her, it just ignores what she's said.)",
    E: "Incorrect — handing over a leaflet without any conversation doesn't engage with what she's actually disclosed today. (Golden Rule 4 — never leave a patient without a solution: a leaflet alone isn't a genuine response to what she's told you.)",
    F: "Correct — checks her support and signposts appropriately while making sure her actual medicines are safely sorted today. (Golden Rule 4 — never leave a patient without a solution: this resolves today's practical need while also offering ongoing support.)",
    G: "Incorrect — a generic statement about grief doesn't respond to her specific comment about the point of her medicines. (Core theme: Patient-Centred Care — this is the 'sounds caring' trap: warm in tone, but resolves nothing specific.)",
    H: "Incorrect — a bereaved patient questioning her own treatment is very much a pharmacy matter to respond to today. (Golden Rule 9 — work within your remit: this concern sits well within your role, not outside it.)"
  }
},

{
  id: "sjt_mock1_017",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "During a community pharmacy shift, a customer buying an OTC codeine-containing product for the third time this month asks you to just 'sell it to her like usual' as she's in a rush, without going through the usual sale questions.",
  options: {
    A: "Sell it as usual since she's a familiar face and always seems fine.",
    B: "Politely explain that you still need to ask a few brief questions each time, given the risk of dependence with codeine, even for regular customers.",
    C: "Refuse to serve her at all until she agrees to see her GP about it.",
    D: "Ask about her pain, how often she's using it, and whether it's still working, to check whether ongoing regular use needs a different approach.",
    E: "Sell her a double quantity this time so she doesn't have to keep coming back.",
    F: "Tell her frequent purchases like this aren't something you can discuss at the counter.",
    G: "If her pattern of use suggests possible dependence or an unmet pain need, discuss this sensitively and consider referring her to her GP or offering support.",
    H: "Make a mental note to flag it if it happens again, but proceed with the sale today without asking anything."
  },
  correctAnswers: ["B", "D", "G"],
  explanation: {
    rationale: "Repeated codeine purchases need the same brief sale questions applied every time, an honest look at whether the pattern of use is safe, and a sensitive next step if it suggests dependence — not a familiar-face exception, an outright refusal, or silent inaction.",
    A: "Incorrect — skipping the safety questions because she's familiar ignores exactly the risk those questions exist to catch. (Golden Rule 2 — gather before you act: familiarity is not a substitute for checking each time.)",
    B: "Correct — applying the same brief questions consistently, even to regular customers, is the proper safeguard for a dependence-risk medicine. (Golden Rule 2 — gather before you act: a quick check every time is what keeps this sale safe.)",
    C: "Incorrect — refusing to serve her at all is a disproportionate response before you've even explored her actual pattern of use. (Golden Rule 10 — proportionate escalation only: an outright refusal skips finding out what's actually going on first.)",
    D: "Correct — exploring her pain, frequency, and effectiveness is exactly how you assess whether her use has become a concern. (Golden Rule 2 — gather before you act: this is how you find out whether today's sale is actually appropriate.)",
    E: "Incorrect — selling a larger quantity of a dependence-risk medicine to a frequent purchaser increases rather than reduces the risk. (Priority Pyramid level 1 — immediate patient safety: this directly worsens a pattern that already needs closer attention.)",
    F: "Incorrect — a frequent OTC codeine purchase is precisely something a pharmacist should discuss, not deflect from. (Golden Rule 9 — work within your remit: this kind of check sits well within a pharmacist's counter role.)",
    G: "Correct — if the pattern does suggest dependence or unmet pain, a sensitive conversation and appropriate referral is the right next step. (Golden Rule 9 — work within your remit: recognising when this needs more than a counter sale and acting on it.)",
    H: "Incorrect — noting a concern but taking no action today misses the chance to address it at the point it's actually identified. (Golden Rule 3 — lowest level first: resolving it today yourself is better than deferring it indefinitely.)"
  }
},

{
  id: "sjt_mock1_018",
  theme: "Professional Integrity & Ethics",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You notice a fellow member of staff has been taking paracetamol from the shop-floor stock for her own headaches without paying for it or logging it, apparently a regular habit.",
  options: {
    A: "Ignore it since it's only a small, low-cost item and not worth making a fuss over.",
    B: "Publicly call her out about it in front of other colleagues so it stops immediately.",
    C: "Speak to her privately first, explain your concern, and encourage her to pay for or properly log what she takes going forward.",
    D: "Report her straight to the superintendent pharmacist without speaking to her first.",
    E: "If the behaviour continues after a private conversation, escalate to your supervising pharmacist in line with pharmacy policy.",
    F: "Start taking small items yourself occasionally too, since it seems to be accepted practice here.",
    G: "Say nothing but quietly avoid working alongside her in future.",
    H: "Check whether the pharmacy has a formal policy on staff obtaining OTC items for personal use, and make sure the correct process is followed going forward."
  },
  correctAnswers: ["C", "E", "H"],
  explanation: {
    rationale: "Unrecorded stock removal, even of a low-cost item, is a genuine integrity and stock-control issue worth addressing properly — the right approach starts at the lowest level with a private word, escalates only if it continues, and checks the correct process is followed.",
    A: "Incorrect — the low value of the item doesn't change that it's unrecorded stock removal worth addressing. (Core theme: Professional Integrity & Ethics — cost is not the issue; unrecorded removal of stock is.)",
    B: "Incorrect — a public confrontation is disproportionate and unnecessarily humiliating as a first response. (Golden Rule 10 — proportionate escalation only: a private conversation is the right starting point, not a public one.)",
    C: "Correct — a private, direct conversation first is the proportionate way to raise a concern about a colleague's behaviour. (Golden Rule 3 — lowest level first: addressing it directly and privately is the right first step.)",
    D: "Incorrect — escalating straight to the superintendent before speaking to her yourself skips the proportionate first step. (Golden Rule 10 — proportionate escalation only: this jumps well past resolving it at the lowest appropriate level.)",
    E: "Correct — if a private conversation doesn't resolve it, escalating through the proper channel is the right next step. (Golden Rule 3 — lowest level first: escalating only once the direct approach hasn't worked follows this rule correctly.)",
    F: "Incorrect — joining in the behaviour compounds the integrity problem rather than addressing it. (Core theme: Professional Integrity & Ethics — matching poor practice is never a way to resolve it.)",
    G: "Incorrect — silently avoiding her addresses nothing and leaves the underlying issue completely unresolved. (Golden Rule 8 — don't cover up, address it: quietly withdrawing isn't the same as addressing the concern.)",
    H: "Correct — checking the pharmacy's actual policy ensures the right process is followed and gives a clear basis for the conversation. (Golden Rule 2 — gather before you act: knowing the actual policy first grounds how you approach this.)"
  }
},

{
  id: "sjt_mock1_019",
  theme: "Team Working",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "Your dispensing colleague has called in sick at short notice on a day you already have back-to-back MURs booked, leaving the dispensary short-staffed and a growing queue.",
  options: {
    A: "Speak to your supervising pharmacist promptly to flag the staffing gap and agree how best to prioritise the day's workload together.",
    B: "Cancel all your MURs without telling anyone so you can cover the dispensary yourself.",
    C: "Leave the dispensary short-staffed and continue with your MURs exactly as planned regardless of the queue.",
    D: "Ask whether any of your MURs can be safely rescheduled or shortened, and offer to help in the dispensary during any gaps.",
    E: "Tell the waiting patients to come back another day without discussing it with anyone.",
    F: "Call your sick colleague and ask them to come in anyway since the pharmacy is short-staffed.",
    G: "Check in with the rest of the team through the day to see if the plan needs adjusting as the workload changes.",
    H: "Complain to the queue of patients about being understaffed while they wait."
  },
  correctAnswers: ["A", "D", "G"],
  explanation: {
    rationale: "An unexpected staffing gap needs a shared, flexible plan agreed with the rest of the team, adjusted through the day as needed — not a unilateral decision made alone, in either direction, or a plan left unmonitored once set.",
    A: "Correct — flagging the gap and agreeing priorities together makes sure the whole team's workload is managed sensibly. (Core theme: Team Working — a shared plan works better than any one person deciding alone.)",
    B: "Incorrect — cancelling all your MURs unilaterally, without telling anyone, creates its own knock-on problems and confusion. (Core theme: Team Working — a decision this size needs to be made with the team, not around them.)",
    C: "Incorrect — proceeding exactly as planned while the dispensary is visibly short-staffed ignores a real operational problem. (Priority Pyramid level 3 — resolve at the lowest level: adjusting the plan yourself where possible is the first sensible step.)",
    D: "Correct — offering flexibility on your own commitments while helping cover gaps is a practical, proportionate response. (Priority Pyramid level 3 — resolve at the lowest level: adapting your own day is a sensible first move before anything bigger.)",
    E: "Incorrect — turning patients away unilaterally, without discussing it with the team, isn't a coordinated solution. (Core theme: Team Working — decisions affecting the whole team's patients need to be made with the team.)",
    F: "Incorrect — pressuring a genuinely sick colleague to come in anyway isn't an appropriate way to manage a staffing gap. (Core theme: Team Working — supporting colleagues includes respecting genuine sickness absence.)",
    G: "Correct — checking in through the day means the plan can flex as the actual workload changes, not just once at the start. (Core theme: Team Working — an adaptable, ongoing plan serves the team better than a fixed one made only in the morning.)",
    H: "Incorrect — venting frustration to waiting patients doesn't solve the staffing problem and is unprofessional. (Core theme: Team Working — internal staffing issues shouldn't be aired to patients.)"
  }
},

{
  id: "sjt_mock1_020",
  theme: "Patient-Centred Care",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "Mr Szabo, 79, has worsening arthritis and struggles to open his blister-packed medicines, though he's proud and has always managed independently. He seems embarrassed when you notice him fumbling with the pack at the counter.",
  options: {
    A: "Take the pack from him and open it yourself at the counter without discussing it further.",
    B: "Sensitively ask whether he's finding the packaging difficult, without drawing attention to it in front of other customers.",
    C: "Tell him loudly that you have easier-to-open options available, so he knows there's a solution.",
    D: "Assume he'll ask for help himself if he needs it, and say nothing.",
    E: "Discuss original-container dispensing or a compliance aid discreetly, and arrange it with his consent if he would like to try it.",
    F: "Suggest a family member should collect and manage his medicines for him from now on.",
    G: "Note in his record that he 'can't manage' his medicines without exploring what would actually help.",
    H: "Check in on how he's getting on with any new packaging solution at his next visit, adjusting if it's still not working for him."
  },
  correctAnswers: ["B", "E", "H"],
  explanation: {
    rationale: "A proud patient struggling quietly with dexterity needs the issue raised discreetly, a practical solution offered with his consent, and a genuine follow-up — not public attention, an assumption he'll ask, or a decision made on his behalf that removes his independence unnecessarily.",
    A: "Incorrect — opening it for him in the moment doesn't solve the problem for when he's at home, and skips discussing what would actually help. (Priority Pyramid level 2 — patient-centred response: a one-off fix at the counter doesn't address his ongoing need.)",
    B: "Correct — a sensitive, private question respects his dignity while opening the door to actually help him. (Priority Pyramid level 2 — patient-centred response: raising it discreetly protects his dignity while still addressing the issue.)",
    C: "Incorrect — announcing the solution loudly draws exactly the public attention to his difficulty that he's visibly trying to avoid. (Priority Pyramid level 2 — patient-centred response: this response works against his evident need for discretion.)",
    D: "Incorrect — you have already noticed a real difficulty; assuming he'll raise it himself ignores what you've directly observed. (Golden Rule 7 — check understanding actively: waiting for him to ask misses a concern you can already see.)",
    E: "Correct — offering a genuine solution discreetly, with his consent, respects both his independence and his practical need. (Priority Pyramid level 2 — patient-centred response: gives him a real option while keeping him in control of the decision.)",
    F: "Incorrect — removing his own medicines management entirely is a bigger step than the situation calls for, and isn't his decision to have made for him. (Priority Pyramid level 2 — patient-centred response: this overrides his independence rather than supporting it.)",
    G: "Incorrect — recording a blanket judgement without exploring what would actually help doesn't move him any closer to a workable solution. (Golden Rule 4 — never leave a patient without a solution: a note alone doesn't solve his actual difficulty.)",
    H: "Correct — following up ensures whatever solution was tried is actually working for him in practice. (Golden Rule 4 — never leave a patient without a solution: checking back closes the loop on whether the help he was offered actually worked.)"
  }
},

{
  id: "sjt_mock1_021",
  theme: "Working Within Remit",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A patient asks you to change the quantity on her handwritten FP10 prescription from 28 to 56 tablets yourself, since 'the doctor's surgery is closed and it's just a small difference.'",
  options: {
    A: "Amend the quantity yourself since it seems like a reasonable request and would save her a trip.",
    B: "Explain that you're not able to alter a prescriber's instructions, and that any change must come from the prescriber.",
    C: "Dispense the extra amount informally without writing anything on the prescription, to help her out quietly.",
    D: "Tell her to come back another day once the surgery reopens, without offering any other option today.",
    E: "Suggest she just buys the extra 28 tablets over the counter instead, without checking suitability.",
    F: "Contact the surgery's out-of-hours or emergency prescribing service, or discuss with your supervising pharmacist, about how best to meet her need today.",
    G: "Cross out the 28 and write 56 yourself, initialling the change as if it were a minor clarification.",
    H: "If appropriate, discuss whether an emergency supply at a pharmacist's discretion could cover her short-term need while the prescription issue is sorted."
  },
  correctAnswers: ["B", "F", "H"],
  explanation: {
    rationale: "A prescription quantity is the prescriber's decision, not something a pre-reg can alter — the right response explains that clearly while actively working within the proper legal and professional routes to still meet her need today.",
    A: "Incorrect — amending a prescriber's written instructions yourself is outside your remit, however small the change seems. (Golden Rule 9 — work within your remit: altering a prescription is a prescriber's decision, not yours to make.)",
    B: "Correct — clearly explaining that changes must come from the prescriber sets the right boundary honestly. (Golden Rule 9 — work within your remit: naming this limit clearly is the correct starting point.)",
    C: "Incorrect — supplying extra medicine informally, without any record, is both unsafe and outside proper process. (Golden Rule 8 — don't cover up, address it: an unrecorded, informal top-up bypasses the proper process entirely.)",
    D: "Incorrect — sends her away with no solution for today, when other options may be available. (Golden Rule 4 — never leave a patient without a solution: there are proper routes to explore before resorting to this.)",
    E: "Incorrect — suggesting an OTC purchase of a prescription-strength medicine quantity without checking suitability is unsafe. (Priority Pyramid level 1 — immediate patient safety: this bypasses any proper suitability check for her actual medicine.)",
    F: "Correct — using the proper out-of-hours or supervisory routes is the right way to resolve a genuine prescription issue. (Golden Rule 3 — lowest level first: working through the correct channels resolves this properly rather than improvising.)",
    G: "Incorrect — altering the prescription yourself and initialling it as a minor clarification is a serious legal and professional breach. (Golden Rule 9 — work within your remit: this is the clearest breach of remit among all the options here.)",
    H: "Correct — considering a legitimate emergency supply, where appropriate, is a proper mechanism to meet her genuine short-term need. (Golden Rule 9 — work within your remit: this uses an actual legal route rather than working around the rules.)"
  }
},

{
  id: "sjt_mock1_022",
  theme: "Professional Integrity & Ethics",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "Your supervising pharmacist asks you to process and check her own elderly mother's prescription today, since the pharmacy is quiet and no one else is free.",
  options: {
    A: "Raise with your supervising pharmacist that checking a close relative's own prescription may not be best practice, and suggest another appropriately trained member of staff completes the accuracy check instead.",
    B: "Process and check it as asked without raising any concern, since she is your supervisor and knows the rules.",
    C: "Refuse to have anything to do with the prescription at all and leave it undispensed.",
    D: "If no one else is available today, complete the check but document that it was carried out due to limited staffing, flagging it transparently.",
    E: "Suggest the standard second-check safeguards, such as an independent check where possible, are followed particularly carefully given the personal connection.",
    F: "Tell your supervising pharmacist you'd rather not get involved and say nothing further about why.",
    G: "Check the prescription faster than usual since you already know the patient is a low-risk, familiar person.",
    H: "Assume it's fine since pharmacists dispense for family members informally all the time."
  },
  correctAnswers: ["A", "D", "E"],
  explanation: {
    rationale: "A close relative's own prescription raises a genuine conflict-of-interest question, even for an experienced supervisor — the right approach names that openly, keeps extra safeguards in place, and still finds a workable, transparent solution if no one else is available.",
    A: "Correct — naming the potential conflict of interest openly and suggesting an alternative checker is the most robust solution. (Core theme: Professional Integrity & Ethics — raising a genuine conflict of interest directly is the right first step.)",
    B: "Incorrect — proceeding without raising any concern misses a genuine, worth-naming conflict of interest, regardless of her seniority. (Core theme: Professional Integrity & Ethics — seniority doesn't remove the need to flag a personal-connection concern.)",
    C: "Incorrect — refusing outright leaves the patient's prescription unresolved when a workable, transparent solution exists. (Golden Rule 4 — never leave a patient without a solution: outright refusal doesn't actually solve today's problem.)",
    D: "Correct — if no one else is genuinely available, completing the check with transparent documentation is a workable, honest solution. (Golden Rule 8 — don't cover up, address it: doing the check but recording the circumstances openly addresses the issue honestly.)",
    E: "Correct — extra care with standard safeguards is a sensible, proportionate response to a genuine personal connection. (Priority Pyramid level 1 — immediate patient safety: extra rigor here directly protects the accuracy of the check.)",
    F: "Incorrect — declining to get involved without explaining why leaves the situation unclear and unaddressed. (Golden Rule 8 — don't cover up, address it: withdrawing silently doesn't address the underlying concern.)",
    G: "Incorrect — checking faster because the patient is 'low-risk and familiar' is exactly the kind of complacency a conflict of interest can create. (Priority Pyramid level 1 — immediate patient safety: familiarity is not a reason to lower the standard of a check.)",
    H: "Incorrect — assuming it's fine because it's common practice skips considering whether it's actually appropriate this time. (Core theme: Professional Integrity & Ethics — common practice elsewhere doesn't mean the conflict of interest here can be assumed away.)"
  }
},

{
  id: "sjt_mock1_023",
  theme: "Team Working",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "After a near-miss dispensing error is caught at the final check, a dispensing colleague who made the initial picking error is close to tears, worried she'll be blamed and possibly lose her job.",
  options: {
    A: "Tell her not to worry about it since near-misses don't really matter as nothing actually reached the patient.",
    B: "Reassure her nothing will happen to her job, even though you can't actually promise that.",
    C: "Reassure her that near-misses are learning opportunities within a no-blame culture, and support her through the standard incident reporting process.",
    D: "Tell her to keep it between the two of you so it doesn't go on her record.",
    E: "Point out to her exactly what she did wrong so she doesn't repeat it, in the moment.",
    F: "Suggest she takes the rest of the day off to compose herself, without discussing the incident further.",
    G: "Report the near-miss through the proper incident system so the underlying cause can be reviewed and learned from.",
    H: "Check in with her again later, once she's had time to settle, and talk through what might help prevent it happening again."
  },
  correctAnswers: ["C", "G", "H"],
  explanation: {
    rationale: "A distressed colleague after a caught near-miss needs honest reassurance about a genuine no-blame process, the incident properly reported so the cause can be learned from, and a follow-up conversation once she's had time to settle — not false promises, concealment, or in-the-moment criticism.",
    A: "Incorrect — dismissing it as unimportant misses the value of reporting and learning from a genuine near-miss. (Golden Rule 8 — don't cover up, address it: a near-miss still needs addressing properly, even though no patient was harmed.)",
    B: "Incorrect — promising an outcome you can't actually guarantee isn't genuine reassurance and could backfire later. (Golden Rule 5 — acknowledge before you defend: honest reassurance about the process matters more than an unfounded promise.)",
    C: "Correct — accurate reassurance about the real no-blame process, alongside proper support, is genuinely helpful and honest. (Golden Rule 5 — acknowledge before you defend: acknowledging her distress with an honest, accurate explanation is the right response.)",
    D: "Incorrect — agreeing to keep a dispensing near-miss unreported is a cover-up that prevents any learning from the underlying cause. (Golden Rule 8 — don't cover up, address it: concealing an incident is the opposite of what this rule requires.)",
    E: "Incorrect — correcting her in the moment, while she's already distressed, is poorly timed and unhelpful right now. (Core theme: Team Working — the immediate priority is supporting her, not delivering feedback in a raw moment.)",
    F: "Incorrect — sending her away without any further discussion misses the chance to properly report and learn from the incident. (Golden Rule 8 — don't cover up, address it: stepping away from the conversation entirely leaves the incident unaddressed.)",
    G: "Correct — proper reporting through the incident system is how the underlying cause actually gets reviewed and addressed. (Golden Rule 8 — don't cover up, address it: reporting it through the correct system is addressing it properly.)",
    H: "Correct — a later, calmer follow-up conversation supports her and helps identify what would genuinely prevent a repeat. (Core theme: Team Working — following up once she's settled supports both her and future patient safety.)"
  }
},

{
  id: "sjt_mock1_024",
  theme: "Patient-Centred Care",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "A first-time mother arrives distressed, unsure how to give her 4-month-old the antibiotic suspension just prescribed for an ear infection, saying he screamed and spat most of it out the first time she tried.",
  options: {
    A: "Reassure her calmly that this is a common difficulty with young babies and she hasn't done anything wrong.",
    B: "Show her practical techniques for giving the medicine, such as using an oral syringe against the cheek slowly, and let her practise if helpful.",
    C: "Tell her to just try harder to hold him still next time so he can't spit it out.",
    D: "Suggest she stops the course if he won't take it, since forcing a baby is unpleasant.",
    E: "Give her the bottle and move on quickly since crying babies are a normal, unavoidable part of parenting.",
    F: "Check whether a different formulation, flavour, or dosing device might make the medicine easier for him to take, and follow up on how it goes.",
    G: "Suggest she asks a more experienced family member to give the medicine instead of her from now on.",
    H: "Tell her missing a dose or two won't matter much for a straightforward ear infection."
  },
  correctAnswers: ["A", "B", "F"],
  explanation: {
    rationale: "A distressed first-time mother struggling to give her baby's antibiotic needs genuine reassurance, practical technique, and a real look at whether the formulation itself could be made easier — not blame, a dismissal of a completed course, or being brushed past.",
    A: "Correct — calm, genuine reassurance addresses her distress and reduces any unnecessary guilt she may be feeling. (Priority Pyramid level 2 — patient-centred response: acknowledging her distress is the right first step before anything practical will land.)",
    B: "Correct — practical, hands-on technique gives her something concrete and actionable to try differently next time. (Golden Rule 7 — check understanding actively: letting her practise the technique is how you confirm it will actually work for her.)",
    C: "Incorrect — 'try harder to hold him still' is unhelpful, potentially distressing for the baby, and offers no real technique. (Core theme: Patient-Centred Care — this response blames rather than helps her.)",
    D: "Incorrect — suggesting she stops a prescribed antibiotic course is a clinical decision outside a pre-reg's remit and risks an undertreated infection. (Golden Rule 9 — work within your remit: stopping a prescribed course isn't a decision to suggest casually.)",
    E: "Incorrect — moving on quickly dismisses her genuine difficulty without offering any real help. (Priority Pyramid level 2 — patient-centred response: brushing past her distress fails to meet what she actually needs today.)",
    F: "Correct — checking whether the formulation or device could be improved directly addresses the practical problem she's facing. (Priority Pyramid level 4 — gather information first: establishing what's actually not working lets you find a real solution.)",
    G: "Incorrect — suggesting someone else take over sidesteps supporting her directly with a skill she can learn herself. (Core theme: Patient-Centred Care — this bypasses helping the person actually asking for help.)",
    H: "Incorrect — downplaying missed doses risks under-treatment and doesn't actually solve her practical difficulty. (Golden Rule 1 — patient safety first, always: minimising missed doses isn't a safe substitute for solving the actual problem.)"
  }
},

{
  id: "sjt_mock1_025",
  theme: "Working Within Remit",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "On a hospital ward, a patient's INR has returned significantly higher than expected. The ward is busy, your supervising pharmacist is in a meeting that can't be interrupted except for genuine emergencies, and the nurse is asking what to do with the next warfarin dose.",
  options: {
    A: "Tell the nurse to withhold the next dose and use your own judgement on when to restart it.",
    B: "Advise the nurse to give the dose as prescribed since changing it isn't your decision to make.",
    C: "Judge that a significantly abnormal INR in a patient on warfarin is a genuine safety issue that justifies interrupting your supervising pharmacist's meeting.",
    D: "Advise the nurse to withhold the next dose pending an urgent clinical review, while you go to get your supervising pharmacist or the on-call pharmacist.",
    E: "If your supervising pharmacist genuinely cannot be reached at all, escalate to another available registered pharmacist or the prescriber urgently rather than deciding yourself.",
    F: "Leave a note for your supervising pharmacist to review when her meeting finishes.",
    G: "Ask the nurse to page the on-call doctor while you continue with your other ward tasks as normal.",
    H: "Reassure the nurse that a single high INR reading is not usually significant and to carry on as normal."
  },
  correctAnswers: ["C", "D", "E"],
  explanation: {
    rationale: "A significantly abnormal INR is a genuine, time-critical safety issue that justifies interrupting a meeting — the right approach holds the dose pending urgent review, actively goes to find a registered decision-maker, and has a clear fallback if the first person genuinely can't be reached.",
    A: "Incorrect — deciding yourself when to restart warfarin is a prescribing decision outside a pre-reg's remit. (Golden Rule 9 — work within your remit: this specific dosing decision needs a registered pharmacist or prescriber.)",
    B: "Incorrect — giving the dose as prescribed ignores a significant new result that may well change the recommendation. (Golden Rule 2 — gather before you act: the new INR result needs acting on, not ignoring.)",
    C: "Correct — a significantly abnormal INR is exactly the kind of genuine safety issue that justifies interrupting a meeting. (Priority Pyramid level 1 — immediate patient safety: a real safety issue takes precedence over meeting etiquette.)",
    D: "Correct — holding the dose while actively seeking a registered decision-maker addresses both safety and the remit boundary. (Golden Rule 3 — lowest level first: withholding pending review while getting your own supervisor is the right first step.)",
    E: "Correct — having a clear fallback if your first choice genuinely can't be reached keeps the escalation active rather than stalling. (Golden Rule 10 — proportionate escalation only: escalating further when needed, rather than deciding yourself, keeps this at the right level.)",
    F: "Incorrect — leaving a note for later is too slow for a result that needs an urgent decision now. (Priority Pyramid level 1 — immediate patient safety: a significant INR result can't safely wait for a meeting to end.)",
    G: "Incorrect — asking the nurse to page a doctor while you carry on as normal doesn't actively pursue the pharmacy escalation this needs. (Golden Rule 3 — lowest level first: this misses actively finding your own supervising or on-call pharmacist.)",
    H: "Incorrect — reassuring the nurse that a significantly abnormal result isn't significant is factually wrong and clinically unsafe. (Priority Pyramid level 1 — immediate patient safety: dismissing a genuinely abnormal result risks real harm.)"
  }
},

{
  id: "sjt_mock1_026",
  theme: "Team Working",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "At the end of a long shift, you notice the next team taking over haven't been told about an outstanding query on a prescription that still needs a GP callback before it can be dispensed.",
  options: {
    A: "Leave it, assuming the incoming team will spot the outstanding query themselves during their shift.",
    B: "Take the prescription home with you to sort out tomorrow since you're already running late.",
    C: "Quickly dispense it anyway without the GP callback so it's not left as an unresolved handover issue.",
    D: "Tell the incoming pharmacist it's 'probably fine' without giving any detail.",
    E: "Throw the query away since the patient hasn't chased it up yet.",
    F: "Before you leave, hand over the outstanding query clearly and directly to the incoming team, including what's needed and from whom.",
    G: "Make sure the prescription itself is clearly flagged or filed so it isn't accidentally dispensed before the callback is resolved.",
    H: "Check the incoming team has understood the handover by briefly confirming what they now need to do."
  },
  correctAnswers: ["F", "G", "H"],
  explanation: {
    rationale: "An unresolved prescription query at the end of a shift needs a clear, direct handover, a prescription that's physically safeguarded from being dispensed prematurely, and confirmation that the incoming team has actually understood — not an assumption, a delay, or dispensing around the unresolved issue.",
    A: "Incorrect — assuming the incoming team will notice on their own leaves a genuine safety issue to chance. (Golden Rule 4 — never leave a patient without a solution: a proper handover shouldn't rely on someone else happening to spot it.)",
    B: "Incorrect — taking the prescription away from the pharmacy removes it from the team entirely and creates its own risk. (Core theme: Team Working — this isolates the issue from the team rather than handing it over properly.)",
    C: "Incorrect — dispensing without the required GP callback to avoid leaving a handover issue is an unsafe shortcut. (Priority Pyramid level 1 — immediate patient safety: bypassing a needed clinical check is not an acceptable way to tidy up a handover.)",
    D: "Incorrect — 'probably fine' with no detail doesn't actually hand over the information the next team needs to act on. (Golden Rule 7 — check understanding actively: vague reassurance doesn't give the incoming team anything useful to work with.)",
    E: "Incorrect — discarding an outstanding query does not resolve it and risks the patient's prescription being lost or mishandled. (Golden Rule 8 — don't cover up, address it: discarding the query hides the issue rather than resolving it.)",
    F: "Correct — a clear, direct handover with specifics on what's needed and from whom gives the next team what they actually need. (Core theme: Team Working — a specific, direct handover is what keeps continuity of care safe.)",
    G: "Correct — physically flagging the prescription prevents it from being accidentally dispensed before the callback is resolved. (Priority Pyramid level 1 — immediate patient safety: this directly prevents an unsafe dispensing before the query is settled.)",
    H: "Correct — briefly confirming understanding closes the loop and ensures the handover has actually landed, not just been said. (Golden Rule 7 — check understanding actively: confirming they've understood is what makes the handover reliable.)"
  }
}

];
