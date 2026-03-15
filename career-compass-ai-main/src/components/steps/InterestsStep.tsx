import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

const INTEREST_CATEGORIES = [
  'Technology & Engineering', 'Data & Analytics', 'Creative & Design',
  'Business & Strategy', 'Healthcare & Science', 'Education & Training',
  'Finance & Accounting', 'Marketing & Communication', 'Social Impact',
  'Entrepreneurship', 'Research & Academia', 'Operations & Logistics',
  'Arts & Performance', 'Health & Fitness',
];

export default function InterestsStep() {
  const { setInterests, setStep, profile } = useAppStore();
  const [selected, setSelected] = useState<string[]>(profile.interests);

  const toggle = (interest: string) => {
    setSelected(prev =>
      prev.includes(interest) ? prev.filter(i => i !== interest)
      : prev.length < 5 ? [...prev, interest] : prev
    );
  };

  const next = () => {
    setInterests(selected);
    setStep('personality');
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ease: [0.4, 0, 0.2, 1], duration: 0.3 }}
        className="w-full max-w-xl"
      >
        <div className="mb-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Step 2 of 3</div>
        <h2 className="text-2xl font-semibold tracking-display text-foreground">What interests you?</h2>
        <p className="mt-2 text-sm text-muted-foreground">Select up to 5 areas that excite you most.</p>

        <div className="mt-6 grid grid-cols-2 gap-2.5">
          {INTEREST_CATEGORIES.map(interest => (
            <button
              key={interest}
              onClick={() => toggle(interest)}
              className={`rounded-lg px-4 py-3 text-left text-sm transition-all duration-200 ease-sharp active:scale-[0.98] ${
                selected.includes(interest)
                  ? 'bg-primary text-primary-foreground shadow-ring-light'
                  : 'shadow-ring-light bg-card text-foreground hover:shadow-ring-hover'
              }`}
            >
              {interest}
            </button>
          ))}
        </div>

        <div className="mt-2 text-xs text-muted-foreground">{selected.length}/5 selected</div>

        <div className="mt-8 flex justify-between">
          <button
            onClick={() => setStep('skills')}
            className="flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <button
            onClick={next}
            disabled={selected.length < 2}
            className="group flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-200 ease-sharp hover:shadow-ring-hover active:scale-[0.98] disabled:opacity-40 disabled:pointer-events-none"
          >
            Continue
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
