export interface LoginFormState {
  error: string | null;
  email: string;
}

export const initialLoginState: LoginFormState = {
  error: null,
  email: '',
};
