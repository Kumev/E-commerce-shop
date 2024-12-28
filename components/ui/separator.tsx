// components/ui/separator.tsx
import React from "react";

interface SeparatorProps {
  className?: string;
}

export function Separator({ className = "" }: SeparatorProps) {
  return <hr className={`border-gray-300 my-4 ${className}`} />;
}
