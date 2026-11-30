"use client";

import {
  IconBrandGithub,
  IconMoon,
  IconSearch,
  IconSun,
} from "@tabler/icons-react";
import Link from "next/link";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { MainNav } from "./main-nav";
import { MobileNav } from "./mobile-nav";

import { useSpotlight } from "@/components/layout/spotlight-provider";
import { Button } from "@/components/ui/button";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { LogoMark } from "@/components/layout/logo";

export function PublicHeader() {
  const { setTheme, resolvedTheme } = useTheme();
  // next-themes only knows the theme on the client, so anything that depends
  // on it must wait for mount to match the server HTML.
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  const isDark = resolvedTheme === "dark";
  const { open: openSpotlight } = useSpotlight();

  return (
    <header className="border-border bg-background/80 sticky top-0 z-40 border-b backdrop-blur">
      <div className="app-container flex h-14 items-center gap-6">
        <div className="flex items-center gap-2">
          <MobileNav />
          <Link
            href="/"
            aria-label="PatternBase home"
            className="text-foreground flex items-center gap-2"
          >
            <LogoMark />
            <span className="text-lg font-semibold">PatternBase</span>
          </Link>
        </div>

        <MainNav />

        <div className="ml-auto flex items-center gap-1">
          <Button
            variant="ghost"
            size="default"
            onClick={openSpotlight}
            aria-label="Search patterns"
            className="text-foreground/80 bg-input/50 hover:bg-input/70 justify-start gap-2 px-2.5"
          >
            <IconSearch className="size-4" />
            <span className="hidden sm:inline">Search patterns...</span>
            <KbdGroup className="hidden sm:inline-flex">
              <Kbd>Ctrl</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            aria-label={
              mounted
                ? isDark
                  ? "Switch to light theme"
                  : "Switch to dark theme"
                : "Toggle theme"
            }
            onClick={() => {
              setTheme(isDark ? "light" : "dark");
            }}
            className="text-muted-foreground"
          >
            {mounted ? (
              isDark ? (
                <IconSun className="size-[18px]" />
              ) : (
                <IconMoon className="size-[18px]" />
              )
            ) : (
              <span className="size-[18px]" />
            )}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            asChild
            aria-label="GitHub"
            className="text-muted-foreground"
          >
            <a
              href="https://github.com/kelvink96/pattern-base"
              target="_blank"
              rel="noopener noreferrer"
            >
              <IconBrandGithub className="size-[18px]" />
            </a>
          </Button>
        </div>
      </div>
    </header>
  );
}
