import clsx from 'clsx';
import { MenuItem } from './MenuItem';

interface SidebarMenuProps {
  title: string;
  comingSoon?: boolean;
  borderBottom?: boolean;
  items: {
    label: string;
    active?: boolean;
    disabled?: boolean;
    comingSoon?: boolean;
  }[];
}

export function SidebarMenu({ title, items, comingSoon, borderBottom = true }: SidebarMenuProps) {
  return (
    <div
      className={clsx("inline-flex flex-col gap-3", {
        "border-b border-[#EAECF0] pb-4": borderBottom
      })}
    >
      <div className="inline-flex items-center gap-2">
        <h3 className="text-sm font-medium text-[#2E90FA] uppercase tracking-wider">
          {title}
        </h3>
        {comingSoon && (
          <span className="text-sm text-[#667085] bg-[#EAECF0] px-3 py-0.5 rounded">
            Em breve
          </span>
        )}
      </div>
      <div className="flex flex-col space-y-3">
        {items.map((item, index) => (
          <MenuItem key={index} {...item} />
        ))}
      </div>
    </div>
  );
}

