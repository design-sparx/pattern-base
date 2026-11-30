"use client";

import {
  IconLayoutDashboard,
  IconLayoutGrid,
  IconStack2,
} from "@tabler/icons-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar";
import {
  blocks,
  getBlocksByUseCase,
  getUseCaseById,
  getVisibleUseCases,
  screens,
} from "@/data/blocks";
import { categories, getPatternsByCategory } from "@/data/patterns";
import { getCategoryIcon } from "@/lib/category-icons";

export function SidebarNav() {
  return (
    <>
      <PatternsNav />
      <BlocksNav />
      <ScreensNav />
    </>
  );
}

function ScreensNav() {
  const pathname = usePathname();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Screens</SidebarGroupLabel>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname === "/screens"}
            tooltip="All screens"
          >
            <Link href="/screens">
              <IconLayoutDashboard />
              <span>All screens</span>
              <SidebarMenuBadge>{screens.length}</SidebarMenuBadge>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>

        {screens.map((screen) => (
          <SidebarMenuItem key={screen.slug}>
            <SidebarMenuButton
              asChild
              isActive={pathname === `/screens/${screen.slug}`}
              tooltip={screen.name}
            >
              <Link href={`/screens/${screen.slug}`}>
                <span aria-hidden>{getUseCaseById(screen.useCase)?.icon}</span>
                <span>{screen.name}</span>
              </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}

function BlocksNav() {
  const pathname = usePathname();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Blocks</SidebarGroupLabel>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname === "/blocks"}
            tooltip="All blocks"
          >
            <Link href="/blocks">
              <IconStack2 />
              <span>All blocks</span>
              <SidebarMenuBadge>{blocks.length}</SidebarMenuBadge>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>

        {getVisibleUseCases().map((useCase) => {
          const useCaseBlocks = getBlocksByUseCase(useCase.id);
          const isOpen =
            pathname === `/blocks/use-case/${useCase.id}` ||
            useCaseBlocks.some((b) => pathname === `/blocks/${b.slug}`);

          return (
            <SidebarMenuItem key={useCase.id}>
              <SidebarMenuButton
                asChild
                isActive={isOpen}
                tooltip={useCase.name}
              >
                <Link href={`/blocks/use-case/${useCase.id}`}>
                  <span aria-hidden>{useCase.icon}</span>
                  <span>{useCase.name}</span>
                  <SidebarMenuBadge>{useCaseBlocks.length}</SidebarMenuBadge>
                </Link>
              </SidebarMenuButton>
              {isOpen ? (
                <SidebarMenuSub>
                  {useCaseBlocks.map((b) => (
                    <SidebarMenuSubItem key={b.slug}>
                      <SidebarMenuSubButton
                        asChild
                        isActive={pathname === `/blocks/${b.slug}`}
                      >
                        <Link href={`/blocks/${b.slug}`}>{b.name}</Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              ) : null}
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}

function PatternsNav() {
  const pathname = usePathname();

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Patterns</SidebarGroupLabel>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton
            asChild
            isActive={pathname === "/patterns"}
            tooltip="All patterns"
          >
            <Link href="/patterns">
              <IconLayoutGrid />
              <span>All patterns</span>
            </Link>
          </SidebarMenuButton>
        </SidebarMenuItem>

        {categories.map((cat) => {
          const Icon = getCategoryIcon(cat.id);
          const catPatterns = getPatternsByCategory(cat.id);
          const isOpen = pathname.includes(`/patterns/${cat.id}`);

          return (
            <SidebarMenuItem key={cat.id}>
              <SidebarMenuButton asChild isActive={isOpen} tooltip={cat.name}>
                <Link href={`/patterns/${cat.id}`}>
                  <Icon />
                  <span>{cat.name}</span>
                  <SidebarMenuBadge>{catPatterns.length}</SidebarMenuBadge>
                </Link>
              </SidebarMenuButton>
              {isOpen ? (
                <SidebarMenuSub>
                  {catPatterns.map((p) => (
                    <SidebarMenuSubItem key={p.id}>
                      <SidebarMenuSubButton
                        asChild
                        isActive={pathname === `/patterns/${cat.id}/${p.slug}`}
                      >
                        <Link href={`/patterns/${cat.id}/${p.slug}`}>
                          {p.name}
                        </Link>
                      </SidebarMenuSubButton>
                    </SidebarMenuSubItem>
                  ))}
                </SidebarMenuSub>
              ) : null}
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </SidebarGroup>
  );
}
