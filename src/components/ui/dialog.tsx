import * as React from "react";

export function Dialog({
  open,
  onOpenChange,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/50" onClick={() => onOpenChange(false)} />
      <div className="relative z-50">{children}</div>
    </div>
  );
}

export function DialogContent({
  className = "",
  children,
}: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={"max-h-[90vh] w-full max-w-lg overflow-auto rounded-lg border bg-white p-6 shadow-lg " + className}
      onClick={(e) => e.stopPropagation()}
    >
      {children}
    </div>
  );
}

export function DialogHeader({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={"flex flex-col space-y-1.5 text-center sm:text-left " + className} {...props} />;
}
export function DialogTitle({ className = "", ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={"text-lg font-semibold " + className} {...props} />;
}
export function DialogDescription({ className = "", ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={"text-sm text-gray-500 " + className} {...props} />;
}
export function DialogFooter({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={"flex justify-end gap-2 pt-4 " + className} {...props} />;
}
