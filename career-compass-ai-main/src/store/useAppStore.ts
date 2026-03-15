import { create } from 'zustand';
import {
  CAREER_DATASET, CareerEntry, IntelligenceProfile,
  SKILL_TO_MI_MAP, INTEREST_TO_MI_MAP, personalityToMI,
} from '@/data/careerDataset';

export interface UserProfile {
  skills: string[];
  interests: string[];
  personality: Record<string, number>;
}

export interface CareerMatch {
  id: string;
  title: string;
  matchScore: number;
  primaryDriver: string;
  description: string;
  salary: string;
  growth: string;
  education: string;
  remote: string;
  skillGaps: { name: string; mastered: boolean }[];
  dayInLife: string[];
  whyMatch: string[];
  category: string;
}

interface AppState {
  step: 'welcome' | 'skills' | 'interests' | 'personality' | 'analyzing' | 'results';
  profile: UserProfile;
  careers: CareerMatch[];
  selectedCareer: CareerMatch | null;
  setStep: (step: AppState['step']) => void;
  setSkills: (skills: string[]) => void;
  setInterests: (interests: string[]) => void;
  setPersonality: (personality: Record<string, number>) => void;
  setCareers: (careers: CareerMatch[]) => void;
  setSelectedCareer: (career: CareerMatch | null) => void;
}

/*
 * ========== ALGORITHM (Simple explanation) ==========
 *
 * Python pseudocode:
 *
 *   # Step 1: Build user profile as a list of 8 scores
 *   user_scores = [0, 0, 0, 0, 0, 0, 0, 0]
 *   for skill in user.skills:
 *       user_scores += skill_weights[skill]
 *   for interest in user.interests:
 *       user_scores += interest_weights[interest]
 *   for trait in user.personality:
 *       user_scores += personality_weights[trait]
 *
 *   # Step 2: Normalize scores to 0-100
 *   max_score = max(user_scores)
 *   user_scores = [s / max_score * 100 for s in user_scores]
 *
 *   # Step 3: Compare with each career using average difference
 *   for career in careers:
 *       total_diff = 0
 *       for i in range(8):
 *           total_diff += abs(user_scores[i] - career.ideal[i])
 *       avg_diff = total_diff / 8
 *       match_percent = 100 - avg_diff  # lower diff = better match
 *
 *   # Step 4: Sort careers by match_percent (highest first)
 *   careers.sort(key=lambda c: c.match_percent, reverse=True)
 * ==========================================================
 */

// The 8 intelligence dimensions (like keys in a dictionary/map)
const MI_KEYS: (keyof IntelligenceProfile)[] = [
  'linguistic', 'musical', 'bodily', 'logicalMathematical',
  'spatialVisualization', 'interpersonal', 'intrapersonal', 'naturalist',
];

// Human-readable labels for each dimension
const MI_LABELS: Record<keyof IntelligenceProfile, string> = {
  linguistic: 'Linguistic Intelligence',
  musical: 'Musical Intelligence',
  bodily: 'Bodily-Kinesthetic Intelligence',
  logicalMathematical: 'Logical-Mathematical Intelligence',
  spatialVisualization: 'Spatial-Visualization Intelligence',
  interpersonal: 'Interpersonal Intelligence',
  intrapersonal: 'Intrapersonal Intelligence',
  naturalist: 'Naturalist Intelligence',
};

/**
 * Step 1 & 2: Build the user's MI profile from their inputs.
 * 
 * Python equivalent:
 *   def build_user_profile(skills, interests, personality):
 *       scores = {key: 0 for key in MI_KEYS}
 *       for skill in skills:
 *           for key, value in SKILL_MAP[skill].items():
 *               scores[key] += value
 *       # ... same for interests and personality
 *       max_val = max(scores.values())
 *       return {k: round(v / max_val * 100) for k, v in scores.items()}
 */
function buildUserMI(profile: UserProfile): IntelligenceProfile {
  // Initialize all 8 scores to 0
  const mi: Record<string, number> = {};
  MI_KEYS.forEach(k => (mi[k] = 0));

  // Add points from each selected skill
  profile.skills.forEach(skill => {
    const contrib = SKILL_TO_MI_MAP[skill];
    if (contrib) {
      Object.entries(contrib).forEach(([k, v]) => {
        mi[k] = (mi[k] ?? 0) + (v ?? 0);
      });
    }
  });

  // Add points from each selected interest
  profile.interests.forEach(interest => {
    const contrib = INTEREST_TO_MI_MAP[interest];
    if (contrib) {
      Object.entries(contrib).forEach(([k, v]) => {
        mi[k] = (mi[k] ?? 0) + (v ?? 0);
      });
    }
  });

  // Add points from personality slider values
  const personalityMI = personalityToMI(profile.personality);
  Object.entries(personalityMI).forEach(([k, v]) => {
    mi[k] = (mi[k] ?? 0) + (v ?? 0);
  });

  // Normalize: scale all values so the highest becomes 100
  const maxVal = Math.max(...Object.values(mi), 1);
  MI_KEYS.forEach(k => {
    mi[k] = Math.round(Math.min(100, (mi[k] / maxVal) * 100));
  });

  return mi as unknown as IntelligenceProfile;
}

/**
 * Step 3: Calculate match score using SIMPLE AVERAGE DIFFERENCE.
 * 
 * Python equivalent:
 *   def calculate_match(user_scores, career_scores):
 *       total_diff = 0
 *       for key in MI_KEYS:
 *           total_diff += abs(user_scores[key] - career_scores[key])
 *       avg_diff = total_diff / len(MI_KEYS)
 *       match = 100 - avg_diff
 *       return max(20, min(99, round(match)))
 */
function calculateMatch(userMI: IntelligenceProfile, careerMI: IntelligenceProfile): number {
  let totalDifference = 0;

  // For each of the 8 dimensions, find how far apart user and career are
  MI_KEYS.forEach(k => {
    totalDifference += Math.abs(userMI[k] - careerMI[k]);
  });

  // Average difference across all 8 dimensions
  const avgDifference = totalDifference / MI_KEYS.length;

  // Convert to a percentage: lower difference = higher match
  const matchScore = 100 - avgDifference;

  // Clamp between 20 and 99
  return Math.round(Math.min(99, Math.max(20, matchScore)));
}

/**
 * Find which intelligence dimension contributes most to the match.
 * Simply picks the dimension where both user and career score highest.
 * 
 * Python: best_key = max(MI_KEYS, key=lambda k: min(user[k], career[k]))
 */
function findPrimaryDriver(userMI: IntelligenceProfile, careerMI: IntelligenceProfile): string {
  let best: keyof IntelligenceProfile = 'logicalMathematical';
  let bestScore = -1;
  MI_KEYS.forEach(k => {
    const overlap = Math.min(userMI[k], careerMI[k]);
    if (overlap > bestScore) {
      bestScore = overlap;
      best = k;
    }
  });
  return MI_LABELS[best];
}

/**
 * Generate human-readable reasons for why this career matches.
 * 
 * Python:
 *   reasons = []
 *   top_2 = sorted(MI_KEYS, key=lambda k: min(user[k], career[k]))[-2:]
 *   for key in top_2:
 *       reasons.append(f"Your {key} aligns with this career")
 *   matched = [s for s in user.skills if s in career.skills]
 *   if matched:
 *       reasons.append(f"You have: {', '.join(matched)}")
 */
function generateWhyMatch(userMI: IntelligenceProfile, career: CareerEntry, profile: UserProfile): string[] {
  const reasons: string[] = [];

  // Find top 2 overlapping dimensions
  const overlaps = MI_KEYS
    .map(k => ({ key: k, score: Math.min(userMI[k], career.idealProfile[k]) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, 2);

  overlaps.forEach(({ key }) => {
    reasons.push(`Your ${MI_LABELS[key].toLowerCase()} aligns strongly with this career's requirements`);
  });

  // Check which user skills match the career's required skills
  const matchedSkills = profile.skills.filter(s => career.keySkills.includes(s));
  if (matchedSkills.length > 0) {
    reasons.push(`You already have key skills: ${matchedSkills.join(', ')}`);
  }

  return reasons;
}

/**
 * Main function: Match user profile against all careers in the dataset.
 * Returns careers sorted by match score (best first).
 * 
 * Python:
 *   def generate_careers(user):
 *       user_mi = build_user_profile(user)
 *       results = []
 *       for career in CAREER_DATASET:
 *           score = calculate_match(user_mi, career.ideal_profile)
 *           results.append({"career": career, "score": score})
 *       return sorted(results, key=lambda x: x["score"], reverse=True)
 */
function generateCareers(profile: UserProfile): CareerMatch[] {
  // Step 1-2: Build normalized user MI profile
  const userMI = buildUserMI(profile);

  // Step 3: Compare against each career
  return CAREER_DATASET.map((career): CareerMatch => {
    const matchScore = calculateMatch(userMI, career.idealProfile);

    // Check which career skills the user already has
    const matchedSkills = new Set(profile.skills.filter(s => career.keySkills.includes(s)));
    const skillGaps = career.keySkills.map(skill => ({
      name: skill,
      mastered: matchedSkills.has(skill),
    }));

    return {
      id: career.id,
      title: career.title,
      matchScore,
      primaryDriver: findPrimaryDriver(userMI, career.idealProfile),
      description: career.description,
      salary: career.salary,
      growth: career.growth,
      education: career.education,
      remote: career.remote,
      skillGaps,
      dayInLife: career.dayInLife,
      whyMatch: generateWhyMatch(userMI, career, profile),
      category: career.category,
    };
  }).sort((a, b) => b.matchScore - a.matchScore); // Step 4: Sort best first
}

export const useAppStore = create<AppState>((set, get) => ({
  step: 'welcome',
  profile: { skills: [], interests: [], personality: {} },
  careers: [],
  selectedCareer: null,
  setStep: (step) => {
    if (step === 'analyzing') {
      set({ step });
      setTimeout(() => {
        const careers = generateCareers(get().profile);
        set({ careers, step: 'results' });
      }, 2500);
    } else {
      set({ step });
    }
  },
  setSkills: (skills) => set((s) => ({ profile: { ...s.profile, skills } })),
  setInterests: (interests) => set((s) => ({ profile: { ...s.profile, interests } })),
  setPersonality: (personality) => set((s) => ({ profile: { ...s.profile, personality } })),
  setCareers: (careers) => set({ careers }),
  setSelectedCareer: (career) => set({ selectedCareer: career }),
}));
