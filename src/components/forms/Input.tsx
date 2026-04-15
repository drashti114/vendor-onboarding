import { forwardRef } from 'react';
import { cn } from '../../lib/utils';
import { Input as ShadcnInput } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', ...props }, ref) => {
    return (
      <div className="w-full flex flex-col gap-1.5">
        <Label className={error ? "text-red-500" : "text-slate-700 font-medium"}>{label}</Label>
        <ShadcnInput
          ref={ref}
          className={cn(
            "bg-slate-50 border-slate-200 focus-visible:ring-1 focus-visible:ring-indigo-500 focus-visible:border-indigo-500 transition-colors shadow-sm text-slate-800",
            error ? "border-red-500 focus-visible:ring-red-500 focus-visible:border-red-500" : "",
            className
          )}
          {...props}
        />
        {error && <p className="text-sm font-medium text-red-500">{error}</p>}
      </div>
    );
  }
);
Input.displayName = 'Input';

