import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Compass } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';
import TermsAndConditions from '@/components/TermsAndConditions';

const containerVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: {
    opacity: 1, y: 0,
    transition: { staggerChildren: 0.08, ease: [0.4, 0, 0.2, 1] as const, duration: 0.4 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { ease: [0.4, 0, 0.2, 1] as const, duration: 0.3 } }
};

export default function WelcomeStep() {
  const setStep = useAppStore(s => s.setStep);
  const [showTerms, setShowTerms] = useState(false);

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-lg text-center"
      >
        <motion.div variants={itemVariants} className="mb-8 flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
            <Compass className="h-7 w-7 text-primary" />
          </div>
        </motion.div>

        <motion.h1 variants={itemVariants} className="text-4xl font-semibold tracking-display text-foreground">
          Pathfinder AI
        </motion.h1>

        <motion.p variants={itemVariants} className="mt-3 text-[15px] leading-relaxed text-muted-foreground">
          Map your skills, interests, and personality traits to market-validated career trajectories. Get clarity on where you belong.
        </motion.p>

        <motion.div variants={itemVariants} className="mt-10 flex flex-col items-center gap-3">
          <button
            onClick={() => setShowTerms(true)}
            className="group flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all duration-200 ease-sharp hover:shadow-ring-hover active:scale-[0.98]"
          >
            Start Assessment
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
          <span className="text-xs text-muted-foreground">Takes about 3 minutes</span>
        </motion.div>

        <motion.div variants={itemVariants} className="mt-16 grid grid-cols-3 gap-6">
          {[
            { label: 'Skills', desc: 'What you can do' },
            { label: 'Interests', desc: 'What drives you' },
            { label: 'Personality', desc: 'How you work' },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="text-sm font-medium text-foreground">{item.label}</div>
              <div className="mt-1 text-xs text-muted-foreground">{item.desc}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <TermsAndConditions
        open={showTerms}
        onAccept={() => { setShowTerms(false); setStep('skills'); }}
        onClose={() => setShowTerms(false)}
      />
    </div>
  );
}
