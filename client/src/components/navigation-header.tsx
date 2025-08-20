import { Mic } from "lucide-react";
import { useLocation } from "wouter";

export default function NavigationHeader() {
  const [, setLocation] = useLocation();

  const handleLogoClick = () => {
    setLocation('/');
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div 
              className="flex-shrink-0 flex items-center cursor-pointer hover:opacity-80 transition-opacity" 
              onClick={handleLogoClick}
            >
              <Mic className="text-primary text-2xl mr-3" />
              <span className="text-2xl font-bold text-gray-900">InterviewAI</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
