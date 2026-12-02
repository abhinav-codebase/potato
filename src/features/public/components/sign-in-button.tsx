import Link from "next/link";
import { Button } from "@/shared/components/ui/button";

const SignInBtn = () => {
  return (
    <Link href={"/signin"}>
      <Button variant={"ghost"}>Signin</Button>
    </Link>
  );
};

export default SignInBtn;
