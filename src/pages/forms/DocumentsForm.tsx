import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { setDocuments } from '../../store/formSlice';
import type { RootState } from '../../store/store';
import { FileUpload } from '../../components/forms/FileUpload';
import { Button } from '@/components/ui/button';

const schema = z.object({
  services: z.array(z.string()).min(1, 'At least one service is required'),
  pricingModel: z.string().min(1, 'Pricing Model is required'),
  currency: z.string().min(1, 'Preferred Currency is required'),
  declaration: z.boolean().refine(val => val === true, 'You must agree to the declaration'),
  notes: z.string().optional(),
  finalDoc: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function DocumentsForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const savedData = useSelector((state: RootState) => state.form.documents);
  const fullFormState = useSelector((state: RootState) => state.form);

  const { register, handleSubmit, control, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: savedData || { 
      services: [],
      pricingModel: '',
      currency: '',
      declaration: false,
      notes: '',
      finalDoc: ''
    },
  });

  const onSubmit = (data: FormData) => {
    dispatch(setDocuments(data));
    navigate('/review');
  };

  const handleBack = () => navigate('/business-details');

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-8 h-full">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Step 3 — Services & Declaration</h2>
        <p className="text-sm !text-slate-500 mt-1">Specify your service details and submit your application.</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6 flex-grow items-start">
        
        <div className="sm:col-span-2 w-full flex flex-col gap-2">
          <label className={errors.services ? "text-red-500 font-medium text-sm" : "text-slate-700 font-medium text-sm"}>
            Services Offered *
          </label>
          <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
            {['Consulting', 'Software Development', 'Design', 'Marketing', 'Other'].map(service => (
              <label key={service} className="flex items-center gap-2 cursor-pointer text-sm text-slate-700 bg-slate-50 px-3 py-2 rounded-md border border-slate-200 hover:border-indigo-300 transition-colors shadow-sm">
                <input 
                  type="checkbox" 
                  value={service} 
                  {...register('services')} 
                  className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-4 h-4" 
                />
                {service}
              </label>
            ))}
          </div>
          {errors.services && <p className="text-sm font-medium text-red-500">{errors.services.message}</p>}
        </div>

        <div className="w-full flex flex-col gap-2">
          <label className={errors.pricingModel ? "text-red-500 font-medium text-sm" : "text-slate-700 font-medium text-sm"}>
            Pricing Model *
          </label>
          <div className="flex flex-col gap-3 p-3 bg-slate-50 border border-slate-200 rounded-md shadow-sm">
            {['Subscription', 'One-time', 'Pay-per-use'].map(model => (
              <label key={model} className="flex items-center gap-2 cursor-pointer text-sm text-slate-700 w-fit">
                <input 
                  type="radio" 
                  value={model} 
                  {...register('pricingModel')} 
                  className="text-indigo-600 focus:ring-indigo-500 border-slate-300 w-4 h-4" 
                />
                {model}
              </label>
            ))}
          </div>
          {errors.pricingModel && <p className="text-sm font-medium text-red-500">{errors.pricingModel.message}</p>}
        </div>

        <div className="w-full flex flex-col gap-1.5 focus-within:z-10 relative">
          <label className={errors.currency ? "text-red-500 font-medium text-sm" : "text-slate-700 font-medium text-sm"}>
            Preferred Currency *
          </label>
          <div className="relative">
            <select 
              {...register('currency')}
              className={`flex h-10 w-full items-center justify-between rounded-md border bg-slate-50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 appearance-none shadow-sm transition-colors text-slate-800 ${errors.currency ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-slate-200'}`}
            >
              <option value="" disabled>Select Currency</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="INR">INR (₹)</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-700">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
          {errors.currency && <p className="text-sm font-medium text-red-500">{errors.currency.message}</p>}
        </div>

        <div className="sm:col-span-2 w-full flex flex-col gap-1.5">
          <label className="text-slate-700 font-medium text-sm">
            Additional Notes
          </label>
          <textarea
            {...register('notes')}
            className={`flex min-h-[80px] w-full rounded-md border bg-slate-50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 transition-colors shadow-sm text-slate-800 border-slate-200`}
            placeholder="Any additional information..."
          />
        </div>

        <div className="sm:col-span-2 mt-2">
          <Controller
            name="finalDoc"
            control={control}
            render={({ field }) => (
              <FileUpload 
                label="Final Document (KYC / Legal Proof)" 
                error={errors.finalDoc?.message}
                value={field.value}
                onChange={(base64) => field.onChange(base64)}
              />
            )}
          />
        </div>

        <div className="sm:col-span-2 mt-4 flex flex-col gap-1.5">
          <label className="flex items-start gap-3 cursor-pointer group">
            <input 
              type="checkbox" 
              {...register('declaration')} 
              className="mt-1 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500 w-5 h-5 cursor-pointer ring-offset-1" 
            />
            <span className={errors.declaration ? "text-red-500 text-sm leading-relaxed" : "text-slate-700 text-sm leading-relaxed group-hover:text-slate-900 transition-colors"}>
              I hereby declare that the information provided is true and correct to the best of my knowledge. I understand that misrepresentation may lead to rejection. *
            </span>
          </label>
          {errors.declaration && <p className="text-sm font-medium text-red-500 ml-8">{errors.declaration.message}</p>}
        </div>
      </div>
      
      <div className="flex justify-between items-center mt-6 pt-6 border-t border-slate-100">
        <Button 
          type="button"
          onClick={handleBack}
          className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all"
        >
          Back
        </Button>
        <Button 
          type="submit"
          className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-md hover:shadow-lg transition-all px-8"
        >
          Submit Application
        </Button>
      </div>
    </form>
  );
}
