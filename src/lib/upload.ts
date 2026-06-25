import { BaseResponse } from "@/types/generic";

export type DocumentUploadData = {
  id: number;
  documentKey: string;
  documentName: string;
  documentSize: number;
  documentPath: string;
};

export type DocumentUploadResponse = BaseResponse<DocumentUploadData>;

export const uploadFile = async (
  file: File,
  uploadUrl: string,
): Promise<DocumentUploadResponse> => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(uploadUrl, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Failed to upload file");
  }

  return (await response.json()) as DocumentUploadResponse;
};
