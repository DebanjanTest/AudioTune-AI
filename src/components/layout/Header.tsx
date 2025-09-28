import { Music4 } from 'lucide-react';
import type { FC } from 'react';

export const Header: FC = () => {
  return (
    <header className="bg-card/80 backdrop-blur-sm sticky top-0 z-40 border-b">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <Music4 className="h-8 w-8 text-primary" />
            <h1 className="ml-3 text-2xl font-bold text-foreground font-headline">
              AudioTune AI
            </h1>
          </div>
        </div>
      </nav>
    </header>
  );
};
