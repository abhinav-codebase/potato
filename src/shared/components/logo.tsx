import Link from "next/link";

const Logo = () => {
  return (
    <Link href={"/"}>
      <p className="text-lg font-medium tracking-tighter">Potato</p>
    </Link>
  );
};

export default Logo;
