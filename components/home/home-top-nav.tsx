"use client";

import { homeNavItems } from "@/lib/home-nav";
import { donateFormUrl } from "@/lib/facts";
import { ChevronDown, Heart, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function HomeTopNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="home-top-nav">
      <div className="home-top-nav-bar">
        <nav aria-label="Primary" className="home-top-nav-desktop">
          <ul className="home-top-nav-list">
            {homeNavItems.map((item, index) => {
              const active =
                pathname === item.href ||
                pathname.startsWith(`${item.href}/`) ||
                (pathname === "/" && index === 0);
              return (
                <li key={item.href} className="home-top-nav-item">
                  <Link
                    href={item.href}
                    className={`home-top-nav-link${active ? " is-active" : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                    {item.children ? (
                      <ChevronDown className="size-3.5 opacity-80" aria-hidden="true" />
                    ) : null}
                  </Link>
                  {item.children ? (
                    <ul className="home-top-dropdown">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link href={child.href} className="home-top-dropdown-link">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>
        <Link href={donateFormUrl} className="home-donate-btn">
          <Heart className="size-4" aria-hidden="true" />
          Give / Donate
        </Link>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="home-top-menu-btn lg:hidden" aria-label="Open menu">
            <Menu aria-hidden="true" />
          </SheetTrigger>
          <SheetContent side="right" className="w-full bg-card sm:max-w-sm">
            <SheetHeader>
              <SheetTitle className="text-left">Menu</SheetTitle>
            </SheetHeader>
            <nav className="flex flex-col gap-4 px-4 pb-8">
              {homeNavItems.map((item) => (
                <div key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="text-lg font-semibold"
                  >
                    {item.label}
                  </Link>
                  {item.children ? (
                    <ul className="mt-2 space-y-1 pl-3">
                      {item.children.map((child) => (
                        <li key={child.href}>
                          <Link
                            href={child.href}
                            onClick={() => setOpen(false)}
                            className="text-sm text-muted-foreground"
                          >
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </div>
              ))}
              <Link href={donateFormUrl} className="btn btn-primary" onClick={() => setOpen(false)}>
                Give / Donate
              </Link>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}