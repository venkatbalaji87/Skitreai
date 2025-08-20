import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Link } from "wouter";
import { CheckCircle, Clock, AlertCircle, RefreshCw, Home, FileText } from "lucide-react";
import type { Interview } from "@shared/schema";

export default function Results() {
  const params = useParams();
  const interviewId = params.id;

  const { data: interview, isLoading, error, refetch } = useQuery<Interview>({
    queryKey: [`/api/interviews/${interviewId}`],
    refetchInterval: (data) => {
      // Keep polling if status is not completed or error
      return data?.status === 'completed' || data?.status === 'error' ? false : 2000;
    },
    enabled: !!interviewId,
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card>
          <CardContent className="pt-6 text-center">
            <RefreshCw className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
            <p>Loading interview results...</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card>
          <CardContent className="pt-6 text-center">
            <AlertCircle className="h-8 w-8 mx-auto mb-4 text-red-600" />
            <h3 className="text-lg font-semibold mb-2">Error Loading Results</h3>
            <p className="text-muted-foreground mb-4">
              Failed to load interview results. Please try again.
            </p>
            <div className="flex gap-4 justify-center">
              <Button onClick={() => refetch()} variant="outline" data-testid="button-retry">
                <RefreshCw className="h-4 w-4 mr-2" />
                Retry
              </Button>
              <Link href="/">
                <Button data-testid="button-home">
                  <Home className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!interview) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <Card>
          <CardContent className="pt-6 text-center">
            <AlertCircle className="h-8 w-8 mx-auto mb-4 text-orange-600" />
            <h3 className="text-lg font-semibold mb-2">Interview Not Found</h3>
            <p className="text-muted-foreground mb-4">
              The interview you're looking for doesn't exist or has been removed.
            </p>
            <Link href="/">
              <Button data-testid="button-home">
                <Home className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'uploading':
        return {
          icon: Clock,
          color: 'text-blue-600',
          bgColor: 'bg-blue-50',
          title: 'Uploading',
          description: 'Your interview file is being uploaded...',
          progress: 25,
        };
      case 'processing':
        return {
          icon: RefreshCw,
          color: 'text-orange-600',
          bgColor: 'bg-orange-50',
          title: 'Processing',
          description: 'AI is transcribing and analyzing your interview...',
          progress: 75,
        };
      case 'completed':
        return {
          icon: CheckCircle,
          color: 'text-green-600',
          bgColor: 'bg-green-50',
          title: 'Analysis Complete',
          description: 'Your interview analysis is ready!',
          progress: 100,
        };
      case 'error':
        return {
          icon: AlertCircle,
          color: 'text-red-600',
          bgColor: 'bg-red-50',
          title: 'Processing Failed',
          description: 'There was an error processing your interview.',
          progress: 0,
        };
      default:
        return {
          icon: Clock,
          color: 'text-gray-600',
          bgColor: 'bg-gray-50',
          title: 'Unknown Status',
          description: 'Processing status unknown.',
          progress: 0,
        };
    }
  };

  const statusInfo = getStatusInfo(interview.status);
  const StatusIcon = statusInfo.icon;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Status Card */}
      <Card className="mb-8">
        <CardHeader>
          <div className="flex items-center gap-4">
            <div className={`p-3 rounded-full ${statusInfo.bgColor}`}>
              <StatusIcon className={`h-6 w-6 ${statusInfo.color} ${interview.status === 'processing' ? 'animate-spin' : ''}`} />
            </div>
            <div>
              <CardTitle className="text-xl">{statusInfo.title}</CardTitle>
              <CardDescription>{statusInfo.description}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>Progress</span>
                <span>{statusInfo.progress}%</span>
              </div>
              <Progress value={statusInfo.progress} className="h-2" />
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground">File:</span>
                <p className="font-medium truncate">{interview.originalName}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Role:</span>
                <p className="font-medium capitalize">{interview.userRole}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Type:</span>
                <p className="font-medium">{interview.interviewType || 'Not specified'}</p>
              </div>
              <div>
                <span className="text-muted-foreground">Duration:</span>
                <p className="font-medium">{interview.duration ? `${interview.duration} min` : 'Not specified'}</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Results Cards */}
      {interview.status === 'completed' && interview.analysis && (
        <div className="space-y-6">
          {/* Analysis Results */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-600" />
                <CardTitle>
                  {interview.userRole === 'interviewee' ? 'Your Interview Feedback' : 'Candidate Assessment'}
                </CardTitle>
              </div>
              <CardDescription>
                {interview.userRole === 'interviewee' 
                  ? 'Detailed feedback to help improve your interview performance'
                  : 'Comprehensive candidate evaluation and hiring recommendation'
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="prose max-w-none">
                <div className="whitespace-pre-wrap text-sm leading-relaxed">
                  {interview.analysis}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Transcription */}
          {interview.transcription && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Interview Transcription</CardTitle>
                <CardDescription>
                  Full transcript of your interview recording
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-50 rounded-lg p-4 max-h-96 overflow-y-auto">
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">
                    {interview.transcription}
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* Error State */}
      {interview.status === 'error' && (
        <Card>
          <CardContent className="pt-6 text-center">
            <AlertCircle className="h-12 w-12 mx-auto mb-4 text-red-600" />
            <h3 className="text-lg font-semibold mb-2">Processing Failed</h3>
            <p className="text-muted-foreground mb-4">
              {interview.analysis || 'There was an error processing your interview. Please try uploading again.'}
            </p>
            <div className="flex gap-4 justify-center">
              <Link href={`/upload/${interview.userRole}`}>
                <Button data-testid="button-retry-upload">
                  Upload Another Interview
                </Button>
              </Link>
              <Link href="/">
                <Button variant="outline" data-testid="button-home">
                  <Home className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Action Buttons for Completed Status */}
      {interview.status === 'completed' && (
        <div className="flex gap-4 justify-center mt-8">
          <Link href={`/upload/${interview.userRole}`}>
            <Button variant="outline" data-testid="button-new-analysis">
              Analyze Another Interview
            </Button>
          </Link>
          <Link href="/">
            <Button data-testid="button-home">
              <Home className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
}