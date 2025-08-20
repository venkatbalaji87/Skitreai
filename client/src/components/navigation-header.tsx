import { Mic } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NavigationHeader() {
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <Mic className="text-primary text-2xl mr-3" />
              <span className="text-2xl font-bold text-gray-900">InterviewAI</span>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" className="text-gray-500 hover:text-gray-700">
              Documentation
            </Button>
            <Button variant="ghost" className="text-gray-500 hover:text-gray-700">
              Support
            </Button>
            <Button className="bg-primary text-white hover:bg-blue-700">
              Sign In
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
