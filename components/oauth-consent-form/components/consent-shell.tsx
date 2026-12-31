import type { PropsWithChildren } from "react";
import { Card, CardContent } from "@/components/ui/card";

export function ConsentShell({ children }: PropsWithChildren) {
  return (
    <Card>
      <CardContent>{children}</CardContent>
    </Card>
  );
}
