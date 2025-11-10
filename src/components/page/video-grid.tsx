import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const videoData = [
  {
    id: 'video-1',
    title: 'Digital Painting Timelapse',
    description: 'Watch a concept artist bring a fantasy world to life.',
    videoSrc: 'https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4',
    link: 'https://archive.org/details/BigBuckBunny_124',
  },
  {
    id: 'video-2',
    title: 'The Art of Pottery',
    description: 'A soothing look at the craft of wheel-thrown pottery.',
    videoSrc: 'https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4',
    link: 'https://archive.org/details/BigBuckBunny_124',
  },
  {
    id: 'video-3',
    title: 'Street Art Documentary',
    description: 'Explore the vibrant and ephemeral world of street art.',
    videoSrc: 'https://archive.org/download/BigBuckBunny_124/Content/big_buck_bunny_720p_surround.mp4',
    link: 'https://archive.org/details/BigBuckBunny_124',
  },
];

const videoPosters = PlaceHolderImages.filter((img) => img.id.startsWith('video-'));

export function VideoGrid() {
  return (
    <section className="bg-secondary/50 py-16 md:py-24">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Featured Content</h2>
          <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
            Dive into our curated collection of videos celebrating the artistic process and creative storytelling.
          </p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {videoData.map((video) => {
            const poster = videoPosters.find((p) => p.id === video.id);
            return (
              <Card key={video.id} className="overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <CardHeader className="p-0 relative">
                  <div className="aspect-video relative">
                    <video
                      controls
                      poster={poster?.imageUrl}
                      className="w-full h-full object-cover"
                      preload="metadata"
                      aria-label={video.title}
                    >
                      <source src={video.videoSrc} type="video/mp4" />
                      Your browser does not support the video tag. Watch on{' '}
                      <Link href={video.link} className="underline hover:text-primary">
                        Internet Archive
                      </Link>
                      .
                    </video>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <CardTitle className="font-headline text-xl mb-2">{video.title}</CardTitle>
                  <CardDescription>{video.description}</CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
