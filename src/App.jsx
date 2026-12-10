import Nav from "@/layout/Nav";
import AppRoutes from "@/routes/AppRoutes";
import { ReactLenis } from "lenis/react";

const App = () => {
  return (
    <ReactLenis root>
      <main>
        <Nav />
        <AppRoutes />
      </main>
    </ReactLenis>
  );
};

export default App;
