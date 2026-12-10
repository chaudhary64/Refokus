import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

// Importing the Components for the Routes
import Home from "@/pages/home/Home";
import Work from "@/pages/work/Work";
import About from "@/pages/about/About";
import News from "@/pages/news/News";
import Careers from "@/pages/careers/Careers";

// Import Loader Component for wrapping the Routes Components and perfroming the Page Transition Animation
import Loader from "@/components/Loader";

const AppRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="sync">
      <Routes location={location} key={location.pathname}>
        {/* In Each Route Element Wrap the Element with our custom Loader Component as when route changes the whole component gets unmounted  */}
        <Route
          path="/"
          element={
            // Wrapping the Home Component with Loader Component
            <Loader>
              <Home />
            </Loader>
          }
        />
        <Route
          path="/work"
          element={
            // Wrapping the Work Component with Loader Component
            <Loader>
              <Work />
            </Loader>
          }
        />
        <Route
          path="/about"
          element={
            // Wrapping the About Component with Loader Component
            <Loader>
              <About />
            </Loader>
          }
        />
        <Route
          path="/news"
          element={
            // Wrapping the News Component with Loader Component
            <Loader>
              <News />
            </Loader>
          }
        />
        <Route
          path="/careers"
          element={
            // Wrapping the Careers Component with Loader Component
            <Loader>
              <Careers />
            </Loader>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

export default AppRoutes;
