import { KYCUpload } from '../KYCUpload';

export default function KYCUploadExample() {
  const handleDocumentUpload = (documentType: string, file: File) => {
    console.log('Document uploaded:', { documentType, fileName: file.name });
  };

  const handleSubmitKYC = () => {
    console.log('KYC submitted for verification');
  };

  return (
    <div className="p-8 bg-background">
      <div className="max-w-4xl mx-auto">
        <KYCUpload 
          onDocumentUpload={handleDocumentUpload}
          onSubmitKYC={handleSubmitKYC}
        />
      </div>
    </div>
  );
}