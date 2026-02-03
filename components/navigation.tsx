import { links } from "@/constants";
import Link from "next/link";
import { FaCloud } from "react-icons/fa";
import { Button } from "./ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "./ui/popover";
import { cn } from "@/lib/utils";
import { IoMdMenu } from "react-icons/io";

export const NavBar = () => {
  return (
    <header className="h-16 bg-background/10 backdrop-blur-lg shadow px-4 sticky top-0 z-50">
      <section
        aria-label="Navigation"
        className="container mx-auto h-full *:not-first:h-full flex items-center justify-between"
      >
        <Link href="/">
          <Logo />
        </Link>
        <NavContent />
        <MobileNav />
      </section>
    </header>
  );
};

export const Logo = () => {
  return (
    <section
      aria-label="Logo section"
      className="inline-flex gap-3 items-center text-2xl font-semibold"
    >
      <FaCloud className="text-primary" />
      <span>Cloud Scope</span>
    </section>
  );
};

export const MobileNav = () => {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="ghost" className="md:hidden">
          <IoMdMenu />
        </Button>
      </PopoverTrigger>
      <PopoverContent>
        <NavContent isMobile />
      </PopoverContent>
    </Popover>
  );
};

export const NavContent = ({ isMobile }: { isMobile?: boolean }) => {
  return (
    <nav
      aria-label="Navigation links"
      className={cn("hidden md:flex flex-row gap-4 items-center", {
        "flex flex-col items-start [&_section]:w-full": isMobile,
      })}
    >
      {links.map(({ name, href }) => (
        <Link
          key={name}
          href={href}
          className="text-sm capitalize font-medium text-zinc-600 hover:text-zinc-900 dark:text-white dark:hover:text-zinc-100"
        >
          {name}
        </Link>
      ))}

      <section
        aria-label="Navigation actions"
        className="flex flex-col *:flex *:w-full md:flex-row md:ml-4 gap-2 items-center"
      >
        <Link href="/auth/login">
          <Button variant="outline" className="hover:bg-ring/10 flex-1">
            I've an account
          </Button>
        </Link>
        <Link href="/auth/signup">
          <Button className="flex-1">Create me an account</Button>
        </Link>
      </section>
    </nav>
  );
};
