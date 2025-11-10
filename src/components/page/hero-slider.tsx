'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from '@/components/ui/carousel';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const sliderImages = PlaceHolderImages.filter((img) => img.id.startsWith('slider-'));

export function HeroSlider() {
  const [api, setApi] = React.useState<CarouselApi>();
  const [current, setCurrent] = React.useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoplay = React.useCallback(() => {
    stopAutoplay();
    intervalRef.current = setInterval(() => {
      api?.scrollNext();
    }, 5000);
  }, [api]);

  const stopAutoplay = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
  };

  useEffect(() => {
    if (!api) {
      return;
    }

    setCurrent(api.selectedScrollSnap());
    startAutoplay();

    const onSelect = () => {
        setCurrent(api.selectedScrollSnap());
    };
    
    const onPointerDown = () => {
        stopAutoplay();
    }
    
    const onReinit = () => {
        setCurrent(api.selectedScrollSnap());
        startAutoplay();
    }

    api.on('select', onSelect);
    api.on('pointerDown', onPointerDown);
    api.on('reInit', onReinit);


    return () => {
      api.off('select', onSelect);
      api.off('pointerDown', onPointerDown);
      api.off('reInit', onReinit);
      stopAutoplay();
    };
  }, [api, startAutoplay]);

  return (
    <section 
        className="relative w-full h-[60vh] md:h-[calc(100vh-4rem)] max-h-[800px] overflow-hidden group"
        onMouseEnter={stopAutoplay}
        onMouseLeave={startAutoplay}
        onFocus={stopAutoplay}
        onBlur={startAutoplay}
        aria-roledescription="carousel"
        aria-label="Artistic images"
    >
      <Carousel setApi={setApi} className="w-full h-full">
        <CarouselContent>
          {sliderImages.map((img, index) => (
            <CarouselItem key={img.id}>
              <div className="relative w-full h-full">
                <Image
                  src={img.imageUrl}
                  alt={img.description}
                  fill
                  className="object-cover"
                  priority={index === 0}
                  data-ai-hint={img.imageHint}
                />
                <div className="absolute inset-0 bg-black/40" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex opacity-0 group-hover:opacity-100 transition-opacity" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex opacity-0 group-hover:opacity-100 transition-opacity" />
      </Carousel>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 flex space-x-2">
        {sliderImages.map((_, index) => (
          <button
            key={index}
            onClick={() => api?.scrollTo(index)}
            className={`h-2 w-2 rounded-full transition-all duration-300 ${
              current === index ? 'w-4 bg-primary' : 'bg-white/50 hover:bg-white'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
