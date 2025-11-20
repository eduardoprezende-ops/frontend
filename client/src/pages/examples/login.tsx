import Login from "../login";
import { ThemeProvider } from "@/components/ThemeProvider";

export default function LoginExample() {
  return (
    <ThemeProvider>
      <Login />
    </ThemeProvider>
  );
}
