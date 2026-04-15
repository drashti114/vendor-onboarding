import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { setBusinessDetails } from '../../store/formSlice';
import type { RootState } from '../../store/store';
import { Input } from '../../components/forms/Input';
import { FileUpload } from '../../components/forms/FileUpload';
import { Button } from '@/components/ui/button';

const schema = z.object({
  address: z.string().min(1, 'Address is required'),
  country: z.string().min(1, 'Country is required'),
  state: z.string().optional(),
  zipCode: z.string().regex(/^\d+$/, 'Only digits allowed').min(1, 'ZIP / PIN Code is required'),
  bankName: z.string().min(1, 'Bank Name is required'),
  accountNumber: z.string().regex(/^\d+$/, 'Only digits allowed').min(1, 'Account Number is required'),
  ifsc: z.string().optional(),
  bankProof: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function BusinessDetailsForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const savedData = useSelector((state: RootState) => state.form.businessDetails);

  const { register, handleSubmit, control, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: savedData || { 
      address: '', 
      country: '', 
      state: '', 
      zipCode: '', 
      bankName: '', 
      accountNumber: '', 
      ifsc: '', 
      bankProof: '' 
    },
  });

  const onSubmit = (data: FormData) => {
    dispatch(setBusinessDetails(data));
    navigate('/documents');
  };

  const handleBack = () => navigate('/basic-info');

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-8 h-full">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Step 2 — Address & Bank Details</h2>
        <p className="text-sm !text-slate-500 mt-1">Provide your location and financial information.</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-5 flex-grow items-start">
        <div className="sm:col-span-2 w-full flex flex-col gap-1.5">
          <label className={errors.address ? "text-red-500 text-sm font-medium" : "text-slate-700 font-medium text-sm"}>
            Address Line *
          </label>
          <textarea
            {...register('address')}
            className={`flex min-h-[80px] w-full rounded-md border bg-slate-50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 transition-colors shadow-sm text-slate-800 ${errors.address ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-slate-200'}`}
            placeholder="Complete physical address..."
          />
          {errors.address && <p className="text-sm font-medium text-red-500">{errors.address.message}</p>}
        </div>

        <div className="w-full flex flex-col gap-1.5 focus-within:z-10 relative">
          <label className={errors.country ? "text-red-500 font-medium text-sm" : "text-slate-700 font-medium text-sm"}>
            Country *
          </label>
          <div className="relative">
            <select 
              {...register('country')}
              className={`flex h-10 w-full items-center justify-between rounded-md border bg-slate-50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 appearance-none shadow-sm transition-colors text-slate-800 ${errors.country ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-slate-200'}`}
            >
              <option value="" disabled>Select Country</option>
              <option value="US">United States</option>
              <option value="UK">United Kingdom</option>
              <option value="IN">India</option>
              <option value="CA">Canada</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-700">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
          {errors.country && <p className="text-sm font-medium text-red-500">{errors.country.message}</p>}
        </div>

        <div className="w-full flex flex-col gap-1.5 focus-within:z-10 relative">
          <label className="text-slate-700 font-medium text-sm leading-none">
            State
          </label>
          <div className="relative">
            <select 
              {...register('state')}
              className={`flex h-10 w-full items-center justify-between rounded-md border bg-slate-50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 disabled:cursor-not-allowed disabled:opacity-50 appearance-none shadow-sm transition-colors text-slate-800 border-slate-200`}
            >
              <option value="">Select State (Optional)</option>
              <option value="NY">New York</option>
              <option value="CA">California</option>
              <option value="MH">Maharashtra</option>
              <option value="ON">Ontario</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-slate-700">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
            </div>
          </div>
        </div>

        <Input 
          label="ZIP / PIN Code *"
          placeholder="e.g. 10001"
          {...register('zipCode')}
          error={errors.zipCode?.message}
          onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/\D/g, ''); }}
        />

        <Input 
          label="Bank Name *"
          placeholder="e.g. Chase Bank"
          {...register('bankName')}
          error={errors.bankName?.message}
        />

        <Input 
          label="Account Number *"
          placeholder="e.g. 1234567890"
          {...register('accountNumber')}
          error={errors.accountNumber?.message}
          onInput={(e) => { e.currentTarget.value = e.currentTarget.value.replace(/\D/g, ''); }}
        />

        <Input 
          label="IFSC / SWIFT Code"
          placeholder="Optional"
          {...register('ifsc')}
          error={errors.ifsc?.message}
        />

        <div className="sm:col-span-2 mt-2">
          <Controller
            name="bankProof"
            control={control}
            render={({ field }) => (
              <FileUpload 
                label="Bank Proof Document (Optional)" 
                error={errors.bankProof?.message}
                value={field.value}
                onChange={(base64) => field.onChange(base64)}
              />
            )}
          />
        </div>
      </div>
      
      <div className="flex justify-between items-center mt-10 pt-6 border-t border-slate-100">
        <Button 
          type="button" 
          onClick={handleBack}
          className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all"
        >
          Back
        </Button>
        <Button 
          type="submit" 
          className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all"
        >
          Next Step
        </Button>
      </div>
    </form>
  );
}
