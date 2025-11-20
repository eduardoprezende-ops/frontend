import { useQuery, useMutation } from "@tanstack/react-query";
import { Link } from "wouter";
import { useAuth } from "@/lib/auth";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import EventCard from "@/components/EventCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, CheckCircle, Clock } from "lucide-react";

type RegisteredEvent = {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  category: string;
  image: string;
  availableSpots: number;
  registrationId: string;
};

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { toast } = useToast();

  const { data: events = [], isLoading } = useQuery<RegisteredEvent[]>({
    queryKey: ["/api/registrations/my"],
  });

  const unregisterMutation = useMutation({
    mutationFn: async (eventId: string) => {
      const response = await apiRequest("DELETE", `/api/registrations/${eventId}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/registrations/my"] });
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      toast({
        title: "Inscrição cancelada",
        description: "Foi removido do evento com sucesso",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Erro ao cancelar inscrição",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const upcomingEvents = events.filter(e => new Date(e.date) > new Date());
  const completedEvents = events.filter(e => new Date(e.date) <= new Date());

  return (
    <div className="min-h-screen bg-background">
      <Navbar
        isAuthenticated={true}
        username={user?.username}
        onLogout={logout}
      />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Meus Eventos</h1>
          <p className="text-muted-foreground">
            Gerencie as suas inscrições e acompanhe os próximos eventos
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Eventos Inscritos
              </CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-events">
                {events.length}
              </div>
              <p className="text-xs text-muted-foreground">
                Total de inscrições ativas
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Próximos Eventos
              </CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-upcoming-events">
                {upcomingEvents.length}
              </div>
              <p className="text-xs text-muted-foreground">
                Eventos agendados
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-2 space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Eventos Concluídos
              </CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-completed-events">
                {completedEvents.length}
              </div>
              <p className="text-xs text-muted-foreground">
                Participações anteriores
              </p>
            </CardContent>
          </Card>
        </div>

        {isLoading ? (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">A carregar inscrições...</p>
          </div>
        ) : events.length === 0 ? (
          <div className="text-center py-16">
            <Calendar className="h-16 w-16 mx-auto text-muted-foreground mb-4" />
            <h3 className="text-xl font-semibold mb-2">Nenhum evento inscrito</h3>
            <p className="text-muted-foreground mb-6">
              Explore os eventos disponíveis e comece a participar
            </p>
            <Link href="/">
              <a className="text-primary hover:underline" data-testid="link-browse-events">
                Procurar Eventos
              </a>
            </Link>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold mb-6">Suas Inscrições</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {events.map((event) => (
                <EventCard
                  key={event.id}
                  event={{
                    ...event,
                    date: new Date(event.date),
                    isRegistered: true,
                  }}
                  onUnregister={() => unregisterMutation.mutate(event.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
