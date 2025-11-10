import { HeroSlider } from '@/components/page/hero-slider';
import { InfoCards } from '@/components/page/info-cards';
import { VideoGrid } from '@/components/page/video-grid';

export default function Home() {
  return (
    <>
      <HeroSlider />
      <InfoCards />
      <VideoGrid />
    </>
  );
}
