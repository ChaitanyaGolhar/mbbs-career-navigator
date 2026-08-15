export function chooseAdaptiveBranch(answers) {
  const considerations = answers["currentThinking.currentConsiderationSet"] || [];
  const preference = answers["currentThinking.currentPreference"];
  const priorities = answers["tradeoffs.careerPriorities"] || [];
  const activities = answers["workPreferences.satisfyingActivities"] || [];
  const hybrid = answers["workPreferences.hybridPreference"];
  const clarity = Number(answers["uncertainty.careerClarity"] || 0);
  const geography = Number(answers["tradeoffs.geographicFlexibility"] || 0);

  const international =
    considerations.some(x => /USMLE|UK pathway|Australia pathway|international pathway/i.test(x)) ||
    geography >= 4 ||
    priorities.includes("International opportunities");

  const builder =
    activities.some(x => /Building a business|Building products|technology/i.test(x)) ||
    priorities.includes("Entrepreneurship") ||
    /business|technology/i.test(hybrid || "");

  const clinical =
    preference === "Indian PG / specialization" ||
    considerations.includes("Indian PG / specialization") ||
    activities.some(x => /Diagnosing|Performing procedures|patient/i.test(x));

  const nonclinical =
    considerations.some(x => /Research|Public health|Pharma|healthcare industry/i.test(x)) ||
    activities.some(x => /research|public health|system problems/i.test(x));

  if (international) return "international";
  if (builder) return "builder";
  if (clinical) return "clinical";
  if (nonclinical) return "nonclinical";
  if (clarity <= 2) return "uncertain";
  return "uncertain";
}
