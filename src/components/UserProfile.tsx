import clsx from "clsx";

interface UserProfileProps {
  name: string;
  role: string;
  avatarUrl?: string;
  className?: string;
}

export function UserProfile({ name, role, avatarUrl, className }: UserProfileProps) {
  return (
    <div className={clsx("flex items-center gap-2 cursor-pointer", className)} role="button">
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#175CD3] to-[#2E90FA] flex items-center justify-center text-white font-semibold overflow-hidden">
        {avatarUrl ? (
          <img src={avatarUrl} alt={name} className="w-full h-full object-cover" />
        ) : (
          name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()
        )}
      </div>

      <div className="text-left">
        <div className="text-sm font-semibold text-[#344054]">{name}</div>
        <div className="text-xs text-[#475467]">{role}</div>
      </div>

      <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  );
}

