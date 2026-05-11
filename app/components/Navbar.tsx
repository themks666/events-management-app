import Link from "next/link";

const Navbar = () => {
  return (
    <header className="flex py-5 justify-around">
      <nav>
        <Link href='/'>
        <div className="text-xl font-black text-green-400">Eventor</div>
        </Link>
        <ul className=" flex gap-3">
          <Link href="/">Home</Link>
          <Link href="/event">Events</Link>
          <Link href="create">Create Events</Link>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
