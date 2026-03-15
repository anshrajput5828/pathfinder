import { useAppStore } from '@/store/useAppStore';
import WelcomeStep from '@/components/steps/WelcomeStep';
import SkillsStep from '@/components/steps/SkillsStep';
import InterestsStep from '@/components/steps/InterestsStep';
import PersonalityStep from '@/components/steps/PersonalityStep';
import AnalyzingStep from '@/components/steps/AnalyzingStep';
import ResultsDashboard from '@/components/ResultsDashboard';
import CareerDetailPanel from '@/components/CareerDetailPanel';

const Index = () => {
  const step = useAppStore(s => s.step);

  return (
    <div className="min-h-screen bg-background">
      {step === 'welcome' && <WelcomeStep />}
      {step === 'skills' && <SkillsStep />}
      {step === 'interests' && <InterestsStep />}
      {step === 'personality' && <PersonalityStep />}
      {step === 'analyzing' && <AnalyzingStep />}
      {step === 'results' && <ResultsDashboard />}
      <CareerDetailPanel />
    </div>
  );
};

export default Index;
