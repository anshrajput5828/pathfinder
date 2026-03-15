import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Plus, X } from 'lucide-react';
import { useAppStore } from '@/store/useAppStore';

const SUGGESTED_SKILLS = [
  'JavaScript', 'Python', 'Data Analysis', 'Project Management', 'Communication',
  'Design', 'Marketing', 'Writing', 'Leadership', 'Problem Solving',
  'SQL', 'Public Speaking', 'Research', 'Sales', 'Critical Thinking',
  'Machine Learning', 'Accounting', 'Negotiation', 'Coding', 'Teaching',
];

export default function SkillsStep() {
  const { setSkills, setStep, profile } = useAppStore();
  const [selected, setSelected] = useState<string[]>(profile.skills);
  const [custom, setCustom] = useState('');

  const toggle = (skill: string) => {
    setSelected(prev => prev.includes(skill) ? prev.filter(s => s !== skill) : [...prev, skill]);
  };

  const addCustom = () => {
    const trimmed = custom.trim();
    if (trimmed && !selected.includes(trimmed)) {
      setSelected(prev => [...prev, trimmed]);
      setCustom('');
    }
  };

  const next = () => {
    setSkills(selected);
    setStep('interests');
  };

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ease: [0.4, 0, 0.2, 1], duration: 0.3 }}
        className="w-full max-w-xl"
      >
        <div className="mb-2 text-xs font-medium text-muted-foreground uppercase tracking-wider">Step 1 of 3</div>
        <h2 className="text-2xl font-semibold tracking-display text-foreground">What are your skills?</h2>
        <p className="mt-2 text-sm text-muted-foreground">Select skills you're proficient in, or add your own.</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {SUGGESTED_SKILLS.map(skill => (
            <button
              key={skill}
              onClick={() => toggle(skill)}
              className={`rounded-md px-3 py-1.5 text-sm transition-all duration-200 ease-sharp active:scale-[0.97] ${
                selected.includes(skill)
                  ? 'bg-primary text-primary-foreground shadow-ring-light'
                  : 'bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground'
              }`}
            >
              {skill}
            </button>
          ))}
        </div>

        <div className="mt-4 flex gap-2">
          <input
            value={custom}
            onChange={e => setCustom(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addCustom()}
            placeholder="Add a custom skill..."
            className="flex-1 rounded-md border border-input bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <button onClick={addCustom} className="rounded-md bg-muted p-2 text-muted-foreground hover:bg-accent transition-colors">
            <Plus className="h-4 w-4" />
          </button>
        </div>

        {selected.length > 0 && (
          <div className="mt-4">
            <div className="text-xs text-muted-foreground mb-2">Selected ({selected.length})</div>
            <div className="flex flex-wrap gap-1.5">
              {selected.map(s => (
                <span key={s} className="flex items-center gap-1 rounded-md bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                  {s}
                  <button onClick={() => toggle(s)}><X className="h-3 w-3" /></button>
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex justify-end">
          <button
            onClick={next}
            disabled={selected.length < 3}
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
