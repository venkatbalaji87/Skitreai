import { CheckCircle, AlertTriangle, HelpCircle, UserCheck, Download, Upload } from "lucide-react";
import { type Interview, type RecruiterAnalysis } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

interface RecruiterResultsProps {
  interview: Interview;
}

export default function RecruiterResults({ interview }: RecruiterResultsProps) {
  const [, setLocation] = useLocation();
  const analysis = interview.analysis as RecruiterAnalysis;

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

  const getAssessmentColor = (level: string) => {
    switch (level) {
      case 'strong': return 'text-accent';
      case 'moderate': return 'text-warning';
      case 'weak': return 'text-red-500';
      default: return 'text-gray-400';
    }
  };

  const getAssessmentText = (level: string) => {
    switch (level) {
      case 'strong': return 'Strong';
      case 'moderate': return 'Moderate';
      case 'weak': return 'Weak';
      default: return 'Unknown';
    }
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Interview Quality Analysis</h2>
          <p className="text-lg text-gray-600">Insights to enhance your interviewing effectiveness</p>
        </div>

        {/* Interview Quality Score */}
        <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl p-8 mb-8">
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl font-bold text-accent mb-2">{analysis.coverageScore}%</div>
              <p className="text-gray-600">Topic Coverage</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-2">{analysis.depthScore.toFixed(1)}/10</div>
              <p className="text-gray-600">Question Depth</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-warning mb-2">{analysis.followUpScore.toFixed(1)}/10</div>
              <p className="text-gray-600">Follow-up Quality</p>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Areas You Covered Well */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                <CheckCircle className="text-accent h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Areas You Covered Well</h3>
            </div>
            
            <div className="space-y-4">
              {analysis.coveredWell.map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <div>
                    <p className="font-medium text-gray-900">{item.title}</p>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
              {analysis.coveredWell.length === 0 && (
                <p className="text-gray-500 italic">No specific strengths identified in this analysis.</p>
              )}
            </div>
          </div>

          {/* Missed Opportunities */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center mr-3">
                <AlertTriangle className="text-red-500 h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Missed Opportunities</h3>
            </div>
            
            <div className="space-y-4">
              {analysis.missedOpportunities.map((item, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-2 h-2 bg-red-500 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <div>
                    <p className="font-medium text-gray-900">{item.title}</p>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
              {analysis.missedOpportunities.length === 0 && (
                <p className="text-gray-500 italic">No missed opportunities identified.</p>
              )}
            </div>
          </div>
        </div>

        {/* Suggested Follow-up Questions */}
        {analysis.suggestedQuestions.length > 0 && (
          <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center mb-6">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                <HelpCircle className="text-primary h-5 w-5" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900">Suggested Follow-up Questions</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              {analysis.suggestedQuestions.map((item, index) => (
                <div key={index} className="p-4 bg-blue-50 rounded-lg border-l-4 border-primary">
                  <p className="font-medium text-gray-900 mb-2">{item.category}</p>
                  <p className="text-sm text-gray-600 italic">"{item.question}"</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Candidate Assessment Summary */}
        <div className="mt-8 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
              <UserCheck className="text-purple-600 h-5 w-5" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900">Candidate Assessment Insights</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <div className={`text-2xl font-bold mb-2 ${getAssessmentColor(analysis.candidateAssessment.technicalSkills)}`}>
                {getAssessmentText(analysis.candidateAssessment.technicalSkills)}
              </div>
              <p className="text-sm text-gray-600">Technical Skills</p>
            </div>
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <div className={`text-2xl font-bold mb-2 ${getAssessmentColor(analysis.candidateAssessment.communication)}`}>
                {getAssessmentText(analysis.candidateAssessment.communication)}
              </div>
              <p className="text-sm text-gray-600">Communication</p>
            </div>
            <div className="text-center p-4 border border-gray-200 rounded-lg">
              <div className={`text-2xl font-bold mb-2 ${getAssessmentColor(analysis.candidateAssessment.culturalFit)}`}>
                {getAssessmentText(analysis.candidateAssessment.culturalFit)}
              </div>
              <p className="text-sm text-gray-600">Cultural Fit</p>
            </div>
          </div>
          
          <div className="p-4 bg-gray-50 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Overall Recommendation</h4>
            <p className="text-sm text-gray-600">
              {analysis.candidateAssessment.recommendation}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex justify-center space-x-4">
          <Button variant="outline" className="text-gray-700 hover:bg-gray-200">
            <Download className="mr-2 h-4 w-4" />
            Export Analysis
          </Button>
          <Button onClick={handleNewAnalysis} className="bg-accent text-white hover:bg-emerald-700">
            <Upload className="mr-2 h-4 w-4" />
            Analyze Another Interview
          </Button>
        </div>
      </div>
    </section>
  );
}
