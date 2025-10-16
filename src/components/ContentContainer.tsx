import clsx from "clsx";

interface ContentContainerProps {
  children: React.ReactNode;
  className?: string;
}

export function ContentContainer({ children, className }: ContentContainerProps) {
  return (
    <main className={clsx("relative container mx-auto py-8", className)}>
      {children}
    </main>
  );
}

