import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Shield, User, Users, Crown, UserPlus } from "lucide-react";
import { RegistrationForm } from "./RegistrationForm";

interface LoginFormProps {
  onLogin?: (credentials: { username: string; password: string; role: string }) => void;
  onRegister?: (userData: any) => void;
}

export function LoginForm({ onLogin, onRegister }: LoginFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("customer");
  const [isRegistering, setIsRegistering] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login attempt:', { username, role: selectedRole });
    onLogin?.({ username, password, role: selectedRole });
  };

  const handleRegister = async (userData: any) => {
    if (onRegister) {
      await onRegister(userData);
      setIsRegistering(false);
    }
  };

  const handleSwitchToLogin = () => {
    setIsRegistering(false);
  };

  const handleSwitchToRegister = () => {
    setIsRegistering(true);
  };

  if (isRegistering) {
    return (
      <RegistrationForm 
        onRegister={handleRegister}
        onSwitchToLogin={handleSwitchToLogin}
      />
    );
  }

  const roles = [
    { id: "customer", label: "Customer", icon: User, color: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200" },
    { id: "staff", label: "Staff", icon: Users, color: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200" },
    { id: "admin", label: "Admin", icon: Crown, color: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200" }
  ];

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
          <Shield className="w-6 h-6 text-primary" />
        </div>
        <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
        <CardDescription>Sign in to your GoldFinance account</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                data-testid="input-username"
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                data-testid="input-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Separator />

            <div className="space-y-3">
              <Label className="text-sm font-medium">Select Role</Label>
              <div className="grid grid-cols-1 gap-2">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    type="button"
                    data-testid={`button-role-${role.id}`}
                    onClick={() => setSelectedRole(role.id)}
                    className={`flex items-center gap-3 p-3 rounded-md border-2 transition-all hover-elevate ${
                      selectedRole === role.id
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <role.icon className="w-4 h-4" />
                    <span className="font-medium">{role.label}</span>
                    <Badge className={`ml-auto text-xs ${role.color}`}>
                      {role.label}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <Button 
            type="submit" 
            data-testid="button-login"
            className="w-full"
            size="lg"
          >
            Sign In
          </Button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Button
              variant="ghost"
              className="p-0 h-auto font-semibold text-primary hover:bg-transparent hover:text-primary/80"
              onClick={handleSwitchToRegister}
              data-testid="button-switch-to-register"
            >
              Register here
            </Button>
          </p>
        </div>
      </CardContent>
    </Card>
  );
}