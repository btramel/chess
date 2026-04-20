'use client';

import Chess from '@/state/Chess';

export default function Page() {

  return (
    <main className="min-h-screen bg-neutral-950 text-white flex items-center justify-center p-6">
      <div className="w-full max-w-6xl grid items-center justify-center gap-10">
        <Chess />
      </div>
    </main>
  );
}
