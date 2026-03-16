import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";
import React from "react";

type AppSubmitButtonProps = {
  isPending: boolean;
  children: React.ReactNode;
  pendingLabel?: string;
  className?: string;
  disabled?: boolean;
};

const AppSubmitButton = ({
  isPending,
  children,
  pendingLabel = "submitting...",
  className,
  disabled = false,
}: AppSubmitButtonProps) => {
  const isDisabled = isPending || disabled;

  return (
    <Button disabled={isDisabled} className={cn("w-full", className)}>
      {isPending ? (
        <>
          <Loader2 className="animate-spin" aria-hidden={true} size={16} />
          {pendingLabel}
        </>
      ) : (
        children
      )}
    </Button>
  );
};

export default AppSubmitButton;
