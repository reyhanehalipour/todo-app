import { api } from "@/src/shared/lib/api";

export interface Todo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

export interface TodosResponse {
  todos: Todo[];
  total: number;
  skip: number;
  limit: number;
}


export const fetchTodos = async (page: number, limit: number = 10) => {
  const skip = (page - 1) * limit;
  const res = await api.get(`/todos?limit=${limit}&skip=${skip}`);
  return res.data;
};

export const addTodo = async (todoText: string, userId: number) => {
  const res = await api.post("/todos/add", {
    todo: todoText,
    completed: false,
    userId,
  });
  return res.data;
};
