import { Calendar, Clock } from 'lucide-react';
import { Appointment } from '@/types';
import { cn } from '@/lib/utils';

interface AppointmentCardProps {
  appointment: Appointment;
}

const AppointmentCard = ({ appointment }: AppointmentCardProps) => {
  const statusConfig = {
    pending: { label: 'Pendente', color: 'bg-accent text-white' },
    completed: { label: 'Concluído', color: 'bg-success text-success-foreground' },
    canceled: { label: 'Cancelado', color: 'bg-destructive text-destructive-foreground' },
  };

  const status = statusConfig[appointment.status];

  return (
    <div className="bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 animate-fade-in">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-bold text-foreground mb-1">{appointment.service}</h3>
          <p className="text-sm text-muted-foreground">{appointment.professionalName}</p>
        </div>
        <span className={cn("px-3 py-1 rounded-lg text-xs font-semibold", status.color)}>
          {status.label}
        </span>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="w-4 h-4" />
          <span>{new Date(appointment.date).toLocaleDateString('pt-BR')}</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="w-4 h-4" />
          <span>{appointment.time}</span>
        </div>
      </div>
      
      {appointment.description && (
        <p className="text-sm text-muted-foreground border-t border-border pt-3">
          {appointment.description}
        </p>
      )}
    </div>
  );
};

export default AppointmentCard;
