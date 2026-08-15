export function chooseAdaptiveBranch(answers) {
  const considerations =
    answers["currentThinking.currentConsiderationSet"] || [];

  const preference =
    answers["currentThinking.currentPreference"];

  const priorities =
    answers["tradeoffs.careerPriorities"] || [];

  const activities =
    answers["workPreferences.satisfyingActivities"] || [];

  const hybrid =
    answers["workPreferences.hybridPreference"];

  const clarity =
    Number(
      answers["uncertainty.careerClarity"] || 0
    );

  const geography =
    Number(
      answers["tradeoffs.geographicFlexibility"] || 0
    );

  const international =
    considerations.some((item) =>
      /USMLE|UK pathway|Australia pathway|international pathway/i.test(item)
    ) ||
    /USMLE|UK pathway|Australia pathway|Other international pathway/i.test(
      preference || ""
    ) ||
    priorities.includes("International opportunities") ||
    geography >= 4;

  const builder =
    considerations.some((item) =>
      /Entrepreneurship|Technology|AI|health-tech|management|MBA/i.test(item)
    ) ||
    activities.some((item) =>
      /Building a business|Building products|technology/i.test(item)
    ) ||
    priorities.includes("Entrepreneurship") ||
    /business|technology/i.test(hybrid || "");

  const clinical =
    preference === "Indian PG / specialization" ||
    considerations.includes("Indian PG / specialization") ||
    activities.some((item) =>
      /Diagnosing|Performing procedures|patient/i.test(item)
    );

  const nonclinical =
    considerations.some((item) =>
      /Research|Public health|Pharma|biotech|healthcare industry|Healthcare management/i.test(item)
    ) ||
    activities.some((item) =>
      /research|public health|system problems/i.test(item)
    );

  if (international) return "international";
  if (builder) return "builder";
  if (clinical) return "clinical";
  if (nonclinical) return "nonclinical";

  if (clarity <= 2) return "uncertain";

  return "uncertain";
}
