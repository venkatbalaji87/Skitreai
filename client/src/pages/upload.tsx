import { useParams, useLocation } from "wouter";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import { Upload, FileAudio } from "lucide-react";
import { useMutation } from "@tanstack/react-query";

export default function UploadPage() {
  const params = useParams();
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const role = params.role as 'interviewee' | 'recruiter';
  
  const [file, setFile] = useState<File | null>(null);
  const [formData, setFormData] = useState({
    interviewType: '',
    duration: '',
    additionalContext: '',
  });

  const uploadMutation = useMutation({
    mutationFn: async (uploadData: FormData) => {
      const response = await fetch('/api/interviews/upload', {
        method: 'POST',
        body: uploadData,
      });
      
      if (!response.ok) {
        throw new Error('Upload failed');
      }
      
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Upload successful!",
        description: "Your interview is being processed. You'll be redirected to the results page.",
      });
      setLocation(`/results/${data.interviewId}`);
    },
    onError: (error) => {
      toast({
        title: "Upload failed",
        description: error.message || "Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      // Check file size (500MB limit)
      if (selectedFile.size > 500 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please select a file under 500MB.",
          variant: "destructive",
        });
        return;
      }
      
      // Check file type
      const allowedTypes = ['audio/webm', 'audio/m4a', 'video/webm', 'audio/wav', 'audio/mp3'];
      if (!allowedTypes.includes(selectedFile.type)) {
        toast({
          title: "Invalid file type",
          description: "Please select a WebM, M4A, WAV, or MP3 file.",
          variant: "destructive",
        });
        return;
      }
      
      setFile(selectedFile);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!file) {
      toast({
        title: "No file selected",
        description: "Please select an interview recording to upload.",
        variant: "destructive",
      });
      return;
    }

    const uploadFormData = new FormData();
    uploadFormData.append('file', file);
    uploadFormData.append('userRole', role);
    
    if (formData.interviewType) {
      uploadFormData.append('interviewType', formData.interviewType);
    }
    if (formData.duration) {
      uploadFormData.append('duration', formData.duration);
    }
    if (formData.additionalContext) {
      uploadFormData.append('additionalContext', formData.additionalContext);
    }

    uploadMutation.mutate(uploadFormData);
  };

  const roleTitle = role === 'interviewee' ? 'Upload Your Interview Recording' : 'Upload Candidate Interview';
  const roleDescription = role === 'interviewee' 
    ? 'Upload your interview recording to receive personalized feedback and improvement suggestions.'
    : 'Upload the candidate interview recording to receive comprehensive assessment and hiring insights.';

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">{roleTitle}</CardTitle>
          <CardDescription className="text-base">
            {roleDescription}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* File Upload */}
            <div className="space-y-2">
              <Label htmlFor="file">Interview Recording *</Label>
              <div className="border-2 border-dashed border-gray-200 rounded-lg p-6 text-center">
                {file ? (
                  <div className="flex items-center justify-center gap-2 text-green-600">
                    <FileAudio className="h-5 w-5" />
                    <span>{file.name}</span>
                  </div>
                ) : (
                  <div>
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-2">
                      Click to select or drag and drop your file
                    </p>
                    <p className="text-xs text-gray-500">
                      WebM, M4A, WAV, MP3 files up to 500MB
                    </p>
                  </div>
                )}
                <Input
                  id="file"
                  type="file"
                  accept=".webm,.m4a,.wav,.mp3,audio/*,video/webm"
                  onChange={handleFileChange}
                  className="mt-2"
                  data-testid="input-file"
                />
              </div>
            </div>

            {/* Interview Type */}
            <div className="space-y-2">
              <Label htmlFor="interviewType">Interview Type (Optional)</Label>
              <Select onValueChange={(value) => setFormData({...formData, interviewType: value})} value={formData.interviewType}>
                <SelectTrigger data-testid="select-interview-type" className="bg-white">
                  <SelectValue placeholder="Select interview type" />
                </SelectTrigger>
                <SelectContent className="bg-white border shadow-lg z-50">
                  <SelectItem value="technical">Technical Interview</SelectItem>
                  <SelectItem value="behavioral">Behavioral Interview</SelectItem>
                  <SelectItem value="phone-screen">Phone Screen</SelectItem>
                  <SelectItem value="final-round">Final Round</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Duration */}
            <div className="space-y-2">
              <Label htmlFor="duration">Duration (Optional)</Label>
              <Input
                id="duration"
                type="number"
                placeholder="Interview duration in minutes"
                value={formData.duration}
                onChange={(e) => setFormData({...formData, duration: e.target.value})}
                data-testid="input-duration"
              />
            </div>

            {/* Additional Context */}
            <div className="space-y-2">
              <Label htmlFor="context">Additional Context (Optional)</Label>
              <Textarea
                id="context"
                placeholder={role === 'interviewee' 
                  ? "Any additional context about the interview, role, or specific areas you'd like feedback on..."
                  : "Job role, specific requirements, or particular aspects to evaluate in this candidate..."}
                value={formData.additionalContext}
                onChange={(e) => setFormData({...formData, additionalContext: e.target.value})}
                rows={4}
                data-testid="textarea-context"
              />
            </div>

            {/* Submit Button */}
            <Button 
              type="submit" 
              className="w-full" 
              disabled={!file || uploadMutation.isPending}
              data-testid="button-submit"
            >
              {uploadMutation.isPending ? 'Uploading...' : 'Upload and Analyze'}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}