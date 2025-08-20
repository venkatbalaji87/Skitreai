import { ThumbsUp, ArrowUp, Lightbulb, Download, Upload } from "lucide-react";
import { type Interview, type IntervieweeAnalysis } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

interface IntervieweeResultsProps {
  interview: Interview;
}

export default function IntervieweeResults({ interview }: IntervieweeResultsProps) {
  const [, setLocation] = useLocation();
  const analysis = interview.analysis as IntervieweeAnalysis;

  if (!analysis) {
    return (
      <div className="min-h-screen py-16 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Analysis Not Available</h1>
          <p className="text-gray-600">The analysis data is not available for this interview.</p>
        </div>
      </div>
    );
  }

  const handleNewAnalysis = () => {
    setLocation('/');
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Interview Analysis</h2>
          <p className="text-lg text-gray-600">Here's your personalized feedback and improvement recommendations</p>
        </div>

        {/* Overall Score */}
        <div className="bg-gradient-to-r from-blue-50 to-emerald-50 rounded-xl p-8 mb-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-24 h-24 bg-white rounded-full shadow-sm mb-4">
              <span className="text-3xl font-bold text-primary">{analysis.overallScore.toFixed(1)}</span>
              <span className="text-lg text-gray-500">/10</span>
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">Overall Performance</h3>
            <p className="text-gray-600">
              {analysis.overallScore >= 8 ? "Excellent interview performance!" :
               analysis.overallScore >= 6 ? "Strong interview with clear improvement opportunities" :
               analysis.overallScore >= 4 ? "Good foundation with areas to strengthen" :
               "Significant opportunities for improvement"}
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* What Went Well */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                <ThumbsUp className="text-accent h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">What Went Well</h3>
            </div>
            
            <div className="space-y-4">
              {analysis.strengths.map((strength, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <div>
                    <p className="font-medium text-gray-900">{strength.title}</p>
                    <p className="text-sm text-gray-600">{strength.description}</p>
                  </div>
                </div>
              ))}
              {analysis.strengths.length === 0 && (
                <p className="text-gray-500 italic">No specific strengths identified in this analysis.</p>
              )}
            </div>
          </div>

          {/* Areas for Improvement */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center mr-3">
                <ArrowUp className="text-warning h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Areas for Improvement</h3>
            </div>
            
            <div className="space-y-4">
              {analysis.improvements.map((improvement, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-warning rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <div>
                    <p className="font-medium text-gray-900">{improvement.title}</p>
                    <p className="text-sm text-gray-600">{improvement.description}</p>
                  </div>
                </div>
              ))}
              {analysis.improvements.length === 0 && (
                <p className="text-gray-500 italic">No specific areas for improvement identified.</p>
              )}
            </div>
          </div>
        </div>

        {/* Actionable Tips */}
        {analysis.actionableTips.length > 0 && (
          <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                <Lightbulb className="text-purple-600 h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Actionable Tips for Next Time</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {analysis.actionableTips.map((tip, index) => (
                <div key={index} className="flex items-start p-4 bg-gray-50 rounded-lg">
                  <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center mr-3 mt-1 flex-shrink-0">
                    <span className="text-white text-sm font-bold">{index + 1}</span>
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{tip.title}</p>
                    <p className="text-sm text-gray-600">{tip.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-8 flex justify-center space-x-4">
          <Button variant="outline" className="text-gray-700 hover:bg-gray-200">
            <Download className="mr-2 h-4 w-4" />
            Download Report
          </Button>
          <Button onClick={handleNewAnalysis} className="bg-primary text-white hover:bg-blue-700">
            <Upload className="mr-2 h-4 w-4" />
            Analyze Another Interview
          </Button>
        </div>
      </div>
    </section>
  );
}
