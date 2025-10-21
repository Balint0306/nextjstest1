
'use client';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import {
  BookOpen,
  FileText,
  Lightbulb,
  ListTree,
  MessageSquareQuote,
  PanelLeft,
  Users,
  BookCopy,
  Sparkles,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const navItems = [
  { href: '/dashboard/story-ideas', label: 'Történetötletek', icon: Lightbulb },
  { href: '/dashboard/character-ideas', label: 'Karakterötletek', icon: Users },
  { href: '/dashboard/scene-writer', label: 'Jelenetíró', icon: FileText },
  { href: '/dashboard/novel-writer', label: 'Regényíró', icon: BookOpen },
  { href: '/dashboard/book-editor', label: 'Könyvszerkesztő', icon: BookCopy },
  { href: '/dashboard/outline', label: 'Vázlatkészítő', icon: ListTree },
  { href: '/dashboard/book-generator', label: 'Könyvgenerátor', icon: Sparkles },
  { href: '/dashboard/feedback', label: 'AI Visszajelzés', icon: MessageSquareQuote },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const sidebarContent = (
    <>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </>
  );

  return (
    <SidebarProvider>
      <div className="md:hidden flex items-center justify-between p-2 border-b bg-background">
        <Link href="/dashboard">
          <Logo />
        </Link>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <PanelLeft />
              <span className="sr-only">Menü megnyitása</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72 bg-sidebar text-sidebar-foreground">
            {sidebarContent}
          </SheetContent>
        </Sheet>
      </div>
      <div className="flex">
        <div className="hidden md:block">
          <Sidebar collapsible="icon">{sidebarContent}</Sidebar>
        </div>
        <SidebarInset className="flex-1 p-4 md:p-6 lg:p-8">
          {children}
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}
