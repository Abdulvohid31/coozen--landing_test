"use client";

import { Menu, Phone, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import { DownloadAppButton } from "./DownloadAppButton";
import type { NavItem } from "./nav-items";
import { NavLinks } from "./NavLinks";

type MobileMenuProps = {
  items: readonly NavItem[];
  navLabel: string;
  title: string;
  openLabel: string;
  closeLabel: string;
  downloadLabel: string;
  phone?: { label: string; number: string; href: string };
};

export function MobileMenu({
  items,
  navLabel,
  title,
  openLabel,
  closeLabel,
  downloadLabel,
  phone,
}: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-10 lg:hidden"
          aria-label={openLabel}
        >
          <Menu aria-hidden />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        showCloseButton={false}
        aria-describedby={undefined}
      >
        <SheetHeader className="flex-row items-center justify-between">
          <SheetTitle>{title}</SheetTitle>
          <SheetClose asChild>
            <Button
              variant="ghost"
              size="icon"
              className="size-10"
              aria-label={closeLabel}
            >
              <X aria-hidden />
            </Button>
          </SheetClose>
        </SheetHeader>
        <nav aria-label={navLabel} className="px-4">
          <NavLinks
            items={items}
            onNavigate={close}
            className="flex flex-col gap-2"
            linkClassName="flex min-h-10 items-center text-base"
          />
        </nav>
        <div className="mt-auto flex flex-col gap-4 p-4">
          {phone && (
            <a
              href={phone.href}
              aria-label={`${phone.label}: ${phone.number}`}
              className="inline-flex min-h-10 items-center gap-2 rounded-md text-sm font-medium text-foreground outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <Phone aria-hidden className="size-5 text-primary" />
              {phone.number}
            </a>
          )}
          <DownloadAppButton
            label={downloadLabel}
            location="mobile_menu"
            onNavigate={close}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}
