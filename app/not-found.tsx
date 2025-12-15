'use client';

import { Button } from '@/components/ui/button';
import {
  TypographyH2,
  TypographyMuted,
  TypographyP,
} from '@/components/ui/typography';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

const NotFound = () => {
  const router = useRouter();

  return (
    <section className='w-screen h-screen flex justify-center items-center flex-col gap-4 px-6 lg:px-0'>
      <TypographyP className='font-extrabold text-8xl lg:text-9xl'>
        404
      </TypographyP>
      <div className='flex flex-col gap-1 justify-center items-center text-center'>
        <TypographyH2>Page not found</TypographyH2>
        <TypographyMuted className='text-base lg:text-lg'>
          The page you are looking for doesn&apos;t exists or has been moved.
        </TypographyMuted>
      </div>

      <Button
        className=''
        size={'lg'}
        onClick={() => {
          router.back();
        }}
      >
        <ArrowLeft /> Go Back
      </Button>
    </section>
  );
};

export default NotFound;
