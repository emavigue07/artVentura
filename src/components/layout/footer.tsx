import Link from 'next/link';
import { ArtventuraLogo } from '@/components/icons/artventura-logo';
import { FacebookIcon } from '@/components/icons/facebook';
import { InstagramIcon } from '@/components/icons/instagram';
import { SpotifyIcon } from '@/components/icons/spotify';
import { XLogoIcon } from '@/components/icons/x-logo';

const socialLinks = [
  { href: '#', icon: InstagramIcon, label: 'Instagram' },
  { href: '#', icon: SpotifyIcon, label: 'Spotify' },
  { href: '#', icon: FacebookIcon, label: 'Facebook' },
  { href: '#', icon: XLogoIcon, label: 'X' },
];

export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t">
      <div className="container py-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <ArtventuraLogo className="h-7 w-auto text-foreground" />
            <p className="text-sm text-muted-foreground">
              &copy; {new Date().getFullYear()} ArtVentura Hub. All Rights Reserved.
            </p>
          </div>
          <nav className="flex items-center gap-4 text-sm font-medium">
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link>
          </nav>
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <link.icon className="h-5 w-5" />
                <span className="sr-only">{link.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
