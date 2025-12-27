// import { useLocation } from "react-router-dom";
// import { useEffect } from "react";

// const NotFound = () => {
//   const location = useLocation();

//   useEffect(() => {
//     console.error("404 Error: User attempted to access non-existent route:", location.pathname);
//   }, [location.pathname]);

//   return (
//     <div className="flex min-h-screen items-center justify-center bg-muted">
//       <div className="text-center">
//         <h1 className="mb-4 text-4xl font-bold">404</h1>
//         <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
//         <a href="/" className="text-primary underline hover:text-primary/90">
//           Return to Home
//         </a>
//       </div>
//     </div>
//   );
// };

// export default NotFound;



import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-muted via-background to-muted px-4">
      <div className="max-w-md text-center">
        {/* 404 Number */}
        <h1 className="text-7xl font-extrabold text-primary mb-4">404</h1>

        {/* Message */}
        <h2 className="text-2xl font-semibold mb-2">
          Page not found
        </h2>

        <p className="text-muted-foreground mb-6">
          The page you’re looking for doesn’t exist or may have been moved.
        </p>

        {/* Actions */}
        <div className="flex items-center justify-center gap-4">
          <Link
            to="/"
            className="rounded-md bg-primary px-6 py-2 text-white font-medium hover:bg-primary/90 transition"
          >
            Go to Home
          </Link>

          <button
            onClick={() => window.history.back()}
            className="rounded-md border px-6 py-2 font-medium text-foreground hover:bg-muted transition"
          >
            Go Back
          </button>
        </div>

        {/* Footer hint */}
        <p className="mt-6 text-sm text-muted-foreground">
          Error code: <span className="font-mono">404</span>
        </p>
      </div>
    </div>
  );
};

export default NotFound;

