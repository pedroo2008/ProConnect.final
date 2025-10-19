import { useState, useEffect } from 'react';
import { Calendar } from 'lucide-react';
import Header from '@/components/Layout/Header';
import Sidebar from '@/components/Layout/Sidebar';
import AppointmentCard from '@/components/Appointments/AppointmentCard';
import { useAuth } from '@/contexts/AuthContext';
import { Appointment } from '@/types';

const Appointments = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed' | 'canceled'>('all');
  const { user } = useAuth();

  useEffect(() => {
    const storedAppointments = JSON.parse(
      localStorage.getItem('proconnect_appointments') || '[]'
    );
    const userAppointments = storedAppointments.filter(
      (apt: any) => apt.userId === user?.id
    );
    setAppointments(userAppointments);
  }, [user]);

  const filteredAppointments = appointments.filter((apt) => {
    if (filter === 'all') return true;
    return apt.status === filter;
  });

  const filters = [
    { value: 'all' as const, label: 'Todos' },
    { value: 'pending' as const, label: 'Pendente' },
    { value: 'completed' as const, label: 'Concluído' },
    { value: 'canceled' as const, label: 'Cancelado' },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8 animate-fade-in">
          Meus Agendamentos
        </h1>

        {/* Filter Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                filter === f.value
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-card text-foreground hover:bg-secondary'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Appointments Grid */}
        {filteredAppointments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAppointments.map((appointment) => (
              <AppointmentCard key={appointment.id} appointment={appointment} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 animate-fade-in">
            <div className="w-24 h-24 bg-secondary rounded-full flex items-center justify-center mb-4">
              <Calendar className="w-12 h-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              Nenhum agendamento encontrado
            </h3>
            <p className="text-muted-foreground text-center max-w-md">
              {filter === 'all'
                ? 'Você ainda não possui nenhum agendamento'
                : `Você não possui agendamentos com status: ${
                    filters.find((f) => f.value === filter)?.label
                  }`}
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Appointments;
