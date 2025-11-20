import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import heroImage from "@assets/generated_images/tech_summit_hero_background.png";

type HeroSectionProps = {
  onSearch?: (query: string) => void;
};

export default function HeroSection({ onSearch }: HeroSectionProps) {
  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get("search") as string;
    onSearch?.(query);
    console.log("Search triggered:", query);
  };

  return (
    <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
          Descubra Eventos que Transformam
        </h1>
        <p className="text-lg sm:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Participe de conferências, workshops e eventos tech que impulsionam sua carreira
        </p>
        
        <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
          <div className="flex gap-2 bg-background/95 backdrop-blur-sm p-2 rounded-lg border border-white/20">
            <Input
              type="search"
              name="search"
              placeholder="Procurar eventos..."
              className="border-0 bg-transparent focus-visible:ring-0"
              data-testid="input-search"
            />
            <Button type="submit" data-testid="button-search">
              <Search className="h-4 w-4 mr-2" />
              Procurar
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
}
