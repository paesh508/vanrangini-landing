import { AuthProvider } from "./contexts/AuthContext";
import VanranginiLanding from "./components/VanranginiLanding";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <AuthProvider>
      <VanranginiLanding />
      <Toaster />
    </AuthProvider>
  );
}

export default App;