import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';

export default function AnalyzingStep() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center"
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10"
        >
          <Compass className="h-7 w-7 text-primary" />
        </motion.div>
        <h2 className="text-xl font-semibold tracking-display text-foreground">Mapping your trajectory</h2>
        <p className="mt-2 text-sm text-muted-foreground">Analyzing skills, interests, and personality vectors...</p>
        <div className="mt-6 flex justify-center gap-1">
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-primary"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}
