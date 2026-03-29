import BookingFlow from '@/components/booking/BookingFlow';

export const metadata = {
  title: 'Book a Consultation | DermaSync Clinic',
  description: 'Book your appointment with our expert dermatologists online.',
};

export default function BookPage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-50 selection:bg-neutral-800 flex items-center justify-center p-4 sm:p-8">
      {/* Premium background decorations */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-900/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-900/10 blur-[100px] rounded-full mix-blend-screen" />
      </div>
      
      <div className="relative z-10 w-full max-w-2xl mx-auto pt-12 pb-24">
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-light tracking-tight mb-3">
            Request a Consultation
          </h1>
          <p className="text-neutral-400 font-light text-lg max-w-md mx-auto">
            Take the first step toward your skincare goals. Let's find a time that works for you.
          </p>
        </div>

        <BookingFlow />
      </div>
    </main>
  );
}
