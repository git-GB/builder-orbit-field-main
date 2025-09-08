import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import Header from "@/components/Header";
import LotusIcon from "@/components/icons/LotusIcon";

const IMAGES = {
  hero: "https://images.pexels.com/photos/5374224/pexels-photo-5374224.jpeg",
  herbsBg: "https://images.pexels.com/photos/6621432/pexels-photo-6621432.jpeg",
  services: {
    abhyanga:
      "https://images.pexels.com/photos/6187639/pexels-photo-6187639.jpeg",
    shirodhara:
      "https://images.pexels.com/photos/6045199/pexels-photo-6045199.jpeg",
    panchakarma:
      "https://images.pexels.com/photos/2833312/pexels-photo-2833312.jpeg",
    pizhichil:
      "https://images.pexels.com/photos/3543680/pexels-photo-3543680.jpeg",
    udvartana:
      "https://images.pexels.com/photos/6220707/pexels-photo-6220707.jpeg",
    facial:
      "https://images.pexels.com/photos/7148527/pexels-photo-7148527.jpeg",
  },
  about: "https://images.pexels.com/photos/6415975/pexels-photo-6415975.jpeg",
  philosophy:
    "https://images.pexels.com/photos/7556610/pexels-photo-7556610.jpeg",
  packages: {
    discovery:
      "https://images.pexels.com/photos/5602461/pexels-photo-5602461.jpeg",
    rejuvenation:
      "https://images.pexels.com/photos/6188032/pexels-photo-6188032.jpeg",
    panchakarma:
      "https://images.pexels.com/photos/6436256/pexels-photo-6436256.jpeg",
    couples:
      "https://images.pexels.com/photos/6667160/pexels-photo-6667160.jpeg",
    membership:
      "https://images.pexels.com/photos/6220707/pexels-photo-6220707.jpeg",
  },
  team: {
    meera:
      "https://images.pexels.com/photos/11384822/pexels-photo-11384822.jpeg",
    radhika:
      "https://images.pexels.com/photos/5234463/pexels-photo-5234463.jpeg",
    lakshmi:
      "https://images.pexels.com/photos/19899319/pexels-photo-19899319.jpeg",
    priya:
      "https://images.pexels.com/photos/10889606/pexels-photo-10889606.jpeg",
    sangeeta:
      "https://images.pexels.com/photos/4151869/pexels-photo-4151869.jpeg",
    vineeth:
      "https://images.pexels.com/photos/11384822/pexels-photo-11384822.jpeg",
  },
  testimonials: {
    kavya:
      "https://images.pexels.com/photos/33729219/pexels-photo-33729219.jpeg",
    rajesh:
      "https://images.pexels.com/photos/14672475/pexels-photo-14672475.jpeg",
    couple:
      "https://images.pexels.com/photos/29914772/pexels-photo-29914772.jpeg",
    sunita:
      "https://images.pexels.com/photos/31443935/pexels-photo-31443935.jpeg",
    vikram:
      "https://images.pexels.com/photos/2955239/pexels-photo-2955239.jpeg",
  },
  blog: {
    dosha:
      "https://images.pexels.com/photos/25626508/pexels-photo-25626508.jpeg",
    season: "https://images.pexels.com/photos/751005/pexels-photo-751005.jpeg",
    herbs: "https://images.pexels.com/photos/7988011/pexels-photo-7988011.jpeg",
  },
  exterior:
    "https://images.pexels.com/photos/2675891/pexels-photo-2675891.jpeg",
};

function useScrolled(threshold = 10) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
}

function useInView<T extends Element>(options?: IntersectionObserverInit) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setInView(true);
        });
      },
      options ?? { threshold: 0.2 },
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, [options]);
  return { ref, inView } as const;
}

function Counter({ to, label }: { to: number; label: string }) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.3 });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setValue(Math.floor(p * to));
      if (p < 1) requestAnimationFrame(step);
    };
    const r = requestAnimationFrame(step);
    return () => cancelAnimationFrame(r);
  }, [inView, to]);
  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl md:text-5xl font-extrabold text-primary font-display">
        {value.toLocaleString()}+
      </div>
      <div className="mt-2 text-sm md:text-base text-foreground/80">
        {label}
      </div>
    </div>
  );
}

export default function Index() {
  return (
    <div id="home" className="min-h-screen text-base">
      <Header />
      {/* Hero */}
      <section
        aria-label="Hero"
        className="pt-16 relative"
        style={{
          backgroundImage: `linear-gradient(rgba(250,247,242,0.55), rgba(250,247,242,0.85)), url(${IMAGES.hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="container min-h-[80vh] flex flex-col items-center justify-center text-center py-24">
          <div className="animate-fade-up">
            <div className="mx-auto mb-6 flex items-center justify-center gap-2 text-accent">
              <LotusIcon className="w-6 h-6 animate-float" />
              <span className="uppercase tracking-widest text-xs">
                Kochi, Kerala
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-6xl font-extrabold text-primary drop-shadow-sm">
              Ancient wisdom, modern serenity
            </h1>
            <div className="gold-divider mx-auto my-6" />
            <p className="max-w-2xl mx-auto text-foreground/80 md:text-lg">
              Experience authentic Ayurvedic healing in the tranquil heart of
              God's Own Country
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a href="#treatments" className="btn-gold">
                Explore Treatments
              </a>
              <a href="#contact" className="btn-sage">
                Book Consultation
              </a>
            </div>
            <div className="mt-10 flex items-center justify-center gap-2 text-sm text-foreground/70">
              <LotusIcon className="w-4 h-4" />
              <span>Trusted by 800+ wellness seekers</span>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section
        aria-label="Statistics"
        className="relative py-16 md:py-24"
        style={{
          backgroundImage: `linear-gradient(rgba(250,247,242,0.92), rgba(250,247,242,0.96)), url(${IMAGES.herbsBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="container grid grid-cols-2 md:grid-cols-5 gap-8">
          <Counter to={15} label="Years of Ayurvedic expertise" />
          <Counter to={25} label="Authentic treatments offered" />
          <Counter to={12} label="Certified Kerala therapists" />
          <Counter to={1500} label="Satisfied wellness journeys" />
          <Counter to={200} label="Traditional herb varieties" />
        </div>
      </section>

      {/* Services */}
      <section id="treatments" className="py-20">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary">
              Signature Kerala Ayurveda Treatments
            </h2>
            <div className="gold-divider mx-auto my-6" />
            <p className="text-foreground/75">
              Card-based selection rooted in tradition with modern comfort
            </p>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Abhyanga - Traditional Oil Massage",
                desc: "Experience the ancient art of synchronized oil massage using warm herbal oils, designed to balance doshas and rejuvenate your entire being",
                price: "₹2,500",
                img: IMAGES.services.abhyanga,
              },
              {
                title: "Shirodhara - Oil Pouring Therapy",
                desc: "Sacred oil streaming therapy that calms the mind, reduces stress, and brings deep meditation-like relaxation to your nervous system",
                price: "₹3,500",
                img: IMAGES.services.shirodhara,
              },
              {
                title: "Panchakarma Detox Programs",
                desc: "Complete Ayurvedic detoxification and rejuvenation program tailored to your constitution, supervised by experienced Kerala therapists",
                price: "₹15,000 (5-day program)",
                img: IMAGES.services.panchakarma,
              },
              {
                title: "Kerala Pizhichil - Royal Treatment",
                desc: "The king of Ayurvedic treatments - warm medicated oil bath combined with gentle massage, originally created for Kerala royalty",
                price: "₹8,000",
                img: IMAGES.services.pizhichil,
              },
              {
                title: "Udvartana - Herbal Powder Massage",
                desc: "Invigorating dry massage with traditional herbal powders to improve circulation, reduce cellulite, and achieve glowing skin",
                price: "₹3,000",
                img: IMAGES.services.udvartana,
              },
              {
                title: "Ayurvedic Facial Rejuvenation",
                desc: "Ancient beauty secrets using Kerala's finest herbs and natural ingredients to restore your skin's natural glow and vitality",
                price: "₹2,200",
                img: IMAGES.services.facial,
              },
            ].map((s) => (
              <article
                key={s.title}
                className="card-elevated overflow-hidden group"
              >
                <div className="relative h-48 w-full overflow-hidden">
                  <img
                    src={s.img}
                    alt={s.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-background/10" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-primary">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-foreground/75">{s.desc}</p>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-sm font-semibold text-accent">
                      Starting from {s.price}
                    </span>
                    <a href="#contact" className="btn-gold">
                      Book
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 bg-muted/50">
        <div className="container grid gap-10 md:grid-cols-2 items-center">
          <div className="order-2 md:order-1">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary">
              Rooted in 5000 years of Ayurvedic wisdom
            </h2>
            <div className="gold-divider my-6" />
            <p className="text-foreground/80">
              Nestled in the cultural heart of Kochi, Ayurveda Nirvana Spa
              brings you authentic Kerala Ayurveda passed down through
              generations. Our treatments honor ancient traditions while
              embracing modern comfort, creating a sanctuary where body, mind,
              and spirit find perfect harmony.
            </p>
            <div className="mt-6 grid gap-4">
              <div className="flex items-start gap-3">
                <LotusIcon className="w-5 h-5" />
                <div>
                  <div className="font-semibold">Authentic Treatments</div>
                  <p className="text-foreground/75 text-sm">
                    Every therapy follows traditional Kerala methods passed down
                    through generations
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <LotusIcon className="w-5 h-5" />
                <div>
                  <div className="font-semibold">Expert Therapists</div>
                  <p className="text-foreground/75 text-sm">
                    Our practitioners are trained in ancient Gurukula tradition
                    from renowned Kerala Ayurveda centers
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <LotusIcon className="w-5 h-5" />
                <div>
                  <div className="font-semibold">Sacred Environment</div>
                  <p className="text-foreground/75 text-sm">
                    Peaceful sanctuary designed according to Ayurvedic
                    principles for optimal healing
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2 relative rounded-2xl overflow-hidden shadow-soft">
            <img
              src={IMAGES.about}
              alt="Traditional Kerala Ayurvedic center"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-background/10 to-transparent" />
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20" aria-label="Why choose us">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary">
              Why Choose Ayurveda Nirvana
            </h2>
            <div className="gold-divider mx-auto my-6" />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Traditional Knowledge",
                text: "Ancient wisdom preserved through 15 generations of Kerala Ayurvedic practitioners",
              },
              {
                title: "Personalized Approach",
                text: "Every treatment plan is customized based on your unique constitution (Prakriti) assessment",
              },
              {
                title: "Authentic Ingredients",
                text: "Pure herbal medicines and oils sourced directly from Kerala's Western Ghats medicinal forests",
              },
              {
                title: "Serene Atmosphere",
                text: "Traditional Kerala architecture and sounds of nature create the perfect healing environment",
              },
              {
                title: "Holistic Wellness",
                text: "Complete approach addressing physical, mental, and spiritual well-being through ancient science",
              },
            ].map((i) => (
              <div key={i.title} className="card-elevated p-6">
                <div className="flex items-start gap-3">
                  <LotusIcon className="w-6 h-6" />
                  <div>
                    <h3 className="font-display text-xl text-primary">
                      {i.title}
                    </h3>
                    <p className="mt-2 text-sm text-foreground/75">{i.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section id="philosophy" className="py-20 bg-muted/50">
        <div className="container grid gap-10 md:grid-cols-2 items-center">
          <div className="relative rounded-2xl overflow-hidden shadow-soft">
            <img
              src={IMAGES.philosophy}
              alt="Meditation with brass lamps"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary">
              Balancing Vata, Pitta, and Kapha
            </h2>
            <div className="gold-divider my-6" />
            <p className="text-foreground/80">
              Our treatment philosophy honors your unique Prakriti. Through
              careful assessment, we design personalized therapies to restore
              balance across Vata, Pitta, and Kapha, harmonizing the body, mind,
              and spirit.
            </p>
            <blockquote className="mt-6 border-l-4 border-accent pl-4 italic text-foreground/80">
              “सर्वे भवन्तु सुखिनः सर्वे सन्तु निरामयाः” — May all be happy, may
              all be free from illness.
            </blockquote>
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="py-20">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary">
              Pricing Packages
            </h2>
            <div className="gold-divider mx-auto my-6" />
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Wellness Discovery (Half Day)",
                price: "₹4,500",
                features: [
                  "Consultation",
                  "Abhyanga massage",
                  "Herbal steam",
                  "Traditional tea",
                ],
                img: IMAGES.packages.discovery,
              },
              {
                title: "Rejuvenation Retreat (Full Day)",
                price: "₹12,000",
                features: [
                  "Dosha assessment",
                  "Multiple treatments",
                  "Ayurvedic meal",
                  "Consultation",
                ],
                img: IMAGES.packages.rejuvenation,
              },
              {
                title: "Panchakarma Healing (7 Days)",
                price: "₹45,000",
                features: [
                  "Complete detox program",
                  "Daily treatments",
                  "Meals",
                  "Accommodation assistance",
                ],
                img: IMAGES.packages.panchakarma,
              },
              {
                title: "Couple's Harmony Retreat",
                price: "₹18,000",
                features: [
                  "Synchronized treatments",
                  "Private pavilion",
                  "Couple consultation",
                ],
                img: IMAGES.packages.couples,
              },
              {
                title: "Monthly Wellness Membership",
                price: "₹8,500/month",
                features: [
                  "4 treatments",
                  "Lifestyle consultation",
                  "Herbal supplements",
                ],
                img: IMAGES.packages.membership,
              },
            ].map((p) => (
              <article
                key={p.title}
                className="card-elevated overflow-hidden flex flex-col"
              >
                <div className="h-40 overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="font-display text-xl text-primary">
                    {p.title}
                  </h3>
                  <div className="mt-2 text-accent font-semibold">
                    Starting from {p.price}
                  </div>
                  <ul className="mt-4 grid gap-2 text-sm text-foreground/75 list-disc list-inside">
                    {p.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <div className="mt-6">
                    <a href="#contact" className="btn-gold">
                      Choose Package
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section id="therapists" className="py-20 bg-muted/50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary">
              Our Therapist Team
            </h2>
            <div className="gold-divider mx-auto my-6" />
          </div>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {[
              {
                name: "Meera Kumari",
                role: "Senior Ayurvedic Therapist",
                spec: "Panchakarma specialist (20+ yrs)",
                img: IMAGES.team.meera,
              },
              {
                name: "Dr. Radhika Nair",
                role: "Ayurvedic Physician (BAMS)",
                spec: "Kerala Ayurveda tradition",
                img: IMAGES.team.radhika,
              },
              {
                name: "Lakshmi Menon",
                role: "Massage Specialist",
                spec: "Abhyanga & Shirodhara expert",
                img: IMAGES.team.lakshmi,
              },
              {
                name: "Priya Krishnan",
                role: "Beauty & Rejuvenation",
                spec: "Natural skincare",
                img: IMAGES.team.priya,
              },
              {
                name: "Sangeeta Pillai",
                role: "Yoga & Meditation Guide",
                spec: "500-hour certified",
                img: IMAGES.team.sangeeta,
              },
              {
                name: "Dr. Vineeth Kumar",
                role: "Male Therapist",
                spec: "Sports & therapeutic massage",
                img: IMAGES.team.vineeth,
              },
            ].map((t) => (
              <div key={t.name} className="card-elevated p-6 text-center">
                <div className="mx-auto h-28 w-28 rounded-full overflow-hidden ring-2 ring-accent/40 shadow-soft">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <h3 className="mt-4 font-display text-lg text-primary">
                  {t.name}
                </h3>
                <p className="text-sm text-foreground/80">{t.role}</p>
                <p className="text-xs text-foreground/60">{t.spec}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20" aria-label="Testimonials">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary">
              Client Testimonials
            </h2>
            <div className="gold-divider mx-auto my-6" />
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                quote:
                  "The Shirodhara treatment was life-changing. After months of stress, I finally found peace. The traditional Kerala setup made it feel so authentic and spiritual.",
                name: "Kavya Menon",
                role: "IT Professional, Bangalore",
                img: IMAGES.testimonials.kavya,
              },
              {
                quote:
                  "My Panchakarma program here completely transformed my health. The therapists' knowledge of ancient Kerala traditions is incredible.",
                name: "Rajesh Sharma",
                role: "Business Owner, Mumbai",
                img: IMAGES.testimonials.rajesh,
              },
              {
                quote:
                  "The couple's retreat was magical. Being treated in a traditional Kerala setting while surrounded by backwater views was unforgettable.",
                name: "Priya & Arjun Nair",
                role: "Entrepreneurs, Kochi",
                img: IMAGES.testimonials.couple,
              },
              {
                quote:
                  "As someone who's tried spas worldwide, this authentic Ayurvedic experience stands apart. The depth of traditional knowledge is remarkable.",
                name: "Sunita Reddy",
                role: "Healthcare Professional, Hyderabad",
                img: IMAGES.testimonials.sunita,
              },
              {
                quote:
                  "The traditional Pizhichil treatment felt like royalty. Every detail honored Kerala's ancient healing traditions.",
                name: "Vikram Krishnan",
                role: "Artist, Chennai",
                img: IMAGES.testimonials.vikram,
              },
            ].map((t) => (
              <figure key={t.name} className="card-elevated p-6 relative">
                <div className="absolute -top-6 left-6 h-12 w-12 rounded-full overflow-hidden ring-2 ring-accent/40">
                  <img
                    src={t.img}
                    alt={t.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <blockquote className="pt-6 text-foreground/80">
                  “{t.quote}”
                </blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-primary">
                  {t.name}
                </figcaption>
                <div className="text-xs text-foreground/60">{t.role}</div>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Blog */}
      <section
        className="py-20 bg-muted/50"
        aria-label="Ayurvedic Lifestyle Blog"
      >
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary">
              Ayurvedic Lifestyle
            </h2>
            <div className="gold-divider mx-auto my-6" />
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                title:
                  "Understanding Your Dosha: A Complete Guide to Ayurvedic Constitution",
                img: IMAGES.blog.dosha,
              },
              {
                title:
                  "Seasonal Wellness: How Kerala's Climate Affects Your Ayurvedic Health",
                img: IMAGES.blog.season,
              },
              {
                title:
                  "Traditional Kerala Herbs: Nature's Pharmacy for Modern Healing",
                img: IMAGES.blog.herbs,
              },
            ].map((b) => (
              <article key={b.title} className="card-elevated overflow-hidden">
                <div className="h-40 overflow-hidden">
                  <img
                    src={b.img}
                    alt={b.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg text-primary">
                    {b.title}
                  </h3>
                  <a
                    href="#contact"
                    className="mt-4 inline-flex text-sm text-accent hover:underline"
                  >
                    Read more
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="py-20" aria-label="Gallery">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary">
              Gallery
            </h2>
            <div className="gold-divider mx-auto my-6" />
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {[
              IMAGES.services.abhyanga,
              IMAGES.services.shirodhara,
              IMAGES.services.panchakarma,
              IMAGES.services.pizhichil,
              IMAGES.services.udvartana,
              IMAGES.services.facial,
            ].map((g, idx) => (
              <div
                key={idx}
                className="overflow-hidden rounded-xl border border-border shadow-soft"
              >
                <img
                  src={g}
                  alt="Spa photography"
                  className="w-full h-56 object-cover"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Location */}
      <section id="contact" className="py-20" aria-label="Contact and Location">
        <div className="container grid gap-10 md:grid-cols-2 items-start">
          <div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary">
              Contact & Location
            </h2>
            <div className="gold-divider my-6" />
            <div className="grid gap-3 text-foreground/80">
              <div>
                <span className="font-semibold">Location:</span> Marine Drive
                Heritage Zone, Kochi, Kerala 682031
              </div>
              <div>
                <span className="font-semibold">Phone:</span> +91-XXXXX-XXXXX
                (Call/WhatsApp)
              </div>
              <div>
                <span className="font-semibold">Email:</span>{" "}
                wellness@ayurvedanirvana.com
              </div>
              <div>
                <span className="font-semibold">Hours:</span> Daily 6AM-8PM
              </div>
              <div>
                <span className="font-semibold">Languages:</span> Malayalam,
                English, Hindi, Tamil, Sanskrit
              </div>
            </div>
            <form
              className="mt-8 grid gap-4 card-elevated p-6"
              onSubmit={(e) => e.preventDefault()}
              aria-label="Consultation form"
            >
              <div className="grid gap-2">
                <label className="text-sm">Name</label>
                <input
                  required
                  className="h-11 rounded-md border border-border bg-background px-3"
                  placeholder="Your name"
                />
              </div>
              <div className="grid gap-2">
                <label className="text-sm">Phone / WhatsApp</label>
                <input
                  required
                  className="h-11 rounded-md border border-border bg-background px-3"
                  placeholder="+91"
                />
              </div>
              <div className="grid gap-2">
                <label className="text-sm">Preferred Treatment</label>
                <select className="h-11 rounded-md border border-border bg-background px-3">
                  <option>Abhyanga</option>
                  <option>Shirodhara</option>
                  <option>Panchakarma</option>
                  <option>Pizhichil</option>
                  <option>Udvartana</option>
                  <option>Facial Rejuvenation</option>
                </select>
              </div>
              <button className="btn-gold">Request Consultation</button>
            </form>
          </div>
          <div className="card-elevated overflow-hidden">
            <img
              src={IMAGES.exterior}
              alt="Kerala-style spa exterior"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 bg-muted/50">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary">
              Frequently Asked Questions
            </h2>
            <div className="gold-divider mx-auto my-6" />
          </div>
          <div className="mt-10 card-elevated p-6">
            <Accordion type="single" collapsible>
              {[
                "What should I expect during my first Ayurvedic consultation?",
                "How do you determine my dosha (constitution)?",
                "Are your treatments suitable during monsoon season?",
                "Do you provide authentic Kerala Panchakarma?",
                "Can treatments be customized for modern lifestyle needs?",
                "What makes your Ayurveda different from regular spa treatments?",
              ].map((q, i) => (
                <AccordionItem key={q} value={`item-${i}`}>
                  <AccordionTrigger className="text-left">{q}</AccordionTrigger>
                  <AccordionContent>
                    Our consultations include a detailed Prakriti assessment,
                    wellness goals, and a personalized treatment plan designed
                    by our Ayurvedic experts.
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Footer / Special features */}
      <footer className="border-t border-border bg-background/80 backdrop-blur">
        <div className="container py-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <LotusIcon className="w-5 h-5" />
              <span className="font-display font-semibold text-primary">
                Ayurveda Nirvana
              </span>
            </div>
            <p className="mt-3 text-sm text-foreground/70 max-w-xs">
              A sanctuary of authentic Kerala Ayurveda in the heart of Kochi,
              blending ancient wisdom with modern serenity.
            </p>
          </div>
          <div>
            <div className="font-semibold mb-3">Special Features</div>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>Dosha Assessment</li>
              <li>Virtual Consultation</li>
              <li>Herbal Shop</li>
              <li>Yoga Classes</li>
              <li>Accommodation Partner</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-3">Navigate</div>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>
                <a href="#treatments">Treatments</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#therapists">Therapists</a>
              </li>
              <li>
                <a href="#packages">Packages</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>
          <div>
            <div className="font-semibold mb-3">Contact</div>
            <div className="space-y-2 text-sm text-foreground/70">
              <div>Marine Drive Heritage Zone, Kochi, Kerala 682031</div>
              <div>+91-XXXXX-XXXXX</div>
              <div>wellness@ayurvedanirvana.com</div>
            </div>
            <a href="#contact" className="btn-sage mt-4 inline-flex">
              Book Consultation
            </a>
          </div>
        </div>
        <div className="border-t border-border py-6 text-center text-xs text-foreground/60">
          © {new Date().getFullYear()} Ayurveda Nirvana Spa, Kochi. All rights
          reserved.
        </div>
      </footer>
    </div>
  );
}
