import React, { useEffect, useMemo, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenuToggle, NavbarMenu, NavbarMenuItem, Input, Button, Avatar, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Badge, Switch, Card, CardBody, CardHeader, CardFooter, Divider, Popover, PopoverTrigger, PopoverContent, Tooltip, User } from "@heroui/react";
import {
  HomeIcon,
  PlusIcon,
  BellIcon,
  MagnifyingGlassIcon,
  BookmarkIcon,
  Cog6ToothIcon,
  ChevronDownIcon,
  CalendarIcon
} from "@heroicons/react/24/outline";

export default function Layout({ children }) {
  const location = useLocation();
  const [search, setSearch] = useState("");
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.localStorage.getItem('theme') !== 'light';
    }
    return true;
  });
  const [notifications, setNotifications] = useState(["Welcome to Expense Tracker System!"]); // example

  const navItems = useMemo(() => [
    { to: "/", label: "Home", icon: HomeIcon },
    { to: "/add-expense", label: "Add Expense", icon: PlusIcon },
    { to: "/reports", label: "Reports", icon: CalendarIcon },
    { to: "/categories", label: "Categories", icon: BookmarkIcon },
    { to: "/settings", label: "Settings", icon: Cog6ToothIcon }
  ], []);

  useEffect(() => {
    const theme = isDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme === 'dark' ? '' : 'light');
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('theme', theme);
    }
  }, [isDark]);

  function handleThemeToggle(next) {
    setIsDark(Boolean(next));
  }

  return (
    <div className="min-h-screen bg-[var(--color-background)] text-[var(--color-text)]">
      <div className="grid grid-cols-1 lg:grid-cols-[16rem_1fr] gap-4 p-4">
        {/* Sidebar */}
        <aside className="hidden lg:block">
          <Card className="h-full bg-[var(--color-surface)] border border-[var(--color-border)] rounded-2xl shadow-primary">
            <CardHeader className="px-6 py-5 border-b border-[var(--color-border)] flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--color-primary)]/20 flex items-center justify-center">
                <span className="text-[var(--color-primary)] font-bold">ET</span>
              </div>
              <div className="flex-1">
                <h1 className="text-[var(--color-text)] text-lg font-semibold">Expense Tracker System</h1>
                <p className="text-xs text-[var(--color-text)]/70">Track • Analyze • Save</p>
              </div>
            </CardHeader>
            <CardBody className="px-4 py-4 flex flex-col gap-2">
              {navItems.map((item) => (
                <NavLink key={item.to} to={item.to} className={({isActive}) => `${isActive ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)]" : "text-[var(--color-text)] hover:bg-[var(--color-primary)]/10 hover:text-[var(--color-primary)]"} flex items-center gap-3 rounded-xl px-3 py-2 transition-colors`} activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary)]">
                  <item.icon className="w-5 h-5 text-inherit" />
                  <span className="text-sm font-medium text-inherit">{item.label}</span>
                </NavLink>
              ))}
              <Divider className="my-3 bg-[var(--color-border)]" />
              <div className="rounded-xl p-3 bg-[var(--color-background)] border border-[var(--color-border)]">
                <p className="text-[var(--color-text)] text-sm font-semibold mb-1">Tip</p>
                <p className="text-[var(--color-text)]/80 text-xs">Use the Quick Add on the dashboard to log expenses faster.</p>
              </div>
            </CardBody>
            <CardFooter className="px-4 py-4 border-t border-[var(--color-border)]">
              <div className="flex items-center gap-3">
                <Avatar name="E" className="w-8 h-8" />
                <div className="flex-1 min-w-0">
                  <p className="text-[var(--color-text)] text-sm font-medium truncate">Emma Miller</p>
                  <p className="text-[var(--color-text)]/70 text-xs truncate">emma@example.com</p>
                </div>
                <Dropdown>
                  <DropdownTrigger>
                    <Button isIconOnly variant="light" className="rounded-xl text-[var(--color-text)]">
                      <ChevronDownIcon className="w-5 h-5 text-[var(--color-text)]" />
                    </Button>
                  </DropdownTrigger>
                  <DropdownMenu aria-label="User menu" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl" }}>
                    <DropdownItem key="profile" className="text-[var(--color-text)]">Profile</DropdownItem>
                    <DropdownItem key="settings" className="text-[var(--color-text)]">Settings</DropdownItem>
                    <DropdownItem key="logout" className="text-[var(--color-text)]" color="danger">Logout</DropdownItem>
                  </DropdownMenu>
                </Dropdown>
              </div>
            </CardFooter>
          </Card>
        </aside>

        {/* Main area */}
        <div className="flex flex-col gap-4 min-h-[80vh]">
          {/* Header Bar */}
          <Navbar maxWidth="xl" className="sticky top-0 z-40 backdrop-blur-md bg-[var(--color-background)]/80 text-[var(--color-text)] border border-[var(--color-border)] rounded-2xl shadow-lg">
            <NavbarContent justify="start">
              <NavbarMenuToggle className="text-[var(--color-text)] lg:hidden" />
              <NavbarBrand className="pl-4 lg:hidden">
                <Link to="/" className="text-[var(--color-text)] font-bold text-base">Expense Tracker System</Link>
              </NavbarBrand>
            </NavbarContent>
            <NavbarContent justify="center" className="hidden md:flex">
              <Input
                value={search}
                onValueChange={setSearch}
                label="Search"
                placeholder="Search expenses, categories..."
                startContent={<MagnifyingGlassIcon className="w-4 h-4 text-[var(--color-text)]" />}
                classNames={{
                  base: "w-[420px]",
                  inputWrapper: "bg-[var(--color-surface)] border border-[var(--color-border)] rounded-xl input-focus-primary",
                  input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/60",
                  label: "text-[var(--color-text)]"
                }}
              />
            </NavbarContent>
            <NavbarContent justify="end" className="pr-3 gap-2">
              <Tooltip content={isDark ? "Switch to light" : "Switch to dark"}>
                <Switch
                  size="sm"
                  isSelected={isDark}
                  onValueChange={handleThemeToggle}
                  classNames={{
                    wrapper: "rounded-xl",
                    thumb: "text-[var(--color-text)]"
                  }}
                >
                  <span className="sr-only text-[var(--color-text)]">Theme</span>
                </Switch>
              </Tooltip>

              <Dropdown>
                <DropdownTrigger>
                  <Button isIconOnly variant="light" className="rounded-xl relative">
                    <BellIcon className="w-5 h-5 text-[var(--color-text)]" />
                    {notifications.length > 0 && (
                      <Badge content={notifications.length} color="danger" className="absolute -top-1 -right-1" />
                    )}
                  </Button>
                </DropdownTrigger>
                <DropdownMenu aria-label="Notifications" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[260px]" }}>
                  {notifications.length === 0 ? (
                    <DropdownItem key="empty" className="text-[var(--color-text)]">No new notifications</DropdownItem>
                  ) : (
                    notifications.map((n, idx) => (
                      <DropdownItem key={`n-${idx}`} className="text-[var(--color-text)]">{n}</DropdownItem>
                    ))
                  )}
                </DropdownMenu>
              </Dropdown>

              <Dropdown>
                <DropdownTrigger>
                  <Button variant="light" className="rounded-xl px-2">
                    <div className="flex items-center gap-2">
                      <Avatar name="E" className="w-7 h-7" />
                      <ChevronDownIcon className="w-4 h-4 text-[var(--color-text)]" />
                    </div>
                  </Button>
                </DropdownTrigger>
                <DropdownMenu aria-label="User actions" classNames={{ base: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl min-w-[200px]" }}>
                  <DropdownItem key="profile" className="text-[var(--color-text)]">My Profile</DropdownItem>
                  <DropdownItem key="settings" className="text-[var(--color-text)]">Settings</DropdownItem>
                  <DropdownItem key="logout" className="text-[var(--color-text)]" color="danger">Logout</DropdownItem>
                </DropdownMenu>
              </Dropdown>
            </NavbarContent>
            <NavbarMenu className="bg-[var(--color-background)]/90 backdrop-blur-md border-t border-[var(--color-border)] rounded-2xl p-4 lg:hidden">
              {navItems.map((item) => (
                <NavbarMenuItem key={`m-${item.to}`}> 
                  <NavLink to={item.to} className={({isActive}) => `${isActive ? "bg-[var(--color-primary)]/15 text-[var(--color-primary)]" : "text-[var(--color-text)] hover:bg-[var(--color-primary)]/10 hover:text-[var(--color-primary)]"} flex items-center gap-3 rounded-xl px-3 py-2 transition-colors`} activeClassName="bg-[var(--color-primary)]/15 text-[var(--color-primary)]">
                    <item.icon className="w-5 h-5 text-inherit" />
                    <span className="text-sm font-medium text-inherit">{item.label}</span>
                  </NavLink>
                </NavbarMenuItem>
              ))}
            </NavbarMenu>
          </Navbar>

          <main className="flex-1 rounded-2xl">{children}</main>
        </div>
      </div>
    </div>
  );
}