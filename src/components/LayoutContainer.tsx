interface LayoutContainerProps {
  children: React.ReactNode;
}

export function LayoutContainer({ children }: LayoutContainerProps) {
  return (
    <div className="flex h-screen flex-col bg-gray-50">
      {children}
    </div>
  );
}

