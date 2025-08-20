import { Cog, CheckCircle, Clock } from "lucide-react";
import { type Interview } from "@shared/schema";
import { Progress } from "@/components/ui/progress";

interface ProcessingStatusProps {
  interview: Interview;
}

export default function ProcessingStatus({ interview }: ProcessingStatusProps) {
  const getProgress = (status: string) => {
    switch (status) {
      case 'uploaded': return 25;
      case 'transcribing': return 50;
      case 'analyzing': return 75;
      case 'completed': return 100;
      case 'failed': return 0;
      default: return 0;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'uploaded': return 'Upload Complete';
      case 'transcribing': return 'Transcribing Audio';
      case 'analyzing': return 'Analyzing Content';
      case 'completed': return 'Analysis Complete';
      case 'failed': return 'Processing Failed';
      default: return 'Processing';
    }
  };

  const progress = getProgress(interview.status);

  if (interview.status === 'failed') {
    return (
      <section className="py-16 bg-gray-50">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-exclamation-triangle text-red-500 text-2xl"></i>
              </div>
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Processing Failed</h3>
              <p className="text-gray-600 mb-8">
                There was an error processing your interview. Please try uploading again.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Cog className="text-primary text-2xl animate-spin" />
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-4">Processing Your Interview</h3>
            <p className="text-gray-600 mb-8">
              Our AI is analyzing your interview recording. This typically takes 2-5 minutes.
            </p>
            
            {/* Progress Steps */}
            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center">
                  <CheckCircle className="text-accent mr-2 h-4 w-4" />
                  Upload Complete
                </span>
                <span className="text-accent">✓</span>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center">
                  {interview.status === 'transcribing' ? (
                    <Cog className="text-primary mr-2 h-4 w-4 animate-spin" />
                  ) : interview.status === 'analyzing' || interview.status === 'completed' ? (
                    <CheckCircle className="text-accent mr-2 h-4 w-4" />
                  ) : (
                    <Clock className="text-gray-400 mr-2 h-4 w-4" />
                  )}
                  Transcribing Audio
                </span>
                <span className={
                  interview.status === 'transcribing' ? 'text-primary' :
                  interview.status === 'analyzing' || interview.status === 'completed' ? 'text-accent' :
                  'text-gray-400'
                }>
                  {interview.status === 'transcribing' ? 'Processing...' :
                   interview.status === 'analyzing' || interview.status === 'completed' ? '✓' : 'Waiting'}
                </span>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center">
                  {interview.status === 'analyzing' ? (
                    <Cog className="text-primary mr-2 h-4 w-4 animate-spin" />
                  ) : interview.status === 'completed' ? (
                    <CheckCircle className="text-accent mr-2 h-4 w-4" />
                  ) : (
                    <Clock className="text-gray-400 mr-2 h-4 w-4" />
                  )}
                  Analyzing Content
                </span>
                <span className={
                  interview.status === 'analyzing' ? 'text-primary' :
                  interview.status === 'completed' ? 'text-accent' :
                  'text-gray-400'
                }>
                  {interview.status === 'analyzing' ? 'Processing...' :
                   interview.status === 'completed' ? '✓' : 'Waiting'}
                </span>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center">
                  {interview.status === 'completed' ? (
                    <CheckCircle className="text-accent mr-2 h-4 w-4" />
                  ) : (
                    <Clock className="text-gray-400 mr-2 h-4 w-4" />
                  )}
                  Generating Insights
                </span>
                <span className={interview.status === 'completed' ? 'text-accent' : 'text-gray-400'}>
                  {interview.status === 'completed' ? '✓' : 'Waiting'}
                </span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-8">
              <Progress value={progress} className="h-2" />
              <p className="text-sm text-gray-500 mt-2">{progress}% Complete</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
