'use client';

import React from 'react';
import Link from 'next/link';
import { Menu, Paintbrush, Info, BookOpen } from 'lucide-react';
import { ArtventuraLogo } from '@/components/icons/artventura-logo';
import { InstagramIcon } from '@/components/icons/instagram';
import { SpotifyIcon } from '@/components/icons/spotify';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

const mainNav = [
  { href: '#about', label: 'About Us', icon: Info },
  { href: '#blog', label: 'Blog', icon: BookOpen },
];

const socialNav = [
    { href: '#artventura', label: 'ArtVentura', icon: Paintbrush },
    { href: '#instagram', label: 'Instagram', icon: InstagramIcon },
    { href: '#spotify', label: 'Spotify', icon: SpotifyIcon },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2">
            <ArtventuraLogo className="h-8 w-auto text-foreground" />
            <span className="sr-only">ArtVentura Hub Home</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {mainNav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="font-medium transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="hidden md:flex items-center gap-4">
            {socialNav.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground transition-colors hover:text-primary"
              >
                <item.icon className="h-5 w-5" />
                <span className="sr-only">{item.label}</span>
              </Link>
            ))}
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full max-w-sm">
                <div className="p-4">
                    <Link href="/">
                        <ArtventuraLogo className="h-8 w-auto text-foreground mb-8" />
                    </Link>
                    <nav className="flex flex-col gap-6 text-lg font-medium">
                        {[...mainNav, ...socialNav].map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="flex items-center gap-4 text-muted-foreground transition-colors hover:text-primary"
                        >
                            {item.icon && <item.icon className="h-6 w-6" />}
                            <span>{item.label}</span>
                        </Link>
                        ))}
                    </nav>
                </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
