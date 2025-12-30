'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  useSidebar,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  Users,
  FileText,
  BarChart3,
  Settings,
  Shield,
  LogOut,
  Atom,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Separator } from './ui/separator';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/users', icon: Users, label: 'User Management' },
  { href: '/content', icon: FileText, label: 'Content' },
  { href: '/reports', icon: BarChart3, label: 'Analytics' },
  { href: '/settings', icon: Settings, label: 'Settings' },
];

export function SidebarNav() {
  const pathname = usePathname();
  const { state } = useSidebar();
  const getImage = (id: string) => PlaceHolderImages.find(img => img.id === id)?.imageUrl;


  return (
    <>
      <SidebarHeader>
        <div className="flex h-8 items-center gap-2 px-2">
          <Atom className="h-6 w-6 text-primary" />
          <span
            className="font-headline text-lg font-bold group-data-[collapsible=icon]:hidden"
            data-testid="app-name"
          >
            Nova Admin
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} legacyBehavior passHref>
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
      <SidebarFooter className="flex flex-col">
        <Separator className="mb-2" />
        <div className="flex items-center justify-between gap-2 p-2">
           <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarImage src={getImage('avatar1')} alt="Admin" data-ai-hint="person face" />
              <AvatarFallback>A</AvatarFallback>
            </Avatar>
            <div className="flex flex-col group-data-[collapsible=icon]:hidden">
              <span className="text-sm font-semibold">Admin User</span>
              <span className="text-xs text-muted-foreground">admin@nova.com</span>
            </div>
           </div>
          <SidebarTrigger className="group-data-[collapsible=icon]:flex hidden" />
        </div>
      </SidebarFooter>
    </>
  );
}
