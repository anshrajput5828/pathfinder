import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Circle, ExternalLink } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

export default function CareerDetailPanel() {
  const { selectedCareer, setSelectedCareer } = useAppStore();

  return (
    <AnimatePresence>
      {selectedCareer && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-foreground/10"
            onClick={() => setSelectedCareer(null)}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ ease: [0.4, 0, 0.2, 1], duration: 0.3 }}
            className="fixed right-0 top-0 z-50 h-full w-full max-w-md overflow-y-auto bg-card shadow-ring-hover"
          >
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="font-mono-data text-3xl font-medium text-primary">{selectedCareer.matchScore}%</div>
                  <h2 className="mt-1 text-xl font-semibold tracking-display text-foreground">{selectedCareer.title}</h2>
                  <p className="mt-0.5 text-sm text-primary font-medium">{selectedCareer.primaryDriver}</p>
                </div>
                <button
                  onClick={() => setSelectedCareer(null)}
                  className="rounded-lg p-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{selectedCareer.description}</p>

              {/* Market Reality */}
              <div className="mt-6">
                <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Market Reality</h3>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { label: 'Salary Range', value: selectedCareer.salary },
                    { label: 'Growth', value: selectedCareer.growth },
                    { label: 'Education', value: selectedCareer.education },
                    { label: 'Remote', value: selectedCareer.remote },
                  ].map(item => (
                    <div key={item.label} className="rounded-lg bg-muted p-3">
                      <div className="text-[11px] text-muted-foreground">{item.label}</div>
                      <div className="mt-0.5 font-mono-data text-sm font-medium text-foreground">{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Why This Matches */}
              <div className="mt-6">
                <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  Why This Matches
                  <ExternalLink className="h-3 w-3" />
                </h3>
                <div className="space-y-2">
                  {selectedCareer.whyMatch.map((reason, i) => (
                    <div key={i} className="rounded-lg bg-primary/5 px-3 py-2.5 text-sm text-foreground">
                      {reason}
                    </div>
                  ))}
                </div>
              </div>

              {/* Skill Gap */}
              <div className="mt-6">
                <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">Skill Gap Analysis</h3>
                <div className="space-y-2">
                  {selectedCareer.skillGaps.map(skill => (
                    <div key={skill.name} className="flex items-center gap-3 py-1">
                      {skill.mastered ? (
                        <CheckCircle2 className="h-4 w-4 text-success flex-shrink-0" />
                      ) : (
                        <Circle className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      )}
                      <span className={`text-sm ${skill.mastered ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {skill.name}
                      </span>
                      {!skill.mastered && (
                        <span className="ml-auto rounded bg-muted px-1.5 py-0.5 text-[10px] text-muted-foreground">To learn</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Day in the Life */}
              <div className="mt-6">
                <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-3">A Day in the Life</h3>
                <div className="relative pl-4 border-l-2 border-muted space-y-3">
                  {selectedCareer.dayInLife.map((task, i) => (
                    <div key={i} className="relative">
                      <div className="absolute -left-[1.3rem] top-1.5 h-2 w-2 rounded-full bg-primary/40" />
                      <p className="text-sm text-muted-foreground">{task}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
