import Dashboard from "../dashboard";
import { ThemeProvider } from "@/components/ThemeProvider";

export default function DashboardExample() {
  return (
    <ThemeProvider>
      <Dashboard />
    </ThemeProvider>
  );
}
