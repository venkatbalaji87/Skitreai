import { useLocation } from "wouter";
import { User, Bus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RoleSelection() {
  const [, setLocation] = useLocation();

  const handleRoleSelection = (role: string) => {
    setLocation(`/upload/${role}`);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Choose Your Role</h2>
          <p className="text-lg text-gray-600">Select your perspective to get tailored feedback and insights</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {/* Interviewee Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 hover:shadow-md transition-shadow cursor-pointer group">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-200 transition-colors">
                <User className="text-primary text-2xl" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">I'm an Interviewee</h3>
              <p className="text-gray-600 mb-6">
                Get personalized feedback on your interview performance, including what you did well 
                and actionable tips for improvement.
              </p>
              <ul className="text-sm text-gray-500 mb-6 space-y-2">
                <li className="flex items-center justify-start">
                  <Check className="text-accent mr-2 h-4 w-4" />
                  Communication effectiveness
                </li>
                <li className="flex items-center justify-start">
                  <Check className="text-accent mr-2 h-4 w-4" />
                  Answer structure & clarity
                </li>
                <li className="flex items-center justify-start">
                  <Check className="text-accent mr-2 h-4 w-4" />
                  Confidence indicators
                </li>
                <li className="flex items-center justify-start">
                  <Check className="text-accent mr-2 h-4 w-4" />
                  Actionable improvement tips
                </li>
              </ul>
              <Button 
                onClick={() => handleRoleSelection('interviewee')}
                className="w-full bg-primary text-white hover:bg-blue-700"
              >
                Continue as Interviewee
              </Button>
            </div>
          </div>

          {/* Recruiter Card */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 hover:shadow-md transition-shadow cursor-pointer group">
            <div className="text-center">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-emerald-200 transition-colors">
                <Bus className="text-accent text-2xl" />
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">I'm a Recruiter</h3>
              <p className="text-gray-600 mb-6">
                Discover missed opportunities and get suggestions for follow-up questions 
                to enhance your interviewing effectiveness.
              </p>
              <ul className="text-sm text-gray-500 mb-6 space-y-2">
                <li className="flex items-center justify-start">
                  <Check className="text-accent mr-2 h-4 w-4" />
                  Interview coverage analysis
                </li>
                <li className="flex items-center justify-start">
                  <Check className="text-accent mr-2 h-4 w-4" />
                  Suggested follow-up questions
                </li>
                <li className="flex items-center justify-start">
                  <Check className="text-accent mr-2 h-4 w-4" />
                  Candidate assessment insights
                </li>
                <li className="flex items-center justify-start">
                  <Check className="text-accent mr-2 h-4 w-4" />
                  Interview quality scoring
                </li>
              </ul>
              <Button 
                onClick={() => handleRoleSelection('recruiter')}
                className="w-full bg-accent text-white hover:bg-emerald-700"
              >
                Continue as Recruiter
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
