import { useState, useCallback } from "react";
import { useLocation } from "wouter";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { CloudUpload, X, FileAudio, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";

const uploadSchema = z.object({
  file: z.instanceof(File, { message: "Please select a file" })
    .refine((file) => file.size <= 500 * 1024 * 1024, "File size must be less than 500MB")
    .refine(
      (file) => ['audio/webm', 'audio/m4a', 'video/webm'].includes(file.type),
      "Only WebM and M4A files are supported"
    ),
  interviewType: z.string().optional(),
  duration: z.string().optional(),
  additionalContext: z.string().optional(),
});

type UploadFormData = z.infer<typeof uploadSchema>;

interface FileUploadProps {
  userRole: 'interviewee' | 'recruiter';
}

export default function FileUpload({ userRole }: FileUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const form = useForm<UploadFormData>({
    resolver: zodResolver(uploadSchema),
  });

  const uploadMutation = useMutation({
    mutationFn: async (data: UploadFormData) => {
      const formData = new FormData();
      formData.append('file', data.file);
      formData.append('userRole', userRole);
      if (data.interviewType) formData.append('interviewType', data.interviewType);
      if (data.duration) formData.append('duration', data.duration);
      if (data.additionalContext) formData.append('additionalContext', data.additionalContext);

      const response = await apiRequest('POST', '/api/interviews/upload', formData);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Upload successful!",
        description: "Your interview is being processed. You'll be redirected to view the results.",
      });
      setLocation(`/results/${data.interviewId}`);
    },
    onError: (error) => {
      toast({
        title: "Upload failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      const file = files[0];
      setSelectedFile(file);
      form.setValue('file', file, { shouldValidate: true });
    }
  }, [form]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      const file = files[0];
      setSelectedFile(file);
      form.setValue('file', file, { shouldValidate: true });
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    form.setValue('file', undefined as any, { shouldValidate: true });
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const onSubmit = (data: UploadFormData) => {
    console.log('Form data on submit:', data);
    console.log('Has file:', !!data.file);
    if (!data.file) {
      toast({
        title: "No file selected",
        description: "Please select a file to upload.",
        variant: "destructive",
      });
      return;
    }
    uploadMutation.mutate(data);
  };

  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Upload Your Interview Recording</h2>
          <p className="text-lg text-gray-600">
            Supports WebM and M4A formats up to 500MB • 
            <span className="capitalize"> {userRole}</span> Analysis
          </p>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            {/* Drag and Drop Zone */}
            <FormField
              control={form.control}
              name="file"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div>
                      <div
                        className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors cursor-pointer ${
                          dragActive
                            ? 'border-primary bg-blue-50'
                            : selectedFile
                            ? 'border-accent bg-green-50'
                            : 'border-gray-300 hover:border-primary hover:bg-blue-50'
                        }`}
                        onDragEnter={handleDrag}
                        onDragLeave={handleDrag}
                        onDragOver={handleDrag}
                        onDrop={handleDrop}
                        onClick={() => document.getElementById('file-input')?.click()}
                      >
                        <div className="space-y-4">
                          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
                            <CloudUpload className="text-gray-400 text-2xl" />
                          </div>
                          <div>
                            <p className="text-lg font-medium text-gray-900">
                              {selectedFile ? 'File selected!' : 'Drop your interview file here'}
                            </p>
                            <p className="text-gray-600">or click to browse</p>
                          </div>
                          <div className="flex justify-center">
                            <Button type="button" className="bg-primary text-white hover:bg-blue-700">
                              Choose File
                            </Button>
                          </div>
                        </div>
                      </div>
                      <Input
                        id="file-input"
                        type="file"
                        accept=".webm,.m4a"
                        onChange={(e) => {
                          handleFileSelect(e);
                          field.onChange(e.target.files?.[0]);
                        }}
                        className="hidden"
                        value={undefined}
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* File Info */}
            {selectedFile && (
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <FileAudio className="text-primary h-5 w-5" />
                    <div>
                      <p className="font-medium text-gray-900">{selectedFile.name}</p>
                      <p className="text-sm text-gray-500">{formatFileSize(selectedFile.size)}</p>
                    </div>
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={removeFile}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {/* Additional Form Fields */}
            <div className="grid md:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="interviewType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Interview Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select interview type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="technical">Technical Interview</SelectItem>
                        <SelectItem value="behavioral">Behavioral Interview</SelectItem>
                        <SelectItem value="phone-screen">Phone Screen</SelectItem>
                        <SelectItem value="final-round">Final Round</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="duration"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Interview Duration</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select duration" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="15-30">15-30 minutes</SelectItem>
                        <SelectItem value="30-45">30-45 minutes</SelectItem>
                        <SelectItem value="45-60">45-60 minutes</SelectItem>
                        <SelectItem value="60+">60+ minutes</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="additionalContext"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Additional Context (Optional)</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Provide any additional context about the interview that might help with analysis..."
                      rows={3}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-center">
              <Button
                type="submit"
                disabled={uploadMutation.isPending}
                className="bg-primary text-white px-8 py-3 hover:bg-blue-700"
              >
                {uploadMutation.isPending ? (
                  <>Processing...</>
                ) : (
                  <>
                    <Brain className="mr-2 h-4 w-4" />
                    Analyze Interview
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </section>
  );
}
