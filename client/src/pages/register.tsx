import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import AuthLayout from "@/components/AuthLayout";
import RegisterForm from "@/components/RegisterForm";
import { useToast } from "@/hooks/use-toast";

export default function Register() {
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { register, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      setLocation("/");
    }
  }, [isAuthenticated, setLocation]);

  const handleRegister = async (data: { username: string; password: string }) => {
    setIsLoading(true);
    try {
      await register(data.username, data.password);
      toast({
        title: "Conta criada com sucesso!",
        description: "Bem-vindo à ConectaTech Summit!",
      });
      setLocation("/");
    } catch (error: any) {
      toast({
        title: "Erro ao criar conta",
        description: error.message || "Nome de utilizador já existe",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Criar Conta"
      subtitle="Registe-se para começar a participar em eventos"
    >
      <RegisterForm onSubmit={handleRegister} isLoading={isLoading} />
    </AuthLayout>
  );
}
