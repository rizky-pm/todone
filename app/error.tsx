'use client';

import { Button } from '@/components/ui/button';
import { TypographyH1, TypographyMuted } from '@/components/ui/typography';
import { ArrowLeft, RefreshCcw } from 'lucide-react';
import { useRouter } from 'next/navigation';

const Error = ({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) => {
  const router = useRouter();

  return (
    <section className='w-full h-[calc(100vh-72px)] text-center flex flex-col justify-center items-center'>
      <TypographyH1>Oops!</TypographyH1>
      <TypographyMuted className='text-md md:text-lg'>
        {error.message}
      </TypographyMuted>

      <div className='mt-5 space-x-4'>
        <Button
          variant={'outline'}
          onClick={() => {
            reset();
          }}
        >
          <RefreshCcw /> Refresh
        </Button>
        <Button
          onClick={() => {
            router.back();
          }}
        >
          <ArrowLeft /> Go back
        </Button>
      </div>
    </section>
  );
};

export default Error;
