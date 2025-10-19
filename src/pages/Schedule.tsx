import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Calendar as CalendarIcon } from 'lucide-react';
import Header from '@/components/Layout/Header';
import Sidebar from '@/components/Layout/Sidebar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { professionals } from '@/data/professionals';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

const Schedule = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [service, setService] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [description, setDescription] = useState('');
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const professional = professionals.find((p) => p.id === id);

  if (!professional) {
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!service || !date || !time) {
      toast.error('Preencha todos os campos obrigatórios');
      return;
    }

    const appointments = JSON.parse(localStorage.getItem('proconnect_appointments') || '[]');
    
    const newAppointment = {
      id: Date.now().toString(),
      userId: user?.id,
      professionalId: professional.id,
      professionalName: professional.name,
      service,
      date,
      time,
      description,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    appointments.push(newAppointment);
    localStorage.setItem('proconnect_appointments', JSON.stringify(appointments));

    toast.success('Agendamento confirmado com sucesso!');
    navigate('/appointments');
  };

  const handleCancel = () => {
    navigate('/professionals');
  };

  return (
    <div className="min-h-screen bg-background">
      <Header onMenuClick={() => setSidebarOpen(true)} />
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-card rounded-2xl shadow-lg p-8 animate-scale-in">
          <div className="flex items-center gap-3 mb-8">
            <CalendarIcon className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Agendar serviço</h1>
          </div>

          {/* Professional Info */}
          <div className="bg-secondary rounded-lg p-4 mb-6">
            <p className="text-sm text-muted-foreground mb-1">Profissional selecionado:</p>
            <p className="text-lg font-bold text-foreground">{professional.name}</p>
            <p className="text-sm text-muted-foreground">{professional.location}</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Serviço *
              </label>
              <Select value={service} onValueChange={setService}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o serviço" />
                </SelectTrigger>
                <SelectContent className="bg-popover z-50">
                  <SelectItem value="instalacao">Instalação elétrica</SelectItem>
                  <SelectItem value="manutencao">Manutenção preventiva</SelectItem>
                  <SelectItem value="reparo">Reparo elétrico</SelectItem>
                  <SelectItem value="troca">Troca de fiação</SelectItem>
                  <SelectItem value="diagnostico">Diagnóstico elétrico</SelectItem>
                  {professional.category === 'veiculos' && (
                    <>
                      <SelectItem value="bateria">Troca de bateria</SelectItem>
                      <SelectItem value="alternador">Reparo de alternador</SelectItem>
                      <SelectItem value="farol">Instalação de faróis</SelectItem>
                    </>
                  )}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Data *
              </label>
              <Input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Horário *
              </label>
              <Input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Descrição do serviço
              </label>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Descreva brevemente o serviço necessário..."
                rows={4}
              />
            </div>

            <div className="flex gap-4 pt-4">
              <Button
                type="submit"
                className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6"
              >
                Confirmar
              </Button>
              <Button
                type="button"
                onClick={handleCancel}
                variant="outline"
                className="flex-1 border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground font-semibold py-6"
              >
                Cancelar
              </Button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default Schedule;
