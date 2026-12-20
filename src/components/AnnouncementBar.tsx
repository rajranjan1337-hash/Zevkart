import React from 'react';
import { useStore } from '../context/StoreContext';

export const AnnouncementBar: React.FC = () => {
  const { settings } = useStore();

  return (
    <div className="bg-sky-700 text-white text-xs sm:text-sm font-medium py-2 px-4 text-center tracking-wide overflow-hidden shadow-inner">
      <div className="animate-marquee whitespace-nowrap">
        {settings.announcementText}
      </div>
    </div>
  );
};
