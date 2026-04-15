import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Forms() {
  const location = useLocation();

  const currentStep = location.pathname.includes('business-details') 
    ? 2 
    : (location.pathname.includes('documents') || location.pathname.includes('review'))
      ? 3 
      : 1;

  const progress = location.pathname.includes('review') ? 100 : (currentStep / 3) * 100;

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 sm:p-8 relative overflow-hidden">
      {/* Decorative background gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-3/4 h-3/4 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>
        <div className="absolute top-[20%] right-[-10%] w-3/4 h-3/4 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse animation-delay-2000"></div>
        <div className="absolute bottom-[-20%] left-[20%] w-3/4 h-3/4 bg-pink-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-pulse animation-delay-4000"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-4xl rounded-2xl border border-white/50 bg-white/70 backdrop-blur-xl text-slate-900 shadow-2xl overflow-hidden z-10"
      >
        {/* Card Header */}
        <div className="flex flex-col space-y-2 p-8 sm:px-10 border-b border-white/40 bg-white/40 relative">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-3xl font-bold !text-slate-500">
                Vendor Onboarding
              </h3>
              <p className="text-sm text-slate-500 font-medium mt-1">
                Step {currentStep} of 3
              </p>
            </div>
            {/* Step Indicators */}
            <div className="hidden sm:flex space-x-3 items-center">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${currentStep >= step ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-200 text-slate-500'}`}>
                    {step}
                  </div>
                  {step < 3 && (
                    <div className={`h-1 w-8 rounded-full transition-all duration-300 ${currentStep > step ? 'bg-indigo-600' : 'bg-slate-200'}`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>
          
          {/* Progress Bar (Mobile) */}
          <div className="sm:hidden relative h-2 w-full overflow-hidden rounded-full bg-slate-200 mt-6 shadow-inner">
            <div 
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-700 ease-out" 
              style={{ width: `${progress}%` }} 
            />
          </div>
        </div>
        
        {/* Card Content */}
        <div className="p-8 sm:p-10 min-h-[400px]">
          <Outlet />
        </div>
        
      </motion.div>
    </div>
  );
}
