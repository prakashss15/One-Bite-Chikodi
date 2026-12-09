import { useEffect, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import {
  MapPin,
  Phone,
  Menu as MenuIcon,
  X,
  Navigation,
  Utensils,
  Clock3,
  Camera,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  MessageSquare,
  Images,
  Asterisk,
  ExternalLink,
  Instagram,
} from "lucide-react";
import { restaurant as r, hours, statusAt } from "./data/restaurant";
import { photos, cards } from "./data/photos";
import type { Photo } from "./data/photos";
import { menu } from "./data/menu";
import DigitalMenu from "./components/DigitalMenu";
import { Viewer, type Album } from "./components/Viewer";

function InstagramLink() {
  return (
    <a className="textlink" href={`https://www.instagram.com/${r.instagramHandle}/`} target="_blank" rel="noreferrer" aria-label={`Instagram: @${r.instagramHandle}`}>
      <Instagram size={16} aria-hidden="true" /> @{r.instagramHandle}
    </a>
  );
}

const links = [
  ["home", "Home"],
  ["menu", "Menu"],
  ["about", "About Us"],
  ["gallery", "Gallery"],
  ["contact", "Contact"],
];
function Logo() {
  return (
    <a className="logo" href="#home" aria-label="One Bite Chikodi home">
      <img src="/images/branding/one-bite-light.png" alt="One Bite" />
      <span>Chikodi</span>
    </a>
  );
}
function Directions({ primary = false }: { primary?: boolean }) {
  return (
    <a
      className={"btn " + (primary ? "gold" : "outline")}
      href={r.maps}
      target="_blank"
      rel="noreferrer"
    >
      <Navigation size={17} />
      Get Directions
    </a>
  );
}
function VenuePhoto({ photo, hero = false }: { photo: Photo; hero?: boolean }) {
  return (
    <img
      src={photo.src}
      srcSet={
        photo.small
          ? `${photo.small} 480w, ${photo.src} ${photo.width}w`
          : undefined
      }
      sizes={
        hero
          ? "(max-width: 700px) 100vw, 58vw"
          : "(max-width: 700px) 90vw, 42vw"
      }
      width={photo.width}
      height={photo.height}
      loading={hero ? "eager" : "lazy"}
      fetchPriority={hero ? "high" : "auto"}
      alt={photo.alt}
    />
  );
}
function Header({ active }: { active: string }) {
  const [expanded, setExpanded] = useState(false);
  useEffect(() => {
    if (!expanded) return;
    const close = (e: KeyboardEvent) => {
      if (e.key === "Escape") setExpanded(false);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [expanded]);
  return (
    <header className="top">
      <div className="wrap topinner">
        <Logo />
        <nav
          id="navlinks"
          aria-label="Main navigation"
          className={expanded ? "expanded" : ""}
        >
          {links.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              onClick={() => setExpanded(false)}
              aria-current={active === id ? "location" : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <Directions primary />
        <button
          className="hamb"
          aria-controls="navlinks"
          aria-expanded={expanded}
          aria-label="Toggle navigation"
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? <X /> : <MenuIcon />}
        </button>
      </div>
    </header>
  );
}
function Hero({ status }: { status: ReturnType<typeof statusAt> }) {
  const [slide, setSlide] = useState(0);
  const slides = [photos[0], photos[1], photos[2]];
  return (
    <section id="home" className="hero">
      <div className="heromedia">
        <VenuePhoto photo={slides[slide]} hero />
        <div className="photofade" />
        <div className="herocaption">
          <Camera size={15} />
          <span>Inside One Bite</span>
          <button
            aria-label="Previous restaurant photo"
            onClick={() => setSlide((slide + 2) % 3)}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            aria-label="Next restaurant photo"
            onClick={() => setSlide((slide + 1) % 3)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <div className="wrap herowrap">
        <motion.div className="herocopy" initial={false}>
          <div className="location">
            <MapPin size={15} /> K C Road, Chikkodi
          </div>
          <h1>
            Big flavours.
            <br />
            <em>One Bite.</em>
          </h1>
          <p>
            Burgers, pizzas and cold shakes, with neon-lit booths to settle
            into. Pull up a chair at One Bite Chikodi.
          </p>
          <div className="heroactions">
            <a className="btn gold" href="#menu">
              <Utensils size={18} /> View Menu
            </a>
            <Directions />
          </div>
          <div className="heroinfo">
            <span className={"status " + (status.open ? "open" : "closed")}>
              <i />
              {status.label}
            </span>
            <span>{status.next}</span>
            <a href={r.tel}>
              <Phone size={14} /> Call Now
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
const highlights = [
  ["Burger", "OB Street", "burger"],
  ["Pizza", "OB Classic Pizza", "pizza"],
  ["Mocktails", "Blue Curacao", "mojito"],
];
function Featured() {
  return (
    <section className="section featured">
      <div className="wrap">
        <div className="sectionhead">
          <div>
            <span className="eyebrow">From our kitchen</span>
            <h2>
              Pick your bite<span>.</span>
            </h2>
          </div>
          <a className="textlink" href="#menu">
            <BookOpen size={17} />
            View full menu
          </a>
        </div>
        <div className="featuredgrid">
          {highlights.map(([category, title, img]) => {
            const c = menu.find(
              (g) => g.name.toLowerCase() === category.toLowerCase(),
            );
            const item = c?.items.find((i) => i.name === title);
            if (!c || !item) return null;
            return (
              <article key={title} className="food">
                <div className="foodimage">
                  <img
                    src={"/images/food/" + img + ".webp"}
                    alt={category + " illustration from the printed menu"}
                    loading="lazy"
                  />
                </div>
                <div>
                  <span className="eyebrow">{category}</span>
                  <h3>{item.name}</h3>
                  <strong>
                    {c.sizes ? c.sizes[0] + " · " : ""}₹{item.prices[0]}
                  </strong>
                </div>
              </article>
            );
          })}
        </div>
        <small className="credit">
          Food illustrations from our printed menu.
        </small>
      </div>
    </section>
  );
}
function Gallery({ show }: { show: (album: Album) => void }) {
  const [group, setGroup] = useState("All photos");
  const visible = photos.filter(
    (p) => group === "All photos" || p.group === group,
  );
  return (
    <section id="gallery" className="section gallery">
      <div className="wrap">
        <div className="sectionhead">
          <div>
            <span className="eyebrow">Photo gallery</span>
            <h2>
              Inside One Bite<span>.</span>
            </h2>
          </div>
        </div>
        <div className="tabs">
          {["All photos", "Interior and ambience", "Seating area"].map((g) => (
            <button
              key={g}
              aria-pressed={g === group}
              onClick={() => setGroup(g)}
            >
              {g}
            </button>
          ))}
        </div>
        <div className="gallerygrid">
          {visible.map((p, i) => (
            <button
              key={p.src}
              aria-label={"Enlarge: " + p.alt}
              onClick={() =>
                show({ photos: visible, start: i, title: "Restaurant gallery" })
              }
            >
              <VenuePhoto photo={p} />
              <span>
                <Images size={17} />
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
export default function App() {
  const [active, setActive] = useState("home");
  const [now, setNow] = useState(() => new Date());
  const [album, show] = useState<Album | null>(null);
  const status = statusAt(now);
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);
  useEffect(() => {
    const update = () => {
      let current = "home";
      for (const [id] of links) {
        if (
          (document.getElementById(id)?.getBoundingClientRect().top ??
            Infinity) <
          innerHeight * 0.35
        )
          current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip" href="#menu">
        Skip to menu
      </a>
      <Header active={active} />
      <main>
        <Hero status={status} />
        <div className="ribbon" aria-hidden="true">
          <div>
            {Array.from({ length: 3 }, (_, i) => (
              <span key={i}>
                {[
                  "Burgers",
                  "Pizza",
                  "Wraps",
                  "Shakes",
                  "Momos",
                  "Waffles",
                ].map((n) => (
                  <b key={n}>
                    {n}
                    <Asterisk />
                  </b>
                ))}
              </span>
            ))}
          </div>
        </div>
        <Featured />
        <DigitalMenu
          showCards={() =>
            show({ photos: cards, start: 0, title: "Original menu cards" })
          }
        />
        <section id="about" className="section about">
          <div className="wrap split">
            <div className="aboutphoto">
              <VenuePhoto photo={photos[1]} />
            </div>
            <div>
              <span className="eyebrow">About One Bite Chikodi</span>
              <h2>
                A seat for
                <br />
                <em>everyone.</em>
              </h2>
              <p>
                On K C Road, opposite Kaveri Hotel, our yellow booths sit
                beneath pendant lights and a glowing One Bite sign. Grab a table
                with friends or bring the family for a meal.
              </p>
              <p>
                Split a large pizza, pick a wrap for yourself or finish with a
                waffle and ice cream. The menu has room for a quick bite and an
                afternoon catch-up.
              </p>
              <a className="btn gold" href="#gallery">
                <Camera size={17} />
                Explore the gallery
              </a>
            </div>
          </div>
        </section>
        <Gallery show={show} />
        <section id="contact" className="section contact">
          <div className="wrap">
            <div className="sectionhead">
              <div>
                <span className="eyebrow">Location & hours</span>
                <h2>
                  Come on in<span>.</span>
                </h2>
              </div>
            </div>
            <div className="contactgrid">
              <div className="contactcard">
                <MapPin />
                <h3>One Bite Chikodi</h3>
                <p>{r.address}</p>
                <Directions primary />
                <p><InstagramLink /></p>
              </div>
              <div className="contactcard">
                <Clock3 />
                <h3>Today's hours</h3>
                <p>
                  Monday to Sunday
                  <br />
                  <strong>{hours} IST</strong>
                </p>
                <span className={"status " + (status.open ? "open" : "closed")}>
                  <i />
                  {status.label}
                </span>
                <p>{status.next}. Holiday hours may vary.</p>
                <a className="textlink" href={r.tel}>
                  <Phone size={16} />
                  {r.phone}
                </a>
              </div>
              <div className="contactcard">
                <MessageSquare />
                <h3>Guest reviews</h3>
                <p>
                  Read what guests have shared about their visits to One Bite
                  Chikodi on Google Maps.
                </p>
                <a
                  className="textlink"
                  href={r.maps}
                  target="_blank"
                  rel="noreferrer"
                >
                  Read reviews on Google <ExternalLink size={15} />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <div className="wrap footgrid">
          <div>
            <Logo />
            <p>Fast food on K C Road, Chikkodi.</p>
          </div>
          <div>
            <b>Explore</b>
            {links.map(([id, label]) => (
              <a key={id} href={"#" + id}>
                {label}
              </a>
            ))}
          </div>
          <div>
            <b>Visit us</b>
            <p>{r.address}</p>
            <a href={r.maps} target="_blank" rel="noreferrer">
              Google Maps <ExternalLink size={13} />
            </a>
          </div>
          <div>
            <b>Get in touch</b>
            <a href={r.tel}>{r.phone}</a>
            <InstagramLink />
            <p>Daily · {hours}</p>
          </div>
        </div>
        <div className="wrap copyright">
          © {now.getFullYear()} One Bite Chikodi
        </div>
      </footer>
      <div className="mobileactions">
        <a href="#menu">
          <BookOpen />
          Menu
        </a>
        <a href={r.tel}>
          <Phone />
          Call Now
        </a>
        <a href={r.maps} target="_blank" rel="noreferrer">
          <Navigation />
          Directions
        </a>
      </div>
      {album && <Viewer album={album} close={() => show(null)} />}
    </MotionConfig>
  );
}
