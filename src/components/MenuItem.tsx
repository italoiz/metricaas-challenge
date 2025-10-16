import clsx from "clsx";

interface MenuItemProps {
  label: string;
  active?: boolean;
  disabled?: boolean;
  comingSoon?: boolean;
}

export function MenuItem({ label, active, disabled, comingSoon }: MenuItemProps) {
  return (
    <div
      className="inline-flex items-center gap-2 cursor-pointer"
      role="button"
    >
      <span
        className={clsx('text-base', {
          'text-[#344054] font-medium': active === false && disabled === false,
          'font-bold text-[#175CD3]': active === true,
          'text-[#98A2B3] font-medium': disabled === true
        })}
      >
        {label}
      </span>
      {comingSoon && (
        <span className="text-xs text-[#98A2B3] bg-gray-100 px-2 py-0.5 rounded">
          Em breve
        </span>
      )}
    </div>
  );
}

