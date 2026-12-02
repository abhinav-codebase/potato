import { LogoutButton } from "@/features/auth/components/logout-button";
import Logo from "@/shared/components/logo";
import { ModeToggle } from "@/shared/components/ui/mode-toggle";

const DashboardNavbar = () => {
  return (
    <header className="flex h-14 items-center justify-between px-10">
      <Logo />
      <div className="flex items-center gap-4">
        <ModeToggle />
        <LogoutButton />
      </div>
    </header>
  );
};

export default DashboardNavbar;
