"use client";

import { Button } from "@/src/shared/components/ui/button";
import { Input } from "@/src/shared/components/ui/input";
import { toast } from "@/src/shared/components/ui/toast";

import { useAuthStore } from "@/src/features/auth/store/auth-store";
import { useAddTodo } from "@/src/features/todos/hooks/useAddTodo";
import { useTodos } from "@/src/features/todos/hooks/useTodos";
import { useEffect, useState } from "react";
import AddModal from "../features/todos/components/AddModal";
import { Skeleton } from "../shared/components/ui/skeleton";

export default function TodosPage() {
  const token = useAuthStore((state) => state.token);
  const [hydrated, setHydrated] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  const [newTodo, setNewTodo] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading } = useTodos(page);
  const addMutation = useAddTodo();

  if (!hydrated) return null;

  const handleAdd = () => {
    if (!newTodo.trim()) {
      toast({ title: "Please enter a todo", variant: "destructive" });
      return;
    }

    if (!token) {
      setShowLoginModal(true);
      return;
    }

    addMutation.mutate(newTodo, {
      onSuccess: () => {
        toast({ title: "Todo added!", variant: "success" });
        setNewTodo("");
      },
      onError: () =>
        toast({ title: "Error adding todo", variant: "destructive" }),
    });
  };

  return (
    <div className="max-w-xl mx-auto mt-10 flex flex-col gap-4">
      <h1 className="text-xl font-bold">Todos</h1>

      {/* Add Todo */}
      <div className="flex gap-2">
        <Input
          placeholder="New todo"
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <Button onClick={handleAdd} disabled={addMutation.isPending}>
          Add
        </Button>
      </div>

      {/* Todo List */}
      <ul className="flex flex-col gap-2">
        {data?.todos?.map((todo) => (
          <li key={todo.id} className="p-2 border rounded">
            {todo.todo} {todo.completed ? "(Done)" : ""}
          </li>
        ))}
        {isLoading && (
          <>
            {" "}
            {Array.from({ length: 10 }).map((_, i) => (
              <Skeleton key={i} className="p-5" />
            ))}
          </>
        )}
      </ul>

      {/* Pagination */}
      <div className="flex gap-2 mt-4 flex-wrap">
        {Array.from({ length: Math.ceil((data?.total || 0) / 20) }, (_, i) => (
          <Button
            key={i}
            variant={i + 1 === page ? "destructive" : "default"}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </Button>
        ))}
      </div>

      {/* Login Modal */}
      <AddModal open={showLoginModal} openchange={setShowLoginModal} />
    </div>
  );
}
