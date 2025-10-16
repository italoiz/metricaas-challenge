import clsx from "clsx";

interface SidebarMenuContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function SidebarMenuContainer({ children, className }: SidebarMenuContainerProps) {
  return (
    <aside className={clsx("w-full max-w-70", className)}>
      <h2 className="text-2xl font-medium text-[#344054] pb-4 mb-4 border-b border-[#EAECF0]">Métricas</h2>
      {children}
    </aside>
  );
}

