export type SignInResponse = {
  message: string;
  user?: {
    name: string;
    email: string;
    role: string;
  };
  token?: string;
  statusMsg?: string;
};
