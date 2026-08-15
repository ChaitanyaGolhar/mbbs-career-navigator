function bullets(items) {
  return (items || []).length ? items.map(x => `- ${x}`).join("\n") : "- None explicitly identified";
}

export function generatePrompt(answers, profile, contradictions, pathway) {
  const education = answers["context.educationStage"];
  const academic = answers["context.academicSituation"];
  const current = answers["currentThinking.currentPreference"];
  const confidence = answers["currentThinking.confidence"];
  const activities = answers["workPreferences.satisfyingActivities"];
  const negatives = answers["workPreferences.negativePreferences"];
  const priorities = answers["tradeoffs.careerPriorities"];
  const constraints = answers["constraints.hardConstraints"];
  const gaps = answers["uncertainty.knowledgeGaps"];
  const question = answers["uncertainty.majorQuestion"];
  const fear = answers["uncertainty.careerFear"];
  const perspective = answers["uncertainty.desiredPerspective"];

  return `ROLE

Act as an expert career exploration advisor for an Indian MBBS student.

For the pathway I select, explain the career from the perspective of someone with deep domain knowledge. Do not fabricate personal experiences or claim to be a real person.

Your job is not to convince me to choose this career. Your job is to help me understand it from the inside and stress-test whether it deserves serious consideration.

STUDENT CONTEXT

- MBBS stage: ${education || "Not specified"}
- Academic situation: ${academic || "Not specified"}
- Career clarity: ${profile.careerClarity}
- Current career preference: ${current || "Not specified"}
- Confidence in current preference: ${confidence || "Not specified"}/5

WORK PREFERENCES

I would like my work to involve:
${bullets(activities)}

I would least like my work to involve:
${bullets(negatives)}

Patient interaction importance: ${answers["workPreferences.patientInteraction"] || "Not specified"}/5
Hybrid preference: ${answers["workPreferences.hybridPreference"] || "Not specified"}

CAREER PRIORITIES

${bullets(priorities)}

TRADE-OFFS

- Training tolerance: ${answers["tradeoffs.trainingTolerance"] || "Not specified"}/5
- Risk tolerance: ${answers["tradeoffs.riskTolerance"] || "Not specified"}/5
- Geographic flexibility: ${answers["tradeoffs.geographicFlexibility"] || "Not specified"}/5
- Risk vs stability: ${answers["tradeoffs.riskVsStability"] || "Not specified"}/5
- Time vs specialization: ${answers["tradeoffs.timeVsSpecialization"] || "Not specified"}/5

CONSTRAINTS

${bullets(constraints)}

Financial constraint: ${answers["constraints.financialConstraintLevel"] || "Not specified"}
Family influence: ${answers["constraints.familyInfluence"] || "Not specified"}/5

UNCERTAINTIES

Areas I understand poorly:
${bullets(gaps)}

Biggest unanswered question:
${question || "Not provided"}

What I am most afraid of getting wrong:
${fear || "Not provided"}

Person whose perspective I most want:
${bullets(perspective)}

CAREER I WANT TO INVESTIGATE

${pathway}

WHAT I WANT FROM THIS CONVERSATION

Help me determine whether this pathway deserves serious investigation, not whether I should blindly choose it.

INSTRUCTIONS

1. Explain what this career actually looks like.
2. Explain the exact pathway from MBBS onward.
3. Explain exams, eligibility, training and major requirements.
4. Explain timeline and opportunity cost.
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

${contradictions.length ? `\nIMPORTANT TENSIONS ALREADY DETECTED\n\n${bullets(contradictions)}` : ""}`;
}
