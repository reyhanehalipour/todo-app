"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { useLogin } from "@/src/features/auth/hooks/useLogin";
import { Button } from "@/src/shared/components/ui/button";
import { Input } from "@/src/shared/components/ui/input";
import { toast } from "@/src/shared/components/ui/toast";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const mutation = useLogin();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    mutation.mutate(
      { username, password },
      {
        onSuccess: () => {
          toast({
            title: "Login successful!",
            description: "You are now logged in.",
            variant:"success"
          });

         
          router.push("/");
        },
        onError: () =>
          toast({
            title: "Login failed",
            description: "Check your username and password",
            variant: "destructive",
          }),
      }
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4 max-w-sm mx-auto mt-20"
    >
      <Input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <Input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <Button type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? "Logging in..." : "Login"}
      </Button>
    </form>
  );
}
