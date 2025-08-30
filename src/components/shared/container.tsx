import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";

interface IContainer extends React.ComponentProps<"div"> {
  className?: string;
  children: ReactNode;
}

export function Container({ className, children, ...props }: IContainer) {
  return (
    <div
      {...props}
      className={cn(className, "min-w-[518px] p-[15px] w-full max-w-[1765px]")}
    >
      {children}
    </div>
  );
}
