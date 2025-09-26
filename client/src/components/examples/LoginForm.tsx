import { LoginForm } from '../LoginForm';

export default function LoginFormExample() {
  const handleLogin = (credentials: { username: string; password: string; role: string }) => {
    console.log('Login successful:', credentials);
  };

  return (
    <div className="p-8 flex items-center justify-center min-h-screen bg-background">
      <LoginForm onLogin={handleLogin} />
    </div>
  );
}