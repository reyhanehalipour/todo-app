import { useMutation } from "@tanstack/react-query";
import { addTodo } from "../api/todos";
import { useAuthStore } from "../../auth/store/auth-store";


export const useAddTodo = () => {
  const token = useAuthStore((state) => state.token); 
  return useMutation({
    mutationFn: (todoText: string) => {
      if (!token) throw new Error("Not authenticated");
      return addTodo(todoText, 15); 
    },
  });
};
