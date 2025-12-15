import dynamic from 'next/dynamic';

const Navbar = dynamic(() => import('@/components/Navbar'));

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className='flex items-center justify-center flex-col relative'>
      <Navbar />
      {children}
    </section>
  );
}
