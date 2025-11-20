import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/lib/auth";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import EventCard from "@/components/EventCard";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

type Event = {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  category: string;
  image: string;
  availableSpots: number;
  isRegistered?: boolean;
};

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Todos");
  const [searchQuery, setSearchQuery] = useState("");
  const { user, logout } = useAuth();
  const { toast } = useToast();

  const { data: events = [], isLoading } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const registerMutation = useMutation({
    mutationFn: async (eventId: string) => {
      const response = await apiRequest("POST", "/api/registrations", { eventId });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      toast({
        title: "Inscrição realizada!",
        description: "Foi inscrito no evento com sucesso",
      });
    },
    onError: (error: Error) => {
      toast({
        title: "Erro ao inscrever-se",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const unregisterMutation = useMutation({
    mutationFn: async (eventId: string) => {
      const response = await apiRequest("DELETE", `/api/registrations/${eventId}`);
      return response.json();
    },
    onSuccess: () => {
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

  const categories = ["Todos", ...Array.from(new Set(events.map(e => e.category)))];

  const filteredEvents = events.filter((event) => {
    const matchesCategory = selectedCategory === "Todos" || event.category === selectedCategory;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen">
      <Navbar isAuthenticated={true} username={user?.username} onLogout={logout} />
      <HeroSection onSearch={setSearchQuery} />
      
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold">Eventos Disponíveis</h2>
            <p className="text-muted-foreground mt-2">
              Encontre o evento perfeito para expandir seus conhecimentos
            </p>
          </div>
          
          {categories.length > 1 && (
            <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
              <TabsList data-testid="tabs-categories">
                {categories.map((category) => (
                  <TabsTrigger
                    key={category}
                    value={category}
                    data-testid={`tab-${category.toLowerCase()}`}
                  >
                    {category}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          )}
        </div>

        {isLoading ? (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">A carregar eventos...</p>
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">
              {events.length === 0 
                ? "Ainda não há eventos disponíveis. Volte em breve!"
                : "Nenhum evento encontrado. Tente outra categoria ou pesquisa."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <EventCard
                key={event.id}
                event={{
                  ...event,
                  date: new Date(event.date),
                }}
                onRegister={() => registerMutation.mutate(event.id)}
                onUnregister={() => unregisterMutation.mutate(event.id)}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
