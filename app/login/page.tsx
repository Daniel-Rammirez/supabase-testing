import { AuthButtonServer } from "../components/auth-button-server";

export default function Login() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center p-24">
      <h1>Login to CLoneX</h1>
      <AuthButtonServer />
    </main>
  );
}
