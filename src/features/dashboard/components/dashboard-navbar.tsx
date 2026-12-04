import Link from "next/link";
import { LogoutButton } from "@/features/auth/components/logout-button";
import Logo from "@/shared/components/logo";
import { ModeToggle } from "@/shared/components/ui/mode-toggle";

const DashboardNavbar = () => {
  return (
    <header className="flex h-14 items-center justify-between px-10">
      <Logo />
      <div className="flex items-center gap-4">
        <nav>
          <Link
            href={"/my-recipes"}
            className="tracking-tighter underline-offset-2 hover:underline"
          >
            My Recipes
          </Link>
        </nav>
        <ModeToggle />
        <LogoutButton />
      </div>
    </header>
  );
};

export default DashboardNavbar;
