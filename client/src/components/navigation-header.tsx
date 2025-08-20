import { Link } from "wouter";
import { Mic, Home } from "lucide-react";

export default function NavigationHeader() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
            <div className="p-2 bg-blue-600 rounded-lg">
              <Mic className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-gray-900">InterviewAI</span>
          </Link>
          
          <nav className="flex items-center gap-6">
            <Link 
              href="/" 
              className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
              data-testid="link-home"
            >
              <Home className="h-4 w-4" />
              <span>Home</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}