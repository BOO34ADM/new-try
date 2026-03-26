import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen bg-white pt-20 flex items-center justify-center">
      <div className="text-center space-y-8">
        <div>
          <h1 className="text-8xl font-black mb-4 tracking-tighter">404</h1>
          <p className="text-2xl font-bold mb-2">Page Not Found</p>
          <p className="text-gray-600">
            The page you're looking for doesn't exist or has been removed.
          </p>
        </div>

        <Link to="/" className="sa9r-button inline-block">
          Back to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
