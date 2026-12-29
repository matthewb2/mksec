export interface InquiryFormValues {
  name: string;
  email: string;
  product: string;
  title: string;
  content: string;
}

export interface InquiryFormState {
  error: string | null;
  values: InquiryFormValues;
}

export const initialInquiryFormState: InquiryFormState = {
  error: null,
  values: {
    name: '',
    email: '',
    product: '',
    title: '',
    content: '',
  },
};
