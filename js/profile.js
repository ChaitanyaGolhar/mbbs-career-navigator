import { getNested } from "./state.js";

const labels = [
  "Low",
  "Low",
  "Moderate",
  "High",
  "High"
];

function level(value) {
  const n = Number(value);
  return labels[n] || "Unknown";
}

function containsAny(arr, patterns) {
  return (arr || []).some((item) =>
    patterns.some((pattern) => pattern.test(item))
  );
}

export function buildProfile(answers) {
  const activities = getNested(
    answers,
    "workPreferences.satisfyingActivities",
    []
  );

  const priorities = getNested(
    answers,
    "tradeoffs.careerPriorities",
    []
  );

  const constraints = getNested(
    answers,
    "constraints.hardConstraints",
    []
  );

  return {
    careerClarity: level(
      getNested(
        answers,
        "uncertainty.careerClarity"
      )
    ),

    clinicalOrientation:
      containsAny(activities, [
        /Diagnosing/i,
        /Performing procedures/i,
        /patient/i
      ])
        ? "High"
        : "Variable",

    patientOrientation: level(
      getNested(
        answers,
        "workPreferences.patientInteraction"
      )
    ),

    proceduralOrientation:
      activities.some((item) =>
        /Performing procedures/i.test(item)
      )
        ? "High"
        : "Variable",

    researchOrientation:
      activities.some((item) =>
        /research/i.test(item)
      )
        ? "High"
        : "Variable",

    technologyOrientation:
      activities.some((item) =>
        /technology|products/i.test(item)
      )
        ? "High"
        : "Variable",

    entrepreneurshipOrientation:
      activities.some((item) =>
        /business/i.test(item)
      ) ||
      priorities.includes("Entrepreneurship")
        ? "High"
        : "Variable",

    educationOrientation:
      activities.some((item) =>
        /Teaching/i.test(item)
      )
        ? "High"
        : "Variable",

    lifestylePriority:
      priorities.includes("Work-life balance")
        ? "High"
        : "Variable",

    incomePriority:
      priorities.includes("Income")
        ? "High"
        : "Variable",

    stabilityPriority:
      priorities.some((item) =>
        /Stability|Job security/i.test(item)
      )
        ? "High"
        : "Variable",

    autonomyPriority:
      priorities.includes("Autonomy")
        ? "High"
        : "Variable",

    internationalPriority:
      priorities.includes("International opportunities")
        ? "High"
        : "Variable",

    trainingTolerance: level(
      getNested(
        answers,
        "tradeoffs.trainingTolerance"
      )
    ),

    riskTolerance: level(
      getNested(
        answers,
        "tradeoffs.riskTolerance"
      )
    ),

    geographicFlexibility: level(
      getNested(
        answers,
        "tradeoffs.geographicFlexibility"
      )
    ),

    externalInfluence: level(
      getNested(
        answers,
        "constraints.familyInfluence"
      )
    ),

    majorConstraints: constraints.filter(
      (item) => item !== "None"
    ),

    majorUnknowns: getNested(
      answers,
      "uncertainty.knowledgeGaps",
      []
    )
  };
}

export function detectContradictions(
  answers,
  profile
) {
  const contradictions = [];

  const priorities = getNested(
    answers,
    "tradeoffs.careerPriorities",
    []
  );

  const activities = getNested(
    answers,
    "workPreferences.satisfyingActivities",
    []
  );

  if (
    priorities.includes("Work-life balance") &&
    activities.includes("Performing procedures")
  ) {
    contradictions.push(
      "You strongly value lifestyle predictability while also being attracted to work that can involve demanding schedules. Investigate the actual lifestyle of the specialties and settings you are considering."
    );
  }

  if (
    priorities.includes("Stability") &&
    (
      priorities.includes("Entrepreneurship") ||
      profile.entrepreneurshipOrientation === "High"
    )
  ) {
    contradictions.push(
      "You value both stability and entrepreneurship. These can coexist, but they involve different risk profiles. Explore hybrid models rather than assuming you must choose one immediately."
    );
  }

  if (
    Number(
      getNested(
        answers,
        "tradeoffs.trainingTolerance",
        0
      )
    ) <= 2 &&
    getNested(
      answers,
      "currentThinking.currentPreference"
    ) === "Indian PG / specialization"
  ) {
    contradictions.push(
      "You are considering deep specialization while reporting low tolerance for prolonged training. Compare the real training timelines before committing."
    );
  }

  if (
    priorities.includes("International opportunities") &&
    Number(
      getNested(
        answers,
        "tradeoffs.geographicFlexibility",
        0
      )
    ) <= 2
  ) {
    contradictions.push(
      "International medicine appears attractive to you, but relocation is a significant constraint. Investigate whether you want international practice itself or specific benefits associated with it."
    );
  }

  return contradictions;
}

export function getCandidatePathways(
  answers,
  profile
) {
  const candidates = [];

  const activities = getNested(
    answers,
    "workPreferences.satisfyingActivities",
    []
  );

  const considerations = getNested(
    answers,
    "currentThinking.currentConsiderationSet",
    []
  );

  const priorities = getNested(
    answers,
    "tradeoffs.careerPriorities",
    []
  );

  const hybrid = getNested(
    answers,
    "workPreferences.hybridPreference"
  );

  function add(path, reason) {
    if (
      !candidates.some(
        (candidate) => candidate.path === path
      )
    ) {
      candidates.push({ path, reason });
    }
  }

  if (
    considerations.includes("Indian PG / specialization") ||
    profile.clinicalOrientation === "High"
  ) {
    add(
      "Indian PG / specialization",
      "Strong clinical or specialization interest appears in your responses."
    );
  }

  if (
    considerations.some((item) =>
      /USMLE|UK pathway|Australia pathway|Other international pathway/i.test(item)
    ) ||
    priorities.includes("International opportunities")
  ) {
    add(
      "International clinical medicine",
      "International mobility or an international pathway is part of your current thinking."
    );
  }

  if (
    profile.researchOrientation === "High" ||
    /research/i.test(hybrid || "")
  ) {
    add(
      "Research / physician-scientist",
      "Research and knowledge creation appear important to you."
    );
  }

  if (
    considerations.includes("Public health") ||
    activities.some((item) =>
      /public health|system problems/i.test(item)
    )
  ) {
    add(
      "Public health",
      "You show interest in population-level or healthcare-system impact."
    );
  }

  if (
    considerations.includes(
      "Pharma / biotech / healthcare industry"
    )
  ) {
    add(
      "Healthcare industry",
      "Healthcare industry is already part of your consideration set."
    );
  }

  if (
    profile.entrepreneurshipOrientation === "High" ||
    hybrid === "Medicine + business"
  ) {
    add(
      "Entrepreneurship / healthcare business",
      "You show a meaningful builder or autonomy orientation."
    );
  }

  if (
    profile.technologyOrientation === "High" ||
    hybrid === "Medicine + technology"
  ) {
    add(
      "Technology × medicine",
      "Technology and building are meaningful parts of your desired work."
    );
  }

  if (
    activities.some((item) =>
      /Teaching|Communicating/i.test(item)
    )
  ) {
    add(
      "Medical education / content",
      "Teaching or communication appears in your desired work."
    );
  }

  if (candidates.length < 3) {
    add(
      "General clinical practice",
      "A useful baseline pathway to compare against more specialized options."
    );
  }

  if (candidates.length < 3) {
    add(
      "Healthcare management / MBA",
      "A broader non-clinical pathway worth comparing."
    );
  }

  return candidates.slice(0, 5);
}
