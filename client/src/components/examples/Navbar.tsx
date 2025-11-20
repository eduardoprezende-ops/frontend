import Navbar from "../Navbar";
import { ThemeProvider } from "../ThemeProvider";

export default function NavbarExample() {
  return (
    <ThemeProvider>
      <div className="space-y-8">
        <div>
          <p className="text-sm text-muted-foreground mb-2">Not authenticated:</p>
          <Navbar isAuthenticated={false} />
        </div>
        <div>
          <p className="text-sm text-muted-foreground mb-2">Authenticated:</p>
          <Navbar
            isAuthenticated={true}
            username="João Silva"
            onLogout={() => console.log("Logout clicked")}
          />
        </div>
      </div>
    </ThemeProvider>
  );
}
