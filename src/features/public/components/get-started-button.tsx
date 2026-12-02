import Link from "next/link";
import { Button } from "@/shared/components/ui/button";

const GetStartedBtn = () => {
  return (
    <Link href={"/signup"}>
      <Button>Get started</Button>
    </Link>
  );
};

export default GetStartedBtn;
