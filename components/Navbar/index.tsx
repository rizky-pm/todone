'use client';

import { Menu, Plus } from 'lucide-react';
import { Button } from '../ui/button';
import { TypographySmall } from '../ui/typography';
import { usePathname } from 'next/navigation';
import useIsLandingPage from '@/hooks/useIsLandingPage';
import { useBreakpoints } from '@/hooks/useBreakpoints';
import Link from 'next/link';

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import dynamic from 'next/dynamic';

const UserAvatar = dynamic(() => import('./UserAvatar'));

const AuthButtons = () => {
  return (
    <div className='space-x-2'>
      <Button variant='outline' asChild>
        <Link href={'/sign-in'} prefetch>
          Sign in
        </Link>
      </Button>
      <Button asChild>
        <Link href={'/sign-up'}>Get started</Link>
      </Button>
    </div>
  );
};

const NavbarTitle = () => {
  return (
    <Link
      href={'/dashboard'}
      className='font-black text-3xl tracking-tighter cursor-pointer'
    >
      todone
    </Link>
  );
};

const NavbarDescription = () => (
  <TypographySmall>Organize your life, one task at a time</TypographySmall>
);

const MobileMenu = () => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button size='icon'>
          <Menu />
        </Button>
      </SheetTrigger>
      <SheetContent className='px-2'>
        <SheetHeader>
          <SheetTitle className='tracking-tighter text-3xl font-black'>
            todone
          </SheetTitle>
          <SheetDescription>
            Organize your life, one task at a time.
          </SheetDescription>
        </SheetHeader>
        <div className='flex flex-col gap-4'>
          <Button asChild>
            <Link href={'/sign-up'}>Get started</Link>
          </Button>
          <Button variant='outline' asChild>
            <Link href={'/sign-in'}>Sign in</Link>
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
};

const Navbar = () => {
  const pathname = usePathname();
  const isLandingPage = useIsLandingPage();
  const { isMediumScreen } = useBreakpoints();

  if (pathname.includes('/sign')) return null;

  return (
    <nav className='flex justify-between items-center h-18'>
      <div className='w-xs md:w-xl lg:w-5xl flex justify-between items-center'>
        <div className='flex flex-col'>
          <NavbarTitle />
          {!isLandingPage && isMediumScreen && <NavbarDescription />}
        </div>

        {isLandingPage ? (
          isMediumScreen ? (
            <AuthButtons />
          ) : (
            <MobileMenu />
          )
        ) : (
          <div className='flex items-center gap-4'>
            {!pathname.includes('/task') && (
              <Button asChild>
                <Link href={'/task/create-new'}>
                  <Plus /> {isMediumScreen ? 'Add Task' : ''}
                </Link>
              </Button>
            )}
            <UserAvatar />
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
