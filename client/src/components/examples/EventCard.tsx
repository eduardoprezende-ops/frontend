import EventCard from "../EventCard";
import workshopImage from "@assets/generated_images/workshop_event_thumbnail.png";
import conferenceImage from "@assets/generated_images/conference_keynote_thumbnail.png";
import networkingImage from "@assets/generated_images/networking_event_thumbnail.png";

export default function EventCardExample() {
  const mockEvents = [
    {
      id: "1",
      title: "Workshop: Desenvolvimento Web Moderno",
      description: "Aprenda as melhores práticas de desenvolvimento com React, TypeScript e Next.js",
      date: new Date("2024-12-15T14:00:00"),
      location: "Lisboa Tech Hub",
      image: workshopImage,
      category: "Workshop",
      availableSpots: 25,
      isRegistered: false,
    },
    {
      id: "2",
      title: "Conferência: O Futuro da IA",
      description: "Descubra as últimas tendências em Inteligência Artificial e Machine Learning",
      date: new Date("2024-12-20T09:00:00"),
      location: "Centro de Congressos Porto",
      image: conferenceImage,
      category: "Conferência",
      availableSpots: 150,
      isRegistered: true,
    },
    {
      id: "3",
      title: "Networking Tech Professionals",
      description: "Conecte-se com profissionais de tecnologia e expanda sua rede de contactos",
      date: new Date("2024-12-18T18:30:00"),
      location: "Coimbra Innovation Center",
      image: networkingImage,
      category: "Networking",
      availableSpots: 50,
      isRegistered: false,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      {mockEvents.map((event) => (
        <EventCard
          key={event.id}
          event={event}
          onRegister={(id) => console.log("Register:", id)}
          onUnregister={(id) => console.log("Unregister:", id)}
        />
      ))}
    </div>
  );
}
