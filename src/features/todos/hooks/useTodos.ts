import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { fetchTodos } from "../api/todos";
import type { TodosResponse } from "../api/todos";

export const useTodos = (page: number) => {
  return useQuery<TodosResponse>({
    queryKey: ["todos", page],
    queryFn: () => fetchTodos(page),
    placeholderData: keepPreviousData,
  });
};

