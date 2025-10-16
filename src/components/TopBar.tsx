import { Logo } from "./Logo";
import { TopMenu } from "./TopMenu";
import { UserProfile } from "./UserProfile";

interface TopBarProps {}

export function TopBar({}: TopBarProps) {
  return (
    <div className="w-full h-[60px] bg-white border-b border-gray-200 px-6 py-3">
      <div className="container mx-auto flex items-center">
        <Logo className="flex-1" />

        <TopMenu
          items={[
            { label: 'Visão Geral', active: false },
            { label: 'Métricas', active: true },
            { label: 'Clientes', active: false },
            { label: 'Configurações', active: false },
          ]}
        />

        <UserProfile name="Tiago Costa" role="Vintti" className="flex-1 justify-end" avatarUrl="https://media.licdn.com/dms/image/v2/D4D03AQG0PB6Nazh3sQ/profile-displayphoto-shrink_200_200/profile-displayphoto-shrink_200_200/0/1719038213420?e=1763596800&v=beta&t=K6amL6xnfjiWXKkQVc9y7yTRFmGAZMHgh_5ZsaagAu4" />
      </div>
    </div>
  );
}

