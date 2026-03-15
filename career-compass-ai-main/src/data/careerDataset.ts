/**
 * Career dataset inspired by Kaggle's "Skill & Career Recommendation Dataset"
 * and "Career Guidance Intelligence Benchmark Dataset" by Yash Joshi.
 *
 * Uses Howard Gardner's Multiple Intelligence (MI) framework:
 * - Linguistic, Musical, Bodily-Kinesthetic, Logical-Mathematical,
 *   Spatial-Visualization, Interpersonal, Intrapersonal, Naturalist
 *
 * Each career has an ideal MI profile (0–100) plus metadata.
 */

export interface IntelligenceProfile {
  linguistic: number;
  musical: number;
  bodily: number;
  logicalMathematical: number;
  spatialVisualization: number;
  interpersonal: number;
  intrapersonal: number;
  naturalist: number;
}

export interface CareerEntry {
  id: string;
  title: string;
  category: string;
  idealProfile: IntelligenceProfile;
  description: string;
  salary: string;
  growth: string;
  education: string;
  remote: string;
  keySkills: string[];
  dayInLife: string[];
}

export const CAREER_DATASET: CareerEntry[] = [
  // ── Technology & Engineering ──
  {
    id: 'software-engineer',
    title: 'Software Engineer',
    category: 'Technology & Engineering',
    idealProfile: { linguistic: 55, musical: 20, bodily: 15, logicalMathematical: 95, spatialVisualization: 70, interpersonal: 50, intrapersonal: 75, naturalist: 15 },
    description: 'Design and build software systems that solve complex problems at scale.',
    salary: '$95k–$180k', growth: '+25% (5yr)', education: "Bachelor's preferred", remote: 'Widely available',
    keySkills: ['Problem Solving', 'JavaScript', 'Python', 'System Design', 'Data Structures', 'Coding'],
    dayInLife: ['Code review & architecture planning', 'Feature development sprints', 'Cross-team collaboration', 'Technical documentation'],
  },
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    category: 'Technology & Engineering',
    idealProfile: { linguistic: 50, musical: 15, bodily: 10, logicalMathematical: 95, spatialVisualization: 65, interpersonal: 45, intrapersonal: 70, naturalist: 30 },
    description: 'Extract insights from complex datasets to drive business decisions.',
    salary: '$100k–$170k', growth: '+35% (5yr)', education: "Master's preferred", remote: 'Common',
    keySkills: ['Statistics', 'Machine Learning', 'Python', 'SQL', 'Data Analysis', 'Research'],
    dayInLife: ['Exploratory data analysis', 'Model training & evaluation', 'Stakeholder presentations', 'Pipeline optimization'],
  },
  {
    id: 'cybersecurity-analyst',
    title: 'Cybersecurity Analyst',
    category: 'Technology & Engineering',
    idealProfile: { linguistic: 50, musical: 10, bodily: 15, logicalMathematical: 85, spatialVisualization: 55, interpersonal: 45, intrapersonal: 80, naturalist: 10 },
    description: 'Protect organizations by identifying and mitigating security threats.',
    salary: '$85k–$150k', growth: '+32% (5yr)', education: "Bachelor's + certifications", remote: 'Hybrid common',
    keySkills: ['Critical Thinking', 'Problem Solving', 'Coding', 'Research', 'Communication'],
    dayInLife: ['Threat monitoring & incident response', 'Vulnerability assessments', 'Security policy development', 'Penetration testing'],
  },
  {
    id: 'ai-ml-engineer',
    title: 'AI / ML Engineer',
    category: 'Technology & Engineering',
    idealProfile: { linguistic: 45, musical: 15, bodily: 10, logicalMathematical: 98, spatialVisualization: 70, interpersonal: 40, intrapersonal: 75, naturalist: 20 },
    description: 'Build and deploy machine learning models for production systems.',
    salary: '$120k–$200k', growth: '+40% (5yr)', education: "Master's / PhD preferred", remote: 'Common',
    keySkills: ['Machine Learning', 'Python', 'Mathematics', 'Data Structures', 'Research', 'Problem Solving'],
    dayInLife: ['Model architecture design', 'Training pipeline development', 'Performance benchmarking', 'Research paper reviews'],
  },
  // ── Business & Strategy ──
  {
    id: 'product-manager',
    title: 'Product Manager',
    category: 'Business & Strategy',
    idealProfile: { linguistic: 80, musical: 15, bodily: 15, logicalMathematical: 65, spatialVisualization: 50, interpersonal: 90, intrapersonal: 70, naturalist: 15 },
    description: 'Define product vision and coordinate cross-functional teams to deliver value.',
    salary: '$110k–$190k', growth: '+10% (5yr)', education: 'MBA helpful', remote: 'Hybrid common',
    keySkills: ['Leadership', 'Communication', 'Project Management', 'Data Analysis', 'Negotiation'],
    dayInLife: ['Sprint planning & backlog grooming', 'Customer interviews', 'Roadmap presentations', 'Metrics analysis'],
  },
  {
    id: 'management-consultant',
    title: 'Management Consultant',
    category: 'Business & Strategy',
    idealProfile: { linguistic: 85, musical: 10, bodily: 15, logicalMathematical: 80, spatialVisualization: 40, interpersonal: 85, intrapersonal: 65, naturalist: 10 },
    description: 'Advise organizations on strategy, operations, and transformation.',
    salary: '$90k–$200k', growth: '+11% (5yr)', education: 'MBA strongly preferred', remote: 'Travel-heavy',
    keySkills: ['Public Speaking', 'Data Analysis', 'Leadership', 'Critical Thinking', 'Communication', 'Negotiation'],
    dayInLife: ['Client workshops', 'Data analysis & modeling', 'Slide deck creation', 'Executive presentations'],
  },
  {
    id: 'financial-analyst',
    title: 'Financial Analyst',
    category: 'Business & Strategy',
    idealProfile: { linguistic: 55, musical: 10, bodily: 10, logicalMathematical: 90, spatialVisualization: 40, interpersonal: 50, intrapersonal: 70, naturalist: 10 },
    description: 'Analyze financial data to guide investment and business decisions.',
    salary: '$70k–$130k', growth: '+9% (5yr)', education: "Bachelor's in Finance/Economics", remote: 'Hybrid',
    keySkills: ['Data Analysis', 'Critical Thinking', 'Mathematics', 'Communication', 'SQL'],
    dayInLife: ['Financial modeling & forecasting', 'Quarterly earnings analysis', 'Budget reviews', 'Investment memos'],
  },
  {
    id: 'entrepreneur',
    title: 'Entrepreneur / Startup Founder',
    category: 'Business & Strategy',
    idealProfile: { linguistic: 70, musical: 15, bodily: 30, logicalMathematical: 60, spatialVisualization: 45, interpersonal: 85, intrapersonal: 90, naturalist: 20 },
    description: 'Create and grow new ventures from ideation to market success.',
    salary: 'Variable ($0–$500k+)', growth: 'Self-directed', education: 'Any background', remote: 'Flexible',
    keySkills: ['Leadership', 'Sales', 'Negotiation', 'Communication', 'Problem Solving', 'Marketing'],
    dayInLife: ['Investor pitches', 'Product strategy sessions', 'Customer discovery', 'Team building & hiring'],
  },
  // ── Creative & Design ──
  {
    id: 'ux-designer',
    title: 'UX Designer',
    category: 'Creative & Design',
    idealProfile: { linguistic: 55, musical: 30, bodily: 20, logicalMathematical: 50, spatialVisualization: 90, interpersonal: 75, intrapersonal: 65, naturalist: 20 },
    description: 'Research, design, and test user experiences that are intuitive and delightful.',
    salary: '$80k–$150k', growth: '+13% (5yr)', education: 'Portfolio-based', remote: 'Common',
    keySkills: ['Design', 'Communication', 'Research', 'Problem Solving', 'Critical Thinking'],
    dayInLife: ['User research sessions', 'Wireframing & prototyping', 'Design system maintenance', 'Usability testing'],
  },
  {
    id: 'graphic-designer',
    title: 'Graphic Designer',
    category: 'Creative & Design',
    idealProfile: { linguistic: 40, musical: 45, bodily: 25, logicalMathematical: 30, spatialVisualization: 95, interpersonal: 50, intrapersonal: 65, naturalist: 25 },
    description: 'Create visual concepts that communicate ideas and captivate audiences.',
    salary: '$50k–$95k', growth: '+3% (5yr)', education: "Bachelor's / Portfolio", remote: 'Common',
    keySkills: ['Design', 'Communication', 'Writing', 'Marketing'],
    dayInLife: ['Brand identity development', 'Marketing collateral creation', 'Client feedback sessions', 'Typography & layout work'],
  },
  {
    id: 'content-creator',
    title: 'Content Creator / Writer',
    category: 'Creative & Design',
    idealProfile: { linguistic: 95, musical: 35, bodily: 15, logicalMathematical: 30, spatialVisualization: 45, interpersonal: 60, intrapersonal: 80, naturalist: 25 },
    description: 'Craft compelling written, visual, or multimedia content for diverse audiences.',
    salary: '$45k–$110k', growth: '+7% (5yr)', education: 'Portfolio-based', remote: 'Widely available',
    keySkills: ['Writing', 'Communication', 'Marketing', 'Research', 'Public Speaking'],
    dayInLife: ['Content ideation & research', 'Writing & editing drafts', 'SEO optimization', 'Audience engagement analysis'],
  },
  // ── Healthcare & Science ──
  {
    id: 'physician',
    title: 'Physician / Doctor',
    category: 'Healthcare & Science',
    idealProfile: { linguistic: 65, musical: 10, bodily: 70, logicalMathematical: 80, spatialVisualization: 55, interpersonal: 85, intrapersonal: 75, naturalist: 60 },
    description: 'Diagnose and treat illnesses, promoting patient health and well-being.',
    salary: '$200k–$400k', growth: '+3% (5yr)', education: 'MD + Residency', remote: 'Rare',
    keySkills: ['Critical Thinking', 'Communication', 'Research', 'Leadership', 'Problem Solving'],
    dayInLife: ['Patient consultations', 'Diagnostic analysis', 'Treatment planning', 'Medical documentation'],
  },
  {
    id: 'research-scientist',
    title: 'Research Scientist',
    category: 'Healthcare & Science',
    idealProfile: { linguistic: 60, musical: 10, bodily: 25, logicalMathematical: 90, spatialVisualization: 55, interpersonal: 40, intrapersonal: 85, naturalist: 70 },
    description: 'Conduct experiments and publish findings to advance scientific knowledge.',
    salary: '$75k–$140k', growth: '+8% (5yr)', education: 'PhD preferred', remote: 'Lab-based',
    keySkills: ['Research', 'Data Analysis', 'Critical Thinking', 'Writing', 'Statistics'],
    dayInLife: ['Experiment design & execution', 'Data collection & analysis', 'Paper writing & peer review', 'Conference presentations'],
  },
  {
    id: 'environmental-scientist',
    title: 'Environmental Scientist',
    category: 'Healthcare & Science',
    idealProfile: { linguistic: 55, musical: 10, bodily: 45, logicalMathematical: 65, spatialVisualization: 50, interpersonal: 50, intrapersonal: 60, naturalist: 95 },
    description: 'Study environmental problems and develop solutions for sustainability.',
    salary: '$65k–$110k', growth: '+6% (5yr)', education: "Bachelor's / Master's", remote: 'Fieldwork + office',
    keySkills: ['Research', 'Data Analysis', 'Critical Thinking', 'Writing', 'Problem Solving'],
    dayInLife: ['Field sampling & data collection', 'Environmental impact assessments', 'Regulatory compliance reviews', 'Report writing'],
  },
  // ── Education & Social Impact ──
  {
    id: 'teacher-educator',
    title: 'Teacher / Educator',
    category: 'Education & Social Impact',
    idealProfile: { linguistic: 85, musical: 40, bodily: 35, logicalMathematical: 50, spatialVisualization: 40, interpersonal: 90, intrapersonal: 70, naturalist: 30 },
    description: 'Educate and inspire students to achieve their potential.',
    salary: '$45k–$85k', growth: '+4% (5yr)', education: "Bachelor's + certification", remote: 'Growing hybrid',
    keySkills: ['Teaching', 'Communication', 'Public Speaking', 'Leadership', 'Writing'],
    dayInLife: ['Lesson planning & curriculum design', 'Classroom instruction', 'Student assessment & feedback', 'Parent-teacher meetings'],
  },
  {
    id: 'clinical-psychologist',
    title: 'Clinical Psychologist',
    category: 'Education & Social Impact',
    idealProfile: { linguistic: 75, musical: 15, bodily: 10, logicalMathematical: 55, spatialVisualization: 30, interpersonal: 90, intrapersonal: 95, naturalist: 20 },
    description: 'Assess, diagnose, and treat mental health disorders through therapy.',
    salary: '$80k–$130k', growth: '+6% (5yr)', education: 'PhD / PsyD required', remote: 'Telehealth growing',
    keySkills: ['Communication', 'Critical Thinking', 'Research', 'Writing', 'Leadership'],
    dayInLife: ['Therapy sessions', 'Psychological assessments', 'Treatment plan development', 'Case documentation'],
  },
  {
    id: 'social-worker',
    title: 'Social Worker',
    category: 'Education & Social Impact',
    idealProfile: { linguistic: 70, musical: 15, bodily: 25, logicalMathematical: 35, spatialVisualization: 25, interpersonal: 95, intrapersonal: 80, naturalist: 25 },
    description: 'Help individuals and communities overcome challenges and improve well-being.',
    salary: '$50k–$75k', growth: '+7% (5yr)', education: "Master's in Social Work", remote: 'Hybrid',
    keySkills: ['Communication', 'Leadership', 'Critical Thinking', 'Negotiation', 'Writing'],
    dayInLife: ['Client intake & assessments', 'Case management', 'Community outreach', 'Court advocacy'],
  },
  // ── Marketing & Communication ──
  {
    id: 'digital-marketer',
    title: 'Digital Marketing Manager',
    category: 'Marketing & Communication',
    idealProfile: { linguistic: 80, musical: 20, bodily: 10, logicalMathematical: 55, spatialVisualization: 50, interpersonal: 70, intrapersonal: 55, naturalist: 10 },
    description: 'Plan and execute digital campaigns that drive growth and brand awareness.',
    salary: '$65k–$130k', growth: '+10% (5yr)', education: "Bachelor's preferred", remote: 'Common',
    keySkills: ['Marketing', 'Data Analysis', 'Communication', 'Writing', 'Sales'],
    dayInLife: ['Campaign strategy & planning', 'Performance analytics review', 'Content calendar management', 'A/B test analysis'],
  },
  {
    id: 'public-relations',
    title: 'Public Relations Specialist',
    category: 'Marketing & Communication',
    idealProfile: { linguistic: 90, musical: 15, bodily: 15, logicalMathematical: 35, spatialVisualization: 30, interpersonal: 85, intrapersonal: 55, naturalist: 10 },
    description: 'Shape public perception and manage communication strategies for organizations.',
    salary: '$55k–$110k', growth: '+6% (5yr)', education: "Bachelor's in Communications", remote: 'Hybrid',
    keySkills: ['Writing', 'Communication', 'Public Speaking', 'Marketing', 'Negotiation'],
    dayInLife: ['Press release writing', 'Media relations & pitching', 'Crisis communication planning', 'Event coordination'],
  },
  // ── Operations & Logistics ──
  {
    id: 'supply-chain-manager',
    title: 'Supply Chain Manager',
    category: 'Operations & Logistics',
    idealProfile: { linguistic: 50, musical: 10, bodily: 30, logicalMathematical: 75, spatialVisualization: 55, interpersonal: 65, intrapersonal: 55, naturalist: 20 },
    description: 'Optimize end-to-end supply chain operations for efficiency and cost reduction.',
    salary: '$75k–$130k', growth: '+5% (5yr)', education: "Bachelor's + experience", remote: 'Hybrid',
    keySkills: ['Project Management', 'Data Analysis', 'Negotiation', 'Problem Solving', 'Leadership'],
    dayInLife: ['Vendor negotiations', 'Logistics planning', 'Inventory optimization', 'Cross-functional coordination'],
  },
  // ── Finance ──
  {
    id: 'accountant',
    title: 'Accountant / Auditor',
    category: 'Finance & Accounting',
    idealProfile: { linguistic: 45, musical: 5, bodily: 10, logicalMathematical: 85, spatialVisualization: 30, interpersonal: 45, intrapersonal: 70, naturalist: 5 },
    description: 'Prepare, examine, and maintain financial records for accuracy and compliance.',
    salary: '$55k–$100k', growth: '+4% (5yr)', education: "Bachelor's + CPA", remote: 'Hybrid',
    keySkills: ['Data Analysis', 'Critical Thinking', 'Communication', 'Mathematics'],
    dayInLife: ['Financial statement preparation', 'Tax compliance reviews', 'Audit procedures', 'Client advisory meetings'],
  },
  // ── Arts & Performance ──
  {
    id: 'musician-performer',
    title: 'Musician / Performing Artist',
    category: 'Arts & Performance',
    idealProfile: { linguistic: 45, musical: 98, bodily: 70, logicalMathematical: 25, spatialVisualization: 35, interpersonal: 55, intrapersonal: 85, naturalist: 20 },
    description: 'Create and perform music or artistic works for live and recorded audiences.',
    salary: '$30k–$90k', growth: '+5% (5yr)', education: 'Conservatory / Self-taught', remote: 'Performance-based',
    keySkills: ['Communication', 'Public Speaking', 'Teaching', 'Writing'],
    dayInLife: ['Practice & rehearsal', 'Live performances', 'Recording sessions', 'Collaborative composition'],
  },
  {
    id: 'architect',
    title: 'Architect',
    category: 'Creative & Design',
    idealProfile: { linguistic: 50, musical: 20, bodily: 30, logicalMathematical: 70, spatialVisualization: 98, interpersonal: 55, intrapersonal: 65, naturalist: 45 },
    description: 'Design buildings and structures that balance aesthetics, function, and safety.',
    salary: '$70k–$140k', growth: '+3% (5yr)', education: "Master's in Architecture", remote: 'Hybrid',
    keySkills: ['Design', 'Problem Solving', 'Project Management', 'Communication', 'Mathematics'],
    dayInLife: ['Design concept development', '3D modeling & rendering', 'Client presentations', 'Building code compliance'],
  },
  {
    id: 'sports-coach',
    title: 'Sports Coach / Athletic Trainer',
    category: 'Health & Fitness',
    idealProfile: { linguistic: 55, musical: 15, bodily: 95, logicalMathematical: 35, spatialVisualization: 50, interpersonal: 85, intrapersonal: 65, naturalist: 40 },
    description: 'Train and mentor athletes to achieve peak performance.',
    salary: '$40k–$90k', growth: '+12% (5yr)', education: "Bachelor's + certification", remote: 'On-site',
    keySkills: ['Leadership', 'Communication', 'Teaching', 'Problem Solving', 'Public Speaking'],
    dayInLife: ['Training session planning', 'Athlete coaching & feedback', 'Performance video analysis', 'Competition strategy'],
  },
];

/**
 * Maps user-selected skills to MI dimensions.
 */
export const SKILL_TO_MI_MAP: Record<string, Partial<IntelligenceProfile>> = {
  'JavaScript':         { logicalMathematical: 15, spatialVisualization: 5 },
  'Python':             { logicalMathematical: 15 },
  'Data Analysis':      { logicalMathematical: 12, intrapersonal: 3 },
  'Project Management': { interpersonal: 10, logicalMathematical: 5 },
  'Communication':      { linguistic: 12, interpersonal: 8 },
  'Design':             { spatialVisualization: 15, musical: 3 },
  'Marketing':          { linguistic: 8, interpersonal: 8 },
  'Writing':            { linguistic: 15 },
  'Leadership':         { interpersonal: 12, intrapersonal: 5 },
  'Problem Solving':    { logicalMathematical: 10, intrapersonal: 5 },
  'SQL':                { logicalMathematical: 10 },
  'Public Speaking':    { linguistic: 10, interpersonal: 8 },
  'Research':           { logicalMathematical: 8, intrapersonal: 5, naturalist: 3 },
  'Sales':              { interpersonal: 12, linguistic: 5 },
  'Critical Thinking':  { logicalMathematical: 8, intrapersonal: 8 },
  'Machine Learning':   { logicalMathematical: 15, spatialVisualization: 3 },
  'Accounting':         { logicalMathematical: 12 },
  'Negotiation':        { interpersonal: 10, linguistic: 5 },
  'Coding':             { logicalMathematical: 15, spatialVisualization: 5 },
  'Teaching':           { linguistic: 8, interpersonal: 10 },
  'Mathematics':        { logicalMathematical: 15 },
  'Statistics':         { logicalMathematical: 12 },
  'System Design':      { logicalMathematical: 10, spatialVisualization: 8 },
};

/**
 * Maps user-selected interests to MI dimensions.
 */
export const INTEREST_TO_MI_MAP: Record<string, Partial<IntelligenceProfile>> = {
  'Technology & Engineering':    { logicalMathematical: 15, spatialVisualization: 5 },
  'Data & Analytics':            { logicalMathematical: 12, intrapersonal: 3 },
  'Creative & Design':           { spatialVisualization: 15, musical: 5 },
  'Business & Strategy':         { interpersonal: 10, logicalMathematical: 5, linguistic: 5 },
  'Healthcare & Science':        { naturalist: 10, logicalMathematical: 8, interpersonal: 5 },
  'Education & Training':        { linguistic: 10, interpersonal: 10 },
  'Finance & Accounting':        { logicalMathematical: 15 },
  'Marketing & Communication':   { linguistic: 10, interpersonal: 8 },
  'Social Impact':               { interpersonal: 12, intrapersonal: 5 },
  'Entrepreneurship':            { interpersonal: 8, intrapersonal: 8, linguistic: 5 },
  'Research & Academia':         { logicalMathematical: 10, intrapersonal: 8, naturalist: 5 },
  'Operations & Logistics':      { logicalMathematical: 8, interpersonal: 5, bodily: 5 },
  'Arts & Performance':          { musical: 15, bodily: 8, intrapersonal: 5 },
  'Health & Fitness':            { bodily: 15, interpersonal: 5, naturalist: 5 },
};

/**
 * Maps personality traits to MI dimensions using simple scaling.
 * 
 * Python equivalent:
 *   def personality_to_mi(personality):
 *       mi = {}
 *       for trait, value in personality.items():
 *           weight = TRAIT_WEIGHTS[trait]
 *           for dimension, w in weight.items():
 *               mi[dimension] = mi.get(dimension, 0) + (value / 100) * w
 *       return mi
 */
export function personalityToMI(personality: Record<string, number>): Partial<IntelligenceProfile> {
  const mi: Partial<IntelligenceProfile> = {};
  // scale(value, weight) = (value / 100) * weight
  // Example: if Extraversion=80, weight=20 → result = 0.8 * 20 = 16
  const scale = (val: number, weight: number) => (val / 100) * weight;

  // Extraversion → interpersonal
  if (personality['Extraversion'] !== undefined) {
    mi.interpersonal = (mi.interpersonal ?? 0) + scale(personality['Extraversion'], 20);
  }
  // Openness → spatial, musical, naturalist
  if (personality['Openness'] !== undefined) {
    mi.spatialVisualization = (mi.spatialVisualization ?? 0) + scale(personality['Openness'], 12);
    mi.musical = (mi.musical ?? 0) + scale(personality['Openness'], 8);
    mi.naturalist = (mi.naturalist ?? 0) + scale(personality['Openness'], 5);
  }
  // Conscientiousness → logicalMathematical, intrapersonal
  if (personality['Conscientiousness'] !== undefined) {
    mi.logicalMathematical = (mi.logicalMathematical ?? 0) + scale(personality['Conscientiousness'], 12);
    mi.intrapersonal = (mi.intrapersonal ?? 0) + scale(personality['Conscientiousness'], 8);
  }
  // Agreeableness → interpersonal, linguistic
  if (personality['Agreeableness'] !== undefined) {
    mi.interpersonal = (mi.interpersonal ?? 0) + scale(personality['Agreeableness'], 10);
    mi.linguistic = (mi.linguistic ?? 0) + scale(personality['Agreeableness'], 5);
  }
  // Analytical → logicalMathematical
  if (personality['Analytical'] !== undefined) {
    mi.logicalMathematical = (mi.logicalMathematical ?? 0) + scale(personality['Analytical'], 18);
  }
  // Risk Tolerance → intrapersonal, bodily
  if (personality['Risk Tolerance'] !== undefined) {
    mi.intrapersonal = (mi.intrapersonal ?? 0) + scale(personality['Risk Tolerance'], 8);
    mi.bodily = (mi.bodily ?? 0) + scale(personality['Risk Tolerance'], 5);
  }

  return mi;
}
