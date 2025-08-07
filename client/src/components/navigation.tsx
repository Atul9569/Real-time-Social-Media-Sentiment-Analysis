import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useTheme } from "./theme-provider";
import { Home, BarChart3, Info, Moon, Sun, TrendingUp } from "lucide-react";

export default function Navigation() {
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();

  const isActive = (path: string) => {
    if (path === "/" && location === "/") return true;
    if (path !== "/" && location.startsWith(path)) return true;
    return false;
  };

  return (
    <nav className="bg-white dark:bg-slate-800 shadow-sm border-b border-gray-200 dark:border-slate-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <TrendingUp className="text-white h-4 w-4" />
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-white">
                SentimentScope
              </span>
            </Link>
            
            <div className="hidden md:flex space-x-6">
              <Link href="/">
                <Button
                  variant="ghost"
                  className={`flex items-center space-x-2 ${
                    isActive("/")
                      ? "text-primary border-b-2 border-primary rounded-none"
                      : "text-gray-600 dark:text-gray-300 hover:text-primary"
                  }`}
                  data-testid="nav-home"
                >
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </Button>
              </Link>
              
              <Link href="/dashboard">
                <Button
                  variant="ghost"
                  className={`flex items-center space-x-2 ${
                    isActive("/dashboard")
                      ? "text-primary border-b-2 border-primary rounded-none"
                      : "text-gray-600 dark:text-gray-300 hover:text-primary"
                  }`}
                  data-testid="nav-dashboard"
                >
                  <BarChart3 className="h-4 w-4" />
                  <span>Dashboard</span>
                </Button>
              </Link>
              
              <Link href="/about">
                <Button
                  variant="ghost"
                  className={`flex items-center space-x-2 ${
                    isActive("/about")
                      ? "text-primary border-b-2 border-primary rounded-none"
                      : "text-gray-600 dark:text-gray-300 hover:text-primary"
                  }`}
                  data-testid="nav-about"
                >
                  <Info className="h-4 w-4" />
                  <span>About</span>
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="icon"
              onClick={toggleTheme}
              className="bg-gray-100 dark:bg-slate-700 hover:bg-gray-200 dark:hover:bg-slate-600"
              data-testid="theme-toggle"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4 text-yellow-400" />
              ) : (
                <Moon className="h-4 w-4 text-gray-600" />
              )}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
