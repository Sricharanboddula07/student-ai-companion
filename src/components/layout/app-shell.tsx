'use client';

import {
  Bell,
  BookOpen,
  Calendar,
  Home,
  Menu,
  Notebook,
  Settings,
  Target,
  Trophy,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ReactNode, useEffect, useState } from 'react';
import { format } from 'date-fns';

import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../ui/dropdown-menu';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import { CardDescription } from '../ui/card';
import { useAuth } from '@/hooks/use-auth';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/quiz', label: 'Quizzes', icon: Target },
  { href: '/schedule', label: 'Schedule', icon: Calendar },
  { href: '/progress', label: 'Progress', icon: Trophy },
  { href: '/notes', label: 'Notes', icon: Notebook },
];

const today = new Date();
const initialStudyEvents = [
  { date: new Date(today.getFullYear(), today.getMonth(), today.getDate()), title: 'Maths Quiz', topic: 'Algebra' },
  { date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2), title: 'Calculus Quiz Prep', topic: 'Calculus' },
  { date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 4), title: 'Algebra Chapter 5', topic: 'Algebra' },
  { date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 5), title: 'Statistics Project', topic: 'Statistics' },
  { date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 9), title: 'Geometry Review', topic: 'Geometry' },
  { date: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 4), title: 'Review last quiz', topic: 'General' },
];


export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { user, loading, signOut } = useAuth();
  const router = useRouter();

  const [studyEvents] = useState(initialStudyEvents);

  useEffect(() => {
    if (!loading && !user) {
      router.replace('/auth');
    }
  }, [user, loading, router]);

  if (loading) {
    return <div className="flex h-screen items-center justify-center"><p>Loading...</p></div>;
  }
  
  if (!user) {
    return null;
  }

  const todaysEvents = studyEvents.filter(
    (event) => format(event.date, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')
  );

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-2">
            <BookOpen className="text-primary size-7" />
            <div className="flex flex-col">
              <h1 className="text-xl font-bold font-headline">AdaptLearn</h1>
              <CardDescription className="text-xs">Your AI Companion</CardDescription>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <SidebarMenuButton
                  asChild
                  isActive={pathname === item.href}
                  tooltip={item.label}
                  className="justify-start"
                >
                  <Link href={item.href}>
                    <item.icon />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b bg-background/80 px-4 backdrop-blur-sm lg:px-6">
            <SidebarTrigger className="md:hidden">
              <Menu />
            </SidebarTrigger>
            <div className="flex-1" />
            
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  {todaysEvents.length > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-4 w-4 justify-center p-0 text-xs">
                      {todaysEvents.length}
                    </Badge>
                  )}
                  <Bell className="h-5 w-5"/>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <h4 className="font-medium leading-none">Reminders</h4>
                    <p className="text-sm text-muted-foreground">
                      You have {todaysEvents.length} task(s) for today.
                    </p>
                  </div>
                  <div className="grid gap-2">
                    {todaysEvents.length > 0 ? (
                      todaysEvents.map((event, index) => (
                        <div key={index} className="grid grid-cols-[25px_1fr] items-start pb-4 last:mb-0 last:pb-0">
                          <span className="flex h-2 w-2 translate-y-1 rounded-full bg-primary" />
                          <div className="grid gap-1">
                            <p className="font-semibold">{event.title}</p>
                            <p className="text-sm text-muted-foreground">
                              Topic: {event.topic}
                            </p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm text-muted-foreground">No reminders for today.</p>
                    )}
                  </div>
                </div>
              </PopoverContent>
            </Popover>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={user.photoURL || undefined} alt="@user" />
                    <AvatarFallback>{user.displayName?.[0]?.toUpperCase() || user.email?.[0].toUpperCase() || 'U'}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{user.displayName || 'Learner'}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <Link href="/settings">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Settings</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={signOut}>Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
