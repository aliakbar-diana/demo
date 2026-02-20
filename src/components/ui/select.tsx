import * as React from "react";

type SelectContext = {
  value: string;
  onValueChange: (v: string) => void;
  open: boolean;
  setOpen: (o: boolean) => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
};
const Ctx = React.createContext<SelectContext | null>(null);

export function Select({
  value,
  onValueChange,
  defaultValue,
  children,
}: {
  value?: string;
  onValueChange?: (v: string) => void;
  defaultValue?: string;
  children: React.ReactNode;
}) {
  const [inner, setInner] = React.useState(defaultValue ?? "");
  const [open, setOpen] = React.useState(false);
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const v = value ?? inner;
  const setV = onValueChange ?? setInner;
  return (
    <Ctx.Provider value={{ value: v, onValueChange: setV, open, setOpen, triggerRef }}>
      <div className="relative">
        {children}
      </div>
    </Ctx.Provider>
  );
}

export function SelectTrigger({
  className = "",
  children,
}: React.HTMLAttributes<HTMLButtonElement> & { children?: React.ReactNode }) {
  const ctx = React.useContext(Ctx);
  if (!ctx) return null;
  return (
    <button
      ref={ctx.triggerRef}
      type="button"
      onClick={() => ctx.setOpen(!ctx.open)}
      className={"flex h-9 w-full items-center justify-between rounded-md border border-gray-300 bg-white px-3 py-2 text-sm " + className}
    >
      {children}
    </button>
  );
}

export function SelectValue({ placeholder }: { placeholder?: string }) {
  const ctx = React.useContext(Ctx);
  return <span>{ctx?.value || placeholder}</span>;
}

export function SelectContent({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const ctx = React.useContext(Ctx);
  if (!ctx?.open) return null;
  return (
    <>
      <div className="fixed inset-0 z-40" onClick={() => ctx.setOpen(false)} />
      <div className={"absolute z-50 mt-1 max-h-[300px] w-full overflow-auto rounded-md border bg-white p-1 shadow-lg " + className}>
        {children}
      </div>
    </>
  );
}

export function SelectItem({
  value,
  className = "",
  children,
}: { value: string; className?: string; children: React.ReactNode }) {
  const ctx = React.useContext(Ctx);
  return (
    <div
      role="option"
      className={"cursor-pointer rounded px-2 py-1.5 text-sm hover:bg-gray-100 " + className}
      onClick={() => {
        ctx?.onValueChange(value);
        ctx?.setOpen(false);
      }}
    >
      {children}
    </div>
  );
}
