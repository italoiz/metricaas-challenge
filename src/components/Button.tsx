import clsx from "clsx";

export function Button({ children, active, iconLeft }: { children: React.ReactNode, active?: boolean, iconLeft?: React.ReactNode }) {
  return (
    <button className={clsx("px-2.5 py-1.5 rounded-lg hover:text-[#2E90FA] text-sm font-medium cursor-pointer inline-flex items-center gap-1.5", {
      'bg-[#EFF8FF] text-[#2E90FA]': active,
      'text-[#344054]': !active,
    })}>
      {iconLeft && iconLeft}
      {children}
    </button>
  );
}