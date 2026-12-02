import Logo from "@/shared/components/logo";
import { ModeToggle } from "@/shared/components/ui/mode-toggle";
import GetStartedBtn from "./get-started-button";
import SignInBtn from "./sign-in-button";

const PublicNavbar = () => {
  return (
    <header className="flex h-14 items-center justify-between px-10">
      <Logo />
      <div className="flex items-center gap-4">
        <ModeToggle />
        <SignInBtn />
        <GetStartedBtn />
      </div>
    </header>
  );
};

export default PublicNavbar;
