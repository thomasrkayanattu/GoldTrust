import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { StatusBadge } from "./StatusBadge";
import { Badge } from "@/components/ui/badge";
import { Upload, FileText, CheckCircle, AlertCircle, Shield } from "lucide-react";

interface KYCDocument {
  id: string;
  name: string;
  type: "pan" | "aadhaar" | "photo" | "income";
  file?: File;
  status: "pending" | "verified" | "rejected";
  rejectionReason?: string;
}

interface KYCUploadProps {
  documents?: KYCDocument[];
  onDocumentUpload?: (documentType: string, file: File) => void;
  onSubmitKYC?: () => void;
}

export function KYCUpload({ documents = [], onDocumentUpload, onSubmitKYC }: KYCUploadProps) {
  const [uploadingDoc, setUploadingDoc] = useState<string | null>(null);

  const defaultDocuments: KYCDocument[] = [
    { id: "pan", name: "PAN Card", type: "pan", status: "pending" },
    { id: "aadhaar", name: "Aadhaar Card", type: "aadhaar", status: "pending" },
    { id: "photo", name: "Profile Photo", type: "photo", status: "pending" },
    { id: "income", name: "Income Proof", type: "income", status: "pending" }
  ];

  const displayDocuments = documents.length > 0 ? documents : defaultDocuments;

  const handleFileUpload = (documentType: string, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setUploadingDoc(documentType);
      console.log('Uploading document:', { documentType, file: file.name });
      
      // Simulate upload progress
      setTimeout(() => {
        onDocumentUpload?.(documentType, file);
        setUploadingDoc(null);
      }, 2000);
    }
  };

  const getDocumentIcon = (type: string) => {
    switch (type) {
      case "pan":
      case "aadhaar":
        return FileText;
      case "photo":
        return Upload;
      case "income":
        return FileText;
      default:
        return FileText;
    }
  };

  const completedDocs = displayDocuments.filter(doc => doc.status === "verified").length;
  const totalDocs = displayDocuments.length;
  const progress = (completedDocs / totalDocs) * 100;
  const canSubmit = completedDocs === totalDocs;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-primary" />
            KYC Document Upload
          </CardTitle>
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Verification Progress</span>
              <span>{completedDocs} of {totalDocs} documents verified</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayDocuments.map((document) => {
              const Icon = getDocumentIcon(document.type);
              const isUploading = uploadingDoc === document.id;
              
              return (
                <Card key={document.id} className="p-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <Icon className="w-5 h-5 text-primary" />
                      <div>
                        <h4 className="font-semibold">{document.name}</h4>
                        <p className="text-sm text-muted-foreground">Required document</p>
                      </div>
                    </div>
                    <StatusBadge status={document.status} size="sm" />
                  </div>

                  {document.status === "rejected" && document.rejectionReason && (
                    <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 rounded-md border border-red-200 dark:border-red-800">
                      <div className="flex items-center gap-2">
                        <AlertCircle className="w-4 h-4 text-red-600" />
                        <p className="text-sm text-red-800 dark:text-red-200">
                          {document.rejectionReason}
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="space-y-4">
                    {document.file && (
                      <div className="flex items-center gap-2 p-2 bg-muted rounded-md">
                        <FileText className="w-4 h-4" />
                        <span className="text-sm font-mono">{document.file.name}</span>
                        <Badge variant="outline" className="ml-auto">
                          {(document.file.size / 1024).toFixed(1)}KB
                        </Badge>
                      </div>
                    )}

                    {document.status === "verified" ? (
                      <div className="flex items-center gap-2 text-green-600">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">Document verified</span>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Label htmlFor={`file-${document.id}`} className="text-sm">
                          Upload {document.name}
                        </Label>
                        <Input
                          id={`file-${document.id}`}
                          data-testid={`input-file-${document.id}`}
                          type="file"
                          accept={document.type === "photo" ? "image/*" : ".pdf,.jpg,.jpeg,.png"}
                          onChange={(e) => handleFileUpload(document.id, e)}
                          disabled={isUploading}
                        />
                        {isUploading && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <div className="animate-spin w-4 h-4 border-2 border-primary border-t-transparent rounded-full" />
                            Uploading...
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </Card>
              );
            })}
          </div>

          <div className="flex flex-col items-center gap-4 pt-6 border-t">
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                {canSubmit ? "All documents uploaded successfully!" : `${totalDocs - completedDocs} documents remaining`}
              </p>
            </div>
            <Button
              onClick={onSubmitKYC}
              data-testid="button-submit-kyc"
              disabled={!canSubmit}
              className="w-full md:w-auto"
              size="lg"
            >
              Submit for Verification
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}