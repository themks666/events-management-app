import { ArrowRight } from "lucide-react";
import Link from "next/link";


const Button = () => {
  return <button className="mx-auto mt-5" id="explore-btn"> <Link href="#event">Explore Events <ArrowRight className="mx-3" width={24} height={24}></ArrowRight> </Link></button>;
};

export default Button;
