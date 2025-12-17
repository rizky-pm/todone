import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'todone | Authentication',
  description:
    'Secure your account and access your tasks. Log in or sign up to manage your to-dos with todone.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className='h-screen flex justify-center items-center'>
      {children}
    </main>
  );
}
