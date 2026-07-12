import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CompatibilityResult, Person } from '@/lib/hemocraft/types';
import { Badge } from '@/components/ui/badge';
import { GenotypeIcon, BloodIcon } from './icons';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

type ResultScreenProps = {
  result: CompatibilityResult;
  userInput: { user: Person; partner: Person };
  onReset: () => void;
};

const getBadgeVariant = (level: CompatibilityResult['genotype']['level']) => {
    switch (level) {
        case 'Safe':
            return 'bg-status-safe text-status-safe-foreground hover:bg-status-safe';
        case 'Caution':
            return 'bg-status-caution text-status-caution-foreground hover:bg-status-caution';
        case 'High-Risk':
            return 'bg-status-high-risk text-status-high-risk-foreground hover:bg-status-high-risk';
    }
}

export const ResultScreen = ({ result, userInput, onReset }: ResultScreenProps) => {
  const [showPidgin, setShowPidgin] = useState(false);

  const handleShare = () => {
    const userGenotype = userInput.user.genotype;
    const partnerGenotype = userInput.partner.genotype;
    const compatibilityLevel = result.genotype.level;
    const explanation = showPidgin
      ? result.genotype.pidginMessage
      : result.genotype.message;

    const message = `I checked my genotype compatibility on Hemocraft: ${userGenotype} + ${partnerGenotype} = ${compatibilityLevel}. ${explanation} Check yours too: ${window.location.origin}`;

    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="p-4 sm:p-8 flex flex-col items-center justify-center min-h-screen"
    >
      <h1 className="text-3xl font-bold text-primary mb-6 text-center">Compatibility Result</h1>
      <div className="w-full max-w-2xl space-y-6">
        {/* Genotype Result */}
        <Card className="w-full border-2" style={{ borderColor: `hsl(var(--status-${result.genotype.level.toLowerCase()}))`}}>
          <CardHeader className="flex flex-row items-start sm:items-center gap-4">
            <GenotypeIcon level={result.genotype.level} />
            <div>
              <CardTitle className="text-xl">Genotype Compatibility</CardTitle>
              <Badge className={`mt-1 ${getBadgeVariant(result.genotype.level)}`}>{result.genotype.level}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-semibold mb-2">
              {userInput.user.genotype} + {userInput.partner.genotype}
            </p>
            <div className="flex items-center justify-end space-x-2 mb-4">
              <Label htmlFor="pidgin-toggle" className="text-sm font-medium">
                Show in Pidgin
              </Label>
              <Switch id="pidgin-toggle" checked={showPidgin} onCheckedChange={setShowPidgin} />
            </div>
            <p className="text-muted-foreground">
              {showPidgin ? result.genotype.pidginMessage : result.genotype.message}
            </p>
            {result.genotype.level === 'High-Risk' && (
                <div className="mt-4 p-4 bg-accent/30 border-l-4 border-accent rounded-r-lg">
                    <p className="font-bold text-foreground">What We Suggest</p>
                    <p className="text-muted-foreground">Please speak with a doctor or genetic counsellor. They can guide you on the best steps for your family.</p>
                </div>
            )}
          </CardContent>
        </Card>

        {/* Blood Group Result */}
        <Card>
          <CardHeader className="flex flex-row items-center gap-4">
            <BloodIcon />
            <div>
                <CardTitle className="text-xl">Blood Donation Info</CardTitle>
                 <p className="text-muted-foreground text-sm">Can you donate blood to each other?</p>
            </div>
          </CardHeader>
          <CardContent>
            <p className="text-lg font-semibold mb-2">
              {userInput.user.bloodGroup} & {userInput.partner.bloodGroup}
            </p>
            <p className="text-muted-foreground">{result.blood.message}</p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8 w-full max-w-md flex flex-col sm:flex-row gap-4">
        <Button onClick={onReset} size="lg" className="w-full">
          Check Again
        </Button>
        <Button onClick={handleShare} size="lg" variant="outline" className="w-full">
          Share Result
        </Button>
      </div>

       <p className="text-xs text-muted-foreground mt-8 max-w-md text-center">
        Disclaimer: This tool is for educational purposes only and is not a substitute for professional genetic counseling.
      </p>
    </motion.div>
  );
};
