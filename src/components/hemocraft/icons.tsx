import { Heart, Droplets, Users, ShieldCheck, ShieldAlert, Shield } from 'lucide-react';

export const Logo = () => (
    <div className="flex items-center justify-center bg-primary-foreground rounded-full p-2 w-16 h-16 shadow-md">
        <div className="flex items-center justify-center bg-primary text-primary-foreground rounded-full w-full h-full">
            <Heart className="w-6 h-6" />
        </div>
    </div>
);

export const GenotypeIcon = ({ level }: { level: string }) => {
    switch (level) {
        case 'Safe':
            return <ShieldCheck className="w-8 h-8 text-status-safe" />;
        case 'Caution':
            return <ShieldAlert className="w-8 h-8 text-status-caution" />;
        case 'High-Risk':
            return <Shield className="w-8 h-8 text-status-high-risk" />;
        default:
            return <Shield className="w-8 h-8" />;
    }
};

export const BloodIcon = () => <Droplets className="w-8 h-8 text-primary" />;

export const CoupleIcon = () => <Users className="w-8 h-8 text-primary" />;
