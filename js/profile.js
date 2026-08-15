const labels = ["Low", "Low", "Moderate", "High", "High"];

function level(value) {
  const n = Number(value);
  return labels[n] || "Unknown";
}

function containsAny(arr, patterns) {
  return (arr || []).some(x => patterns.some(p => p.test(x)));
}

export function buildProfile(answers) {
  const activities = answers["workPreferences.satisfyingActivities"] || [];
  const negatives = answers["workPreferences.negativePreferences"] || [];
  const priorities = answers["tradeoffs.careerPriorities"] || [];
  const constraints = answers["constraints.hardConstraints"] || [];

  const profile = {
    careerClarity: level(answers["uncertainty.careerClarity"]),
    clinicalOrientation: containsAny(activities, [/Diagnosing/i, /Performing procedures/i, /patient/i]) ? "High" : "Variable",
    patientOrientation: level(answers["workPreferences.patientInteraction"]),
    proceduralOrientation: activities.some(x => /Performing procedures/i.test(x)) ? "High" : "Variable",
    researchOrientation: activities.some(x => /research/i.test(x)) ? "High" : "Variable",
    technologyOrientation: activities.some(x => /technology|products/i.test(x)) ? "High" : "Variable",
    entrepreneurshipOrientation: activities.some(x => /business/i.test(x)) || priorities.includes("Entrepreneurship") ? "High" : "Variable",
    educationOrientation: activities.some(x => /Teaching/i.test(x)) ? "High" : "Variable",
    lifestylePriority: priorities.includes("Work-life balance") ? "High" : "Variable",
    incomePriority: priorities.includes("Income") ? "High" : "Variable",
    stabilityPriority: priorities.some(x => /Stability|Job security/i.test(x)) ? "High" : "Variable",
    autonomyPriority: priorities.includes("Autonomy") ? "High" : "Variable",
    internationalPriority: priorities.includes("International opportunities") ? "High" : "Variable",
    trainingTolerance: level(answers["tradeoffs.trainingTolerance"]),
    riskTolerance: level(answers["tradeoffs.riskTolerance"]),
    geographicFlexibility: level(answers["tradeoffs.geographicFlexibility"]),
    externalInfluence: level(answers["constraints.familyInfluence"]),
    majorConstraints: constraints.filter(x => x !== "None"),
    majorUnknowns: answers["uncertainty.knowledgeGaps"] || []
  };

  return profile;
}

export function detectContradictions(answers, profile) {
  const out = [];
  const priorities = answers["tradeoffs.careerPriorities"] || [];
  const activities = answers["workPreferences.satisfyingActivities"] || [];

  if (priorities.includes("Work-life balance") && activities.includes("Performing procedures")) {
    out.push("You strongly value lifestyle predictability while also being attracted to work that can involve demanding schedules. Investigate the actual lifestyle of the specialties and settings you are considering.");
  }

  if (priorities.includes("Stability") && (priorities.includes("Entrepreneurship") || profile.entrepreneurshipOrientation === "High")) {
    out.push("You value both stability and entrepreneurship. These can coexist, but they involve different risk profiles. Explore hybrid models rather than assuming you must choose one immediately.");
  }

  if (Number(answers["tradeoffs.trainingTolerance"]) <= 2 && answers["currentThinking.currentPreference"] === "Indian PG / specialization") {
    out.push("You are considering deep specialization while reporting low tolerance for prolonged training. Compare the real training timelines before committing.");
  }

  if (priorities.includes("International opportunities") && Number(answers["tradeoffs.geographicFlexibility"]) <= 2) {
    out.push("International medicine appears attractive to you, but relocation is a significant constraint. Investigate whether you want international practice itself or specific benefits associated with it.");
  }

  if (priorities.includes("Income") && priorities.includes("Work-life balance") && priorities.includes("Stability")) {
    out.push("You prioritize income, lifestyle, and stability simultaneously. Treat these as trade-offs to investigate rather than assuming one path optimizes all three.");
  }

  return out;
}

export function getCandidatePathways(answers, profile) {
  const candidates = [];
  const activities = answers["workPreferences.satisfyingActivities"] || [];
  const considerations = answers["currentThinking.currentConsiderationSet"] || [];
  const priorities = answers["tradeoffs.careerPriorities"] || [];
  const hybrid = answers["workPreferences.hybridPreference"];

  const add = (path, reason) => {
    if (!candidates.some(x => x.path === path)) candidates.push({ path, reason });
  };

  if (considerations.includes("Indian PG / specialization") || profile.clinicalOrientation === "High") {
    add("Indian PG / specialization", "Strong clinical or specialization interest appears in your responses.");
  }
  if (considerations.some(x => /USMLE|UK pathway|Australia pathway|international pathway/i.test(x)) || priorities.includes("International opportunities")) {
    add("International clinical medicine", "International mobility or an international pathway is part of your current thinking.");
  }
  if (profile.researchOrientation === "High" || /research/i.test(hybrid || "")) {
    add("Research / physician-scientist", "Research and knowledge creation appear important to you.");
  }
  if (considerations.includes("Public health") || activities.some(x => /public health|system problems/i.test(x))) {
    add("Public health", "You show interest in population-level or healthcare-system impact.");
  }
  if (considerations.includes("Pharma / biotech / healthcare industry")) {
    add("Healthcare industry", "Healthcare industry is already part of your consideration set.");
  }
  if (profile.entrepreneurshipOrientation === "High" || hybrid === "Medicine + business") {
    add("Entrepreneurship / healthcare business", "You show a meaningful builder or autonomy orientation.");
  }
  if (profile.technologyOrientation === "High" || hybrid === "Medicine + technology") {
    add("Technology × medicine", "Technology and building are meaningful parts of your desired work.");
  }
  if (activities.some(x => /Teaching|Communicating/i.test(x))) {
    add("Medical education / content", "Teaching or communication appears in your desired work.");
  }
  if (candidates.length < 3) {
    add("General clinical practice", "A useful baseline pathway to compare against more specialized options.");
  }
  if (candidates.length < 3) {
    add("Healthcare management / MBA", "A broader non-clinical pathway worth comparing.");
  }

  return candidates.slice(0, 5);
}
