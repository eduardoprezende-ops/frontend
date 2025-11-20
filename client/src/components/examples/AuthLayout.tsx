import AuthLayout from "../AuthLayout";
import { Button } from "@/components/ui/button";

export default function AuthLayoutExample() {
  return (
    <AuthLayout
      title="Bem-vindo de Volta"
      subtitle="Entre para gerir os seus eventos"
    >
      <div className="space-y-4 p-6 border rounded-lg">
        <p className="text-sm text-muted-foreground">
          Form content goes here (LoginForm or RegisterForm)
        </p>
        <Button className="w-full">Example Button</Button>
      </div>
    </AuthLayout>
  );
}
