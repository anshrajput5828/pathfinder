import { motion } from 'framer-motion';
import { useAppStore, CareerMatch } from '@/store/useAppStore';

function MatchCircle({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 20;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative h-14 w-14 flex-shrink-0">
      <svg className="h-14 w-14 -rotate-90" viewBox="0 0 48 48">
        <circle cx="24" cy="24" r="20" fill="none" stroke="hsl(var(--muted))" strokeWidth="3" />
        <motion.circle
          cx="24" cy="24" r="20" fill="none" stroke="hsl(var(--primary))" strokeWidth="3"
          strokeLinecap="round" strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: [0.4, 0, 0.2, 1], delay: 0.3 }}
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-mono-data text-sm font-medium text-primary">{score}%</span>
      </div>
    </div>
  );
}

function CareerCard({ career, index }: { career: CareerMatch; index: number }) {
  const setSelectedCareer = useAppStore(s => s.setSelectedCareer);

  return (
    <motion.button
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, ease: [0.4, 0, 0.2, 1], duration: 0.3 }}
      onClick={() => setSelectedCareer(career)}
      className="w-full rounded-xl bg-card p-4 shadow-ring-light text-left transition-all duration-200 ease-sharp hover:-translate-y-0.5 hover:shadow-ring-hover"
    >
      <div className="flex items-start gap-4">
        <MatchCircle score={career.matchScore} />
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-foreground">{career.title}</h3>
          <p className="mt-0.5 text-xs text-primary font-medium">{career.primaryDriver}</p>
          <span className="mt-1 inline-block rounded-md bg-accent px-2 py-0.5 text-[10px] text-accent-foreground">{career.category}</span>
          <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{career.description}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {[career.salary, career.growth, career.remote].map(tag => (
              <span key={tag} className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.button>
  );
}

export default function ResultsDashboard() {
  const { careers, setStep } = useAppStore();

  return (
    <div className="min-h-screen px-4 py-12">
      <div className="mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ ease: [0.4, 0, 0.2, 1], duration: 0.3 }}
        >
          <h1 className="text-2xl font-semibold tracking-display text-foreground">Your Career Map</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Based on your profile, here are your strongest career alignments.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-3">
          {careers.map((career, i) => (
            <CareerCard key={career.id} career={career} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-8 text-center"
        >
          <button
            onClick={() => setStep('welcome')}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Retake assessment
          </button>
        </motion.div>
      </div>
    </div>
  );
}
