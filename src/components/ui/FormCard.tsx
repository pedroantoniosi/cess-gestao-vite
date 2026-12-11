import type { ReactNode } from "react";

interface FormCardProps {
  children: ReactNode;
}

export default function FormCard({ children }: FormCardProps) {
  return (
    <form
      className="flex w-full flex-col gap-8 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-10"
      onSubmit={(e) => e.preventDefault()}
    >
      {children}
    </form>
  );
}