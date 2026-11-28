'use client';

import React from 'react';
import { Photos, PhotoItem } from './photos';

const Sports = () => {
  const activityPhotos: PhotoItem[] = [
    {
      src: '/norty-samurai.jpeg',
      alt: 'Himeji Castle',
      caption: 'Samurai in Himeji Castle',
    },
    {
      src: '/norty-boracay.JPG',
      alt: 'Water activities in Boracay',
      caption: 'Island hopping in Boracay',
    },
    {
      src: '/norty-liberty.jpeg',
      alt: 'Statue of Liberty',
      caption: 'Upclose view of Statue of Liberty',
    },
    {
      src: '/norty-edc.JPG',
      alt: 'EDC Music Festival',
      caption: 'EDC Music Festival in Tokyo',
    },
    {
      src: '/norty-dodgers.JPG',
      alt: 'Dodgers Game',
      caption: 'Dodgers Game in Los Angeles! Cheering for Ohtani!',
    },
    {
      src: '/norty-bday.jpeg',
      alt: 'Birthday in Los Angeles',
      caption: 'Celebrating my birthday in Los Angeles',
    },
    {
      src: '/norty-helmet.JPG',
      alt: 'Helmet diving in Boracay',
      caption: 'First time helmet diving in Boracay!',
    },
    {
      src: '/norty-kyoto.JPG',
      alt: 'Fushimi Inari Shrine',
      caption: 'Fushimi Inari Shrine in Kyoto',
    },
    {
      src: '/norty-park.jpeg',
      alt: 'Central Park',
      caption: 'Morning at Central Park in New York City',
    },
    
  ];

  return (
    <div className="mx-auto w-full">
      <div className="mb-8">
        <h2 className="text-foreground text-3xl font-semibold md:text-4xl">
          My Activities & Interests
        </h2>
        <p className="mt-4 text-muted-foreground">
          When I'm not working on mobile or AI engineering projects, I enjoy traveling and spending time with my friends and family.
          I'm passionate about TECH-HOUSE, HIP-HOP and R&B music, and love spending time outdoors exploring different cultures and places.
          These activities help me stay balanced and inspired.
        </p>
      </div>
      <Photos photos={activityPhotos} />
    </div>
  );
};

export default Sports;
