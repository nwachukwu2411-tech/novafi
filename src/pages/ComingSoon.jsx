import { ArrowLeft, Construction } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function ComingSoon() {
  const location = useLocation();

  // Get the page name from the URL (e.g., "/careers" -> "Careers")
  const pageName = location.pathname.replace("/", "").replace("-", " ");

  return (
    <div className="min-h-screen pt-20 flex items-center justify-center relative overflow-hidden bg-light dark:bg-dark text-slate-900 dark:text-white transition-colors duration-300">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-40 right-20 w-72 h-72 bg-primary/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-md px-6 text-center">
        <div className="w-20 h-20 bg-gray-100 dark:bg-slate-800 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl">
          <Construction size={40} className="text-primary" />
        </div>

        <h1 className="text-4xl font-bold mb-4 capitalize">
          {pageName || "Coming Soon"}
        </h1>

        <p className="text-slate-500 dark:text-slate-400 mb-8 text-lg">
          We are currently building this page. Check back soon for updates on
          our {pageName}.
        </p>

        <Link
          to="/"
          className="inline-flex items-center justify-center px-8 py-4 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/25"
        >
          <ArrowLeft size={20} className="mr-2" /> Back to Home
        </Link>
      </div>
    </div>
  );
}
