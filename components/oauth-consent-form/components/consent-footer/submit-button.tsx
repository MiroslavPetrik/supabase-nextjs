"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";

export function DenyButton({ disabled = false }: { disabled?: boolean }) {
  return (
    <SubmitButton
      label="Deny"
      pendingLabel="Denying..."
      variant="outline"
      disabled={disabled}
    />
  );
}

export function AllowAccessButton({
  disabled = false,
}: {
  disabled?: boolean;
}) {
  return (
    <SubmitButton
      label="Allow access"
      pendingLabel="Allowing..."
      variant="default"
      disabled={disabled}
    />
  );
}

export function SubmitButton({
  label,
  pendingLabel,
  variant,
  disabled,
}: {
  label: string;
  pendingLabel: string;
  variant: "default" | "outline";
  disabled: boolean;
}) {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" size="sm" variant={variant} disabled={disabled}>
      {pending ? pendingLabel : label}
    </Button>
  );
}
