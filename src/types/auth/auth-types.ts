export type AuthUser = {
  id: number;
  email: string;
  name: string;
  client_id: string;
};

export type AuthClient = {
  clientId: string;
  companyName: string;
  primaryContact: string;
  email: string;
  phone?: string;
  preferredChannel: string;
  accountManager: string;
  clientSince: string;
  contractType: string;
  status: string;
};

export type LoginRequest = {
  email: string;
  password: string;
};

export type LoginResponse = {
  token: string;
  user: AuthUser;
  client: AuthClient;
};

export type MeResponse = {
  user: AuthUser;
  client: AuthClient;
};
