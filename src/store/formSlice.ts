import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';


export interface FormState {
  basicInfo: {
    companyName: string;
    companyType: string;
    registrationNumber?: string;
    establishedDate?: string;
    employeeCount?: number;
    contactName: string;
    contactEmail: string;
    contactPhone: string;
    companyLogo?: string;
  } | null;
  businessDetails: {
    address: string;
    country: string;
    state?: string;
    zipCode: string;
    bankName: string;
    accountNumber: string;
    ifsc?: string;
    bankProof?: string;
  } | null;
  documents: {
    services: string[];
    pricingModel: string;
    currency: string;
    declaration: boolean;
    notes?: string;
    finalDoc?: string;
  } | null;
}

const initialState: FormState = {
  basicInfo: null,
  businessDetails: null,
  documents: null,
};

export const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    setBasicInfo: (state, action: PayloadAction<FormState['basicInfo']>) => {
      state.basicInfo = action.payload;
    },
    setBusinessDetails: (state, action: PayloadAction<FormState['businessDetails']>) => {
      state.businessDetails = action.payload;
    },
    setDocuments: (state, action: PayloadAction<FormState['documents']>) => {
      state.documents = action.payload;
    },
    resetForm: (state) => {
      state.basicInfo = null;
      state.businessDetails = null;
      state.documents = null;
    }
  },
});

export const { setBasicInfo, setBusinessDetails, setDocuments, resetForm } = formSlice.actions;
export default formSlice.reducer;
