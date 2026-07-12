import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { HomeScreen } from './components/hemocraft/HomeScreen';
import { InputScreen } from './components/hemocraft/InputScreen';
import { ResultScreen } from './components/hemocraft/ResultScreen';
import { getGenotypeCompatibility, getBloodCompatibility } from './lib/hemocraft/compatibility';
import { Person, CompatibilityResult } from './lib/hemocraft/types';

type Screen = 'home' | 'input' | 'result';

function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [userInput, setUserInput] = useState<{ user: Person; partner: Person } | null>(null);
  const [result, setResult] = useState<CompatibilityResult | null>(null);

  const handleStart = () => {
    setScreen('input');
  };

  const handleBackToHome = () => {
    setScreen('home');
  }

  const handleSubmit = (data: { user: Person; partner: Person }) => {
    const genotypeResult = getGenotypeCompatibility(data.user.genotype, data.partner.genotype);
    const bloodResult = getBloodCompatibility(data.user, data.partner);
    
    setUserInput(data);
    setResult({
      genotype: genotypeResult,
      blood: bloodResult,
    });
    setScreen('result');
  };

  const handleReset = () => {
    setScreen('input');
    setUserInput(null);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <AnimatePresence mode="wait">
        {screen === 'home' && <HomeScreen key="home" onStart={handleStart} />}
        {screen === 'input' && <InputScreen key="input" onSubmit={handleSubmit} onBack={handleBackToHome}/>}
        {screen === 'result' && result && userInput && (
          <ResultScreen key="result" result={result} userInput={userInput} onReset={handleReset} />
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
