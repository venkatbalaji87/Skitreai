import { useParams } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { type Interview } from "@shared/schema";
import ProcessingStatus from "@/components/processing-status";
import IntervieweeResults from "@/components/interviewee-results";
import RecruiterResults from "@/components/recruiter-results";
import { Skeleton } from "@/components/ui/skeleton";

export default function Results() {
  const params = useParams();
  const interviewId = params.id;

  const { data: interview, isLoading, error } = useQuery<Interview>({
    queryKey: ['/api/interviews', interviewId],
    refetchInterval: (query) => {
      // Refetch every 2 seconds if still processing
      if (query.state.data?.status && ['uploaded', 'transcribing', 'analyzing'].includes(query.state.data.status)) {
        return 2000;
      }
      return false;
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
            <div className="text-center space-y-4">
              <Skeleton className="h-16 w-16 rounded-full mx-auto" />
              <Skeleton className="h-8 w-64 mx-auto" />
              <Skeleton className="h-4 w-48 mx-auto" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
              </div>
              <Skeleton className="h-2 w-full" />
              <Skeleton className="h-4 w-24 mx-auto" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !interview) {
    return (
      <div className="min-h-screen py-16 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Interview Not Found</h1>
          <p className="text-gray-600">
            {error ? "Failed to load interview data." : "The interview you're looking for doesn't exist."}
          </p>
        </div>
      </div>
    );
  }

  // Show processing status if not completed
  if (interview.status !== 'completed') {
    return <ProcessingStatus interview={interview} />;
  }

  // Show results based on user role
  if (interview.userRole === 'interviewee') {
    return <IntervieweeResults interview={interview} />;
  } else {
    return <RecruiterResults interview={interview} />;
  }
}
