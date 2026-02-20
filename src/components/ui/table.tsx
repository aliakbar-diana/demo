import * as React from "react";

export function Table({ className = "", ...props }: React.HTMLAttributes<HTMLTableElement>) {
  return <table className={"w-full caption-bottom text-sm " + className} {...props} />;
}
export function TableHeader({ ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <thead {...props} />;
}
export function TableBody({ ...props }: React.HTMLAttributes<HTMLTableSectionElement>) {
  return <tbody {...props} />;
}
export function TableRow({ className = "", ...props }: React.HTMLAttributes<HTMLTableRowElement>) {
  return <tr className={"border-b transition-colors " + className} {...props} />;
}
export function TableHead({ className = "", ...props }: React.HTMLAttributes<HTMLTableCellElement>) {
  return <th className={"h-10 px-2 text-left align-middle font-medium " + className} {...props} />;
}
export function TableCell({ className = "", ...props }: React.HTMLAttributes<HTMLTableCellElement>) {
  return <td className={"p-2 align-middle " + className} {...props} />;
}
