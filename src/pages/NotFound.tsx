import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { CalendarX2 } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-primary px-5">
      <div className="text-center max-w-md">
        <CalendarX2 className="w-20 h-20 text-secondary mx-auto mb-6" strokeWidth={1.5} />
        <h1 className="mb-2 text-5xl font-heading font-extrabold text-foreground">404</h1>
        <h2 className="mb-3 text-xl font-heading font-bold text-foreground">No Events Found</h2>
        <p className="mb-8 text-muted-foreground text-sm leading-relaxed">
          The page you're looking for doesn't exist or may have been moved. Try searching for events or browsing our categories.
        </p>
        <Link
          to="/"
          className="inline-flex items-center h-12 px-8 bg-secondary text-primary rounded-xl font-heading font-bold text-sm hover:brightness-95 transition-all"
        >
          Browse All Events
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
