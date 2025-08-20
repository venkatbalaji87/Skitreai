import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mic, Users, Brain, FileAudio } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center max-w-4xl mx-auto mb-12">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
          AI-Powered Interview Analysis
        </h1>
        <p className="text-xl text-muted-foreground mb-8">
          Upload your interview recordings and receive personalized feedback powered by advanced AI. 
          Perfect for interviewees looking to improve and recruiters seeking deeper insights.
        </p>
      </div>

      {/* Role Selection Cards */}
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-16">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
          <Link href="/upload/interviewee">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 p-3 bg-blue-50 rounded-full w-fit group-hover:bg-blue-100 transition-colors">
                <Mic className="h-8 w-8 text-blue-600" />
              </div>
              <CardTitle className="text-2xl">I'm an Interviewee</CardTitle>
              <CardDescription className="text-base">
                Get personalized feedback on your interview performance
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  Communication skills analysis
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  Content quality assessment
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  Actionable improvement recommendations
                </li>
              </ul>
              <Button className="w-full" data-testid="button-interviewee">
                Start Interview Analysis
              </Button>
            </CardContent>
          </Link>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer group">
          <Link href="/upload/recruiter">
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 p-3 bg-green-50 rounded-full w-fit group-hover:bg-green-100 transition-colors">
                <Users className="h-8 w-8 text-green-600" />
              </div>
              <CardTitle className="text-2xl">I'm a Recruiter</CardTitle>
              <CardDescription className="text-base">
                Get comprehensive candidate assessment and insights
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span>
                  Candidate evaluation report
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span>
                  Skills and cultural fit analysis
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-600 rounded-full"></span>
                  Hiring recommendation insights
                </li>
              </ul>
              <Button className="w-full" data-testid="button-recruiter">
                Analyze Candidate
              </Button>
            </CardContent>
          </Link>
        </Card>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="mx-auto mb-4 p-3 bg-purple-50 rounded-full w-fit">
              <FileAudio className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Upload Your Interview</h3>
            <p className="text-muted-foreground">
              Support for WebM, M4A, WAV, and MP3 files up to 500MB. 
              Your recordings are processed securely.
            </p>
          </div>
          
          <div className="text-center">
            <div className="mx-auto mb-4 p-3 bg-orange-50 rounded-full w-fit">
              <Brain className="h-8 w-8 text-orange-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">AI Analysis</h3>
            <p className="text-muted-foreground">
              Advanced AI transcribes your interview and analyzes communication patterns, 
              content quality, and performance.
            </p>
          </div>
          
          <div className="text-center">
            <div className="mx-auto mb-4 p-3 bg-teal-50 rounded-full w-fit">
              <Mic className="h-8 w-8 text-teal-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Get Insights</h3>
            <p className="text-muted-foreground">
              Receive detailed feedback with specific recommendations 
              tailored to your role and goals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}