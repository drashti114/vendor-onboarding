import React, { forwardRef, useState } from 'react';
import styled from 'styled-components';
import { cn } from '../../lib/utils';
import { UploadCloud, CheckCircle } from 'lucide-react';

const DropZoneWrapper = styled.div<{ $hasError: boolean }>`
  width: 100%;
  border: 2px dashed ${props => props.$hasError ? '#ef4444' : '#cbd5e1'};
  border-radius: 0.5rem;
  background-color: ${props => props.$hasError ? '#fef2f2' : '#f8fafc'};
  padding: 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease-in-out;
  cursor: pointer;

  &:hover {
    border-color: #94a3b8;
    background-color: #f1f5f9;
  }
`;

interface FileUploadProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange'> {
  label: string;
  error?: string;
  value?: string | null;
  onChange?: (base64: string, file: File) => void;
}

export const FileUpload = forwardRef<HTMLInputElement, FileUploadProps>(
  ({ label, error, className = '', value, onChange, ...props }, ref) => {
    const [preview, setPreview] = useState<string | null>(value || null);
    
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          const result = reader.result as string;
          setPreview(result);
          if (onChange) onChange(result, file);
        };
        reader.readAsDataURL(file);
      }
    };

    return (
      <div className={cn("w-full flex flex-col gap-1.5 focus-within:z-10 relative", className)}>
        <label className={error ? "text-red-500" : "text-slate-700 font-medium"}>
          {label}
        </label>
        
        <DropZoneWrapper $hasError={!!error}>
           {preview ? (
             <div className="flex flex-col items-center text-center space-y-3">
                {preview.startsWith('data:image/') ? (
                  <img src={preview} alt="Preview" className="h-24 w-auto max-w-full object-contain rounded-md shadow-sm border border-slate-200 bg-white" />
                ) : (
                  <CheckCircle className="h-8 w-8 text-emerald-600" />
                )}
                <span className="text-sm font-medium text-slate-800">File Selected & Ready</span>
                <label className="text-sm text-slate-500 underline cursor-pointer hover:text-slate-800 transition-colors">
                  Choose a different file
                  <input type="file" ref={ref} className="hidden" onChange={handleFileChange} {...props} />
                </label>
             </div>
           ) : (
             <label className="flex flex-col items-center cursor-pointer w-full text-center space-y-3">
                <UploadCloud className="h-8 w-8 text-slate-400" />
                <span className="text-sm font-medium text-slate-800">Click to upload file</span>
                <span className="text-xs text-slate-500">Supports standard images and documents</span>
                <input type="file" ref={ref} className="hidden" onChange={handleFileChange} {...props} />
             </label>
           )}
        </DropZoneWrapper>
        
        {error && <p className="text-sm font-medium text-red-500">{error}</p>}
      </div>
    );
  }
);
FileUpload.displayName = 'FileUpload';
