export const PATHWAYS = [
  "Indian PG / specialization",
  "USMLE / USA",
  "UK pathway",
  "Australia pathway",
  "Other international pathway",
  "General clinical practice",
  "Research",
  "Public health",
  "Pharma / biotech / healthcare industry",
  "Healthcare management / MBA",
  "Entrepreneurship",
  "Medical education",
  "Content / media",
  "Technology / AI / health-tech"
];

export const QUESTIONS = [
  {
    id: "Q1", section: "Context", type: "single",
    question: "What stage of MBBS are you currently in?",
    options: ["1st year","2nd year","3rd year","Final year","Internship","MBBS completed"],
    field: "context.educationStage"
  },
  {
    id: "Q2", section: "Context", type: "single",
    question: "How would you describe your current academic situation?",
    options: ["Doing very well","Doing well","Average","Struggling in some areas","Struggling significantly","Prefer not to say"],
    field: "context.academicSituation"
  },
  {
    id: "Q3", section: "Context", type: "scale",
    question: "How clear are you about what you want to do after MBBS?",
    minLabel: "Almost no idea", maxLabel: "Very clear",
    field: "uncertainty.careerClarity"
  },
  {
    id: "Q4", section: "Current career thinking", type: "multi", max: 5,
    question: "Which paths are currently on your radar?",
    options: [...PATHWAYS, "I haven't seriously considered any path", "Other"],
    field: "currentThinking.currentConsiderationSet"
  },
  {
    id: "Q5", section: "Current career thinking", type: "single",
    question: "Which path are you currently most seriously considering?",
    options: [...PATHWAYS, "Not sure"],
    field: "currentThinking.currentPreference"
  },
  {
    id: "Q6", section: "Current career thinking", type: "multi", max: 4,
    question: "Why are you currently considering this path?",
    options: ["I genuinely enjoy this kind of work","I think I'm good at it","Income potential","Job security","Lifestyle","Social respect / status","Family expectations","People around me are doing it","It feels like the safest/default option","International opportunities","I don't know many alternatives","It seems intellectually interesting","Other"],
    field: "currentThinking.motivationSources"
  },
  {
    id: "Q7", section: "Current career thinking", type: "scale",
    question: "How confident are you that your current career preference is actually right for you?",
    minLabel: "Very uncertain", maxLabel: "Very confident",
    field: "currentThinking.confidence"
  },
  {
    id: "Q8", section: "Current career thinking", type: "single",
    question: "If you discovered tomorrow that nobody would judge your career choice, would your preferred path change?",
    options: ["Definitely","Probably","Maybe","Probably not","Definitely not"],
    field: "currentThinking.socialPressureSignal"
  },
  {
    id: "Q9", section: "Work preferences", type: "multi", max: 4,
    question: "Imagine you already have a good career, good income, and financial security. Which activities would you most want your actual work to involve?",
    options: ["Diagnosing difficult medical problems","Performing procedures","Building long-term relationships with patients","Discovering new knowledge through research","Teaching / explaining things","Building products","Building a business","Managing people / organizations","Working with technology","Solving large healthcare / system problems","Working on public health","Communicating ideas / creating content","Other"],
    field: "workPreferences.satisfyingActivities"
  },
  {
    id: "Q10", section: "Work preferences", type: "multi", max: 4,
    question: "Which activities would you least want your career to involve?",
    options: ["Frequent patient interaction","Procedures","Night shifts","Highly unpredictable schedules","Long additional training","Research","Desk / computer-heavy work","Public speaking / content creation","Managing people","Business uncertainty","Relocation","Highly competitive environments","Repetitive work"],
    field: "workPreferences.negativePreferences"
  },
  {
    id: "Q11", section: "Work preferences", type: "scale",
    question: "How important is direct patient interaction in your ideal career?",
    minLabel: "Little/no patient interaction", maxLabel: "Patient interaction is central",
    field: "workPreferences.patientInteraction"
  },
  {
    id: "Q12", section: "Work preferences", type: "single",
    question: "Which combination sounds most attractive to you?",
    options: ["Deep clinical expertise + patient care","Medicine + research","Medicine + business","Medicine + technology","Medicine + education / content","Medicine + public / social impact","Mostly outside clinical medicine","I'm not sure"],
    field: "workPreferences.hybridPreference"
  },
  {
    id: "Q13", section: "Trade-offs", type: "ranking", max: 5,
    question: "Rank your top 5 career priorities.",
    options: ["Income","Job security","Work-life balance","Intellectual challenge","Patient impact","Social respect","Autonomy","International opportunities","Career growth","Stability","Entrepreneurship","Research / innovation","Flexibility","Family time"],
    field: "tradeoffs.careerPriorities"
  },
  {
    id: "Q14", section: "Trade-offs", type: "scale",
    question: "How willing are you to spend several additional years in training if the eventual career strongly fits you?",
    minLabel: "Want to earn sooner", maxLabel: "Comfortable with extensive training",
    field: "tradeoffs.trainingTolerance"
  },
  {
    id: "Q15", section: "Trade-offs", type: "scale",
    question: "How comfortable are you with career uncertainty?",
    minLabel: "Strongly prefer predictable paths", maxLabel: "Accept substantial uncertainty",
    field: "tradeoffs.riskTolerance"
  },
  {
    id: "Q16", section: "Trade-offs", type: "scale",
    question: "How willing are you to relocate for the right career?",
    minLabel: "Strongly want to stay", maxLabel: "Relocate almost anywhere",
    field: "tradeoffs.geographicFlexibility"
  },
  {
    id: "Q17", section: "Trade-offs", type: "scale",
    question: "Which would you choose: a predictable career with stable income and lower uncertainty, or a less predictable career with greater autonomy and potentially greater upside?",
    minLabel: "Strongly stable/predictable", maxLabel: "Strongly autonomy/upside",
    field: "tradeoffs.riskVsStability"
  },
  {
    id: "Q18", section: "Trade-offs", type: "scale",
    question: "Which would you choose: start earning sooner with less additional training, or train significantly longer for deeper specialization and expertise?",
    minLabel: "Earn sooner", maxLabel: "Train longer for specialization",
    field: "tradeoffs.timeVsSpecialization"
  },
  {
    id: "Q19", section: "Constraints", type: "multi",
    question: "Which factors could realistically constrain your career choices?",
    options: ["Financial limitations","Family responsibilities","Need to start earning soon","Geographic / family location","Relocation limitations","International education / exam costs","Academic performance","Family expectations","Immigration / visa considerations","Personal / lifestyle requirements","None","Other"],
    field: "constraints.hardConstraints"
  },
  {
    id: "Q20", section: "Constraints", type: "scale",
    question: "How much influence does your family currently have over your career decision?",
    minLabel: "Almost none", maxLabel: "Major influence",
    field: "constraints.familyInfluence"
  },
  {
    id: "Q21", section: "Constraints", type: "single",
    question: "Which statement best describes your financial situation regarding future career or training decisions?",
    options: ["I can comfortably consider expensive pathways","I can consider them but would need planning","Cost will strongly influence my decision","Expensive pathways are probably unrealistic","I don't know yet"],
    field: "constraints.financialConstraintLevel"
  },
  {
    id: "Q22", section: "Career reality & uncertainty", type: "single",
    question: "Which statement best describes your current career decision?",
    options: ["I know what I want and I'm pursuing it.","I have a preference but need more evidence.","I know what I don't want but not what I want.","I'm mainly following the conventional path because it feels safe.","I'm overwhelmed by too many options.","I haven't seriously thought about it yet."],
    field: "uncertainty.decisionState"
  },
  {
    id: "Q23", section: "Career reality & uncertainty", type: "multi",
    question: "Which areas do you feel you understand poorly?",
    options: ["Medical specialties","Indian PG pathways","USMLE / international medicine","Research","Public health","Healthcare industry","Healthcare management","Entrepreneurship","Medical education","Content / media","Technology / AI","Career economics","Lifestyle differences between careers","Long-term career progression","I don't know what I don't know"],
    field: "uncertainty.knowledgeGaps"
  },
  {
    id: "Q24", section: "Career reality & uncertainty", type: "textarea",
    question: "What is the biggest unanswered question about your career right now?",
    placeholder: "Write the question you keep coming back to...",
    minLength: 10,
    field: "uncertainty.majorQuestion"
  },
  {
    id: "Q25", section: "Career reality & uncertainty", type: "textarea",
    question: "What are you most afraid of getting wrong about your career?",
    help: "For example: choosing something because everyone else did it; spending years training and discovering you dislike the lifestyle; leaving clinical medicine and regretting it.",
    placeholder: "What would you most regret getting wrong?",
    minLength: 10,
    field: "uncertainty.careerFear"
  },
  {
    id: "Q26", section: "Career reality & uncertainty", type: "multi",
    question: "If you could talk to one person who has already lived the career you're considering, who would you most want to talk to?",
    options: ["Resident","Specialist / attending","Doctor who moved abroad","Doctor who stayed in India","Researcher","Public-health professional","Healthcare executive","Healthcare entrepreneur","Doctor working in technology","Medical educator","Doctor who left clinical medicine","Other"],
    field: "uncertainty.desiredPerspective"
  }
];

export const ADAPTIVE = {
  international: [
    { id:"Q27A", type:"multi", max:3, question:"What attracts you most about working abroad?", options:["Income","Lifestyle","Training quality","Healthcare system","Career opportunities","Life abroad / immigration","Prestige","Research opportunities","Other"], field:"adaptive.internationalMotivations" },
    { id:"Q28A", type:"multi", max:3, question:"What concerns you most about an international pathway?", options:["Cost","Exams","Licensing / matching","Leaving family","Immigration / visa","Length of training","Uncertainty","Relocation","Other"], field:"adaptive.internationalConcerns" },
    { id:"Q29A", type:"scale", question:"If an international pathway required several additional years and substantial financial investment, how strongly would you still consider it?", field:"adaptive.internationalCommitment" }
  ],
  builder: [
    { id:"Q27B", type:"multi", max:3, question:"What attracts you most about business, entrepreneurship, or technology?", options:["Autonomy","Financial upside","Building something","Solving healthcare problems","Technology","Leadership","Not wanting a conventional career","Creative freedom","Other"], field:"adaptive.builderMotivations" },
    { id:"Q28B", type:"scale", question:"Would you be comfortable pursuing something with no guaranteed career outcome?", field:"adaptive.builderRiskTolerance" },
    { id:"Q29B", type:"single", question:"Which sounds closest to what you want?", options:["Become a strong clinician first, then build","Start building alongside MBBS","Eventually move primarily into business / technology","Keep clinical medicine and building as equal careers","Unsure"], field:"adaptive.builderSequencePreference" }
  ],
  clinical: [
    { id:"Q27C", type:"multi", max:3, question:"What attracts you most to specialization?", options:["Depth of expertise","Patient care","Procedures","Income","Prestige","Intellectual challenge","Job security","Family expectations","Other"], field:"adaptive.specializationMotivations" },
    { id:"Q28C", type:"scale", question:"How much does the lifestyle of a specialty matter to you compared with the work itself?", minLabel:"Work matters far more", maxLabel:"Lifestyle is equally/very highly important", field:"adaptive.specialtyLifestylePriority" },
    { id:"Q29C", type:"single", question:"How much have you actually experienced different specialties firsthand?", options:["Very little","Some exposure","Significant exposure","I have already worked closely with my preferred specialty"], field:"adaptive.specialtyExposure" }
  ],
  nonclinical: [
    { id:"Q27D", type:"multi", max:3, question:"What attracts you most to research, public health, or healthcare industry careers?", options:["Scientific discovery","Large-scale impact","Intellectual work","Avoiding primarily clinical work","Better lifestyle","Healthcare systems","Innovation","Working with organizations","Global opportunities","Other"], field:"adaptive.nonClinicalMotivations" },
    { id:"Q28D", type:"single", question:"Which work environment sounds most attractive?", options:["Research/laboratory","Hospital/clinical research","Government/public-health organization","Pharmaceutical/biotech company","Healthcare startup","Consulting/strategy","University/academic environment","Unsure"], field:"adaptive.nonClinicalWorkMode" },
    { id:"Q29D", type:"scale", question:"How important is it that your future career remains connected to clinical medicine?", field:"adaptive.clinicalConnection" }
  ],
  uncertain: [
    { id:"Q27E", type:"single", question:"What would you most like this assessment to help you discover?", options:["Careers I don't know exist","Careers that fit my work style","Careers with better lifestyle","Careers with stronger financial prospects","International options","Non-clinical options","Whether I should continue toward specialization","Whether I should explore business / technology","All of the above / I don't know yet"], field:"uncertainty.explorationGoal" },
    { id:"Q28E", type:"single", question:"Which statement is closest to your current situation?", options:["I don't know what careers exist","I know the options but can't compare them","I know what I like but don't know which careers use it","I know the career options but don't know what the real life is like","I know what I want but don't know how to get there","I don't know yet"], field:"uncertainty.confusionType" },
    { id:"Q29E", type:"single", question:"What would help you most right now?", options:["A map of all realistic options","Deep research on a few options","Talking to people in different careers","Trying small real-world experiments","Understanding exams and pathways","Understanding lifestyle and income","Challenging my current assumptions"], field:"uncertainty.preferredExplorationMethod" }
  ]
};
