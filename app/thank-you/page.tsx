import Link from "next/link";
import GrantTimetableAccess from "@/components/GrantTimetableAccess";
import AdsConversionEvent from "@/components/AdsConversionEvent";
import GABookingEvent from "@/components/GABookingEvent";
import IframeEscape from "@/components/IframeEscape";

const HERO_IMG = "/images/hero2.jpg";

export const metadata = {
  title: "You're In! | Kansai Karate Tarragindi",
  description: "Thanks for booking your free trial class at Kansai Karate Tarragindi.",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <GrantTimetableAccess />
      <GABookingEvent />
      <AdsConversionEvent />
      <IframeEscape />
    <section
      className="relative flex items-center justify-center text-white"
      style={{
        minHeight: "calc(100vh - 64px)",
        backgroundImage: `url(${HERO_IMG})`,
        backgroundSize: "cover",
        backgroundPosition: "center 30%",
      }}
    >
      <div className="absolute inset-0" style={{ background: "rgba(10,30,80,0.72)" }} />
      <div className="relative z-10 px-6 max-w-2xl">
        <h1 className="text-5xl md:text-6xl font-bold mb-5">You&rsquo;re in!</h1>
        <p className="text-xl md:text-2xl text-white/90 mb-4 leading-snug">
          We&rsquo;ll contact you ASAP to be sure you&rsquo;re ready for your first visit. We&rsquo;re excited to meet you!
        </p>
        <p className="text-white/70 mb-10">
          Have questions before you meet us? Call{" "}
          <a href="tel:0738485949" className="text-[#FFB800] hover:underline font-semibold">
            07 3848 5949
          </a>
        </p>
        <Link
          href="/"
          className="inline-block border-2 border-white text-white font-bold px-8 py-3 hover:bg-white hover:text-[#5B7DB1] transition-colors uppercase tracking-widest text-sm"
        >
          Back to Home
        </Link>
      </div>
    </section>
    </>
  );
}
