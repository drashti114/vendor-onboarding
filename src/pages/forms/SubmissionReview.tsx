import { useSelector } from 'react-redux';
import type { RootState } from '../../store/store';

export default function SubmissionReview() {
  const form = useSelector((state: RootState) => state.form);

  const { basicInfo, businessDetails, documents } = form;

  const renderImagePreview = (base64?: string, label?: string) => {
    if (!base64 || !base64.startsWith('data:image/')) return null;
    return (
      <div className="mt-4">
        <p className="text-xs font-semibold !text-slate-500 uppercase tracking-wider mb-2">{label}</p>
        <div className="border-2 border-dashed border-slate-200 rounded-lg p-2 bg-slate-50/50 inline-block">
          <img src={base64} alt={label} className="h-40 w-auto object-contain rounded-md border border-slate-200 shadow-sm" />
        </div>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-8 h-full pb-10">
      <div>
         <h2 className="text-2xl font-bold !text-slate-800 tracking-tight">Application Review</h2>
         <p className="text-sm !text-slate-500 mt-1">Thank you. Your onboarding details have been submitted. Review them below.</p>
      </div>

      <div className="space-y-6">
        
        {/* Step 1 */}
        <div className="border border-slate-200 rounded-xl bg-white shadow-sm overflow-hidden">
          <div className="bg-slate-50 border-b border-slate-200 px-5 py-3">
            <h3 className="text-sm font-bold !text-slate-800 uppercase tracking-wide">Step 1: Company & Contact</h3>
          </div>
          <div className="p-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6">
              <div><span className="block text-xs font-medium text-slate-500 mb-1">Company Name</span><span className="text-sm font-medium text-slate-900">{basicInfo?.companyName || '-'}</span></div>
              <div><span className="block text-xs font-medium text-slate-500 mb-1">Company Type</span><span className="text-sm font-medium text-slate-900">{basicInfo?.companyType || '-'}</span></div>
              <div><span className="block text-xs font-medium text-slate-500 mb-1">Reg. Number</span><span className="text-sm font-medium text-slate-900">{basicInfo?.registrationNumber || '-'}</span></div>
              <div><span className="block text-xs font-medium text-slate-500 mb-1">Employees</span><span className="text-sm font-medium text-slate-900">{basicInfo?.employeeCount || '-'}</span></div>
              <div><span className="block text-xs font-medium text-slate-500 mb-1">Contact Name</span><span className="text-sm font-medium text-slate-900">{basicInfo?.contactName || '-'}</span></div>
              <div><span className="block text-xs font-medium text-slate-500 mb-1">Contact Email</span><span className="text-sm font-medium text-slate-900">{basicInfo?.contactEmail || '-'}</span></div>
              <div><span className="block text-xs font-medium text-slate-500 mb-1">Contact Phone</span><span className="text-sm font-medium text-slate-900">{basicInfo?.contactPhone || '-'}</span></div>
            </div>
            {renderImagePreview(basicInfo?.companyLogo, "Company Logo Preview")}
          </div>
        </div>

        {/* Step 2 */}
        <div className="border border-slate-200 rounded-xl bg-white shadow-sm overflow-hidden">
          <div className="bg-slate-50 border-b border-slate-200 px-5 py-3">
            <h3 className="text-sm font-bold !text-slate-800 uppercase tracking-wide">Step 2: Address & Bank</h3>
          </div>
          <div className="p-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6">
              <div className="col-span-2"><span className="block text-xs font-medium text-slate-500 mb-1">Address</span><span className="text-sm font-medium text-slate-900">{businessDetails?.address || '-'}</span></div>
              <div><span className="block text-xs font-medium text-slate-500 mb-1">Country</span><span className="text-sm font-medium text-slate-900">{businessDetails?.country || '-'}</span></div>
              <div><span className="block text-xs font-medium text-slate-500 mb-1">State</span><span className="text-sm font-medium text-slate-900">{businessDetails?.state || '-'}</span></div>
              <div><span className="block text-xs font-medium text-slate-500 mb-1">ZIP / PIN Code</span><span className="text-sm font-medium text-slate-900">{businessDetails?.zipCode || '-'}</span></div>
              <div><span className="block text-xs font-medium text-slate-500 mb-1">Bank Name</span><span className="text-sm font-medium text-slate-900">{businessDetails?.bankName || '-'}</span></div>
              <div><span className="block text-xs font-medium text-slate-500 mb-1">Account Number</span><span className="text-sm font-medium text-slate-900">{businessDetails?.accountNumber || '-'}</span></div>
              <div><span className="block text-xs font-medium text-slate-500 mb-1">IFSC / SWIFT</span><span className="text-sm font-medium text-slate-900">{businessDetails?.ifsc || '-'}</span></div>
            </div>
            {renderImagePreview(businessDetails?.bankProof, "Bank Proof Preview")}
          </div>
        </div>

        {/* Step 3 */}
        <div className="border border-slate-200 rounded-xl bg-white shadow-sm overflow-hidden">
          <div className="bg-slate-50 border-b border-slate-200 px-5 py-3">
            <h3 className="text-sm font-bold !text-slate-800 uppercase tracking-wide">Step 3: Services & Details</h3>
          </div>
          <div className="p-5">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-4 gap-x-6">
              <div className="col-span-2"><span className="block text-xs font-medium text-slate-500 mb-1">Services</span><span className="text-sm font-medium text-slate-900">{documents?.services?.join(', ') || '-'}</span></div>
              <div><span className="block text-xs font-medium text-slate-500 mb-1">Pricing Model</span><span className="text-sm font-medium text-slate-900">{documents?.pricingModel || '-'}</span></div>
              <div><span className="block text-xs font-medium text-slate-500 mb-1">Currency</span><span className="text-sm font-medium text-slate-900">{documents?.currency || '-'}</span></div>
              <div className="col-span-3"><span className="block text-xs font-medium text-slate-500 mb-1">Notes</span><span className="text-sm font-medium text-slate-900">{documents?.notes || '-'}</span></div>
            </div>
            {renderImagePreview(documents?.finalDoc, "Final Document Preview")}
          </div>
        </div>

      </div>
    </div>
  );
}
