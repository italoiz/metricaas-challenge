import clsx from "clsx";

interface TopMenuProps {
  className?: string;
  items: {
    label: string;
    active?: boolean;
  }[];
}

export function TopMenu({ items, className }: TopMenuProps) {
  return (
    <nav className={clsx("inline-flex items-center gap-2", className)}>
      {items.map((item, index) => (
        <a
          key={index}
          href="#"
          className={clsx(
            "text-sm font-medium transition-colors text-[#344054] hover:text-[#2E90FA] px-3 py-2 rounded-lg",
            {
              'text-[#2E90FA] bg-[#EFF8FF]': item.active
            }
          )}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}

