import { MapPin, Phone, Mail, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer id="visit" className="bg-ash text-bone pt-24 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="md:col-span-2 max-w-sm">
          <h3 className="font-serif text-4xl text-glow mb-5">Agni & Aroma</h3>
          <p className="text-sm text-bone/60 leading-relaxed mb-6">
            A tribute to the sacred fire that fuels the soul. Authentic, smoke-infused
            Indian cooking from the heart of the hearth.
          </p>
          <a
            href="https://instagram.com"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-glow hover:text-fire transition-colors"
          >
            <Instagram className="size-4" strokeWidth={1.5} /> @agniaroma
          </a>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.25em] font-semibold text-glow mb-5">
            Visit Us
          </h4>
          <address className="text-sm text-bone/60 not-italic leading-loose">
            <span className="flex items-start gap-2 mb-2">
              <MapPin className="size-4 mt-0.5 shrink-0 text-glow/70" strokeWidth={1.5} />
              42 Hearth Lane, Bandra West<br />Mumbai 400050
            </span>
            <span className="flex items-center gap-2 mb-2">
              <Phone className="size-4 shrink-0 text-glow/70" strokeWidth={1.5} />
              +91 22 6789 0124
            </span>
            <span className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-glow/70" strokeWidth={1.5} />
              hello@agniaroma.in
            </span>
          </address>
        </div>

        <div>
          <h4 className="text-[10px] uppercase tracking-[0.25em] font-semibold text-glow mb-5">
            Kitchen Hours
          </h4>
          <ul className="text-sm text-bone/60 leading-loose">
            <li className="flex justify-between"><span>Tue – Thu</span><span>17:00 – 22:30</span></li>
            <li className="flex justify-between"><span>Fri – Sat</span><span>12:00 – 23:30</span></li>
            <li className="flex justify-between"><span>Sunday</span><span>12:00 – 21:00</span></li>
            <li className="flex justify-between text-fire"><span>Monday</span><span>Closed</span></li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto pt-8 border-t border-bone/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-bone/40">
        <p>© 2026 Agni & Aroma · Forged in Mumbai</p>
        <p>Hand-fired website by your local developer</p>
      </div>
    </footer>
  );
}
