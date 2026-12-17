import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Layers3,
  MapPin,
  Menu,
  PaintRoller,
  X,
  type LucideIcon,
} from "lucide-react";
import {
  displayPhone,
  projectCategories,
  projects,
  services,
  siteMedia,
  whatsappUrl,
  type Project,
} from "./data/site";

const navigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Quiénes somos", href: "#sobre-mi" },
  { label: "Trabajos", href: "#trabajos" },
  { label: "Servicios", href: "#servicios" },
  { label: "Contacto", href: "#contacto" },
];

const dustParticleMotion = [
  [5, 12, 24, -42, 19, -8, 1.5], [14, 68, -32, -28, 23, -15, 1], [22, 31, 36, 52, 21, -3, 2],
  [31, 84, -28, 38, 17, -11, 1], [39, 19, 44, -35, 25, -18, 1.5], [47, 58, -39, -48, 22, -6, 1],
  [55, 9, 30, 56, 18, -13, 2], [63, 76, -46, -31, 24, -2, 1], [71, 39, 38, 42, 20, -17, 1.5],
  [80, 14, -34, 48, 26, -9, 1], [91, 61, 27, -54, 19, -21, 2], [8, 43, -42, 36, 24, -5, 1.5],
  [18, 91, 34, -45, 18, -20, 1], [27, 7, -26, 58, 22, -12, 1.5], [36, 52, 48, -36, 25, -1, 1],
  [44, 29, -35, 44, 17, -16, 2], [52, 94, 29, -39, 23, -7, 1], [60, 47, -43, 51, 21, -19, 1.5],
  [68, 22, 39, -47, 26, -4, 1], [76, 88, -31, 34, 19, -14, 2], [85, 34, 46, 43, 24, -10, 1],
  [95, 6, -38, 52, 20, -22, 1.5], [3, 78, 33, -41, 25, -17, 1], [97, 83, -29, -46, 18, -6, 2],
] as const;

const serviceIcons: Record<(typeof services)[number]["id"], LucideIcon> = {
  estructuras: Building2,
  mamposteria: Layers3,
  refacciones: PaintRoller,
};

function WhatsAppIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.2 11.5a8.2 8.2 0 0 1-12.1 7.2L3.5 20l1.3-4.4a8.2 8.2 0 1 1 15.4-4.1Z" />
      <path d="M8.6 8.1c-.3.3-.5.8-.5 1.3 0 1.5 2.4 4.5 4.9 5.5 1.1.5 2.1.7 2.8.3l.8-.9-2.3-1.1-.9 1c-1.4-.6-2.6-1.7-3.3-3.1l1-1-1.2-2.3-1.3.3Z" />
    </svg>
  );
}

type WhatsAppLinkProps = {
  children: ReactNode;
  className?: string;
  ariaLabel?: string;
};

function WhatsAppLink({ children, className, ariaLabel }: WhatsAppLinkProps) {
  return (
    <a
      href={whatsappUrl()}
      className={className}
      aria-label={ariaLabel}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
    </a>
  );
}

function IntroLoader() {
  return (
    <div className="intro-loader" role="status" aria-label="Cargando Zetta Obras">
      <img className="intro-loader__logo" src="/images/zetta-obras-loader.png" alt="Zetta Obras" />
      <svg className="intro-loader__machine" viewBox="0 0 240 180" aria-hidden="true">
        <circle className="intro-loader__ring intro-loader__ring--outer" cx="120" cy="90" r="60" />
        <circle className="intro-loader__ring intro-loader__ring--inner" cx="120" cy="90" r="45" />
        <path className="intro-loader__bracket" d="M83 44h-17v17M157 44h17v17M83 136H66v-17m91 17h17v-17" />
        <path className="intro-loader__circuit" d="M52 90h22m92 0h22M120 22v18m0 100v18M67 57l14 14m78 38 14 14m0-66-14 14m-78 38-14 14" />
        <rect className="intro-loader__core-shell" x="91" y="61" width="58" height="58" rx="12" />
        <rect className="intro-loader__core" x="103" y="73" width="34" height="34" rx="7" />
        <path className="intro-loader__core-mark" d="M112 90h16m-8-8v16" />
        <circle className="intro-loader__node intro-loader__node--one" cx="120" cy="27" r="3" />
        <circle className="intro-loader__node intro-loader__node--two" cx="177" cy="90" r="3" />
        <circle className="intro-loader__node intro-loader__node--three" cx="120" cy="153" r="3" />
        <circle className="intro-loader__node intro-loader__node--four" cx="63" cy="90" r="3" />
      </svg>
    </div>
  );
}

function PremiumCursor({ inLightbox = false }: { inLightbox?: boolean }) {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      document.documentElement.classList.add("has-premium-cursor");
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      cursor.classList.add("is-visible");
      const target = event.target instanceof Element ? event.target : null;
      cursor.classList.toggle(
        "is-active",
        Boolean(target?.closest("a, button, [role='button'], input, textarea, select, summary, [tabindex]:not([tabindex='-1']), .service-card, .portfolio-category, .gallery-item, .portfolio__back, .portfolio__filters button, .lightbox__close, .lightbox__arrow, .lightbox__compare button")),
      );
    };
    const press = () => cursor.classList.add("is-pressed");
    const release = () => cursor.classList.remove("is-pressed");
    const leave = (event: PointerEvent) => {
      if (event.relatedTarget == null) cursor.classList.remove("is-visible", "is-active", "is-pressed");
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press, { passive: true });
    window.addEventListener("pointerup", release, { passive: true });
    window.addEventListener("pointerout", leave, { passive: true });
    window.addEventListener("blur", release);
    return () => {
      if (!inLightbox) document.documentElement.classList.remove("has-premium-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", release);
    };
  }, [inLightbox]);

  return (
    <div className="premium-cursor" ref={cursorRef} aria-hidden="true">
      <span className="premium-cursor__ring" />
      <span className="premium-cursor__core" />
    </div>
  );
}

function SectionKicker({ number, children, light = false }: { number: string; children: ReactNode; light?: boolean }) {
  return (
    <div className={`section-kicker${light ? " section-kicker--light" : ""}`}>
      <span className="section-kicker__number">{number}</span>
      <span className="section-kicker__line" aria-hidden="true" />
      <span>{children}</span>
    </div>
  );
}

function Header({ menuOpen, setMenuOpen }: { menuOpen: boolean; setMenuOpen: (open: boolean) => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, setMenuOpen]);

  return (
    <>
      <header className={`site-header${scrolled || menuOpen ? " site-header--solid" : ""}`}>
        <div className="site-header__inner page-container">
          <a className="brand" href="#inicio" onClick={() => setMenuOpen(false)} aria-label="Zetta Obras, ir al inicio">
            <span className="brand__mark" aria-hidden="true">
              <img src="/images/zetta-obras-logo.png" alt="" />
            </span>
            <span className="brand__text">
              <strong>ZETTA OBRAS</strong>
              <small>CARLOS ZAPATA E HIJOS</small>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Navegación principal">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>{item.label}</a>
            ))}
          </nav>

          <WhatsAppLink className="header-contact">
            Pedir presupuesto <ArrowUpRight size={17} strokeWidth={1.8} />
          </WhatsAppLink>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span>{menuOpen ? "Cerrar" : "Menú"}</span>
            {menuOpen ? <X size={24} strokeWidth={1.6} /> : <Menu size={24} strokeWidth={1.6} />}
          </button>
        </div>
      </header>

      <nav
        id="mobile-navigation"
        className={`mobile-nav${menuOpen ? " mobile-nav--open" : ""}`}
        aria-label="Navegación móvil"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="mobile-nav__inner page-container">
          <div className="mobile-nav__links">
            {navigation.map((item, index) => (
              <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
                <span>0{index + 1}</span>{item.label}<ArrowUpRight size={20} strokeWidth={1.6} />
              </a>
            ))}
          </div>
          <div className="mobile-nav__bottom">
            <WhatsAppLink className="button button--accent">
              Pedir presupuesto <ArrowUpRight size={19} />
            </WhatsAppLink>
            <p>Villa Constitución y alrededores</p>
          </div>
        </div>
      </nav>
    </>
  );
}

function Hero() {
  return (
    <section className="hero brick-surface" id="inicio" aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        <div className="hero__architecture">
          <span className="hero__architecture-outline" />
          <span className="hero__architecture-beam hero__architecture-beam--one" />
          <span className="hero__architecture-beam hero__architecture-beam--two" />
          <span className="hero__architecture-beam hero__architecture-beam--three" />
          <span className="hero__architecture-column hero__architecture-column--one" />
          <span className="hero__architecture-column hero__architecture-column--two" />
          <span className="hero__architecture-column hero__architecture-column--three" />
          <span className="hero__architecture-diagonal" />
        </div>
        {siteMedia.hero && (
          <img
            className="hero__photo"
            src={siteMedia.hero}
            alt="Identidad de Zetta Obras, grupo de construcción de Carlos Zapata e hijos"
            fetchPriority="high"
            decoding="async"
          />
        )}
      </div>
      <div className="hero__shade" aria-hidden="true" />
      <div className="hero__particles" aria-hidden="true">
        {dustParticleMotion.slice(0, 18).map(([left, top, driftX, driftY, duration, delay, size], index) => (
          <span
            className="hero__particle"
            key={index}
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: `${Math.max(size * 1.75, 2.5)}px`,
              height: `${Math.max(size * 1.75, 2.5)}px`,
              "--drift-x": `${driftX}px`,
              "--drift-y": `${driftY}px`,
              "--duration": `${duration}s`,
              "--delay": `${delay}s`,
              "--twinkle-delay": `${delay / 2}s`,
            } as CSSProperties}
          />
        ))}
      </div>

      <div className="hero__inner page-container">
        <div className="hero__content">
          <p className="hero__eyebrow hero-enter hero-enter--one">
            <span aria-hidden="true" /> CONSTRUCCIÓN · ALBAÑILERÍA · REFACCIONES
          </p>
          <div className="hero__brandmark hero-enter hero-enter--two">
            <img src="/images/zetta-obras-logo.png" alt="Zetta Obras" fetchPriority="high" decoding="async" />
          </div>
          <div className="hero__statement hero-enter hero-enter--three">
            <h1 id="hero-title">Construcción y albañilería para cada proyecto.</h1>
            <p>Carlos Zapata e hijos, grupo de construcción con más de 15 años de trabajo en el rubro.</p>
            <div className="hero__actions">
              <WhatsAppLink className="button button--accent">
                Consultar por WhatsApp <ArrowUpRight size={20} strokeWidth={1.8} />
              </WhatsAppLink>
              <a className="button button--outline-light" href="#trabajos">
                Ver trabajos <ArrowDown size={19} strokeWidth={1.8} />
              </a>
            </div>
          </div>
        </div>
        <div className="hero__location hero-enter hero-enter--four">
          <MapPin size={17} strokeWidth={1.7} aria-hidden="true" />
          Villa Constitución y alrededores
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section-space brick-surface" id="sobre-mi" aria-labelledby="about-title">
      <span className="section-divider" aria-hidden="true" />
      <div className="page-container about__grid">
        <div className="about__visual" data-reveal>
          {siteMedia.about ? (
            <img
              src={siteMedia.about}
              alt="Logo de Zetta Obras, grupo de construcción de Carlos Zapata e hijos"
              loading="lazy"
              decoding="async"
            />
          ) : (
            <div className="about__graphic" aria-hidden="true">
              <span className="about__graphic-grid" />
              <span className="about__graphic-outline" />
              <span className="about__graphic-letter">ZO<span>.</span></span>
            </div>
          )}
        </div>

        <div className="about__content" data-reveal>
          <SectionKicker number="01">Quiénes somos</SectionKicker>
          <h2 className="section-title" id="about-title">Experiencia en cada etapa de obra<span className="accent-dot">.</span></h2>
          <div className="about__copy">
            <p className="about__lead">Somos Carlos Zapata e hijos, un grupo familiar de construcción y albañilería.</p>
            <p>Tenemos más de 15 años de trabajo en obras, refacciones y terminaciones.</p>
            <p>Nos adaptamos a las características de cada proyecto y a las necesidades de cada cliente.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services section-space" id="servicios" aria-labelledby="services-title">
      <div className="services__backdrop" aria-hidden="true">
        <div className="hero__architecture">
          <span className="hero__architecture-outline" />
          <span className="hero__architecture-beam hero__architecture-beam--one" />
          <span className="hero__architecture-beam hero__architecture-beam--two" />
          <span className="hero__architecture-beam hero__architecture-beam--three" />
          <span className="hero__architecture-column hero__architecture-column--one" />
          <span className="hero__architecture-column hero__architecture-column--two" />
          <span className="hero__architecture-column hero__architecture-column--three" />
          <span className="hero__architecture-diagonal" />
        </div>
        <div className="hero__shade services__shade" />
        <div className="hero__particles">
          {dustParticleMotion.slice(0, 18).map(([left, top, driftX, driftY, duration, delay, size], index) => (
            <span
              className="hero__particle"
              key={index}
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: `${Math.max(size * 1.75, 2.5)}px`,
                height: `${Math.max(size * 1.75, 2.5)}px`,
                "--drift-x": `${driftX}px`,
                "--drift-y": `${driftY}px`,
                "--duration": `${duration}s`,
                "--delay": `${delay}s`,
                "--twinkle-delay": `${delay / 2}s`,
              } as CSSProperties}
            />
          ))}
        </div>
      </div>
      <span className="section-divider" aria-hidden="true" />
      <div className="page-container">
        <div className="section-heading" data-reveal>
          <div>
            <SectionKicker number="03">Servicios</SectionKicker>
            <h2 className="section-title" id="services-title">Trabajos que podés contratar<span className="accent-dot">.</span></h2>
          </div>
        </div>

        <div className="service-grid" data-reveal>
          {services.map((service, index) => {
            const Icon = serviceIcons[service.id];
            return (
              <article className="service-card" key={service.id}>
                <div className="service-card__top">
                  <span className="service-card__number">0{index + 1}</span>
                  <span className="service-card__icon"><Icon size={24} strokeWidth={1.4} aria-hidden="true" /></span>
                </div>
                <h3>{service.title}</h3>
                <p className="service-card__description">{service.description}</p>
                <ul>
                  {service.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Lightbox({
  items,
  index,
  onIndexChange,
  onClose,
}: {
  items: Project[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [showBefore, setShowBefore] = useState(false);
  const project = items[index];

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => setShowBefore(false), [index]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") onIndexChange((index + 1) % items.length);
      if (event.key === "ArrowLeft") onIndexChange((index - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [index, items.length, onIndexChange]);

  if (!project) return null;

  return (
    <dialog
      ref={dialogRef}
      className="lightbox"
      aria-label={`Fotografía: ${project.title || project.alt}`}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <PremiumCursor inLightbox />
      <div className="lightbox__content">
        <div className="lightbox__top">
          <span>TRABAJOS REALIZADOS <span className="lightbox__count">/ {String(index + 1).padStart(2, "0")} DE {String(items.length).padStart(2, "0")}</span></span>
          <button className="lightbox__close" type="button" onClick={onClose} aria-label="Cerrar fotografía"><X size={24} /></button>
        </div>
        <div className="lightbox__stage">
          <img
            src={showBefore && project.beforeImage ? project.beforeImage : project.image}
            alt={showBefore && project.beforeAlt ? project.beforeAlt : project.alt}
            decoding="async"
            draggable={false}
          />
          {items.length > 1 && (
            <>
              <button
                className="lightbox__arrow lightbox__arrow--previous"
                type="button"
                aria-label="Fotografía anterior"
                onClick={() => onIndexChange((index - 1 + items.length) % items.length)}
              ><ArrowLeft size={22} /></button>
              <button
                className="lightbox__arrow lightbox__arrow--next"
                type="button"
                aria-label="Fotografía siguiente"
                onClick={() => onIndexChange((index + 1) % items.length)}
              ><ArrowRight size={22} /></button>
            </>
          )}
        </div>
        <div className="lightbox__bottom">
          <div><span>{project.category}</span>{project.title && <strong>{project.title}</strong>}</div>
          {project.beforeImage && (
            <div className="lightbox__compare" aria-label="Comparar el antes y el después">
              <button type="button" className={showBefore ? "is-active" : ""} onClick={() => setShowBefore(true)}>Antes</button>
              <button type="button" className={!showBefore ? "is-active" : ""} onClick={() => setShowBefore(false)}>Después</button>
            </div>
          )}
        </div>
      </div>
    </dialog>
  );
}

function Portfolio() {
  const sectionRef = useRef<HTMLElement>(null);
  const [category, setCategory] = useState<(typeof projectCategories)[number]["name"] | null>(null);
  const previousCategory = useRef(category);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const visibleProjects = useMemo(
    () => category ? projects.filter((project) => project.category === category) : [],
    [category],
  );

  useEffect(() => {
    if (previousCategory.current === category) return;
    previousCategory.current = category;
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [category]);

  return (
    <section ref={sectionRef} className="portfolio section-space brick-surface" id="trabajos" aria-labelledby="portfolio-title">
      <span className="section-divider" aria-hidden="true" />
      <div className="page-container">
        <div className="section-heading section-heading--light" data-reveal>
          <div>
            <SectionKicker number="02" light>Trabajos realizados</SectionKicker>
            <h2 className="section-title" id="portfolio-title">Trabajos realizados<span className="accent-dot">.</span></h2>
          </div>
          <p>{category ? `Trabajos de ${category.toLocaleLowerCase("es-AR")}.` : "Conocé algunos de los proyectos que realizamos."}</p>
        </div>

        {category ? (
          <>
            <button className="portfolio__back" type="button" onClick={() => { setCategory(null); setSelectedIndex(null); }}>
              <ArrowLeft size={21} aria-hidden="true" /> Volver a categorías
            </button>
            <div className={`gallery-grid${category === "ESTRUCTURAS" || category === "MAMPOSTERÍA" ? " gallery-grid--uniform" : ""}`} data-reveal>
              {visibleProjects.map((project, index) => (
                <button
                  key={project.id}
                  type="button"
                  className={`gallery-item gallery-item--${project.layout}`}
                  onClick={() => setSelectedIndex(index)}
                  aria-label={`Ampliar fotografía: ${project.title || project.alt}`}
                >
                  <img src={project.image} alt={project.alt} loading="lazy" decoding="async" sizes="(max-width: 700px) 50vw, (max-width: 1024px) 50vw, 33vw" />
                  <span className="gallery-item__shade" />
                  <span className="gallery-item__info"><small>{project.beforeImage ? "Antes / Después" : project.category}</small>{project.title && <strong>{project.title}</strong>}</span>
                  <span className="gallery-item__open" aria-hidden="true"><ArrowUpRight size={22} strokeWidth={1.6} /></span>
                </button>
              ))}
            </div>
          </>
        ) : (
          <div className="portfolio-categories" data-reveal>
            {projectCategories.map((item) => {
              const categoryProjects = projects.filter((project) => project.category === item.name);
              const cover = item.name === "ESTRUCTURAS"
                ? categoryProjects.find((project) => project.id === "base-columna") ?? categoryProjects[0]
                : categoryProjects[0];
              return (
            <button
              key={item.name}
              type="button"
              className="portfolio-category"
              onClick={() => setCategory(item.name)}
              aria-label={`Abrir la galería ${item.name}`}
            >
              <img src={cover.image} alt="" loading="lazy" decoding="async" />
              <span className="gallery-item__shade" />
              <span className="portfolio-category__hint">👆 APRETÁ PARA VER MÁS</span>
              <span className="portfolio-category__name">{item.name}</span>
            </button>
              );
            })}
          </div>
        )}
      </div>
      {selectedIndex !== null && (
        <Lightbox
          items={visibleProjects}
          index={selectedIndex}
          onIndexChange={setSelectedIndex}
          onClose={() => setSelectedIndex(null)}
        />
      )}
    </section>
  );
}

function Contact() {
  return (
    <section className="contact section-space brick-surface" id="contacto" aria-labelledby="contact-title">
      <span className="section-divider" aria-hidden="true" />
      <div className="page-container contact__grid">
        <div data-reveal>
          <SectionKicker number="04">Contacto</SectionKicker>
          <h2 className="section-title" id="contact-title">¿Tenés un proyecto en mente<span className="accent-dot">?</span></h2>
        </div>
        <div className="contact__details" data-reveal>
          <div className="contact__block">
            <span className="contact__label">CONTACTO DIRECTO</span>
            <h3>Carlos Zapata e hijos</h3>
            <p>Grupo de construcción y albañilería.</p>
            <p>Villa Constitución y alrededores.</p>
          </div>
          <div className="contact__block contact__block--phone">
            <span className="contact__label">WHATSAPP</span>
            <WhatsAppLink className="contact__phone" ariaLabel="Escribir por WhatsApp">
              {displayPhone} <ArrowUpRight size={24} strokeWidth={1.4} />
            </WhatsAppLink>
          </div>
          <p>Contactanos para conversar sobre tu próximo trabajo y solicitar un presupuesto.</p>
          <div className="contact__cta-row">
            <div className="contact__cta-callout" aria-hidden="true">
              <span>APRETÁ ACÁ</span>
              <ArrowRight size={20} strokeWidth={2.2} />
            </div>
            <WhatsAppLink className="button button--accent">
              Contactar por WhatsApp <ArrowUpRight size={20} strokeWidth={1.8} />
            </WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer brick-surface">
      <div className="page-container">
        <div className="footer__main">
          <div className="footer__identity">
            <a href="#inicio" className="footer__name" aria-label="Zetta Obras, volver al inicio">
              <img className="footer__logo" src="/images/zetta-obras-footer.png" alt="Zetta Obras" />
            </a>
            <p>Carlos Zapata e hijos · Construcción · Albañilería</p>
          </div>
          <div className="footer__information">
            <div><span>ZONA DE TRABAJO</span><p>Villa Constitución<br />y alrededores.</p></div>
            <div><span>CONTACTO</span><WhatsAppLink>WhatsApp: {displayPhone}</WhatsAppLink></div>
          </div>
        </div>
        <div className="footer__bottom">
          <p>Más de 15 años de trabajo en Villa Constitución y alrededores.</p>
          <a href="#inicio">Volver arriba <ArrowUpRight size={16} strokeWidth={1.8} /></a>
        </div>
      </div>
    </footer>
  );
}

function FloatingWhatsApp({ hidden }: { hidden: boolean }) {
  return (
    <WhatsAppLink
      className={`floating-whatsapp${hidden ? " floating-whatsapp--hidden" : ""}`}
      ariaLabel="Contactar a Zetta Obras por WhatsApp"
    >
      <WhatsAppIcon size={25} />
      <span>Contactanos</span>
    </WhatsAppLink>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.03, rootMargin: "0px 0px 240px 0px" },
    );
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <IntroLoader />
      <PremiumCursor />
      <div className="dust-particles" aria-hidden="true">
        {dustParticleMotion.slice(0, 12).map(([left, top, driftX, driftY, duration, delay, size], index) => (
          <span
            className="dust-particle"
            key={index}
            style={{
              left: `${left}%`,
              top: `${top}%`,
              width: `${size}px`,
              height: `${size}px`,
              "--drift-x": `${driftX}px`,
              "--drift-y": `${driftY}px`,
              "--duration": `${duration}s`,
              "--delay": `${delay}s`,
              "--twinkle-delay": `${delay / 2}s`,
            } as CSSProperties}
          />
        ))}
      </div>
      <a className="skip-link" href="#contenido">Saltar al contenido</a>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main id="contenido">
        <Hero />
        <About />
        <Portfolio />
        <Services />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp hidden={menuOpen} />
    </>
  );
}
