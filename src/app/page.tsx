import Header from '@/components/header';
import { HumanizerForm } from '@/components/humanizer-form';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <Header />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <HumanizerForm />
      </main>
    </div>
  );
}
