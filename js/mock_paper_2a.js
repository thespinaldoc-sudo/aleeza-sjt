// ===== MOCK PAPER 2 — Part A (Patient-Centred Care, Working Within Remit, Professional Integrity & Ethics, Team Working) =====
// Harder paper — closer discrimination, multi-issue scenarios, subtler traps.
// 15 RANKING + 11 MULTI_SELECT = 26 questions. IDs sjt_mock2_001-sjt_mock2_026.
// Combined with mock_paper_2b.js by js/mock_papers.js into SJT_MOCK_PAPERS[1].

const MOCK2_PART_A = [

{
  id: "sjt_mock2_001",
  theme: "Patient-Centred Care",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "Mrs Okafor, 84, lives alone and normally has her weekly dosette box organised by her regular carer, who is on leave this week. Her nephew comes in to collect it instead, together with Mrs Okafor herself, who seems unsteady and slightly muddled about the date. She mentions she's been taking 'a bit extra' of her diazepam some nights 'just to sleep.' Her nephew asks you quietly not to mention this to her GP, saying 'it's not a big deal, she just needs it for now.'",
  options: {
    A: "Reduce the quantity of diazepam supplied this month without telling anyone, to limit how much extra she can take.",
    B: "Speak with Mrs Okafor directly and privately about her diazepam use, explore possible causes, and with her agreement flag the pattern to her GP given the safety and dependence risk.",
    C: "Tell the nephew clearly that his request can't override a genuine safety concern, and arrange same-day contact with her GP or a medicines review, keeping Mrs Okafor informed throughout.",
    D: "Agree not to mention it to the GP, since the nephew feels it isn't a big deal and you don't want to upset the family.",
    E: "Note the extra doses in the PMR but take no further action today, planning to mention it 'if it comes up' at her next dosette review."
  },
  correctOrder: ["C", "B", "E", "A", "D"],
  explanation: {
    rationale: "This stacks several pressures — an unsteady, slightly confused older patient, a family member asking you to withhold information, and a real benzodiazepine safety signal — and the two most defensible options both involve her directly rather than sidelining her or the family entirely.",
    C: "Most appropriate — names the safety concern honestly to the family member while acting same-day and keeping the patient herself informed throughout. (Priority Pyramid level 5 — escalate proportionately: matches the urgency of a possible benzodiazepine safety issue with same-day action.)",
    B: "Second — genuinely patient-centred and appropriately escalated, though less explicit about urgency than same-day contact given her confusion and unsteadiness today. (Golden Rule 6 — confidentiality requires consent: her own agreement is sought before anything is shared, which is the right principle even if the pace is a touch slower.)",
    E: "Third — documents the concern but defers actually doing anything about a live safety signal to a future, unscheduled point. (Golden Rule 4 — never leave a patient without a solution: noting it 'for later' isn't a plan for today's risk.)",
    A: "Fourth — a covert, unilateral change to her supply may reduce risk but is made without any assessment, conversation, or consent at all. (Golden Rule 2 — gather before you act: changes her medicine before finding out anything about why she's taking extra.)",
    D: "Least appropriate — agreeing to conceal a genuine safety concern from her GP at a family member's request is exactly the kind of cover-up the profession must not allow. (Golden Rule 8 — don't cover up, address it: agreeing to hide a safety signal is a direct breach of this rule.)"
  }
},

{
  id: "sjt_mock2_002",
  theme: "Patient-Centred Care",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "Mr Whitlock is housebound and receives his monthly Parkinson's medication dosette box by delivery driver. He tells you on the phone that the last two deliveries arrived a day late, and he ran out of medication for several hours before each new box arrived. He says, 'It's fine, don't make a fuss, I don't want to lose the delivery service.'",
  options: {
    A: "Apologise, explain that missed Parkinson's doses can cause serious symptom rebound, and agree a concrete plan with him — such as an earlier dispatch day and a small emergency supply — while reassuring him this won't put his delivery service at risk.",
    B: "Reassure him it's fine and make no changes, respecting his wish not to make a fuss.",
    C: "Tell him you'll pass the delay on to the delivery company and see what they say.",
    D: "Arrange for a family member to collect his medication instead going forward, without discussing the change with him first.",
    E: "Note the delay in his record for future reference but tell him nothing further needs to happen right now."
  },
  correctOrder: ["A", "C", "D", "E", "B"],
  explanation: {
    rationale: "A recurring late delivery of Parkinson's medication is a genuine safety issue in its own right, and his fear of losing the service must be addressed directly, not used as a reason to leave the problem unfixed.",
    A: "Most appropriate — names the real risk, fixes it with a concrete plan, and directly reassures him on the exact worry that's stopping him from speaking up. (Priority Pyramid level 2 — patient-centred response: solves both the safety issue and the fear driving his silence about it.)",
    C: "Second — takes the concern seriously and pursues a fix, though doesn't reassure him today or guarantee a faster resolution. (Priority Pyramid level 5 — escalate proportionately: passes it to the right people, even without an immediate plan for him.)",
    D: "Third — attempts a genuine fix for the underlying problem, but changes his care arrangement without ever discussing it with him. (Core theme: Patient-Centred Care — a unilateral change bypasses his own preferences about his own care.)",
    E: "Fourth — documents the delay but explicitly decides nothing needs to happen, leaving a recognised safety issue with no plan. (Golden Rule 4 — never leave a patient without a solution: 'nothing needs to happen' is not a solution to a recurring risk.)",
    B: "Least appropriate — takes his wish not to make a fuss at face value and does nothing at all about a repeated, safety-relevant medication gap. (Golden Rule 1 — patient safety first, always: missed Parkinson's doses causing rebound symptoms is exactly the kind of risk this rule exists to catch.)"
  }
},

{
  id: "sjt_mock2_003",
  theme: "Patient-Centred Care",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "Miss Halvorsen, 19, comes alone to collect her combined oral contraceptive pill. She seems tearful and mentions she's 'not sure uni is really for me anymore' and has been 'barely sleeping, barely eating' for weeks. She says she just wants her pills and doesn't want to 'make this into a whole thing.'",
  options: {
    A: "Respect her wish, dispense the pills promptly without further discussion, since she has clearly said she doesn't want to talk about it.",
    B: "Tell her cheerfully that university is stressful for everyone and it will get better, then dispense her pills.",
    C: "Dispense the pills, but quietly ask a colleague to keep an eye on her in case she seems unwell again next time she visits.",
    D: "Gently acknowledge what she's said, ask a little more about how she's coping day to day, and offer — without pressuring her — some options for support if she wants them, while still dispensing her pills.",
    E: "Insist she speaks to a GP about her mood before you will dispense the contraceptive pill."
  },
  correctOrder: ["D", "A", "C", "B", "E"],
  explanation: {
    rationale: "This is a genuinely close call between two ways of respecting a young woman who has explicitly asked not to make a fuss while also showing real signs of distress — the difference is whether you gently open a door for her or take her literal words as the whole answer.",
    D: "Most appropriate — takes her words seriously while still gently checking in and offering support without pressure, so nothing is forced but nothing is missed either. (Priority Pyramid level 2 — patient-centred response: responds to what she actually needs, not just what she said she wanted.)",
    A: "Second — genuinely respects her stated wish and autonomy, though it takes her request not to 'make a fuss' as reason to overlook real distress cues. (Core theme: Patient-Centred Care — a defensible reading of her wishes, but one that leaves clear warning signs unexplored.)",
    C: "Third — shows some awareness of concern, but defers any actual response to a future visit rather than engaging with what's in front of you today. (Golden Rule 4 — never leave a patient without a solution: monitoring 'next time' isn't a plan for how she's doing right now.)",
    B: "Fourth — sounds warm and relatable but minimises her specific distress as generic student stress without any real engagement. (Core theme: Patient-Centred Care — this is the 'sounds caring' trap: friendly in tone, but it doesn't actually respond to what she said.)",
    E: "Least appropriate — makes a time-sensitive contraceptive supply conditional on a conversation she hasn't agreed to, risking real harm from delay. (Golden Rule 4 — never leave a patient without a solution: withholding treatment to force a disclosure fails her immediate, genuine need.)"
  }
},

{
  id: "sjt_mock2_004",
  theme: "Patient-Centred Care",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "Mr Bartek, who doesn't speak English, attends with his teenage daughter translating about his new inhaler technique. Partway through, the daughter says 'he says he understands,' but Mr Bartek's own body language — hesitant nodding, checking his phone — suggests otherwise.",
  options: {
    A: "Accept the daughter's translation and complete the consultation as normal.",
    B: "Politely thank the daughter, then use a professional interpreter service to confirm technique and understanding directly with Mr Bartek, given the visual cues of uncertainty.",
    C: "Ask the daughter to repeat the key instructions more slowly to her father.",
    D: "End the consultation early, since language is a barrier you can't fully resolve today.",
    E: "Give Mr Bartek written information in English to take away, since verbal explanation through the daughter isn't working well."
  },
  correctOrder: ["B", "C", "A", "E", "D"],
  explanation: {
    rationale: "Visible signs of doubt during a translated consultation about a new inhaler technique are a cue that understanding hasn't actually been confirmed, whatever the interpreter reports — this needs a route that checks with the patient himself.",
    B: "Most appropriate — brings in proper interpreting support to confirm understanding directly with the patient, responding to the doubt you've actually observed. (Golden Rule 7 — check understanding actively: an open, direct check with him is exactly what the visual cues call for.)",
    C: "Second — tries to close the gap through the existing interpreter, which may help, though a family member remains an informal and imperfect route for clinical information. (Golden Rule 7 — check understanding actively: attempts to verify understanding, even if not through the ideal channel.)",
    A: "Third — completes the consultation as normal despite visible doubt, missing a clear opportunity to check understanding properly. (Golden Rule 7 — check understanding actively: proceeding without addressing the doubt skips this rule entirely.)",
    E: "Fourth — offers something in writing, but English text is unlikely to help a patient who doesn't read English, so it does little to close the gap. (Core theme: Patient-Centred Care — information that the patient likely can't use isn't meaningful support.)",
    D: "Least appropriate — abandons the consultation altogether, leaving him with a new inhaler and no confirmed technique or understanding at all. (Golden Rule 4 — never leave a patient without a solution: ending early leaves him with nothing resolved.)"
  }
},

{
  id: "sjt_mock2_005",
  theme: "Patient-Centred Care",
  difficulty: "stretch",
  type: "MULTI_SELECT",
  scenario: "Mrs Adeyemi, 32 weeks pregnant, is prescribed low-molecular-weight heparin injections after a DVT diagnosis. She tells you she's terrified of needles and has been skipping doses 'most days,' but asks you not to tell her midwife because she doesn't want to be seen as 'not coping.'",
  options: {
    A: "Explore specifically what's driving her needle fear and whether there's a practical way to make injections more manageable — technique, timing, or support.",
    B: "Explain clearly why missing doses of anticoagulation after a DVT in pregnancy carries a real risk, in terms she can understand.",
    C: "With her agreement, help her find a way to raise this with her midwife or GP so her care plan reflects what's actually happening.",
    D: "Respect her request completely and don't mention it to her midwife or anyone else.",
    E: "Tell her missing doses is her choice and there's nothing more you can do.",
    F: "Insist all future doses are administered by a nurse, without discussing this with her first.",
    G: "Tell her not to worry, since missing 'a few doses' is unlikely to matter.",
    H: "Report her directly to safeguarding as a non-compliant patient without further discussion."
  },
  correctAnswers: ["A", "B", "C"],
  explanation: {
    rationale: "A pregnant patient missing most of her anticoagulation doses through fear, while asking you to keep it from her midwife, needs the fear itself addressed, the real risk explained honestly, and a route found to get her actual care plan aligned with reality — not silence, dismissal, or having a decision imposed on her.",
    D: "Incorrect — agreeing to complete silence leaves her midwife managing her DVT risk on inaccurate information. (Golden Rule 6 — confidentiality requires consent: this isn't really about consent, it's about a safety gap her own care team needs to know exists.)",
    A: "Correct — understanding the specific fear is the necessary first step to finding a workable way for her to actually take the medicine. (Priority Pyramid level 4 — gather information first: you can't fix a barrier you haven't explored.)",
    E: "Incorrect — treating this as simply her choice ignores a genuine, fixable fear and a real clinical risk. (Golden Rule 1 — patient safety first, always: missed anticoagulation after a DVT in pregnancy is too significant to leave unaddressed.)",
    B: "Correct — she needs to understand the actual risk of missed doses in clear terms in order to make an informed choice about engaging with support. (Priority Pyramid level 1 — immediate patient safety: names the real risk she's currently unaware of the scale of.)",
    F: "Incorrect — imposing supervised administration without discussing it with her first overrides her own involvement in solving the problem. (Core theme: Patient-Centred Care — a decision made about her, not with her.)",
    C: "Correct — with her agreement, getting her actual adherence pattern in front of her midwife means her care plan reflects reality rather than a false assumption. (Golden Rule 8 — don't cover up, address it: gets the true picture to the team managing her risk.)",
    G: "Incorrect — mostly-missed doses of anticoagulation after a DVT is a significant, not trivial, gap in her treatment. (Golden Rule 1 — patient safety first, always: this is false reassurance about a genuine risk.)",
    H: "Incorrect — an immediate safeguarding referral is a disproportionate first response to a fixable, fear-driven adherence problem. (Priority Pyramid level 3 — resolve at the lowest level: this jumps well past the supportive steps that haven't yet been tried.)"
  }
},

{
  id: "sjt_mock2_006",
  theme: "Patient-Centred Care",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "Mr Costigan, recently bereaved after his wife died six weeks ago, collects his repeat prescriptions and mentions he's 'not been bothering' with his antidepressant or blood pressure tablets because 'what's the point now.' He seems flat in mood but says he's coping.",
  options: {
    A: "Tell him grief is normal and it will pass, so he shouldn't worry about missing a few tablets.",
    B: "Say nothing further since he says he's coping, and dispense as requested.",
    C: "Insist he sees a GP today before you'll give him any more tablets.",
    D: "Gently explore what he means by 'what's the point,' including a sensitive check for thoughts of self-harm, without assuming the worst.",
    E: "Explain the specific risks of stopping his antidepressant abruptly and his blood pressure medicine, in a way that connects to what matters to him.",
    F: "Signpost him to bereavement support services and offer to help him access them if he'd like.",
    G: "Note in the PMR that he's non-adherent and move on.",
    H: "Tell him firmly that stopping medication is dangerous and he needs to 'pull himself together' and take them."
  },
  correctAnswers: ["D", "E", "F"],
  explanation: {
    rationale: "A phrase like 'what's the point now' from a recently bereaved man who has stopped two regular medicines deserves a sensitive, direct exploration alongside practical safety information and real support — not a phrase taken purely at face value or met with pressure.",
    D: "Correct — a gentle, direct check on what he means is necessary given the phrase used and his flat mood, without leaping to conclusions. (Priority Pyramid level 1 — immediate patient safety: a sensitive risk check is the right response to language like this.)",
    A: "Incorrect — normalises his grief in a way that overlooks a specific, concerning phrase and downplays stopping two regular medicines. (Core theme: Patient-Centred Care — this is the 'sounds caring' trap: warm, but it responds to nothing he's actually said.)",
    E: "Correct — connecting the real risks of stopping his medicines to what matters to him makes the information meaningful rather than generic. (Golden Rule 7 — check understanding actively: tailors the safety information to his actual situation.)",
    B: "Incorrect — accepting 'I'm coping' at face value ignores both his flat mood and a phrase worth exploring further. (Priority Pyramid level 2 — patient-centred response: what he needs right now is more than being taken at his word.)",
    C: "Incorrect — making today's supply conditional on seeing a GP is coercive and could leave him without medicine he may still need in the meantime. (Golden Rule 4 — never leave a patient without a solution: withholding supply doesn't address his actual situation.)",
    F: "Correct — practical, offered support for his bereavement addresses part of what's likely driving his disengagement from his own care. (Core theme: Patient-Centred Care — responds to the root cause, not just the medicines symptom of it.)",
    G: "Incorrect — a bare non-adherence label with no exploration or support misses a patient showing signs of real distress. (Golden Rule 4 — never leave a patient without a solution: documenting the fact without acting on it helps no one.)",
    H: "Incorrect — a firm, blaming tone is neither clinically helpful nor sensitive to a recently bereaved patient's flat mood. (Core theme: Patient-Centred Care — this response risks shutting him down rather than opening him up.)"
  }
},

{
  id: "sjt_mock2_007",
  theme: "Patient-Centred Care",
  difficulty: "stretch",
  type: "MULTI_SELECT",
  scenario: "Mrs Talbot, in her seventies, attends with her husband who does most of the talking. When you ask her directly about her swallowing difficulty with her new tablets, he answers for her again, saying 'she's fine, aren't you love,' while Mrs Talbot briefly makes eye contact with you and gives a small shake of her head before looking away.",
  options: {
    A: "If she indicates a genuine problem, address it appropriately — formulation review or swallowing assessment — rather than treating it as already resolved.",
    B: "Accept her husband's answer, since he clearly knows her well and is trying to help.",
    C: "Directly challenge the husband in front of her about speaking over her.",
    D: "Say nothing about the eye contact or head shake, since you can't be sure what it meant.",
    E: "End the consultation quickly to avoid an awkward situation between her and her husband.",
    F: "Tell the husband he isn't allowed to attend appointments with her in future.",
    G: "Find a tactful way to speak with Mrs Talbot alone, even briefly, to give her a genuine opportunity to answer for herself.",
    H: "Once alone with her, ask an open question about how she's actually getting on with her tablets, without assuming what the answer will be."
  },
  correctAnswers: ["A", "G", "H"],
  explanation: {
    rationale: "A clear non-verbal signal that contradicts what's being said on a patient's behalf deserves a tactful, genuine chance for her to speak for herself, an open question rather than a leading one, and a real response if she does indicate a problem — not confrontation, avoidance, or excluding her husband outright.",
    G: "Correct — creating a tactful opportunity for her to speak alone gives her a genuine chance to answer for herself after a clear non-verbal cue. (Priority Pyramid level 2 — patient-centred response: responds to what she's actually signalled, not just what was said aloud.)",
    B: "Incorrect — accepting the husband's answer at face value overlooks a clear, direct non-verbal signal from the patient herself. (Core theme: Patient-Centred Care — takes the easier answer over the one the patient is actually giving you.)",
    C: "Incorrect — a direct, public challenge to the husband in front of her is confrontational and unnecessary when a quieter, tactful approach is available. (Core theme: Patient-Centred Care — there's a proportionate way to create space for her without a public confrontation.)",
    H: "Correct — an open question, once alone with her, avoids leading her towards any particular answer and lets her raise the real issue. (Golden Rule 7 — check understanding actively: an open question is the right tool once you have the chance to ask it.)",
    D: "Incorrect — a deliberate head shake paired with eye contact is a clear enough signal to be worth following up, not dismissed as ambiguous. (Priority Pyramid level 2 — patient-centred response: ignoring a clear cue misses what she's trying to tell you.)",
    A: "Correct — if a genuine swallowing problem is confirmed, it needs a real clinical response, not to be treated as already settled by her husband's earlier answer. (Golden Rule 4 — never leave a patient without a solution: a confirmed problem needs a genuine next step.)",
    E: "Incorrect — ending the consultation quickly to avoid awkwardness abandons a patient who may have a genuine, unaddressed concern. (Golden Rule 4 — never leave a patient without a solution: avoiding discomfort isn't a reason to leave a possible problem unexplored.)",
    F: "Incorrect — a blanket ban on the husband attending is a disproportionate response to today's situation and isn't a decision to make unilaterally. (Priority Pyramid level 3 — resolve at the lowest level: a tactful private conversation today is the proportionate step, not a standing rule for the future.)"
  }
},

{
  id: "sjt_mock2_008",
  theme: "Working Within Remit",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "On a hospital placement, a surgical registrar under obvious time pressure asks you to 'just quickly authorise' a change to a patient's warfarin bridging regimen before theatre, saying 'I haven't got time to wait for pharmacy sign-off, you've done a placement in anticoagulation, you'll be fine.' Your supervising pharmacist is off the ward and not answering her bleep.",
  options: {
    A: "Delay giving any answer until your supervisor eventually responds to her bleep, without telling the registrar what's happening.",
    B: "Authorise the change yourself, since you have some relevant placement experience and the registrar is under real time pressure.",
    C: "Refuse outright and walk away, telling the registrar it's not your problem.",
    D: "Ask a senior nurse on the ward whether the change sounds reasonable, and authorise it if she agrees.",
    E: "Tell the registrar clearly that bridging regimen changes are outside your authority as a pre-reg, and offer to help find the fastest safe route to proper sign-off — for example, contacting the on-call pharmacist or trying your supervisor again urgently."
  },
  correctOrder: ["E", "A", "C", "D", "B"],
  explanation: {
    rationale: "Time pressure from a senior colleague doesn't change what a pre-reg is actually authorised to decide on a high-risk, time-critical anticoagulation change — the right answer names the limit clearly while still actively helping find a fast, safe route to proper sign-off.",
    E: "Most appropriate — names the remit boundary honestly and actively pursues the fastest legitimate route to a qualified decision-maker. (Golden Rule 9 — work within your remit: states the limit clearly while still helping solve the actual problem.)",
    A: "Second — doesn't act outside remit, though leaving the registrar without any explanation of what's happening is unhelpful and unclear. (Priority Pyramid level 4 — gather information first: waits for the right information rather than guessing, even if communicated poorly.)",
    C: "Third — correctly avoids acting outside remit, but abandons the registrar and the situation without offering any alternative route at all. (Golden Rule 4 — never leave a patient without a solution: refusing help entirely leaves a time-critical problem unresolved.)",
    D: "Fourth — seeking another opinion looks like due diligence, but a senior nurse has no more authority than you to approve this change, so it still results in an unqualified sign-off. (Golden Rule 9 — work within your remit: consulting the wrong person doesn't make the decision any more authorised.)",
    B: "Least appropriate — directly authorises a high-risk, time-critical anticoagulation change alone, based only on placement exposure, with no verification at all. (Golden Rule 9 — work within your remit: this is the clearest possible breach of acting beyond your competence.)"
  }
},

{
  id: "sjt_mock2_009",
  theme: "Working Within Remit",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "A dispensing technician with more experience than you tells you confidently that a particular OTC product combination is 'definitely fine' for a customer with several chronic conditions, and starts the sale while you are mid-consultation with another patient.",
  options: {
    A: "Finish your current consultation first, then check with the technician afterwards what was actually sold and to whom.",
    B: "Say nothing at the time, but raise it privately with the technician later about working within their role.",
    C: "Report the technician to the pharmacy manager immediately for practising outside their competence.",
    D: "Interrupt your own consultation briefly to stop the sale, then properly assess the OTC request yourself once free, since supply decisions for a complex patient are a pharmacist's clinical responsibility.",
    E: "Let the sale go ahead, since the technician has more experience than you and seems confident."
  },
  correctOrder: ["D", "A", "B", "C", "E"],
  explanation: {
    rationale: "A complex patient receiving OTC advice that sits beyond a technician's clinical remit is a live safety issue, and the right response weighs how urgently it needs interrupting against how disruptive that interruption is.",
    D: "Most appropriate — a brief, justified interruption addresses a live clinical decision for a complex patient before it's completed. (Golden Rule 9 — work within your remit: this decision needs a pharmacist's input before, not after, the sale.)",
    A: "Second — checks what happened straight after, which is timely, though the sale has already gone ahead by the time you intervene. (Priority Pyramid level 4 — gather information first: finds out the facts promptly, even if after the event.)",
    B: "Third — addresses the remit issue directly with the technician, but only after a delay, and doesn't check on today's specific sale at all. (Golden Rule 9 — work within your remit: raises the principle, though not the immediate instance.)",
    C: "Fourth — escalates straight to management without first trying the more proportionate step of addressing it directly. (Priority Pyramid level 3 — resolve at the lowest level: skips a direct, collegial conversation that hasn't been tried yet.)",
    E: "Least appropriate — allows an OTC supply outside the technician's clinical remit to proceed entirely unchecked for a complex patient. (Golden Rule 9 — work within your remit: letting an out-of-remit decision stand unexamined is the least defensible option.)"
  }
},

{
  id: "sjt_mock2_010",
  theme: "Working Within Remit",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "Mr Faulkner, a regular patient and a personal friend of your supervising pharmacist, asks you to 'just sort out' an early supply of his co-codamol, saying 'that's what [supervisor] usually does for me.' Your supervisor is on leave for two weeks and unreachable.",
  options: {
    A: "Tell him to come back in two weeks when your supervisor returns.",
    B: "Explain that you can't confirm or authorise this without more information, and offer to check his history, look for a clinical or safeguarding reason for the request, and involve another pharmacist today if an early supply is genuinely needed.",
    C: "Supply the early co-codamol as he describes, trusting that it's a normal arrangement your supervisor has previously agreed.",
    D: "Refuse the request outright and tell him early supplies are never allowed.",
    E: "Supply a small amount 'just to tide him over' without checking anything, planning to ask your supervisor when she's back."
  },
  correctOrder: ["B", "A", "D", "E", "C"],
  explanation: {
    rationale: "An unverifiable claim of a personal arrangement for early opioid-containing supply, made in the supervisor's absence, needs proper information-gathering and another pharmacist's input today — not a straight refusal, an unchecked supply, or acting purely on trust.",
    B: "Most appropriate — investigates properly and brings in another pharmacist today, addressing both a possible genuine need and a possible misuse risk. (Priority Pyramid level 4 — gather information first: establishes the real picture before any decision is made.)",
    A: "Second — avoids an unsafe supply, though leaves him with no medicine or plan for two full weeks without exploring any other options today. (Golden Rule 4 — never leave a patient without a solution: safe, but offers nothing in the meantime.)",
    D: "Third — a blanket, rigid refusal correctly avoids an unchecked supply, but rules out any possibility of a genuine, reviewable exception. (Priority Pyramid level 4 — gather information first: closes the door before any information has actually been gathered.)",
    E: "Fourth — supplies an opioid-containing medicine with no check at all, even in a reduced amount, based only on an unverified claim. (Golden Rule 2 — gather before you act: a smaller quantity doesn't offset supplying with zero information gathered.)",
    C: "Least appropriate — supplies a full early quantity of an opioid-containing medicine purely on an unverified claim of a personal arrangement, with no check for misuse or genuine need. (Golden Rule 9 — work within your remit: authorising this without any verification is well beyond what's safe or appropriate.)"
  }
},

{
  id: "sjt_mock2_011",
  theme: "Working Within Remit",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "On a hospital placement, a nurse asks you to countersign a controlled drug destruction that you didn't actually witness, because the usual second checker has gone to lunch and the ward is busy. She says, 'you're basically qualified now, it'll be fine.'",
  options: {
    A: "Countersign it, since you're confident the nurse wouldn't lie about what happened.",
    B: "Sign it, but write a note on the record that you didn't actually witness the destruction.",
    C: "Refuse and say nothing further, leaving the nurse to sort out the problem alone.",
    D: "Tell the nurse to go ahead and destroy it without a witness this once, given the time pressure.",
    E: "Explain that you can't sign as a witness to something you didn't see, and suggest waiting a short while for the second checker to return, or finding another appropriately authorised colleague now."
  },
  correctOrder: ["E", "C", "D", "B", "A"],
  explanation: {
    rationale: "Controlled drug destruction requires a genuine witness, and no version of signing as one when you weren't there is acceptable — the right response finds a real, compliant solution rather than any form of shortcut.",
    E: "Most appropriate — correctly declines to falsely witness the destruction and actively looks for a proper, compliant way to complete it promptly. (Golden Rule 9 — work within your remit: witnessing CD destruction requires actually being present, and this finds a real fix.)",
    C: "Second — correctly refuses to sign, though leaves the nurse with no help finding a proper alternative. (Golden Rule 4 — never leave a patient without a solution: the right principle applied, but no practical next step offered.)",
    D: "Third — avoids a false signature from you personally, but instructs a CD destruction to proceed without any witness at all, which is itself a regulatory breach. (Golden Rule 9 — work within your remit: this still results in a non-compliant destruction, just without your name on it.)",
    B: "Fourth — a disclosed caveat is more honest than silence, but the signature still stands on an official CD record as a witness signature you shouldn't have given. (Golden Rule 8 — don't cover up, address it: partial honesty doesn't undo signing a document you weren't entitled to sign.)",
    A: "Least appropriate — signs as a witness to a controlled drug destruction you didn't see, with no disclosure at all, creating a false official record. (Golden Rule 8 — don't cover up, address it: an undisclosed false witness signature is a direct record integrity breach.)"
  }
},

{
  id: "sjt_mock2_012",
  theme: "Working Within Remit",
  difficulty: "stretch",
  type: "MULTI_SELECT",
  scenario: "A relative phones the pharmacy asking you to 'just quickly confirm' whether her elderly father, a patient of yours, has been prescribed a specific medicine for a specific condition, saying she's worried and just needs a yes or no, and that she's 'basically his carer anyway.'",
  options: {
    A: "Confirm the information, since she says she's his carer and just needs a simple answer.",
    B: "Politely explain you can't confirm or deny any patient information without the patient's consent, regardless of the relationship.",
    C: "Explore whether there is a way to get the patient's consent directly, such as calling him now or having her ask him to authorise disclosure.",
    D: "Suggest she come in with the patient, or with his written consent, so the situation can be resolved properly.",
    E: "Ask her to hold while you check with your supervising pharmacist about what, if anything, can be shared.",
    F: "Tell her firmly this is confidential and hang up without offering any further help.",
    G: "Give her vague hints about the medicine 'just to reassure her,' without directly confirming anything.",
    H: "Report her to safeguarding for asking about her father's medication."
  },
  correctAnswers: ["B", "C", "D"],
  explanation: {
    rationale: "Being a relative, even an informal carer, doesn't itself grant a right to confidential information — the correct response is honest about that boundary while actively working towards a proper route to get her the reassurance she wants, with his consent.",
    A: "Incorrect — an informal caring role doesn't equate to consent, and confirming based on her say-so alone is a confidentiality breach. (Golden Rule 6 — confidentiality requires consent: her relationship to him doesn't substitute for his own consent.)",
    B: "Correct — states the confidentiality principle honestly and clearly, without being dismissive of her underlying worry. (Golden Rule 6 — confidentiality requires consent: correctly names why a simple yes or no isn't possible here.)",
    E: "Incorrect — while checking with a colleague is often sensible, GPhC confidentiality principles are already clear here and don't actually depend on the supervisor's discretion. (Golden Rule 6 — confidentiality requires consent: the answer doesn't change based on who you ask internally.)",
    C: "Correct — actively looking for a way to obtain his consent directly addresses her worry while staying within the rules. (Golden Rule 6 — confidentiality requires consent: finds a genuine route to a lawful answer.)",
    F: "Incorrect — correctly declines to disclose, but hangs up without offering her any way forward, leaving a worried relative with nothing. (Golden Rule 4 — never leave a patient without a solution: technically compliant, but unhelpfully abrupt.)",
    G: "Incorrect — 'vague hints' are still an indirect disclosure of confidential information without consent, just less obviously so. (Golden Rule 6 — confidentiality requires consent: partial disclosure is still disclosure.)",
    D: "Correct — gives her a clear, practical route to a proper resolution that respects both her concern and his right to consent. (Golden Rule 4 — never leave a patient without a solution: offers a concrete way forward within the rules.)",
    H: "Incorrect — a worried relative asking a reasonable question is not a safeguarding matter, and this response is a disproportionate overreaction. (Priority Pyramid level 5 — escalate proportionately: nothing here calls for a safeguarding referral.)"
  }
},

{
  id: "sjt_mock2_013",
  theme: "Working Within Remit",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "A prescriber emails asking you, as the pre-reg, to 'just check and confirm' a complex renal dose adjustment for a supportive chemotherapy-adjacent medicine, because 'you're good with calculations.' Your supervising pharmacist is currently with a patient.",
  options: {
    A: "Do the calculation yourself and reply confirming it, since you're confident in your maths.",
    B: "Ignore the email since it's not really your job.",
    C: "Tell the prescriber you can't help at all and to sort it out themselves.",
    D: "Guess an answer based on a similar case you've seen before.",
    E: "Explain that dose verification for this type of medicine needs sign-off from a pharmacist with appropriate clinical authority, not just a correct calculation.",
    F: "Wait for your supervising pharmacist to be free and pass the request to her as soon as possible, letting the prescriber know there will be a short delay.",
    G: "Do the calculation and pass your working to your supervising pharmacist to independently check and formally confirm.",
    H: "Ask a fellow pre-reg student to double check your calculation before replying."
  },
  correctAnswers: ["E", "F", "G"],
  explanation: {
    rationale: "Getting the arithmetic right isn't the same as being authorised to confirm a high-risk dose adjustment — the right response is honest about that distinction while still moving the request towards a properly qualified answer promptly.",
    A: "Incorrect — a correct calculation isn't the same as clinical authority to confirm a high-risk dose adjustment. (Golden Rule 9 — work within your remit: confidence in your maths doesn't confer sign-off authority.)",
    E: "Correct — names clearly why this needs pharmacist sign-off beyond arithmetic accuracy. (Golden Rule 9 — work within your remit: correctly identifies where the real authority for this decision sits.)",
    F: "Correct — keeps the request moving towards a qualified answer without unnecessary delay, and communicates honestly with the prescriber. (Priority Pyramid level 5 — escalate proportionately: routes it to the right person as quickly as practical.)",
    B: "Incorrect — ignoring a clinical request outright leaves both the prescriber and patient without any response at all. (Golden Rule 4 — never leave a patient without a solution: silence isn't a proportionate way to handle a request outside your remit.)",
    G: "Correct — your working can genuinely help speed up your supervisor's formal check, as long as she remains the one who confirms it. (Golden Rule 9 — work within your remit: contributes usefully without overstepping who actually signs it off.)",
    C: "Incorrect — refusing to help at all is unnecessarily unhelpful when a proper route to an answer is available. (Golden Rule 4 — never leave a patient without a solution: this leaves a legitimate clinical request completely unaddressed.)",
    D: "Incorrect — guessing based on a different case is not a safe substitute for a proper calculation and sign-off. (Golden Rule 2 — gather before you act: acting on a remembered similar case isn't the same as gathering this patient's actual information.)",
    H: "Incorrect — a fellow pre-reg has no more clinical authority than you do, so this doesn't provide the sign-off actually required. (Golden Rule 9 — work within your remit: neither of you is the qualified decision-maker this needs.)"
  }
},

{
  id: "sjt_mock2_014",
  theme: "Working Within Remit",
  difficulty: "stretch",
  type: "MULTI_SELECT",
  scenario: "On a community placement, the regular pharmacist has stepped out for ten minutes. A patient, clearly in pain, asks you to advise on a strong OTC pain option that contains codeine, but also takes other prescribed medicines you don't have full access to review right now. He insists, 'it's just a quick question.'",
  options: {
    A: "Gather what information you safely can now — other medicines, allergies, how long the pain has lasted — while being clear you won't finalise advice on a product with real interaction potential until it's properly checked.",
    B: "Call the pharmacist to come back early, if his pain seems urgent enough to need immediate senior input.",
    C: "Give your best guess based on what you can see, since the patient seems to be in genuine pain and wants a quick answer.",
    D: "Sell the product without discussion, since it's available OTC and he can decide for himself.",
    E: "Tell him you can't help at all today and he should go elsewhere.",
    F: "Recommend the strongest option available 'to be safe,' reasoning that under-treating pain is worse than any interaction risk.",
    G: "Suggest he waits and comes back tomorrow instead.",
    H: "Explain you want to check a few things properly before advising, and ask him to wait a short while, or offer to have the pharmacist call or see him as soon as she's back."
  },
  correctAnswers: ["A", "B", "H"],
  explanation: {
    rationale: "A codeine-containing product with real interaction potential, for a patient whose full medicines list you can't currently see, genuinely needs a pharmacist's input — the right response gathers what's safe to gather now while being honest that the final decision isn't yours to make alone today.",
    C: "Incorrect — guessing on a product with genuine interaction potential, without the full picture, risks real harm dressed up as helpfulness. (Golden Rule 2 — gather before you act: a guess is exactly what this rule exists to prevent.)",
    H: "Correct — honest about the limit of what you can safely advise on today, while offering a concrete, timely way to get him a proper answer. (Golden Rule 9 — work within your remit: names the limit clearly while still moving towards a solution.)",
    D: "Incorrect — availability OTC doesn't remove the need for a proper interaction check given his other medicines. (Golden Rule 1 — patient safety first, always: 'available OTC' isn't the same as 'safe for this specific patient.')",
    A: "Correct — gathers useful, safe information now without pre-empting the final clinical decision that needs the pharmacist. (Priority Pyramid level 4 — gather information first: makes good use of the time without overstepping.)",
    E: "Incorrect — turning him away entirely is unnecessary when a short wait or a proper information-gathering step is available. (Golden Rule 4 — never leave a patient without a solution: this is a disproportionate response to a ten-minute gap.)",
    B: "Correct — if his pain genuinely seems urgent, bringing the pharmacist back early is a reasonable, proportionate step. (Priority Pyramid level 5 — escalate proportionately: matches the level of urgency to a real need for senior input.)",
    F: "Incorrect — 'strongest to be safe' ignores the very interaction risk that makes this decision unsuitable for you to make alone. (Golden Rule 1 — patient safety first, always: this reasoning trades one risk for a potentially bigger one.)",
    G: "Incorrect — sending him away until tomorrow leaves him in pain for no real reason when the pharmacist is back within minutes. (Golden Rule 4 — never leave a patient without a solution: an unnecessary, disproportionate delay.)"
  }
},

{
  id: "sjt_mock2_015",
  theme: "Professional Integrity & Ethics",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "You nearly hand out the wrong strength of a cardiac medicine, catching it yourself at the final bag check before the patient has left, so no harm occurs. A colleague who saw you nearly make the error says, 'Don't worry about logging it, nothing actually happened, it'll just make you look bad this early in your training.'",
  options: {
    A: "Mention it informally to your supervising pharmacist in passing, but don't complete a formal log.",
    B: "Take your colleague's advice and don't log anything, since the error was caught before it reached the patient.",
    C: "Log it as a near-miss in the incident system as you normally would, and gently mention to your colleague that near-misses are exactly what the system exists to learn from.",
    D: "Decide to log it, but wait a few weeks until it feels like less of a big deal.",
    E: "Log it, but leave out the specific step where you nearly made the error, to avoid looking incompetent."
  },
  correctOrder: ["C", "A", "D", "E", "B"],
  explanation: {
    rationale: "A caught near-miss on a cardiac medicine is exactly the kind of event a reporting system exists to learn from, and being talked out of logging it because it might 'look bad' is a direct test of whether learning or self-protection wins out.",
    C: "Most appropriate — logs it properly and promptly, and models good reporting culture back to the colleague trying to discourage it. (Golden Rule 8 — don't cover up, address it: a caught near-miss is precisely what this rule expects to be reported.)",
    A: "Second — surfaces the concern to the right person, though an informal mention without a formal log means the learning point may not be properly captured. (Golden Rule 8 — don't cover up, address it: partial disclosure is better than none, but incomplete.)",
    D: "Third — genuinely intends to report it, but the delay reduces the value of the near-miss data and risks it never happening at all. (Priority Pyramid level 5 — escalate proportionately: a good intention undermined by an unnecessary, unexplained delay.)",
    E: "Fourth — creates a record, but a deliberately incomplete one that omits exactly the detail others could learn from. (Golden Rule 8 — don't cover up, address it: logging around the key detail is still a form of concealment.)",
    B: "Least appropriate — follows advice to conceal a genuine near-miss entirely, losing a real opportunity to prevent a future actual error. (Golden Rule 8 — don't cover up, address it: complete non-disclosure is the most direct breach of this rule available here.)"
  }
},

{
  id: "sjt_mock2_016",
  theme: "Professional Integrity & Ethics",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "Your supervising pharmacist asks you to backdate your signature on a clinical check you actually completed properly, but a day late, because of an IT system fault that prevented sign-off at the time. She says, 'just put yesterday's date on it, it's easier.'",
  options: {
    A: "Decline to backdate it, and instead sign with today's actual date, adding a note explaining the IT fault and the true sequence of events.",
    B: "Refuse to sign it at all, to avoid any date-related issue.",
    C: "Ask a different colleague to sign it instead with today's date, to avoid the conversation with your supervisor.",
    D: "Backdate it as asked, but keep a personal private note for yourself of what really happened, in case it's ever questioned.",
    E: "Backdate it as asked, since the check itself was done correctly and it's just a date issue."
  },
  correctOrder: ["A", "B", "C", "D", "E"],
  explanation: {
    rationale: "A genuinely completed check delayed only by an IT fault deserves an honest record that says exactly that — backdating it, however well-intentioned the reason, creates a false official record, and no amount of private mitigation changes what the official document says.",
    A: "Most appropriate — the check genuinely happened, and an honest, explained record protects both accuracy and everyone involved. (Golden Rule 8 — don't cover up, address it: an accurate record with a clear explanation is the honest option available here.)",
    B: "Second — avoids a false record, though leaves a genuinely completed clinical check formally unsigned, which creates its own gap. (Golden Rule 8 — don't cover up, address it: cautious and honest, but doesn't resolve the situation.)",
    C: "Third — sidesteps the conversation with your supervisor, but the substitute colleague wasn't present for the check either, so their signature would be equally inaccurate. (Golden Rule 8 — don't cover up, address it: avoids one problem by creating a similarly inaccurate record via someone else.)",
    D: "Fourth — backdates the official record despite keeping a private note of the truth, meaning the document itself remains false. (Golden Rule 8 — don't cover up, address it: private honesty doesn't correct a false public record.)",
    E: "Least appropriate — backdates a clinical record at a supervisor's request with no mitigation or explanation at all. (Golden Rule 8 — don't cover up, address it: this is a straightforward, undisclosed record falsification.)"
  }
},

{
  id: "sjt_mock2_017",
  theme: "Professional Integrity & Ethics",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "Your close friend from university, now a healthcare assistant on the same ward during your placement, asks you to look up whether a mutual friend — currently an inpatient elsewhere in the hospital — is 'doing okay,' saying 'I just want to know if I should visit.'",
  options: {
    A: "Tell your friend you'll ask the mutual friend's actual treating team to pass on a message that people are thinking of them, without disclosing anything yourself.",
    B: "Explain that you can't access or share another patient's information without their consent, however well-meant the reason, and suggest she contact the mutual friend or their next of kin directly instead.",
    C: "Look it up and tell her generally how the mutual friend is doing, since it's coming from a place of care.",
    D: "Look up only very general information, such as which ward, and share just that much.",
    E: "Refuse to help at all and end the conversation abruptly, making your friend feel like she did something wrong."
  },
  correctOrder: ["B", "A", "D", "E", "C"],
  explanation: {
    rationale: "Genuine personal concern doesn't create a right to look up a patient's information, but there are still two genuinely defensible ways to help: pointing your friend towards a direct, consented route, or routing a message through the actual clinical team without disclosing anything yourself.",
    B: "Most appropriate — is clear about the confidentiality boundary and gives a practical, direct alternative that doesn't involve any unauthorised access. (Golden Rule 6 — confidentiality requires consent: names the real boundary and offers a genuinely helpful route around it.)",
    A: "Second — also protects confidentiality fully and still offers a kind, practical gesture, just via a slightly less direct route than pointing her to contact them herself. (Golden Rule 6 — confidentiality requires consent: achieves something helpful without accessing or disclosing anything.)",
    D: "Third — looking up even 'just' the ward involves accessing and sharing hospital information about a patient without their consent, however minor it seems. (Golden Rule 6 — confidentiality requires consent: 'just general' information is still unauthorised disclosure.)",
    E: "Fourth — correctly avoids any confidentiality breach, but refuses unnecessarily abruptly with no explanation or alternative offered. (Core theme: Professional Integrity & Ethics — the right boundary, delivered in an unhelpfully blunt way.)",
    C: "Least appropriate — directly accesses and shares another patient's information for a personal, non-clinical reason, regardless of good intentions. (Golden Rule 6 — confidentiality requires consent: this is a straightforward, unauthorised disclosure.)"
  }
},

{
  id: "sjt_mock2_018",
  theme: "Professional Integrity & Ethics",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "You make a genuine labelling error — wrong frequency printed, correct drug and strength — that is caught by the second checker before dispensing, so nothing reaches the patient. Your supervising pharmacist wasn't involved and doesn't know. The second checker, a fellow pre-reg, says, 'Don't worry, I fixed it, no need to make a thing of it.'",
  options: {
    A: "Ask your colleague not to mention it to anyone, to avoid you both getting into trouble.",
    B: "Mention it casually to your supervisor days later, if it happens to come up.",
    C: "Agree with your colleague and let it go unrecorded, since it was caught and corrected.",
    D: "Report your colleague to a senior pharmacist for not immediately escalating it herself.",
    E: "Log it as a near-miss yourself, explain briefly to your supervising pharmacist what happened and what you'll do differently, and thank your colleague for catching it."
  },
  correctOrder: ["E", "B", "C", "D", "A"],
  explanation: {
    rationale: "A caught labelling near-miss is a genuine learning opportunity, and the test here is whether it gets reported honestly and promptly, gets buried quietly, or gets deflected onto the very colleague who caught it.",
    E: "Most appropriate — reports it promptly and properly, reflects on what will change, and credits the colleague who caught the error. (Golden Rule 8 — don't cover up, address it: exactly the timely, honest reporting this rule expects.)",
    B: "Second — does intend to disclose it eventually, though the delay and informality mean it may never be captured properly. (Golden Rule 8 — don't cover up, address it: some intention to disclose, undermined by an unnecessary delay.)",
    C: "Third — passively accepts leaving it unrecorded, but doesn't actively ask anyone to hide it. (Golden Rule 8 — don't cover up, address it: a passive, unreported near-miss with no active concealment.)",
    D: "Fourth — deflects attention onto the colleague who actually helped catch your error, while still doing nothing to report your own mistake yourself. (Priority Pyramid level 5 — escalate proportionately: misdirected and unfair, though it does at least surface the underlying event to someone.)",
    A: "Least appropriate — actively asks a colleague to help conceal a genuine dispensing near-miss from everyone. (Golden Rule 8 — don't cover up, address it: soliciting active concealment is the most direct breach here.)"
  }
},

{
  id: "sjt_mock2_019",
  theme: "Professional Integrity & Ethics",
  difficulty: "stretch",
  type: "MULTI_SELECT",
  scenario: "While reviewing stock, you discover that a batch of a high-value prescription-only medicine has gone missing over the past month with no clear paper trail. A well-liked colleague quietly tells you she thinks she knows who might be responsible but begs you 'not to say anything until we're sure, it could ruin someone's career over a mistake in the paperwork.'",
  options: {
    A: "Say nothing until your colleague is 'sure,' respecting her wish to avoid ruining a career unfairly.",
    B: "Confront the colleague your friend suspects directly yourself, to try to resolve it quietly.",
    C: "Report the stock discrepancy itself to your supervising pharmacist promptly, as a factual, objective issue, regardless of any suspicion about who's responsible.",
    D: "Tell your colleague you understand her concern, but that a genuine discrepancy needs to be reported regardless of whose fault it might be.",
    E: "Report the factual discrepancy without naming any individual, since the figures themselves need investigating regardless of who turns out to be responsible.",
    F: "Wait until the next scheduled stock audit to see if it comes up naturally.",
    G: "Say nothing at all, treating it as none of your business since you just work there.",
    H: "Report your suspicion about the specific named colleague to management, based only on what your friend told you."
  },
  correctAnswers: ["C", "D", "E"],
  explanation: {
    rationale: "An unexplained stock discrepancy in a high-value POM needs reporting as an objective fact promptly, separate entirely from unverified suspicion about who might be responsible — naming an unsubstantiated suspect, investigating it yourself, or sitting on it are all the wrong response to a genuine control failure.",
    A: "Incorrect — delaying an objective stock discrepancy report because a colleague isn't 'sure' yet leaves a genuine control failure unreported indefinitely. (Golden Rule 8 — don't cover up, address it: the discrepancy itself doesn't depend on anyone being certain of a culprit.)",
    C: "Correct — reports the factual issue promptly through the proper channel, entirely separate from any personal suspicion. (Golden Rule 8 — don't cover up, address it: reports what's actually known, promptly and appropriately.)",
    B: "Incorrect — confronting a suspected colleague yourself is outside your role and risks compromising any proper investigation. (Golden Rule 9 — work within your remit: this isn't a decision or action for you to take alone.)",
    F: "Incorrect — waiting for a routine future audit is an unnecessary delay for a known discrepancy in a high-value medicine right now. (Priority Pyramid level 5 — escalate proportionately: the discrepancy already known doesn't need to wait for a routine check.)",
    D: "Correct — responds honestly to your colleague's concern while making clear why the objective issue still needs reporting regardless of the uncertainty around who's responsible. (Golden Rule 8 — don't cover up, address it: separates the factual reporting duty from unverified suspicion.)",
    G: "Incorrect — treating a stock control failure as 'none of your business' ignores a genuine professional reporting responsibility. (Golden Rule 8 — don't cover up, address it: disengaging entirely is itself a form of non-disclosure.)",
    H: "Incorrect — naming a specific individual to management based only on unverified secondhand suspicion risks real, unfair harm to that colleague. (Golden Rule 2 — gather before you act: acts on an unverified allegation rather than the actual known facts.)",
    E: "Correct — reports the objective discrepancy itself for proper investigation, without prematurely naming anyone. (Golden Rule 2 — gather before you act: reports what's actually established, leaving the investigation to determine responsibility.)"
  }
},

{
  id: "sjt_mock2_020",
  theme: "Professional Integrity & Ethics",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "During your placement, you notice your supervising pharmacist has been signing off clinical checks consistently faster than seems possible for a genuine review, and today you see her approve a complex polypharmacy prescription in under ten seconds without opening the patient's full record.",
  options: {
    A: "Say nothing, since she's senior and experienced and presumably knows what she's doing.",
    B: "Report her immediately to the GPhC without speaking to her first.",
    C: "Start doing your own quiet double-check of her sign-offs without telling anyone.",
    D: "Mention it to another pre-reg student as gossip, to see if they've noticed too.",
    E: "Assume it's fine, since no patient has been harmed so far that you know of.",
    F: "Raise it with her directly and privately, asking about her process, before assuming the worst.",
    G: "If, after raising it, you remain concerned this reflects a genuine patient safety issue, escalate to a more senior pharmacist or the pharmacy's clinical governance lead.",
    H: "Document your own specific observations factually, in case they're needed later."
  },
  correctAnswers: ["F", "G", "H"],
  explanation: {
    rationale: "A pattern of unusually fast sign-offs on complex prescriptions is worth raising directly and proportionately, starting with the most senior person involved rather than either staying silent or jumping straight to an external regulator.",
    A: "Incorrect — seniority and experience don't rule out a genuine process concern worth checking, especially when observed directly. (Priority Pyramid level 3 — resolve at the lowest level: staying silent skips even the first, lowest-level step.)",
    F: "Correct — a direct, private, non-accusatory conversation is the appropriate first step before assuming anything. (Priority Pyramid level 3 — resolve at the lowest level: gives her the chance to explain before anything is escalated.)",
    B: "Incorrect — going straight to the GPhC without ever raising it directly first skips every proportionate step in between. (Priority Pyramid level 5 — escalate proportionately: this jumps to the highest level before trying the lowest.)",
    C: "Incorrect — quietly double-checking her work without telling anyone is an unsustainable, unofficial workaround rather than addressing the concern properly. (Golden Rule 9 — work within your remit: informally auditing a supervisor's sign-offs isn't a substitute for raising the concern.)",
    D: "Incorrect — turning a genuine safety concern into gossip with a peer doesn't address it and risks unfairly damaging her reputation before anything is confirmed. (Core theme: Professional Integrity & Ethics — informal gossip isn't a proper or fair way to handle this.)",
    G: "Correct — if genuine concern remains after raising it directly, proportionate escalation to someone with real oversight is the right next step. (Priority Pyramid level 5 — escalate proportionately: moves up a level only once the lower one hasn't resolved it.)",
    E: "Incorrect — the absence of confirmed harm so far doesn't mean the pattern you've observed isn't a genuine risk worth checking. (Golden Rule 1 — patient safety first, always: 'no harm yet' isn't the same as 'no risk.')",
    H: "Correct — factual, specific documentation of what you've actually observed is useful and appropriate, regardless of how the conversation goes. (Golden Rule 2 — gather before you act: keeps your concern grounded in specific, factual observations.)"
  }
},

{
  id: "sjt_mock2_021",
  theme: "Team Working",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "A senior dispenser, who has worked at the pharmacy for fifteen years and trained most of the staff, dismisses a concern you raise about a prescription she's about to hand out, saying 'I've been doing this longer than you've been alive, I know what I'm doing.' You've checked twice and are fairly confident the quantity doesn't match the directions.",
  options: {
    A: "Say nothing further to her, but quietly stop the patient yourself at the door to check the quantity.",
    B: "Escalate straight to the pharmacy manager about her dismissive attitude, before resolving the quantity question.",
    C: "Calmly hold the prescription back, explain specifically what you've checked and why the quantity looks wrong, and ask her to look at it again with you before it's handed out.",
    D: "Let it go and allow her to hand it out, given her seniority and experience.",
    E: "Wait until she's handed it to the patient, then quietly correct the record afterwards."
  },
  correctOrder: ["C", "A", "B", "E", "D"],
  explanation: {
    rationale: "Seniority earns respect but not automatic deference on a specific, checked safety concern — the two strongest options both stop the wrong quantity reaching the patient, differing mainly in whether the colleague conversation happens alongside that or is bypassed entirely.",
    C: "Most appropriate — resolves the safety concern before handout and keeps the conversation direct, specific, and collegial. (Priority Pyramid level 3 — resolve at the lowest level: a direct, factual conversation is the right first step, not deference or escalation.)",
    A: "Second — successfully prevents the wrong quantity reaching the patient, though it bypasses the direct conversation with your colleague about what you'd found. (Priority Pyramid level 1 — immediate patient safety: protects the patient, even if the collegial step is skipped.)",
    B: "Third — raises a genuine concern, but focuses on her attitude rather than resolving the actual quantity discrepancy, and does so before addressing today's live issue. (Priority Pyramid level 3 — resolve at the lowest level: escalates about the wrong thing before trying the direct route.)",
    E: "Fourth — allows a potentially wrong quantity to actually reach the patient, only correcting the paperwork afterwards. (Golden Rule 1 — patient safety first, always: fixing the record doesn't undo a possible dispensing error already handed out.)",
    D: "Least appropriate — lets the checked, unresolved quantity concern go unaddressed entirely and allows the prescription out as is. (Golden Rule 1 — patient safety first, always: deferring entirely to seniority over a specific checked concern is the least defensible option.)"
  }
},

{
  id: "sjt_mock2_022",
  theme: "Team Working",
  difficulty: "intermediate",
  type: "RANKING",
  scenario: "A new starter on the dispensing team keeps making small labelling errors that you catch at final check. She seems anxious and says, 'please don't tell anyone, I'll get it right, I promise, I really need this job.'",
  options: {
    A: "Reassure her kindly, then explain that recurring errors need to be flagged through the normal process — not as blame, but so she gets proper support and training — and offer to help her raise it herself.",
    B: "Agree not to tell anyone, and keep quietly correcting her errors yourself going forward.",
    C: "Say nothing to her and nothing to anyone else, just keep quietly catching the errors indefinitely.",
    D: "Report her formally to management for repeated errors, without speaking to her directly first.",
    E: "Tell her bluntly that if she doesn't improve fast she'll likely lose her job."
  },
  correctOrder: ["A", "B", "E", "D", "C"],
  explanation: {
    rationale: "Genuine kindness to an anxious new starter means getting her real support and proper training, not quietly absorbing an ongoing safety risk yourself indefinitely or handling it in a way that skips her entirely.",
    A: "Most appropriate — combines genuine reassurance with a route to real, formal support, rather than either concealment or unkindness. (Golden Rule 8 — don't cover up, address it: gets recurring errors into the proper support process honestly.)",
    B: "Second — kind in intent and does actively catch her errors, but creates an unofficial, unsustainable safety net with no real path to improvement. (Core theme: Team Working — well-meant, but doesn't actually get her the support she needs.)",
    E: "Third — treats the errors as a real problem needing to change rather than hiding them, though the delivery is harsh and unsupportive. (Core theme: Team Working — the substance is more honest than kind, but at least doesn't conceal the issue.)",
    D: "Fourth — escalates straight to management without ever raising it with her directly first, skipping a fairer, more proportionate step. (Priority Pyramid level 3 — resolve at the lowest level: jumps past the direct conversation that should come first.)",
    C: "Least appropriate — indefinitely conceals an ongoing pattern of labelling errors from everyone, with no route to support or correction at all. (Golden Rule 8 — don't cover up, address it: permanent, total concealment of a genuine safety pattern is the least defensible option.)"
  }
},

{
  id: "sjt_mock2_023",
  theme: "Team Working",
  difficulty: "stretch",
  type: "RANKING",
  scenario: "You witness your supervising pharmacist give a patient clinical advice you're fairly sure is factually wrong — an outdated interaction fact — in front of the patient. She moves on to the next task before you can say anything privately, and the patient has now left.",
  options: {
    A: "Raise it in front of other colleagues later, so there are witnesses to the concern.",
    B: "Contact the patient yourself directly to correct the information, without discussing it with your supervisor first.",
    C: "Let it go, since the patient has already left and raising it now won't undo what was said.",
    D: "Speak to your supervisor privately as soon as possible, mention specifically what you believe was said incorrectly, and discuss whether the patient needs to be contacted to correct it.",
    E: "Say nothing to your supervisor, but make a mental note to double-check her advice more carefully in future."
  },
  correctOrder: ["D", "B", "C", "E", "A"],
  explanation: {
    rationale: "A possible factual error given directly to a patient who has now left needs raising promptly with the person who said it, so a proper decision can be made about whether and how to correct it — not silent avoidance, solo action outside your remit, or turning it into a public matter.",
    D: "Most appropriate — raises the specific concern privately and promptly, and involves the right person in deciding whether the patient needs correcting. (Priority Pyramid level 3 — resolve at the lowest level: a direct, private, timely conversation is the right first step.)",
    B: "Second — genuinely motivated by patient safety, but contacting the patient directly without discussing it with your supervisor first oversteps a pre-reg's role. (Golden Rule 9 — work within your remit: acts on a real concern, but through a route outside your remit.)",
    C: "Third — does nothing today, but doesn't compound the situation by acting outside remit or airing it publicly either. (Golden Rule 8 — don't cover up, address it: a possible clinical error left unaddressed, even if not actively concealed.)",
    E: "Fourth — also takes no action on this specific incident, and doesn't even flag an intention to raise it with her, only privately adjusting your own future vigilance. (Golden Rule 8 — don't cover up, address it: passively lets a specific concern go entirely unaddressed.)",
    A: "Least appropriate — raises a colleague's possible error in front of others rather than privately, which is unfair to her and unlikely to resolve anything constructively. (Golden Rule 5 — acknowledge before you defend: a concern like this deserves a private, direct conversation, not a public airing.)"
  }
},

{
  id: "sjt_mock2_024",
  theme: "Team Working",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "Two senior colleagues on shift are visibly not speaking to each other after a disagreement, and are routing all communication about a shared patient's care through you, the pre-reg, rather than speaking directly — which is starting to cause delays and confusion.",
  options: {
    A: "Politely flag that the current arrangement is causing delays in patient care, and ask if there's a better way to coordinate today.",
    B: "Keep passing messages between them as asked, since it's not your place to comment on their relationship.",
    C: "Suggest a brief, practical three-way conversation focused only on the patient's care, not on their disagreement.",
    D: "Take sides with whichever colleague you get on with better.",
    E: "Prioritise getting accurate, timely information to wherever the patient's care actually needs it, even while the underlying issue is unresolved.",
    F: "Refuse to pass any more messages and tell them to sort it out themselves immediately.",
    G: "Report both colleagues to the manager for unprofessional conduct.",
    H: "Tell each colleague privately what unkind things the other has said about them."
  },
  correctAnswers: ["A", "C", "E"],
  explanation: {
    rationale: "Two colleagues' unresolved disagreement becoming a patient-care problem is worth naming directly and practically, while making sure accurate information keeps flowing regardless of how the interpersonal issue eventually gets resolved.",
    B: "Incorrect — continuing indefinitely as an unacknowledged go-between lets a patient-care problem persist without ever being named. (Core theme: Team Working — staying silent about a working arrangement that's actively affecting care isn't neutral, it's passive.)",
    A: "Correct — names the practical impact on patient care directly and proportionately, without getting drawn into the underlying disagreement itself. (Priority Pyramid level 3 — resolve at the lowest level: raises the issue plainly, focused on the actual problem it's causing.)",
    D: "Incorrect — taking sides in a colleagues' dispute has nothing to do with resolving the patient-care impact and risks making the situation worse. (Core theme: Team Working — this adds to the conflict rather than addressing what's actually affecting care.)",
    F: "Incorrect — refusing outright, without any alternative, could leave urgent patient information temporarily unpassed. (Golden Rule 4 — never leave a patient without a solution: an abrupt refusal risks a real gap in communication.)",
    C: "Correct — a focused, practical three-way conversation addresses the actual coordination problem without trying to resolve their personal disagreement. (Priority Pyramid level 3 — resolve at the lowest level: a proportionate, practical fix aimed at the coordination problem.)",
    G: "Incorrect — reporting both colleagues to management is a disproportionate first response to a coordination problem that hasn't yet been raised directly with them. (Priority Pyramid level 5 — escalate proportionately: skips more proportionate steps that haven't been tried.)",
    E: "Correct — keeps patient care itself protected and accurate regardless of how or when the underlying disagreement is resolved. (Golden Rule 1 — patient safety first, always: prioritises accurate information reaching the right place, above all else.)",
    H: "Incorrect — repeating what each said about the other privately would spread and worsen the conflict rather than help resolve it. (Core theme: Team Working — this actively fuels the disagreement instead of addressing the patient-care impact.)"
  }
},

{
  id: "sjt_mock2_025",
  theme: "Team Working",
  difficulty: "stretch",
  type: "MULTI_SELECT",
  scenario: "You're covering a task usually done by a colleague who is off sick. Partway through, you realise their usual process skips a step that you believe, from your training, is actually required for safety — though it seems to be accepted informal practice on this team, and nobody has flagged it before.",
  options: {
    A: "Keep following the informal practice exactly as the team does it, since it's clearly accepted and you don't want to cause disruption.",
    B: "Complete the task the way you believe is actually correct and safe, even if it takes longer today.",
    C: "Quietly change the process for everyone going forward, without discussing it with the team first.",
    D: "Raise what you've noticed with your supervising pharmacist, explaining specifically what the difference is and why you think it matters.",
    E: "Say nothing today, but never do it the 'informal' way yourself again in future.",
    F: "Ask whether there's a genuine reason for the shortcut you might be missing, before assuming it's simply unsafe.",
    G: "Assume the team knows best, since this is apparently how it's always been done.",
    H: "Point out to the absent colleague's other teammates, individually, that they've all been doing it wrong."
  },
  correctAnswers: ["B", "D", "F"],
  explanation: {
    rationale: "An established but possibly unsafe shortcut deserves genuine curiosity about why it exists, your own practice staying safe regardless, and a proper conversation with someone who can actually review or change it — not silent conformity, a unilateral change, or confronting individual colleagues one by one.",
    A: "Incorrect — following a step you believe is unsafe, purely because it's accepted practice, risks the exact harm the step exists to prevent. (Golden Rule 1 — patient safety first, always: accepted practice isn't automatically safe practice.)",
    B: "Correct — keeps your own work safe according to what you believe is actually required, regardless of the team's informal habit. (Golden Rule 1 — patient safety first, always: doesn't compromise safety just because it's the norm around you.)",
    D: "Correct — raises the specific concern with someone who has the authority and context to properly review whether the step really is needed. (Priority Pyramid level 3 — resolve at the lowest level: the right person to properly assess and act on a team-wide practice.)",
    C: "Incorrect — unilaterally changing a whole team's established process without any discussion risks confusion and undermines proper review. (Core theme: Team Working — a team-wide change needs a team-wide conversation, not a solo decision.)",
    E: "Incorrect — protects only your own individual practice while leaving a possible team-wide safety gap completely unraised. (Golden Rule 8 — don't cover up, address it: staying safe yourself doesn't address the risk for everyone else.)",
    G: "Incorrect — assuming the team must be right, without checking, dismisses a genuine safety observation from your own training. (Golden Rule 2 — gather before you act: an assumption made without actually finding out why the practice exists.)",
    H: "Incorrect — confronting individual colleagues one by one is not a fair or proportionate way to raise a process concern, compared with going to your supervisor. (Priority Pyramid level 3 — resolve at the lowest level: the wrong route for what should be a single, proper conversation.)",
    F: "Correct — genuinely checking whether there's a reason you're missing shows appropriate humility before assuming the whole team is simply wrong. (Golden Rule 2 — gather before you act: gathers the full picture before concluding anything is actually unsafe.)"
  }
},

{
  id: "sjt_mock2_026",
  theme: "Team Working",
  difficulty: "intermediate",
  type: "MULTI_SELECT",
  scenario: "During a busy shift, a colleague snaps at you sharply in front of a patient for handing them the wrong tray, when actually the tray was correctly labelled and the mistake was theirs. The patient looks uncomfortable at the exchange.",
  options: {
    A: "Snap back immediately to defend yourself in front of the patient.",
    B: "Say nothing at all in the moment, and apologise to the patient as if it really was your mistake.",
    C: "Acknowledge to the patient, briefly and professionally, that the mix-up is being sorted, without dwelling on blame in front of them.",
    D: "Complain about your colleague to other staff members for the rest of the shift.",
    E: "Ignore it completely and never mention it to your colleague, letting resentment build.",
    F: "Immediately report the colleague to the manager before speaking to them directly.",
    G: "Stay calm, briefly and politely clarify the mix-up factually, and continue to serve the patient without further conflict.",
    H: "Once the patient has been dealt with, speak to your colleague privately about what happened and how it felt."
  },
  correctAnswers: ["C", "G", "H"],
  explanation: {
    rationale: "Being wrongly blamed in front of a patient is best handled by staying professional in the moment for the patient's sake, then addressing the personal impact directly and privately afterwards — not by public conflict, false self-blame, gossip, or silent resentment.",
    A: "Incorrect — an immediate public argument makes the patient's discomfort worse and doesn't resolve anything constructively. (Golden Rule 5 — acknowledge before you defend: reacting defensively in front of the patient escalates rather than resolves it.)",
    G: "Correct — stays professional and factual in front of the patient, keeping the focus on resolving the mix-up rather than assigning blame publicly. (Priority Pyramid level 2 — patient-centred response: keeps the patient's experience smooth despite the colleague's error.)",
    B: "Incorrect — falsely accepting blame that isn't yours is dishonest and does nothing to address what actually happened. (Golden Rule 8 — don't cover up, address it: misrepresenting what actually happened, even to keep the peace, isn't the honest option.)",
    H: "Correct — addressing it privately afterwards, including how it felt, is the appropriate way to deal with the personal and professional impact. (Golden Rule 5 — acknowledge before you defend: a private, direct conversation afterwards is the constructive way to raise it.)",
    D: "Incorrect — complaining to other staff instead of addressing it with your colleague directly spreads the conflict without resolving it. (Priority Pyramid level 3 — resolve at the lowest level: gossip isn't a substitute for the direct conversation that's actually needed.)",
    E: "Incorrect — never mentioning it at all lets resentment build and leaves a genuine issue in your working relationship unaddressed. (Golden Rule 8 — don't cover up, address it: staying silent indefinitely doesn't make the issue go away.)",
    F: "Incorrect — reporting to the manager before ever speaking to your colleague directly skips a more proportionate first step. (Priority Pyramid level 3 — resolve at the lowest level: a single sharp comment deserves a direct conversation before formal escalation.)",
    C: "Correct — briefly reassures the patient professionally without publicly assigning blame, protecting their experience in the moment. (Priority Pyramid level 2 — patient-centred response: addresses what the patient actually needs right now, not the interpersonal issue.)"
  }
}

];
