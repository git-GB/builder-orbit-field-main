import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "@/components/Header";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="pt-24 container min-h-[60vh] grid place-items-center text-center">
        <div>
          <h1 className="font-display text-6xl font-extrabold text-primary">
            404
          </h1>
          <p className="mt-4 text-foreground/80">Oops! Page not found</p>
          <a href="/" className="mt-6 inline-flex btn-gold">
            Return Home
          </a>
        </div>
      </section>
    </div>
  );
};

export default NotFound;
