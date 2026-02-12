"use client";

import { cva } from "class-variance-authority";

const toastVariants = cva(
  "fixed top-5 left-1/2 -translate-x-1/2 border p-4 rounded shadow-md max-w-xs z-50 text-center",
  {
    variants: {
      variant: {
        default: "bg-white text-black",
        destructive: "bg-red-500 text-white",
        success: "bg-green-500 text-white", // اضافه شد
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

interface ToastProps {
  title: string;
  description?: string;
  variant?: "default" | "destructive" | "success";
}

export const toast = ({
  title,
  description,
  variant = "default",
}: ToastProps) => {
  const id = Math.random().toString(36).substr(2, 9);
  const container = document.createElement("div");
  container.id = id;
  container.className = toastVariants({ variant });
  container.innerHTML = `<strong>${title}</strong>${
    description ? `<div>${description}</div>` : ""
  }`;
  document.body.appendChild(container);

  setTimeout(() => document.getElementById(id)?.remove(), 3000);
};
