import { MapPin, Star } from 'lucide-react';
import { Professional } from '@/types';
import { Button } from '@/components/ui/button';

interface ProfessionalCardProps {
  professional: Professional;
  onSchedule: (professional: Professional) => void;
}

const ProfessionalCard = ({ professional, onSchedule }: ProfessionalCardProps) => {
  return (
    <div className="bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 animate-fade-in">
      <div className="flex items-start gap-4">
        <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-2xl font-bold flex-shrink-0">
          {professional.name.charAt(0)}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-bold text-foreground mb-1">{professional.name}</h3>
          <p className="text-sm text-muted-foreground mb-2">
            {professional.experience} {professional.experience === 1 ? 'ano' : 'anos'} de experiência
          </p>
          <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
            <MapPin className="w-4 h-4" />
            <span>{professional.location}</span>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold text-primary">
                R$ {professional.pricePerHour.toFixed(2)}
              </span>
              <span className="text-sm text-muted-foreground">/hora</span>
            </div>
            <div className="flex items-center gap-1 bg-accent px-2 py-1 rounded-lg">
              <Star className="w-4 h-4 text-white fill-white" />
              <span className="text-sm font-semibold text-white">{professional.rating}</span>
            </div>
          </div>
        </div>
      </div>
      <Button 
        onClick={() => onSchedule(professional)}
        className="w-full mt-4 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold"
      >
        Agendar
      </Button>
    </div>
  );
};

export default ProfessionalCard;
