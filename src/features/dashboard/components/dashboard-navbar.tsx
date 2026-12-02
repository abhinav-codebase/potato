import { LogoutButton } from "@/features/auth/components/logout-button";
import Logo from "@/shared/components/logo";

const DashboardNavbar = () => {
  return (
    <header className="flex h-14 items-center justify-between px-10">
      <Logo />
      <LogoutButton />
    </header>
  );
};

export default DashboardNavbar;
