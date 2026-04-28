import Footer from '@/components/layouts/Footer';
import Header from '@/components/layouts/Header';

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 bg-background-primary">
        {children}
      </main>
      <Footer />
    </div>
  );
}
