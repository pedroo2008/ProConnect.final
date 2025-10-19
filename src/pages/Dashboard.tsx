import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, Calendar, Star, Zap, Car, Plus } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import Header from '@/components/Layout/Header';
import Sidebar from '@/components/Layout/Sidebar';
import StatsCard from '@/components/Dashboard/StatsCard';
import CategoryCard from '@/components/Dashboard/CategoryCard';
import { Button } from '@/components/ui/button';

const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();

  const appointments = JSON.parse(localStorage.getItem('proconnect_appointments') || '[]');
  const userAppointments = appointments.filter((apt: any) => apt.userId === user?.id);

  return (
    <div className="min-h-screen bg-background">
      <Header onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Greeting */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Olá, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-muted-foreground">
            Bem-vindo ao seu painel de agendamentos
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <StatsCard
            icon={Users}
            label="Profissionais disponíveis"
            value="6"
            iconBgColor="bg-primary"
          />
          <StatsCard
            icon={Calendar}
            label="Agendamentos"
            value={userAppointments.length}
            iconBgColor="bg-accent"
          />
          <StatsCard
            icon={Star}
            label="Avaliação média"
            value="5,0"
            iconBgColor="bg-success"
          />
        </div>

        {/* Categories */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-6">
            Categorias de serviços
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <CategoryCard
              icon={Zap}
              label="Elétrica básica"
              bgColor="bg-accent"
              onClick={() => navigate('/professionals?category=basica')}
            />
            <CategoryCard
              icon={Car}
              label="Elétrica de veículos"
              bgColor="bg-primary"
              onClick={() => navigate('/professionals?category=veiculos')}
            />
          </div>
        </div>

        {/* New Appointment Button */}
        <div className="flex justify-center">
          <Button
            onClick={() => navigate('/professionals')}
            className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6 text-lg shadow-lg hover:shadow-xl transition-all"
          >
            <Plus className="w-5 h-5 mr-2" />
            Novo agendamento
          </Button>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
