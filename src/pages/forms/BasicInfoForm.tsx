import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { setBasicInfo } from '../../store/formSlice';
import type { RootState } from '../../store/store';

import { Input } from '../../components/forms/Input';
import { AsyncSelect } from '../../components/forms/AsyncSelect';
import { FileUpload } from '../../components/forms/FileUpload';
import { Button } from '@/components/ui/button';

const schema = z.object({
  companyName: z.string().min(1, 'Company Name is required'),
  companyType: z.string().min(1, 'Company Type is required'),
  registrationNumber: z.string().optional(),
  establishedDate: z.string().optional(),
  employeeCount: z.any().transform(val => val === '' || val === undefined ? undefined : Number(val)),
  contactName: z.string().min(1, 'Contact Person Name is required'),
  contactEmail: z.string().email('Invalid email format'),
  contactPhone: z.string().regex(/^\d+$/, 'Only digits are allowed').min(6, 'Minimum 6 digits required').max(10, 'Maximum 10 digits allowed'),
  companyLogo: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export default function BasicInfoForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const savedData = useSelector((state: RootState) => state.form.basicInfo);

  const { register, handleSubmit, control, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: 'onTouched',
    defaultValues: savedData || { 
      companyName: '',
      companyType: '',
      registrationNumber: '',
      establishedDate: '',
      employeeCount: undefined,
      contactName: '',
      contactEmail: '',
      contactPhone: '',
      companyLogo: '',
    },
  });

  const onSubmit = (data: FormData) => {
    dispatch(setBasicInfo({
      companyName: data.companyName,
      companyType: data.companyType,
      registrationNumber: data.registrationNumber || undefined,
      establishedDate: data.establishedDate || undefined,
      employeeCount: data.employeeCount,
      contactName: data.contactName,
      contactEmail: data.contactEmail,
      contactPhone: data.contactPhone,
      companyLogo: data.companyLogo || undefined,
    }));
    navigate('/business-details');
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-8 h-full">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Step 1 — Company & Contact Information</h2>
        <p className="text-sm !text-slate-500 mt-1">Provide the fundamental details about your organization.</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-5 flex-grow">
        <Input 
          label="Company Name *" 
          placeholder="Acme Corp" 
          error={errors.companyName?.message} 
          {...register('companyName')} 
        />

        <AsyncSelect 
          label="Company Type *" 
          apiEndpoint="/mocks/companyTypes.json"
          error={errors.companyType?.message}
          {...register('companyType')}
        />

        <Input 
          label="Registration Number" 
          placeholder="Optional" 
          error={errors.registrationNumber?.message} 
          {...register('registrationNumber')} 
        />

        <Input 
          label="Established Date" 
          type="date"
          error={errors.establishedDate?.message} 
          {...register('establishedDate')} 
        />

        <Input 
          label="Employee Count" 
          type="number"
          placeholder="Optional" 
          error={errors.employeeCount?.message} 
          {...register('employeeCount')} 
        />

        <Input 
          label="Contact Person Name *" 
          placeholder="Jane Doe" 
          error={errors.contactName?.message} 
          {...register('contactName')} 
        />

        <Input 
          label="Contact Email *" 
          type="email"
          placeholder="jane@example.com" 
          error={errors.contactEmail?.message} 
          {...register('contactEmail')} 
        />

        <Input 
          label="Contact Phone *" 
          type="tel"
          placeholder="e.g. 1234567890" 
          error={errors.contactPhone?.message} 
          maxLength={10}
          onInput={(e) => {
            e.currentTarget.value = e.currentTarget.value.replace(/\D/g, '');
          }}
          {...register('contactPhone')} 
        />
      </div>

      <div className="mt-2">
        <Controller
          name="companyLogo"
          control={control}
          render={({ field }) => (
            <FileUpload 
              label="Company Logo" 
              error={errors.companyLogo?.message}
              value={field.value}
              onChange={(base64) => field.onChange(base64)}
              accept="image/*"
            />
          )}
        />
      </div>
      
      <div className="flex justify-end items-center mt-10 pt-6 border-t border-slate-100">
        <Button 
          type="submit" 
          size="lg"
          className="bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all"
        >
          Next Step
        </Button>
      </div>
    </form>
  );
}
