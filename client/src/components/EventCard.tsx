import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Users } from "lucide-react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

export type Event = {
  id: string;
  title: string;
  description: string;
  date: Date;
  location: string;
  image: string;
  category: string;
  availableSpots?: number;
  isRegistered?: boolean;
};

type EventCardProps = {
  event: Event;
  onRegister?: (eventId: string) => void;
  onUnregister?: (eventId: string) => void;
  showActions?: boolean;
};

export default function EventCard({
  event,
  onRegister,
  onUnregister,
  showActions = true,
}: EventCardProps) {
  const handleAction = () => {
    if (event.isRegistered) {
      onUnregister?.(event.id);
      console.log("Unregister from event:", event.id);
    } else {
      onRegister?.(event.id);
      console.log("Register for event:", event.id);
    }
  };

  return (
    <Card className="overflow-hidden hover-elevate transition-all" data-testid={`card-event-${event.id}`}>
      <div className="aspect-video relative overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover"
        />
        <Badge className="absolute top-3 right-3" data-testid={`badge-category-${event.id}`}>
          {event.category}
        </Badge>
      </div>
      
      <CardHeader className="gap-2">
        <h3 className="text-xl font-semibold line-clamp-2" data-testid={`text-title-${event.id}`}>
          {event.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2" data-testid={`text-description-${event.id}`}>
          {event.description}
        </p>
      </CardHeader>

      <CardContent className="space-y-2">
        <div className="flex items-center gap-2 text-sm">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <span data-testid={`text-date-${event.id}`}>
            {format(event.date, "d 'de' MMMM, yyyy 'às' HH:mm", { locale: ptBR })}
          </span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <MapPin className="h-4 w-4 text-muted-foreground" />
          <span data-testid={`text-location-${event.id}`}>{event.location}</span>
        </div>
        {event.availableSpots !== undefined && (
          <div className="flex items-center gap-2 text-sm">
            <Users className="h-4 w-4 text-muted-foreground" />
            <span data-testid={`text-spots-${event.id}`}>
              {event.availableSpots} vagas disponíveis
            </span>
          </div>
        )}
      </CardContent>

      {showActions && (
        <CardFooter>
          <Button
            className="w-full"
            variant={event.isRegistered ? "outline" : "default"}
            onClick={handleAction}
            data-testid={`button-action-${event.id}`}
          >
            {event.isRegistered ? "Cancelar Inscrição" : "Inscrever-se"}
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
