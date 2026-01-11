import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Takedown Tool — Request Removal of Non-Consensual Images',
  description: 'A private tool to help you request removal of non-consensual intimate images from major platforms. Your data never leaves your browser.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <div className="min-h-screen flex flex-col">
          <main className="flex-1">
            {children}
          </main>
          <footer className="py-6 text-center text-sm text-gray-500">
            <p>Your data stays on your device. Nothing is sent to any server.</p>
          </footer>
        </div>
      </body>
    </html>
  );
}
