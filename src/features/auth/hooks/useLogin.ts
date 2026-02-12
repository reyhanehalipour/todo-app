import { useMutation, UseMutationResult } from "@tanstack/react-query";
import { login, LoginResponse, LoginData } from "../api/login";
import { useAuthStore } from "../store/auth-store";

export const useLogin = (): UseMutationResult<LoginResponse, Error, LoginData> => {
  const setToken = useAuthStore((state) => state.setToken);

  return useMutation<LoginResponse, Error, LoginData>({
    mutationFn: login,
    onSuccess: (data) => {
      if (!data.accessToken) {
        console.error("AccessToken not found!", data);
        return;
      }
      setToken(data.accessToken); 
      console.log("Token set in store:", data.accessToken);
    },
  });
};
