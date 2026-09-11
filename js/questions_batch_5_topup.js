// ===== BATCH 5: Personal Development + Infection Control & Safety top-up =====
// Personal Development: 5 RANKING (sjt_128-sjt_132) + 3 MULTI_SELECT (sjt_133-sjt_135) = 8
// Infection Control & Safety: 5 RANKING (sjt_136-sjt_140) + 3 MULTI_SELECT (sjt_141-sjt_143) = 8
// Appends to SJT_QUESTIONS, declared in questions.js (must load first).

SJT_QUESTIONS.push(

// ----- RANKING: Personal Development (5) -----

{
  id: "sjt_128",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "Your supervising pharmacist is about to counsel a patient just started on warfarin — a topic you have specifically been trying to gain more experience in for your portfolio — but says, 'I'll just do this one myself, it'll be quicker,' and moves to see the patient without you.",
  options: {
    A: "Wait until your next scheduled tutorial to mention, in general terms, that you'd like more counselling experience.",
    B: "Ask to observe the consultation quietly from the side, and separately request the next similar consultation for yourself, explaining this is a specific development need.",
    C: "Say nothing and assume similar opportunities will come up naturally before the end of placement.",
    D: "Interrupt your supervisor mid-consultation to ask if you can take over, since this is exactly the kind of case you need experience with.",
    E: "Feel frustrated but keep it to yourself, deciding your supervisor probably has a good reason."
  },
  correctOrder: ["B", "A", "C", "E", "D"],
  explanation: {
    rationale: "Genuine professional development means proactively naming a specific learning need and asking for it constructively, without disrupting patient care or waiting passively.",
    B: "Most appropriate — combines a considerate way to still learn from this consultation (observing) with a specific, timely request for the next opportunity. (Core theme: Personal & Professional Development — proactively naming a specific learning need and asking for it is the strongest response.)",
    A: "Second — a specific, genuine request, though the delay to the next scheduled tutorial means missed opportunities in between. (Core theme: Personal & Professional Development — a specific request is good practice, though raising it sooner would capture more learning opportunities.)",
    C: "Third — passive assumption that opportunities will simply arise doesn't demonstrate the proactive ownership of learning that development requires. (Core theme: Personal & Professional Development — taking responsibility for your own learning means not leaving it to chance.)",
    E: "Fourth — suppressing genuine frustration without ever raising the development need means it's unlikely to be addressed. (Core theme: Personal & Professional Development — an unspoken development need is one that won't get addressed.)",
    D: "Least appropriate — interrupting a live consultation to ask to take over undermines your supervisor in front of the patient and prioritises your own learning over patient-centred care in the moment. (Priority Pyramid level 2 — patient-centred response: interrupting mid-consultation puts your own learning ahead of what the patient needs right now.)"
  }
},

{
  id: "sjt_129",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You are about to counsel a patient newly started on apixaban. As you review the notes, you realise you are not confident about how renal function affects dosing, and the patient has moderate renal impairment noted on their chart. Your supervising pharmacist is currently busy with another patient.",
  options: {
    A: "Ask a dispensing colleague, who is not a pharmacist, to confirm whether the dose looks correct.",
    B: "Proceed with the standard counselling and dosing information, since you have counselled DOAC patients before.",
    C: "Tell the patient you will be back shortly, and use the BNF or local renal dosing resource to check the correct dose before proceeding.",
    D: "Delay the consultation indefinitely until your supervisor happens to become free, without telling the patient why.",
    E: "Briefly interrupt your supervisor to flag the specific renal dosing query, then return to the patient once you have an answer, explaining the short wait."
  },
  correctOrder: ["E", "C", "D", "A", "B"],
  explanation: {
    rationale: "Recognising a genuine knowledge gap before acting is a core professional standard — the right response resolves it through appropriate means before continuing, without pretending confidence you don't have.",
    E: "Most appropriate — recognising the limit of your knowledge and checking directly with your supervisor for a safety-critical dosing question. (Golden Rule 3 — never act outside your competence: checking with your supervisor for a safety-critical renal dosing query is exactly the right response to a genuine knowledge gap.)",
    C: "Second — using a reliable clinical resource to check the correct dose is a reasonable way to resolve a knowledge gap, though supervisor input carries more weight for a safety-critical judgement. (Priority Pyramid level 3 — resolve at the lowest level: using a trusted resource yourself is a reasonable first step, though this query may warrant supervisor input given the risk.)",
    D: "Third — delaying without any explanation leaves the patient waiting with no understanding of why. (Core theme: Personal & Professional Development — recognising a gap is only useful if you act on it promptly, not leave the patient in limbo.)",
    A: "Fourth — asking a non-pharmacist colleague to confirm a clinical dosing decision is outside their competence and role. (Golden Rule 9 — work within your remit: a dosing judgement belongs with a pharmacist, not a dispensing colleague.)",
    B: "Least appropriate — proceeding despite a recognised knowledge gap on a safety-critical dosing point risks a genuine dosing error. (Golden Rule 1 — patient safety first, always: proceeding without addressing a recognised gap on a high-risk drug risks direct harm.)"
  }
},

{
  id: "sjt_130",
  theme: "Personal Development",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "On a busy ward round, the consultant turns to you and asks, in front of the patient's family, whether a particular antibiotic is safe to use alongside the patient's methotrexate. You believe there is an interaction but are not fully certain of the mechanism or clinical significance.",
  options: {
    A: "Say clearly that you believe there may be an interaction but want to confirm the specifics before giving a definitive answer, and offer to check and report back promptly.",
    B: "Give a confident, definitive answer based on your belief that there is an interaction, to avoid appearing uncertain in front of the family.",
    C: "Say you are not sure and leave it there, without offering to find out.",
    D: "Quietly agree with whatever the consultant suggests, assuming they know best.",
    E: "Ask a colleague standing nearby whether they know instead of answering yourself."
  },
  correctOrder: ["A", "C", "E", "D", "B"],
  explanation: {
    rationale: "Balancing confidence with appropriate humility means being honest about the limits of your certainty while still taking ownership of finding the answer — not guessing to save face, and not deflecting responsibility entirely.",
    A: "Most appropriate — honestly flags your level of certainty, commits to verifying, and reports back — this is exactly the balance of confidence and humility expected. (Core theme: Personal & Professional Development — balancing confidence with appropriate humility means being honest about your certainty while still owning the follow-up.)",
    C: "Second — honest about the uncertainty, though stopping there without offering to find out leaves the question unresolved. (Core theme: Personal & Professional Development — honesty about uncertainty is the right instinct, but development also means following through.)",
    E: "Third — involves someone else appropriately, though hands off the question rather than taking ownership of resolving it yourself. (Golden Rule 9 — work within your remit: asking a colleague is reasonable, though this doesn't build your own competence or take ownership of the answer.)",
    D: "Fourth — silently deferring to the consultant without voicing your own clinical concern about the interaction risks the concern going unheard altogether. (Golden Rule 1 — patient safety first, always: staying silent about a genuine interaction concern risks it being missed.)",
    B: "Least appropriate — presenting an unconfirmed belief as a definitive clinical answer, in front of the patient's family, risks acting on and communicating incorrect information as fact. (Golden Rule 3 — never act outside your competence: presenting an unverified claim with false confidence is more dangerous than admitting uncertainty.)"
  }
},

{
  id: "sjt_131",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "A patient shouted at you angrily over a long prescription wait time, and although you handled the interaction calmly at the time, you feel shaken and replay it in your head for the rest of the shift.",
  options: {
    A: "Push the feeling aside completely and carry on with your remaining tasks as if nothing happened.",
    B: "Vent about the patient to whoever will listen for the rest of the shift.",
    C: "Ask to leave early, since you no longer feel able to concentrate properly.",
    D: "Take a short break to compose yourself, then briefly debrief with a colleague or your supervisor about what happened and how you're feeling.",
    E: "Avoid the dispensary counter for the rest of the shift to reduce the chance of a similar situation."
  },
  correctOrder: ["D", "A", "E", "B", "C"],
  explanation: {
    rationale: "Reflecting constructively after a difficult interaction — rather than suppressing, venting, or avoiding — is what builds resilience and turns a stressful moment into genuine learning.",
    D: "Most appropriate — taking a short break and debriefing with a colleague processes the event constructively and supports your wellbeing without disrupting the rest of the shift unnecessarily. (Core theme: Personal & Professional Development — reflecting after a difficult interaction, with appropriate support, is the constructive response this theme is built around.)",
    A: "Second — carrying on can be a reasonable short-term coping strategy, though without any reflection or debrief the feelings are left unprocessed. (Core theme: Personal & Professional Development — pushing on without any reflection misses the chance to actually learn from the moment.)",
    E: "Third — avoiding the counter reduces immediate discomfort but doesn't address the underlying feelings or build confidence for next time. (Core theme: Personal & Professional Development — avoidance coping doesn't build the resilience that genuine reflection would.)",
    B: "Fourth — venting widely about a named patient risks becoming an unprofessional, and potentially confidentiality-breaching, way of processing the event rather than a constructive debrief. (Golden Rule 6 — confidentiality requires consent: venting about a specific patient interaction to whoever will listen risks an inappropriate disclosure.)",
    C: "Least appropriate — leaving early is a disproportionate response to a single difficult interaction and leaves the team short-staffed without addressing the issue constructively. (Priority Pyramid level 5 — escalate proportionately: leaving the shift entirely is a disproportionate response when a short break and debrief would suffice.)"
  }
},

{
  id: "sjt_132",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "With eight weeks left of your pre-registration year, you realise you have had very little hands-on exposure to paediatric dose calculations compared to your peers, and the final registration assessment could include this area.",
  options: {
    A: "Spend your own time independently working through paediatric calculation questions, without telling your tutor about the gap.",
    B: "Mention it briefly to a friend on a different placement, but not to your own tutor.",
    C: "Raise it directly with your tutor, explain the specific gap, and ask to arrange additional paediatric exposure or targeted practice before the assessment.",
    D: "Assume the assessment will focus on areas you've already covered well and not worry about it.",
    E: "Wait to see if the topic comes up naturally in the remaining weeks before deciding whether to act."
  },
  correctOrder: ["C", "A", "E", "B", "D"],
  explanation: {
    rationale: "With a defined gap and a real deadline, the strongest response names the gap specifically to the person who can help close it — self-study alone or hoping it resolves itself are both weaker responses.",
    C: "Most appropriate — raising the specific gap with your tutor and requesting targeted exposure gives you the best chance of closing it properly before the assessment. (Core theme: Personal & Professional Development — recognising a specific gap and requesting the right kind of additional exposure is exactly what this theme calls for.)",
    A: "Second — independent practice is a genuinely useful step, but without your tutor knowing, you miss out on arranging real supervised exposure or targeted feedback. (Core theme: Personal & Professional Development — self-directed effort is valuable, though pairing it with your tutor's help would close the gap more effectively.)",
    E: "Third — waiting to see if the topic comes up naturally leaves closing a known gap to chance with a real deadline approaching. (Core theme: Personal & Professional Development — taking responsibility for your own learning means not leaving a known gap to chance.)",
    B: "Fourth — mentioning it to a friend on another placement doesn't reach anyone who can actually help arrange additional exposure for you. (Core theme: Personal & Professional Development — the gap needs to reach someone who can act on it, not just be mentioned socially.)",
    D: "Least appropriate — assuming a known gap won't be tested is a risky assumption that leaves you unprepared for an assessment that determines your registration. (Golden Rule 3 — never act outside your competence: walking into a registration assessment with a known, unaddressed gap risks exactly the kind of incompetence this rule warns against.)"
  }
},

// ----- MULTI_SELECT: Personal Development (3) -----

{
  id: "sjt_133",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "During a busy dispensary shift, your supervising pharmacist criticises your labelling accuracy loudly in front of two colleagues and a waiting patient, saying you 'need to be more careful.' You feel embarrassed and think the criticism, while probably fair, could have been delivered more privately.",
  options: {
    A: "Listen without reacting defensively in the moment, and reflect afterwards on whether the labelling concern itself is valid.",
    B: "Interrupt to tell your supervisor, in front of everyone, that this should have been said privately.",
    C: "Ask your supervisor, privately and calmly afterwards, for specific examples so you can address the underlying issue.",
    D: "Say nothing to your supervisor about how the feedback was delivered, and quietly resent it for the rest of the placement.",
    E: "Dismiss the feedback afterwards because of how embarrassing it felt to receive it in public.",
    F: "Once things are calmer, explain privately to your supervisor that you'd find feedback easier to act on if given away from patients and colleagues.",
    G: "Tell the waiting patient and colleagues that your supervisor is often unfair, to save face.",
    H: "Avoid your supervisor as much as possible for the rest of the placement to prevent it happening again."
  },
  correctAnswers: ["A", "C", "F"],
  explanation: {
    rationale: "Even when feedback is delivered clumsily, the professional response separates the content (which may be valid and worth acting on) from the delivery (which can be raised separately and constructively) — not reacting in the moment, and not letting the embarrassment cancel out the substance.",
    A: "Correct — staying calm in the moment and genuinely reflecting on the substance of the feedback afterwards keeps you focused on what's actually useful in it. (Core theme: Personal & Professional Development — separating the content of feedback from how it felt to receive it is a key development skill.)",
    B: "Incorrect — publicly challenging your supervisor in front of a patient escalates the situation further and is itself unprofessional. (Priority Pyramid level 5 — escalate proportionately: an in-the-moment public challenge is a disproportionate response compared with raising it privately afterwards.)",
    C: "Correct — seeking specific examples privately turns vague or poorly-delivered criticism into something you can actually act on. (Core theme: Personal & Professional Development — asking for specifics is how you convert feedback into genuine improvement.)",
    D: "Incorrect — silently resenting the feedback without raising either the substance or the delivery issue helps no one and risks the relationship souring unaddressed. (Core theme: Personal & Professional Development — unspoken resentment doesn't lead to any genuine resolution or improvement.)",
    E: "Incorrect — dismissing potentially valid feedback purely because of how it was delivered means a genuine labelling concern may go unaddressed. (Core theme: Personal & Professional Development — the discomfort of public feedback doesn't cancel out whether the underlying concern is valid.)",
    F: "Correct — assertively and privately explaining what would help you act on feedback more effectively is a constructive, professional way to raise the delivery issue without dismissing the substance. (Core theme: Personal & Professional Development — raising how feedback is delivered, constructively and privately, is part of taking ownership of your own development environment.)",
    G: "Incorrect — undermining your supervisor's credibility to bystanders sidesteps addressing the real issue directly with them. (Golden Rule 8 — don't cover up, address it: discrediting your supervisor to bystanders avoids addressing the real issue directly.)",
    H: "Incorrect — avoiding your supervisor rather than addressing either the feedback or how it was delivered doesn't resolve anything and could harm your working relationship for the rest of placement. (Priority Pyramid level 3 — resolve at the lowest level: avoidance skips even the lowest-level step of simply talking to the person involved.)"
  }
},

{
  id: "sjt_134",
  theme: "Personal Development",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "A fellow pre-registration trainee you are close friends with, based at a different branch, mentions casually that they often skip checking for interactions during consultations 'to save time' because their supervisor rarely checks their work closely. No patient has been harmed so far.",
  options: {
    A: "Say nothing, since it's not your placement and not your responsibility.",
    B: "Explain to your friend, honestly but supportively, why skipping interaction checks is a genuine patient safety risk, even under time pressure.",
    C: "Report your friend directly to their supervising pharmacist without speaking to them first.",
    D: "Encourage your friend to raise it themselves with their supervisor, since their supervisor is currently unaware of the shortcut being taken.",
    E: "Assume your friend already knows the risks and will stop on their own eventually.",
    F: "Tell your friend you'll cover for them if it's ever noticed, to support a friend.",
    G: "Reflect on whether time pressure ever tempts you to cut similar corners in your own practice, and address it if so.",
    H: "Laugh it off as a normal part of pre-reg life that everyone does to some extent."
  },
  correctAnswers: ["B", "D", "G"],
  explanation: {
    rationale: "Recognising a genuine gap in a peer's practice calls for an honest, supportive conversation that helps them address it properly, alongside honest reflection on whether the same pressure applies to your own practice — not silence, not covering for them, and not escalating over their head as a first step.",
    A: "Incorrect — treating a genuine patient safety shortcut as 'not your responsibility' because it's a different placement misses a chance to help a colleague avoid a real risk. (Golden Rule 1 — patient safety first, always: patient safety concerns don't stop mattering just because it's someone else's placement.)",
    B: "Correct — an honest, supportive conversation addresses the safety risk directly while respecting the friendship. (Core theme: Personal & Professional Development — reflecting on and addressing gaps in a team member's practice, supportively and honestly, is part of this theme.)",
    C: "Incorrect — reporting a friend to their supervisor without speaking to them directly first skips the lowest-level, most constructive step. (Priority Pyramid level 3 — resolve at the lowest level: talking to your friend directly first is the appropriate first step before involving their supervisor.)",
    D: "Correct — encouraging your friend to raise it themselves, with a supervisor currently unaware of the shortcut, gives them ownership of correcting it properly. (Golden Rule 10 — proportionate escalation only: encouraging self-disclosure to their own supervisor is the proportionate route, rather than escalating over their head.)",
    E: "Incorrect — assuming the risk will resolve itself without any conversation leaves a genuine patient safety gap unaddressed. (Golden Rule 1 — patient safety first, always: hoping a known risk resolves itself isn't an acceptable response.)",
    F: "Incorrect — offering to help conceal the shortcut if it's noticed turns a safety conversation into covering up a genuine risk. (Golden Rule 8 — don't cover up, address it: offering to cover for a friend is the direct opposite of addressing the issue.)",
    G: "Correct — honestly reflecting on whether the same time pressure affects your own practice is exactly the kind of self-reflection this theme is built around. (Core theme: Personal & Professional Development — reflecting on your own practice, prompted by what you notice in others, is central to this theme.)",
    H: "Incorrect — normalising a genuine patient safety shortcut as 'what everyone does' minimises a real risk rather than addressing it. (Golden Rule 1 — patient safety first, always: normalising a known shortcut doesn't make the underlying risk any less real.)"
  }
},

{
  id: "sjt_135",
  theme: "Personal Development",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "Partway through a Medicines Use Review, an elderly patient shows you a recent INR reading of 5.2 on warfarin and asks if this is anything to worry about. You realise you aren't confident interpreting INR results outside the normal therapeutic range.",
  options: {
    A: "Tell the patient the result is probably fine to avoid alarming them, without checking further.",
    B: "End the consultation abruptly without explaining why, and reschedule for another day.",
    C: "Tell the patient honestly that you want to check this specific result with your supervising pharmacist to make sure they get the right advice, and do so promptly.",
    D: "Guess that the result likely means a dose reduction is needed and advise the patient accordingly.",
    E: "Recognise that an INR of 5.2 is a significantly raised result that needs prompt clinical input, and escalate it as an urgent query rather than a routine question.",
    F: "Look up general information about INR ranges on your phone in front of the patient and give an answer based on that alone.",
    G: "Suggest the patient simply continues their normal warfarin dose and mentions it at their next routine INR check.",
    H: "After escalating, use the opportunity to read up on INR interpretation and bleeding risk afterwards so you're better prepared next time."
  },
  correctAnswers: ["C", "E", "H"],
  explanation: {
    rationale: "An INR of 5.2 is a significantly abnormal, potentially urgent result — the right response is honest, prompt escalation to someone competent to interpret it, followed by genuinely closing the knowledge gap afterwards, not guessing or downplaying it.",
    A: "Incorrect — reassuring the patient without checking a significantly abnormal result risks missing a genuine bleeding risk. (Golden Rule 1 — patient safety first, always: reassuring a patient about an abnormal result you haven't checked risks missing real harm.)",
    B: "Incorrect — ending the consultation without any explanation leaves the patient confused and doesn't get the result addressed with any urgency. (Golden Rule 4 — never leave a patient without a solution: ending the consultation without explanation leaves the patient with no solution or reassurance.)",
    C: "Correct — honestly naming the knowledge gap and promptly involving your supervisor gets the patient the right advice quickly. (Golden Rule 3 — never act outside your competence: escalating a result you're not confident interpreting is exactly the right response.)",
    D: "Incorrect — guessing at a dose change for a significantly abnormal warfarin result is dangerous and outside your competence. (Golden Rule 3 — never act outside your competence: guessing at a warfarin dose change is a serious safety risk.)",
    E: "Correct — recognising the urgency of a significantly raised INR, rather than treating it as routine, ensures it gets timely clinical attention. (Priority Pyramid level 1 — immediate patient safety: recognising a significantly raised INR as urgent, not routine, reflects the real bleeding risk involved.)",
    F: "Incorrect — giving clinical advice based only on a quick phone search, in front of the patient, is not a safe substitute for proper clinical input. (Golden Rule 3 — never act outside your competence: a quick phone search doesn't replace genuine clinical interpretation of an abnormal result.)",
    G: "Incorrect — advising the patient to continue as normal and wait for a routine check significantly underestimates the urgency of this result. (Priority Pyramid level 1 — immediate patient safety: a result this abnormal needs prompt attention, not deferral to a routine check.)",
    H: "Correct — following up your own knowledge gap after the immediate issue is resolved is exactly how genuine development happens. (Core theme: Personal & Professional Development — closing the knowledge gap after escalating shows real ownership of your own learning.)"
  }
},

// ----- RANKING: Infection Control & Safety (5) -----

{
  id: "sjt_136",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You are accompanying a senior pharmacist onto a general ward. You notice they walk straight past the entrance hand gel dispenser without using it, then move directly to the first patient's bedside.",
  options: {
    A: "Say nothing, since correcting a senior colleague in front of a patient could seem disrespectful.",
    B: "Wait until you are both off the ward, then report the lapse to the ward sister without speaking to your colleague first.",
    C: "Quietly and respectfully mention it to them straight away — for example, 'I don't think either of us used the gel on the way in' — giving them the chance to correct it before contact.",
    D: "Use the hand gel yourself very visibly, hoping your colleague notices and follows suit without you having to say anything.",
    E: "Formally report the incident to the hospital's infection control team immediately, without speaking to your colleague at all."
  },
  correctOrder: ["C", "D", "B", "A", "E"],
  explanation: {
    rationale: "Assume unawareness and give a colleague the chance to correct an apparent hand hygiene lapse themselves — a direct, respectful prompt in the moment is proportionate; escalating straight to formal infection control reporting without ever speaking to them is not.",
    C: "Most appropriate — a direct, respectful, immediate prompt gives your colleague the chance to correct the lapse before any patient contact occurs. (Golden Rule 10 — proportionate escalation only: raising it directly and immediately with your colleague is the proportionate first step for an apparent one-off lapse.)",
    D: "Second — a visible nonverbal cue might prompt correction, though it's less reliable than simply saying something directly. (Priority Pyramid level 1 — immediate patient safety: a nonverbal prompt may work, but a direct comment is more reliably effective before contact occurs.)",
    B: "Third — eventually surfaces the concern, but reporting to the ward sister instead of speaking to your colleague directly first skips the lowest-level step, and the delay means the lapse wasn't addressed at the time. (Priority Pyramid level 3 — resolve at the lowest level: raising it with your colleague directly should come before involving the ward sister.)",
    A: "Fourth — saying nothing at all lets the hand hygiene lapse go completely unaddressed, and the patient is touched without it being corrected. (Golden Rule 1 — patient safety first, always: silence allows a genuine hand hygiene breach to reach the patient uncorrected.)",
    E: "Least appropriate — formally reporting to infection control without ever speaking to your colleague is a disproportionate response to what appears to be a single, correctable lapse. (Golden Rule 10 — proportionate escalation only: jumping straight to a formal infection control report, without ever raising it directly first, is a disproportionate response to an apparent one-off lapse.)"
  }
},

{
  id: "sjt_137",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "You have now, on three separate occasions this week, seen the same dispensing technician handle sterile ophthalmic preparations without washing their hands between patients, despite you having politely reminded them after the first two occasions.",
  options: {
    A: "Escalate the repeated breach to your supervising pharmacist now, explaining that you have already raised it directly twice without change.",
    B: "Remind them a third time yourself and continue giving them further chances without involving anyone else.",
    C: "Say nothing this time, assuming a third reminder from you would come across as nagging.",
    D: "Report the technician directly to the GPhC without first informing your supervising pharmacist.",
    E: "Avoid working alongside that technician in future to sidestep having to raise it again."
  },
  correctOrder: ["A", "B", "E", "C", "D"],
  explanation: {
    rationale: "Golden Rule 10 cuts both ways: a single apparent lapse deserves a quiet, direct prompt, but a repeated breach that persists despite you raising it directly is exactly when escalating to your supervisor becomes the proportionate — and necessary — next step.",
    A: "Most appropriate — after two direct reminders have failed to change the behaviour, escalating to your supervising pharmacist is the proportionate next step for a genuine, repeated safety breach. (Golden Rule 10 — proportionate escalation only: a repeated breach that persists despite direct reminders is exactly when escalation to a supervisor becomes proportionate.)",
    B: "Second — trying directly a third time is understandable, but the established pattern suggests a direct reminder alone is no longer enough to protect patients. (Priority Pyramid level 3 — resolve at the lowest level: a third attempt at the lowest level is reasonable, though the pattern here suggests it's time to escalate.)",
    E: "Third — avoiding future shifts with the technician sidesteps having to raise it again, but does nothing to actually stop the ongoing breach for other colleagues or patients. (Golden Rule 1 — patient safety first, always: sidestepping the problem doesn't stop the breach from continuing to put patients at risk.)",
    C: "Fourth — staying silent on a third occasion allows a known, repeated sterile-preparation hand hygiene breach to continue completely unaddressed. (Golden Rule 1 — patient safety first, always: silence in the face of a recognised, repeated breach leaves patients at ongoing risk.)",
    D: "Least appropriate — reporting directly to the GPhC without first informing your own supervising pharmacist skips the appropriate internal escalation route. (Golden Rule 10 — proportionate escalation only: going straight to the regulator without informing your supervisor first bypasses the correct internal escalation route.)"
  }
},

{
  id: "sjt_138",
  theme: "Infection Control & Safety",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "You discover that a patient developed a wound infection after a dressing was changed by a colleague who, you have since learned from a mutual colleague, did not follow the correct aseptic non-touch technique during the procedure two days ago.",
  options: {
    A: "Say nothing to avoid causing trouble for your colleague, since the infection might not be related.",
    B: "Confront your colleague informally and ask them to be more careful next time, considering the matter closed.",
    C: "Document the information in your own personal notes in case it becomes relevant later, without telling anyone yet.",
    D: "Immediately post about the incident in a general team group chat to make sure everyone is aware.",
    E: "Report the concern promptly to your supervising pharmacist or the relevant clinical lead, so the possible link between the technique breach and the infection can be properly investigated and the patient reviewed."
  },
  correctOrder: ["E", "B", "C", "D", "A"],
  explanation: {
    rationale: "Where a technique breach may have caused actual harm to a patient — not just carried a theoretical risk — the proportionate response moves beyond an informal word and requires prompt, formal reporting so the incident can be properly investigated and the patient's care reviewed.",
    E: "Most appropriate — prompt, formal reporting to someone who can investigate the possible link and review the patient's care is proportionate once actual harm may have occurred. (Golden Rule 10 — proportionate escalation only: a breach with possible actual harm to a patient warrants escalation beyond an informal conversation.)",
    B: "Second — addressing it directly with your colleague is a reasonable instinct, but treating the matter as closed after an informal word understates the seriousness of a breach that may have caused an actual infection. (Priority Pyramid level 3 — resolve at the lowest level: a direct conversation is a reasonable step, but isn't sufficient on its own once possible patient harm is involved.)",
    C: "Third — keeping a private record preserves some information, but doesn't get the concern to anyone who can actually investigate or review the patient. (Golden Rule 8 — don't cover up, address it directly: a private note that no one else sees doesn't actually address the possible harm.)",
    D: "Fourth — broadcasting a specific patient safety incident in a general group chat is an inappropriate, unprofessional way to raise a serious concern and risks a confidentiality breach. (Golden Rule 6 — confidentiality requires consent: discussing a specific patient's suspected harm in a general group chat is not an appropriate way to raise the concern.)",
    A: "Least appropriate — staying silent about a possible link between a technique breach and an actual patient infection, to avoid trouble for a colleague, puts protecting a colleague ahead of the patient's welfare. (Golden Rule 1 — patient safety first, always: prioritising a colleague's comfort over investigating possible actual harm to a patient is the clearest failure of this rule.)"
  }
},

{
  id: "sjt_139",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "While preparing a dosette box, you notice that a colleague has been using the same pair of gloves to handle loose tablets from multiple patients' medication without changing them between patients, to save time during a busy period.",
  options: {
    A: "Say nothing, as dosette box preparation isn't usually thought of as a sterile process.",
    B: "Point out to your colleague, straightaway and supportively, that gloves should be changed between patients to avoid cross-contamination, and offer to help if the workload is the issue.",
    C: "Redo all of the boxes yourself afterwards without saying anything to your colleague.",
    D: "Mention it to your supervisor only once your shift has finished.",
    E: "Assume the tablets are unlikely to cause harm to another patient even if cross-contaminated."
  },
  correctOrder: ["B", "C", "D", "A", "E"],
  explanation: {
    rationale: "Cross-contamination between patients' medication, even for solid oral doses, is a genuine infection control and cross-dispensing risk — the strongest response corrects it directly and supportively in the moment, addressing the time pressure that's driving the shortcut.",
    B: "Most appropriate — a direct, supportive prompt addresses the immediate risk and the underlying time pressure driving the shortcut. (Priority Pyramid level 1 — immediate patient safety: addressing the glove-changing lapse directly, in the moment, stops the cross-contamination risk continuing.)",
    C: "Second — quietly redoing the boxes protects the patients affected so far, but doesn't address the ongoing practice or help your colleague understand why it matters. (Golden Rule 8 — don't cover up, address it directly: fixing the output without ever raising the underlying practice with your colleague leaves the real problem unaddressed.)",
    D: "Third — reporting it does eventually happen, but waiting until the end of the shift means the unsafe practice continues for the rest of the day. (Priority Pyramid level 1 — immediate patient safety: waiting until the end of the shift to report it allows the risk to continue in the meantime.)",
    A: "Fourth — assuming dosette preparation doesn't carry a cross-contamination risk is incorrect; loose tablets handled without changing gloves can transfer residue between patients. (Core theme: Infection Control & Safety — cross-contamination risk applies to solid oral dose handling, not only to sterile or invasive procedures.)",
    E: "Least appropriate — assuming cross-contaminated tablets are unlikely to cause harm dismisses a genuine risk, particularly for patients with allergies or sensitivities to specific medicines. (Golden Rule 1 — patient safety first, always: assuming a cross-contamination risk is probably harmless is exactly the complacency this rule warns against.)"
  }
},

{
  id: "sjt_140",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "RANKING",
  scenario: "While restocking a delivery of insulin pen needles, you accidentally sustain a needle-stick injury from a used sample device that should not have been in the box. It is now bleeding slightly.",
  options: {
    A: "Ask a colleague what they think you should do, without taking any immediate action yourself.",
    B: "Squeeze the wound hard for several minutes to force out as much blood as possible before continuing work.",
    C: "Wash your hands and cover the wound with a plaster, considering the matter dealt with.",
    D: "Wash the wound immediately under running water, encourage gentle bleeding, cover it, and report the incident to your supervisor straightaway following your workplace's sharps injury protocol.",
    E: "Carry on with restocking and mention it to your supervisor at the end of the shift if you remember."
  },
  correctOrder: ["D", "C", "B", "A", "E"],
  explanation: {
    rationale: "A needle-stick injury needs immediate correct first aid — washing under running water and encouraging gentle bleeding, not forceful squeezing — followed by prompt reporting so a blood-borne virus risk assessment can be arranged without delay.",
    D: "Most appropriate — correct first aid technique combined with immediate reporting following the sharps injury protocol gives you the best protection and starts any necessary risk assessment promptly. (Golden Rule 1 — patient safety first, always: this extends to your own safety too — correct, prompt first aid and reporting protects you from a genuine blood-borne virus risk.)",
    C: "Second — washing and covering the wound is a reasonable partial response, but stopping there without reporting misses the formal risk assessment a needle-stick injury requires. (Priority Pyramid level 4 — gather information: treating the wound is good, but the incident still needs to be reported so the necessary risk assessment can be gathered.)",
    B: "Third — taking some action shows the right instinct, but forceful squeezing is not correct technique and, without washing the wound at all, this response is both incomplete and technically wrong. (Core theme: Infection Control & Safety — correct sharps injury first aid is to wash under running water and encourage gentle bleeding, not squeeze forcefully.)",
    A: "Fourth — asking a colleague's opinion without taking any first aid action yourself delays the immediate steps that protect you after a needle-stick injury. (Priority Pyramid level 1 — immediate patient safety: this extends to your own safety — delaying first aid to ask someone else's opinion isn't appropriate for a sharps injury.)",
    E: "Least appropriate — continuing to work and possibly forgetting to report the injury at all leaves the wound untreated and means no blood-borne virus risk assessment is ever arranged. (Golden Rule 1 — patient safety first, always: this includes your own safety — an untreated, unreported needle-stick injury leaves a genuine risk completely unaddressed.)"
  }
},

// ----- MULTI_SELECT: Infection Control & Safety (3) -----

{
  id: "sjt_141",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You are asked to help a colleague prepare an oral cytotoxic chemotherapy medication for dispensing. You notice they are not wearing the disposable gloves and apron specified in the pharmacy's cytotoxic handling policy, saying 'it's just tablets, it'll be fine.'",
  options: {
    A: "Explain to your colleague that oral cytotoxic tablets still require the specified PPE, as some can still pose a handling risk, and ask them to put it on before continuing.",
    B: "Continue helping without the correct PPE yourself, since your colleague seems confident it's unnecessary.",
    C: "Say nothing since you're not the one preparing the medication yourself.",
    D: "Decline to participate in the preparation until the correct PPE is being used by both of you.",
    E: "Assume the policy is overly cautious and can reasonably be relaxed for tablets specifically.",
    F: "Check the pharmacy's cytotoxic handling policy together with your colleague to confirm the correct PPE requirements before proceeding.",
    G: "Report your colleague to the superintendent pharmacist immediately without raising it with them directly first.",
    H: "Wear the correct PPE yourself but say nothing about your colleague's lack of PPE."
  },
  correctAnswers: ["A", "D", "F"],
  explanation: {
    rationale: "Cytotoxic medications carry a genuine handling risk even in tablet form, so the correct PPE applies regardless of formulation — the right response corrects the immediate lapse, confirms the policy together, and doesn't proceed until both of you are properly protected.",
    A: "Correct — explaining the policy applies to oral cytotoxics too, and asking your colleague to put on the correct PPE, addresses the risk directly and supportively. (Core theme: Infection Control & Safety — oral cytotoxic tablets still carry a genuine handling risk requiring the specified PPE.)",
    B: "Incorrect — going along with an incorrect assumption about tablet safety puts you at risk too and doesn't correct the lapse. (Golden Rule 1 — patient safety first, always: this extends to staff safety — continuing without correct PPE exposes you to the same risk.)",
    C: "Incorrect — being present during an unsafe preparation without saying anything doesn't protect either of you from a genuine handling risk. (Golden Rule 1 — patient safety first, always: staying silent while a genuine handling risk continues isn't an acceptable response.)",
    D: "Correct — declining to continue until the correct PPE is used protects you both and reinforces that the policy isn't optional. (Priority Pyramid level 1 — immediate patient safety: this extends to staff safety — pausing until PPE is correct prevents the risk before it occurs.)",
    E: "Incorrect — assuming the policy can be relaxed for tablets specifically is factually wrong and risks a genuine cytotoxic exposure. (Core theme: Infection Control & Safety — cytotoxic handling policies apply to oral formulations precisely because of this kind of risk.)",
    F: "Correct — checking the policy together confirms the correct requirement and resolves any genuine uncertainty before proceeding. (Priority Pyramid level 4 — gather information: confirming the actual policy together resolves the uncertainty before any further risk is taken.)",
    G: "Incorrect — reporting to the superintendent before ever raising it directly with your colleague is a disproportionate first step for an apparent one-off lapse. (Golden Rule 10 — proportionate escalation only: raising it directly with your colleague first is the proportionate step before involving the superintendent.)",
    H: "Incorrect — protecting yourself while saying nothing about your colleague's lack of PPE leaves them exposed to a genuine risk. (Core theme: Infection Control & Safety — protecting yourself alone doesn't address the risk your colleague is still exposed to.)"
  }
},

{
  id: "sjt_142",
  theme: "Infection Control & Safety",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "A ward has been closed to new admissions and visitors due to a confirmed norovirus outbreak. You need to deliver an urgent, time-critical medication to a patient on that ward and have not dealt with an outbreak closure before.",
  options: {
    A: "Enter the ward as you normally would, since the medication is urgent and delays could harm the patient.",
    B: "Check the ward's specific outbreak precautions (e.g. PPE, hand hygiene requirements) with the nurse in charge or infection control team before entering.",
    C: "Ask a member of the ward staff to collect the medication from the pharmacy door instead of you entering, if that route is available and doesn't compromise the urgency.",
    D: "Refuse to deliver the medication at all until the outbreak is declared over, regardless of urgency.",
    E: "Follow the specific precautions given (such as additional PPE and hand hygiene with soap and water, as alcohol gel has limited activity against norovirus) if you do need to enter.",
    F: "Assume normal hand gel precautions are sufficient since norovirus is 'just a stomach bug.'",
    G: "Once inside, minimise unnecessary contact and time spent on the ward, leaving as soon as the task is complete.",
    H: "Delay finding out the specific precautions and just wear a standard apron and gloves as a general precaution."
  },
  correctAnswers: ["B", "E", "G"],
  explanation: {
    rationale: "An outbreak closure has specific precautions that override your normal routine — the right response finds out what they actually are before entering, follows them precisely (including using soap and water, since alcohol gel has limited activity against norovirus), and minimises time on the ward, rather than assuming, guessing, or refusing outright.",
    A: "Incorrect — entering exactly as normal, without finding out the outbreak-specific precautions, risks both catching and spreading norovirus further. (Priority Pyramid level 4 — gather information: entering without checking the specific precautions first skips a necessary step given the outbreak.)",
    B: "Correct — checking the specific precautions with the nurse in charge or infection control team ensures you follow the correct process for this particular outbreak. (Priority Pyramid level 4 — gather information: checking the specific outbreak precautions before entering is the right first step.)",
    C: "Correct on its own merits but not one of the three priority actions — a genuinely sensible option to explore if available and it doesn't compromise urgency, but the core response is about how you handle entering safely if you do need to. (Core theme: Infection Control & Safety — exploring an alternative delivery route is sensible where it exists, but doesn't replace knowing the correct precautions if entry is needed.)",
    D: "Incorrect — refusing outright ignores the urgency of the medication and the fact that safe entry, with the correct precautions, is possible. (Golden Rule 4 — never leave a patient without a solution: refusing delivery entirely leaves a patient needing time-critical medication without one.)",
    E: "Correct — following the specific precautions, including soap and water rather than alcohol gel, is essential given norovirus's resistance to alcohol-based hand hygiene. (Core theme: Infection Control & Safety — soap and water, not alcohol gel, is required for norovirus given its resistance to alcohol-based hand hygiene.)",
    F: "Incorrect — assuming normal precautions are adequate and dismissing norovirus as minor ignores its high transmissibility and the reason the ward was closed. (Core theme: Infection Control & Safety — norovirus is highly transmissible, which is exactly why the ward has been closed to admissions and visitors.)",
    G: "Correct — minimising contact and time on the ward reduces both your own exposure risk and the chance of contributing to further spread. (Golden Rule 1 — patient safety first, always: this extends to minimising the risk of spreading a highly transmissible outbreak further.)",
    H: "Incorrect — guessing at generic PPE instead of finding out the actual outbreak-specific requirement risks using inadequate precautions for this specific pathogen. (Priority Pyramid level 4 — gather information: guessing at precautions instead of confirming the actual requirement risks getting it wrong for this specific outbreak.)"
  }
},

{
  id: "sjt_143",
  theme: "Infection Control & Safety",
  difficulty: "foundation",
  type: "MULTI_SELECT",
  scenario: "You notice a dispensing assistant preparing to reconstitute an injectable antibiotic for a ward, outside the designated clean air preparation area, because the clean room is temporarily occupied and the ward is asking for it urgently.",
  options: {
    A: "Stop them before they proceed, and explain that reconstitution must be carried out in the correct clean air environment regardless of time pressure.",
    B: "Let them proceed this once given the urgency, since a short delay could inconvenience the ward.",
    C: "Help find an alternative solution, such as checking when the clean room will be free or whether another appropriately designated area is available.",
    D: "Ask them to reconstitute it as quickly as possible outside the clean room to save time, then flag the issue afterwards.",
    E: "Assume a single dose reconstituted outside the clean room is unlikely to cause any real harm.",
    F: "Tell the ward there will be a short delay without giving any explanation of why.",
    G: "Report the dispensing assistant to their manager immediately without speaking to them first.",
    H: "Once resolved, raise with the pharmacy team whether workflow changes are needed to prevent time pressure leading to this situation again."
  },
  correctAnswers: ["A", "C", "H"],
  explanation: {
    rationale: "Aseptic technique requirements exist regardless of time pressure — the right response stops the breach before it happens, actively works out a safe alternative, and afterwards looks at why the pressure arose in the first place.",
    A: "Correct — stopping the preparation before it proceeds outside the correct environment prevents the breach before it happens. (Priority Pyramid level 1 — immediate patient safety: stopping the preparation before it proceeds prevents the aseptic breach from happening at all.)",
    B: "Incorrect — allowing a one-off exception under time pressure still risks a genuine contamination breach for this preparation. (Golden Rule 1 — patient safety first, always: time pressure doesn't justify allowing a known aseptic breach.)",
    C: "Correct — actively helping find a safe alternative resolves the urgency without compromising the aseptic requirement. (Priority Pyramid level 3 — resolve at the lowest level: finding a genuine alternative resolves the immediate conflict without needing to escalate further.)",
    D: "Incorrect — asking them to proceed outside the clean room and only flagging it afterwards allows the breach to happen before anything is done about it. (Golden Rule 1 — patient safety first, always: flagging an issue after allowing the breach to occur doesn't prevent the harm.)",
    E: "Incorrect — assuming a single reconstitution outside the clean room is probably harmless dismisses a genuine contamination risk to that specific patient. (Core theme: Infection Control & Safety — a single breach still carries a genuine contamination risk to the patient who receives that preparation.)",
    F: "Incorrect — leaving the ward without any explanation for the delay is unhelpful and doesn't address the underlying preparation problem. (Core theme: Infection Control & Safety — an unexplained delay doesn't resolve the actual clean room availability problem.)",
    G: "Incorrect — reporting the dispensing assistant to their manager before speaking to them directly is a disproportionate first step for what appears to be pressure-driven, not wilful, behaviour. (Golden Rule 10 — proportionate escalation only: speaking to them directly first is proportionate before involving their manager.)",
    H: "Correct — reviewing whether workflow changes are needed afterwards addresses the root cause so the same pressure doesn't lead to a repeat breach. (Core theme: Infection Control & Safety — addressing the root workflow pressure helps prevent the same situation recurring for someone else.)"
  }
}

);
