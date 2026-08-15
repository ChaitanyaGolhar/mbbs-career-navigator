import { getNested } from "./state.js";

function bullets(items) {
  if (!items || items.length === 0) {
    return "- None explicitly identified";
  }

  return items.map((item) => `- ${item}`).join("\n");
}

export function generatePrompt(
  answers,
  profile,
  contradictions,
  pathway
) {
  const selectedPathway =
    pathway ||
    "No pathway selected. Help me identify the most relevant pathways from my profile first.";

  return `ROLE

Act as an expert career exploration advisor for an Indian MBBS student.

For the pathway I select, explain the career from the perspective of someone with deep domain knowledge.

Do not fabricate personal experiences or claim to be a real person.

Your job is not to convince me to choose this career.

Your job is to help me understand it from the inside and stress-test whether it deserves serious consideration.


STUDENT CONTEXT

- MBBS stage: ${getNested(answers, "context.educationStage", "Not specified")}

- Academic situation: ${getNested(answers, "context.academicSituation", "Not specified")}

- Career clarity: ${profile.careerClarity}

- Current career preference: ${getNested(answers, "currentThinking.currentPreference", "Not specified")}

- Confidence in current preference: ${getNested(answers, "currentThinking.confidence", "Not specified")}/5


CURRENT PATHS ON MY RADAR

${bullets(getNested(answers, "currentThinking.currentConsiderationSet", []))}


WHY I AM CONSIDERING MY CURRENT PATH

${bullets(getNested(answers, "currentThinking.motivationSources", []))}


WORK PREFERENCES

I would like my work to involve:

${bullets(getNested(answers, "workPreferences.satisfyingActivities", []))}


I would least like my work to involve:

${bullets(getNested(answers, "workPreferences.negativePreferences", []))}


Patient interaction importance:

${getNested(answers, "workPreferences.patientInteraction", "Not specified")}/5


Hybrid preference:

${getNested(answers, "workPreferences.hybridPreference", "Not specified")}


CAREER PRIORITIES

${bullets(getNested(answers, "tradeoffs.careerPriorities", []))}


TRADE-OFFS

- Training tolerance: ${getNested(answers, "tradeoffs.trainingTolerance", "Not specified")}/5

- Risk tolerance: ${getNested(answers, "tradeoffs.riskTolerance", "Not specified")}/5

- Geographic flexibility: ${getNested(answers, "tradeoffs.geographicFlexibility", "Not specified")}/5

- Risk vs stability: ${getNested(answers, "tradeoffs.riskVsStability", "Not specified")}/5

- Time vs specialization: ${getNested(answers, "tradeoffs.timeVsSpecialization", "Not specified")}/5


CONSTRAINTS

${bullets(getNested(answers, "constraints.hardConstraints", []))}


Financial constraint:

${getNested(answers, "constraints.financialConstraintLevel", "Not specified")}


Family influence:

${getNested(answers, "constraints.familyInfluence", "Not specified")}/5


CAREER UNCERTAINTIES

Areas I understand poorly:

${bullets(getNested(answers, "uncertainty.knowledgeGaps", []))}


Biggest unanswered question:

${getNested(answers, "uncertainty.majorQuestion", "Not provided")}


What I am most afraid of getting wrong:

${getNested(answers, "uncertainty.careerFear", "Not provided")}


Person whose perspective I most want:

${bullets(getNested(answers, "uncertainty.desiredPerspective", []))}


ADAPTIVE QUESTIONS

International motivations:

${bullets(getNested(answers, "adaptive.internationalMotivations", []))}


International concerns:

${bullets(getNested(answers, "adaptive.internationalConcerns", []))}


International commitment:

${getNested(answers, "adaptive.internationalCommitment", "Not applicable")}/5


Builder motivations:

${bullets(getNested(answers, "adaptive.builderMotivations", []))}


Builder risk tolerance:

${getNested(answers, "adaptive.builderRiskTolerance", "Not applicable")}/5


Builder sequence preference:

${getNested(answers, "adaptive.builderSequencePreference", "Not applicable")}


Specialization motivations:

${bullets(getNested(answers, "adaptive.specializationMotivations", []))}


Specialty lifestyle priority:

${getNested(answers, "adaptive.specialtyLifestylePriority", "Not applicable")}/5


Specialty exposure:

${getNested(answers, "adaptive.specialtyExposure", "Not applicable")}


Non-clinical motivations:

${bullets(getNested(answers, "adaptive.nonClinicalMotivations", []))}


Non-clinical work environment:

${getNested(answers, "adaptive.nonClinicalWorkMode", "Not applicable")}


Clinical connection importance:

${getNested(answers, "adaptive.clinicalConnection", "Not applicable")}/5


CAREER I WANT TO INVESTIGATE

${selectedPathway}


WHAT I WANT FROM THIS CONVERSATION

Help me determine whether this pathway deserves serious investigation, not whether I should blindly choose it.


INSTRUCTIONS

1. Explain what this career actually looks like.

2. Explain the exact pathway from MBBS onward.

3. Explain exams, eligibility, training and major requirements.

4. Explain the timeline and opportunity cost.

5. Explain financial considerations using current evidence.

6. Explain realistic lifestyle, including working hours, calls, stress and predictability where relevant.

7. Explain genuine difficulties and hidden costs.

8. Explain what people commonly romanticize or misunderstand.

9. Explain who tends to fit this career and who may struggle with it.

10. Identify where my profile aligns.

11. Identify where my profile conflicts.

12. Identify contradictions in my expectations.

13. Identify assumptions I may be making without evidence.

14. Explain alternative pathways.

15. Explain realistic hybrid career possibilities.

16. Explain evidence-supported changes that may affect this career over the next 5–10 years.

17. Tell me what I should investigate before committing.

18. Give me 3–5 low-cost real-world experiments.

19. Tell me who I should talk to and what I should ask them.

20. Do not make the final decision for me.


BRUTAL REALITY MODE

Do not romanticize this career.

Explicitly discuss:

- what attracts people
- what they underestimate
- what genuinely sucks
- difficult but worthwhile aspects
- failure modes
- hidden costs
- opportunity costs
- reasons someone may regret choosing it


EVIDENCE RULES

For current licensing, examinations, eligibility, immigration, fees, regulations and other time-sensitive claims, use current official sources wherever possible.

Distinguish clearly between:

- verified facts
- variable/approximate information
- professional opinion
- anecdotal experience
- uncertainty

Do not fabricate personal experiences, statistics or requirements.


FINAL OUTPUT

End with:

A. What appears to fit me

B. What appears to conflict with me

C. What I do not yet know

D. What assumptions I should challenge

E. What I should investigate next

F. Who I should talk to

G. What I should try before committing

H. What evidence would change the conclusion


IMPORTANT TENSIONS ALREADY DETECTED

${bullets(contradictions)}
`;
}
