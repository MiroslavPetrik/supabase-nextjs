import type { PropsWithChildren } from "react";
import { CardFooter } from "@/components/ui/card";

export function Footer({ children }: PropsWithChildren) {
  return (
    <CardFooter className="flex w-full flex-col gap-3">{children}</CardFooter>
  );
}

export function Row({ children }: PropsWithChildren) {
  return (
    <div className="flex w-full flex-col-reverse gap-2 sm:flex-row sm:justify-end">
      {children}
    </div>
  );
}
