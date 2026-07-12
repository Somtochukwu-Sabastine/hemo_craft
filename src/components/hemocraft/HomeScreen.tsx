import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Logo } from './icons';

type HomeScreenProps = {
  onStart: () => void;
};

export const HomeScreen = ({ onStart }: HomeScreenProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="text-center p-8 flex flex-col items-center justify-center min-h-screen"
    >
      <Logo />
      <h1 className="text-4xl font-bold text-primary mt-6 mb-4">Hemocraft</h1>
      <p className="text-lg text-foreground mb-4 max-w-md">
        Know your blood group and genotype compatibility with your partner — before you say "I do."
      </p>
      <div className="bg-card p-6 rounded-lg shadow-sm max-w-md w-full my-4 border">
        <h2 className="text-2xl font-semibold text-primary mb-3">Why it Matters</h2>
        <div className="text-muted-foreground space-y-3 text-left">
          <p>Some genotype combinations can put your future children at risk of sickle cell disease.</p>
          <p>This is very common in Nigeria, and many couples don't know their genotype until it's too late.</p>
          <p className="font-medium text-foreground">The good news: a simple check now can help you make informed decisions for your family.</p>
        </div>
      </div>

      <Button onClick={onStart} size="lg" className="mt-6 w-full max-w-md">
        Get Started
      </Button>
      <p className="text-xs text-muted-foreground mt-8 max-w-md">
        Disclaimer: This tool is for educational purposes only and is not a substitute for professional genetic counseling.
      </p>
    </motion.div>
  );
};
