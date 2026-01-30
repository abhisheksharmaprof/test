import { LoginForm } from '@/components/auth/login-form';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';

export default function Home() {
  const bgImage = PlaceHolderImages.find(p => p.id === 'login-background');

  return (
    <main className="relative min-h-screen">
      {bgImage && (
        <Image
          src={bgImage.imageUrl}
          alt={bgImage.description}
          fill
          className="object-cover"
          data-ai-hint={bgImage.imageHint}
          priority
        />
      )}
      <div className="relative z-10 bg-background/60 backdrop-blur-sm">
        <LoginForm />
      </div>
    </main>
  );
}
