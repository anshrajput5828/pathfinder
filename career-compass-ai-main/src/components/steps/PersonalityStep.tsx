import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Sparkles } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

const TRAITS = [
  { name: 'Extraversion', left: 'Reserved', right: 'Outgoing' },
  { name: 'Openness', left: 'Conventional', right: 'Inventive' },
  { name: 'Conscientiousness', left: 'Flexible', right: 'Disciplined' },
  { name: 'Agreeableness', left: 'Challenging', right: 'Cooperative' },
  { name: 'Analytical', left: 'Intuitive', right: 'Analytical' },
  { name: 'Risk Tolerance', left: 'Cautious', right: 'Bold' },
];

export default function PersonalityStep() {
  const { setPersonality, setStep } = useAppStore();
  const [values, setValues] = useState<Record<string, number>>(
    Object.fromEntries(TRAITS.map(t => [t.name, 50]))
  );

  const update = (name: string, value: number) => {
    setValues(prev => ({ ...prev, [name]: value }));
  };

  const next = () => {
    setPersonality(values);
    setStep('analyzing');
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ease: [0.4, 0, 0.2, 1], duration: 0.3 }}
        className="w-full max-w-xl"
      >
        <div className="mb-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Step 3 of 3</div>
        <h2 className="text-2xl font-semibold tracking-display text-foreground">How do you work?</h2>
        <p className="mt-2 text-sm text-muted-foreground">Position each slider to reflect your natural tendencies.</p>

        <div className="mt-8 space-y-6">
          {TRAITS.map(trait => (
            <div key={trait.name}>
              <div className="flex justify-between text-xs text-muted-foreground mb-2">
                <span>{trait.left}</span>
                <span className="font-medium text-foreground">{trait.name}</span>
                <span>{trait.right}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={values[trait.name]}
                onChange={e => update(trait.name, Number(e.target.value))}
                className="w-full h-1.5 rounded-full appearance-none bg-muted cursor-pointer accent-primary [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-primary [&::-webkit-slider-thumb]:shadow-ring-light [&::-webkit-slider-thumb]:transition-shadow [&::-webkit-slider-thumb]:hover:shadow-ring-hover"
              />
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-between">
          <button
            onClick={() => setStep('interests')}
            className="flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
          <button
            onClick={next}
            className="group flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-200 ease-sharp hover:shadow-ring-hover active:scale-[0.98]"
          >
            <Sparkles className="h-4 w-4" />
            Analyze My Profile
          </button>
        </div>
      </motion.div>
    </div>
  );
}
