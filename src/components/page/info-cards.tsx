import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Gamepad2, Globe } from 'lucide-react';

export function InfoCards() {
  return (
    <section className="container py-16 md:py-24">
      <div className="grid gap-8 md:grid-cols-2">
        <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <CardHeader className="flex flex-row items-center gap-4 pb-4">
            <div className="bg-primary/20 p-3 rounded-lg">
              <Gamepad2 className="h-8 w-8 text-primary" />
            </div>
            <CardTitle className="font-headline text-2xl md:text-3xl">The Game: ArtVentura</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Embark on a vibrant journey through art history in ArtVentura. Solve creative puzzles, restore masterpieces, and uncover the secrets of legendary artists. It's an adventure where your creativity is your greatest tool.
            </p>
          </CardContent>
        </Card>
        <Card className="hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
          <CardHeader className="flex flex-row items-center gap-4 pb-4">
            <div className="bg-accent/30 p-3 rounded-lg">
              <Globe className="h-8 w-8 text-accent-foreground" />
            </div>
            <CardTitle className="font-headline text-2xl md:text-3xl">Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              ArtVentura Hub is your portal to a world of creativity. We aim to blend the lines between gaming, art, and storytelling, creating an inspiring community for artists and adventurers alike to connect, share, and grow.
            </p>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
