import { useCallback, useState } from "react";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Work } from "./components/Work";
import { Process } from "./components/Process";
import { Ideas } from "./components/Ideas";
import { Experience } from "./components/Experience";
import { FAQ } from "./components/FAQ";
import { Inquiry } from "./components/Inquiry";
import { Footer } from "./components/Footer";
import { BlogModal, BookingModal, PrivacyModal } from "./components/Overlays";
import { useReveal } from "./components/ui";
import { ScrollFX } from "./components/ScrollFX";

const clients = ["VisaMOTion", "VisaHOBe", "First Fly CRM", "Axiom Visa", "NSpace", "Nspace Visa", "Luna Agent", "Visa Sentinel"];

function ClientStrip() {
  return (
    <section aria-label="Selected clients" className="border-y border-line bg-white py-4">
      <div className="wrap-wide flex items-center gap-6 overflow-hidden">
        <p className="shrink-0 font-mono text-[9.5px] uppercase tracking-[0.12em] text-soft">Selected clients</p>
        <div
          className="marquee relative flex-1 overflow-hidden"
          style={{
            maskImage: "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
          }}
        >
          <div className="marquee-track flex w-max items-center gap-7">
            {[...clients, ...clients].map((client, index) => (
              <span key={`${client}-${index}`} className="flex items-center gap-7 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.08em] text-muted">
                {client}
                <span className="h-1 w-1 rounded-full bg-line-strong" aria-hidden />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  const [booking, setBooking] = useState(false);
  const [blog, setBlog] = useState(false);
  const [privacy, setPrivacy] = useState(false);

  useReveal();

  const openBooking = useCallback(() => setBooking(true), []);
  const closeBooking = useCallback(() => setBooking(false), []);
  const openBlog = useCallback(() => setBlog(true), []);
  const closeBlog = useCallback(() => setBlog(false), []);
  const openPrivacy = useCallback(() => setPrivacy(true), []);
  const closePrivacy = useCallback(() => setPrivacy(false), []);

  return (
    <div id="top" className="relative min-h-screen bg-page">
      <a
        href="#main"
        className="sr-only left-4 top-4 z-[200] rounded-full bg-button px-4 py-2 text-[13px] text-white focus:not-sr-only focus:fixed"
      >
        Skip to main content
      </a>

      <ScrollFX />
      <Nav onBook={openBooking} onBlog={openBlog} />

      <main id="main">
        <Hero onBook={openBooking} />
        <About />
        <Work />
        <ClientStrip />
        <Process onBook={openBooking} />
        <Ideas />
        <Experience onBook={openBooking} />
        <FAQ />
        <Inquiry onBook={openBooking} />
      </main>

      <Footer onBook={openBooking} onPrivacy={openPrivacy} onBlog={openBlog} />

      <BookingModal open={booking} onClose={closeBooking} />
      <BlogModal open={blog} onClose={closeBlog} />
      <PrivacyModal open={privacy} onClose={closePrivacy} />
    </div>
  );
}
