import { api } from "@/src/shared/lib/api";


export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  id: number;
  username: string;
}

export interface LoginData {
  username: string;
  password: string;
}

export const login = async (data: LoginData): Promise<LoginResponse> => {
  const res = await api.post("/auth/login", data);
  console.log("Login response:", res.data); 
  return res.data;
};

