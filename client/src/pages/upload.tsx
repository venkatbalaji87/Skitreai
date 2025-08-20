import { useParams } from "wouter";
import FileUpload from "@/components/file-upload";

export default function Upload() {
  const params = useParams();
  const role = params.role as 'interviewee' | 'recruiter';

  if (!role || !['interviewee', 'recruiter'].includes(role)) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Invalid Role</h1>
          <p className="text-gray-600">Please select a valid role to continue.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <FileUpload userRole={role} />
    </div>
  );
}
