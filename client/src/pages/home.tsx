import RoleSelection from "@/components/role-selection";
import { Mic } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              AI-Powered Interview
              <span className="text-primary block">Analysis & Feedback</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Upload your interview recordings and get instant, actionable feedback for both interviewees and recruiters. 
              Improve your interview process with cutting-edge AI analysis.
            </p>
          </div>
        </div>
      </section>

      {/* Role Selection */}
      <RoleSelection />

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Powerful Features for Better Interviews</h2>
            <p className="text-lg text-gray-600">Everything you need to improve your interview process</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Mic className="text-primary text-xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">AI-Powered Analysis</h3>
              <p className="text-gray-600">Advanced natural language processing to understand interview context and provide meaningful insights.</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <div className="text-accent text-xl">📊</div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-time Processing</h3>
              <p className="text-gray-600">Upload your interview recording and get instant analysis with detailed feedback in minutes.</p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <div className="text-purple-600 text-xl">🔒</div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure Processing</h3>
              <p className="text-gray-600">Your interview data is processed securely and files are automatically cleaned up after analysis.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4">
              <Mic className="text-primary text-2xl mr-3" />
              <span className="text-2xl font-bold text-gray-900">InterviewAI</span>
            </div>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              AI-powered interview analysis and feedback to improve your interview process.
            </p>
            <div className="border-t border-gray-200 pt-8 text-gray-600">
              <p>&copy; 2025 InterviewAI. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
