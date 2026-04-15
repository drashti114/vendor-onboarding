import { forwardRef, useEffect, useState } from 'react';
import { cn } from '../../lib/utils';
import { Loader2, AlertCircle, ChevronDown } from 'lucide-react';
import { Label } from '@/components/ui/label';

interface Option {
  value: string;
  label: string;
}

interface AsyncSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  apiEndpoint: string;
  error?: string;
}

export const AsyncSelect = forwardRef<HTMLSelectElement, AsyncSelectProps>(
  ({ label, apiEndpoint, error, className = '', ...props }, ref) => {
    const [options, setOptions] = useState<Option[]>([]);
    const [loading, setLoading] = useState(true);
    const [fetchError, setFetchError] = useState<string | null>(null);

    const loadOptions = async () => {
      try {
        setLoading(true);
        setFetchError(null);
        await new Promise(r => setTimeout(r, 600)); // fake delay
        const res = await fetch(apiEndpoint);
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setOptions(data);
      } catch (err) {
        setFetchError('Failed to load options.');
      } finally {
        setLoading(false);
      }
    };

    useEffect(() => {
      loadOptions();
    }, [apiEndpoint]);

    return (
      <div className="w-full flex flex-col gap-1.5">
        <Label className={error ? "text-red-500" : "text-slate-700 font-medium"}>{label}</Label>
        
        {loading ? (
          <div className="flex h-10 w-full items-center justify-between rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-zinc-500 shadow-sm">
             <span>Loading options...</span>
             <Loader2 className="h-4 w-4 animate-spin text-zinc-400" />
          </div>
        ) : fetchError ? (
          <div className="flex h-10 w-full items-center justify-between rounded-md border border-red-500 bg-red-50 px-3 py-2 text-sm text-red-600 shadow-sm">
            <span className="flex items-center gap-2"><AlertCircle className="h-4 w-4" /> {fetchError}</span>
            <button type="button" onClick={loadOptions} className="hover:underline font-medium text-xs">Retry</button>
          </div>
        ) : (
          <div className="relative">
            <select
              ref={ref}
              className={cn(
                "flex h-10 w-full appearance-none items-center justify-between rounded-md border bg-slate-50 px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 transition-colors shadow-sm text-slate-800",
                error ? "border-red-500 focus:ring-red-500 focus:border-red-500" : "border-slate-200",
                className
              )}
              {...props}
            >
              <option value="" disabled>Select an option</option>
              {options.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-3 h-4 w-4 opacity-50 pointer-events-none text-slate-700" />
          </div>
        )}
        
        {error && !loading && !fetchError && <p className="text-sm font-medium text-red-500">{error}</p>}
      </div>
    );
  }
);
AsyncSelect.displayName = 'AsyncSelect';
