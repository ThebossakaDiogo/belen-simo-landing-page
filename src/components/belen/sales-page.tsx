import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowDown,
  BookOpen,
  Layers,
  ListOrdered,
  Ruler,
  Puzzle,
  Smartphone,
  Gift,
  Check,
  X,
  Clock3,
  ShieldCheck,
  Star,
  Expand,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Mail,
  CreditCard,
  Download,
  Scissors,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { notebooks, plans, timeRemaining, promotionActive } from "@/lib/belen-offer";
import hero from "@/assets/hero.jpg.asset.json";
import holyFamily from "@/assets/holy-family.png.asset.json";
import animals from "@/assets/animals.jpg.asset.json";
import village from "@/assets/village.jpg.asset.json";
import books from "@/assets/notebooks.png.asset.json";
import jose from "@/assets/jose.jpg.asset.json";
import reviewMaria from "@/assets/review-maria.png.asset.json";
import reviewAngel from "@/assets/review-angel.png.asset.json";
import reviewEtapas from "@/assets/review-etapas.png.asset.json";
import macrame from "@/assets/macrame.jpg.asset.json";
import mini from "@/assets/mini-nativity.jpg.asset.json";
import kings from "@/assets/kings.jpg.asset.json";
import boxes from "@/assets/boxes.jpg.asset.json";
import crafting from "@/assets/crafting.jpg.asset.json";
import family from "@/assets/family.png.asset.json";

const benefits = [
  [BookOpen, "58 patrones ilustrados"],
  [Layers, "Plan por etapas"],
  [ListOrdered, "Las vueltas, una a una"],
  [Ruler, "Materiales y medidas"],
  [Puzzle, "Figuras que encajan en tamaño"],
  [Smartphone, "Tu material en el móvil"],
] as const;
const stages = [
  {
    image: holyFamily.url,
    title: "La Sagrada Familia",
    text: "María, José y el Niño en su pesebre. Con tres figuras ya tienes belén.",
  },
  {
    image: animals.url,
    title: "Portal y animales",
    text: "El portal, el burro, el buey y las ovejas. Y cuando quieras, pastores, Reyes Magos, ángeles y la estrella.",
  },
  {
    image: village.url,
    title: "Pueblo y vecinos",
    text: "El pozo, la palmera, el horno de pan, el mercado y los vecinos de Belén.",
  },
];
const reviews = [
  { image: reviewMaria.url, quote: "Las medidas coinciden y la figura quedó preciosa." },
  { image: reviewEtapas.url, quote: "También me encanta que venga todo organizado por etapas." },
  { image: reviewAngel.url, quote: "Se nota el cariño con el que está hecho el material." },
];
const gifts = [
  {
    image: macrame.url,
    title: "Navidad Anudada · 105 adornos de macramé",
    text: "Para el árbol, la puerta, la mesa y para regalar, con los nudos base explicados desde cero.",
  },
  {
    image: mini.url,
    title: "Mini belén de macramé",
    text: "Un belén pequeñito para la entrada, una estantería o para regalárselo a alguien.",
  },
  {
    image: kings.url,
    title: "Reyes y Año Nuevo en macramé",
    text: "Para que la Navidad de tu casa dure hasta el 6 de enero.",
  },
  {
    image: null,
    title: "Navidad en fieltro · 50 adornos",
    text: "Estrellas, campanas, botas, coronas… con moldes a tamaño real para imprimir.",
  },
  {
    image: boxes.url,
    title: "32 cajitas navideñas para regalar",
    text: "Moldes para imprimir y armar: presenta tus dulces y regalos caseros como de tienda.",
  },
];
const faqs = [
  [
    "¿Recibo figuras físicas?",
    "No. Belenísimo es una colección digital de patrones para tejer tus propias figuras. No incluye figuras terminadas, lana ni materiales.",
  ],
  [
    "¿Los patrones están en español?",
    "Sí. Los patrones y las guías están en español, con instrucciones punto a punto, materiales, medidas y fotografías.",
  ],
  [
    "¿Qué nivel necesito?",
    "Necesitas conocer las bases del amigurumi: anillo mágico, punto bajo, aumentos y disminuciones. No es un curso de ganchillo desde cero.",
  ],
  [
    "¿Qué diferencia hay entre Básico y Completo?",
    "Básico incluye 28 patrones de los cuadernos 1 y 2. Completo incluye los 58 patrones, los 5 cuadernos, 4 guías y los extras; durante la promoción también incluye los 5 regalos de Navidad.",
  ],
  [
    "¿Tengo que tejer las 58 figuras este año?",
    "No. Puedes empezar por María, José y el Niño e ir ampliando tu belén a tu ritmo, una figura cada vez.",
  ],
  [
    "¿Puedo ver el material en el móvil?",
    "Sí. Puedes consultar tus archivos digitales en el móvil, la tableta o el ordenador, y también imprimir las páginas que necesites.",
  ],
  [
    "¿Cómo recibo mi colección?",
    "Después del pago recibirás por correo electrónico el acceso a tu biblioteca digital. Revisa también la carpeta de spam o promociones.",
  ],
  [
    "¿Hasta cuándo están incluidos los regalos?",
    "Los 5 regalos acompañan Belenísimo Completo hasta el 8 de diciembre de 2026 a las 23:59, hora peninsular española. Llegan junto a tu colección.",
  ],
  [
    "¿Es un pago único?",
    "Sí. Básico cuesta 14,99 € y Completo 23,99 €. Es un único pago, sin cuotas ni suscripciones.",
  ],
  [
    "¿Y si no me convence?",
    "Tienes 7 días de garantía desde tu compra. Si el material no es lo que esperabas, puedes solicitar la devolución respondiendo al correo de tu compra.",
  ],
];
function Heading({
  label,
  children,
  centered = false,
}: {
  label: string;
  children: ReactNode;
  centered?: boolean;
}) {
  return (
    <div className={`section-heading ${centered ? "is-centered" : ""}`}>
      <p className="eyebrow">{label}</p>
      <h2>{children}</h2>
    </div>
  );
}
function BuyButton({
  children,
  onClick,
  outline = false,
}: {
  children: ReactNode;
  onClick: () => void;
  outline?: boolean;
}) {
  return (
    <Button variant={outline ? "purchaseOutline" : "purchase"} onClick={onClick}>
      {children}
      <ArrowRight aria-hidden="true" />
    </Button>
  );
}
export function SalesPage() {
  const [now, setNow] = useState<number | null>(null);
  const [viewer, setViewer] = useState<{ image: string; title: string } | null>(null);
  const [checkout, setCheckout] = useState<string | null>(null);
  const [sticky, setSticky] = useState(false);
  const reviewRail = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  useEffect(() => {
    setNow(Date.now());
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry) setSticky(!entry.isIntersecting);
      },
      { threshold: 0 },
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
    };
  }, []);
  const active = now === null || promotionActive(now);
  const time = now === null ? null : timeRemaining(now);
  const toOffers = () =>
    document
      .getElementById("coleccion")
      ?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
        block: "start",
      });
  const toGifts = () => document.getElementById("regalos")?.scrollIntoView({ behavior: "smooth" });
  return (
    <div className="belen-page">
      <div className="promotion-strip">
        <span>
          <Clock3 size={13} />
          {active
            ? "La promoción de esta página acaba el 08/12/2026"
            : "La promoción de Navidad ha finalizado"}
        </span>
        <div className="countdown" aria-label="Tiempo restante">
          {time ? (
            <>
              {time.days}d <i>:</i> {String(time.hours).padStart(2, "0")}h <i>:</i>{" "}
              {String(time.minutes).padStart(2, "0")}m <i>:</i>{" "}
              {String(time.seconds).padStart(2, "0")}s
            </>
          ) : (
            "—d : —h : —m : —s"
          )}
        </div>
      </div>
      <main>
        <section className="hero-section" ref={heroRef}>
          <a className="brand" href="#">
            <span className="brand-mark">✺</span>Belenísimo
          </a>
          <h1>
            +58 PATRONES DE BELÉN
            <br />
            <em>A GANCHILLO</em>
          </h1>
          <p className="hero-description">
            María, José, el Niño, Reyes, pastores,
            <br className="desktop-break" /> animales, portal y pueblo: tu belén
            <br className="desktop-break" /> completo de amigurumi, figura a figura.
          </p>
          <p className="hero-subline">En español · con plan por etapas</p>
          <div className="hero-photo">
            <img
              src={hero.url}
              alt="Belén completo de amigurumi con María, José, el Niño, los Reyes, el portal y los animales"
              fetchPriority="high"
            />
          </div>
          <div className="hero-price">
            <span>A PARTIR DE</span>
            <strong>14,99 €</strong>
          </div>
          <BuyButton onClick={toOffers}>QUIERO MI BELÉN COMPLETO</BuyButton>
          <div className="social-rating">
            <span aria-label="5 estrellas">
              {Array.from({ length: 5 }, (_, i) => (
                <Star key={i} size={14} fill="currentColor" />
              ))}
            </span>
            <p>+230 tejedoras en España ya lo tienen</p>
          </div>
          <p className="microcopy">Producto digital · 7 días de garantía · Acceso inmediato</p>
          {active && (
            <div className="gift-note">
              <Gift size={19} />
              <p>
                <strong>Regalos de Navidad:</strong> 105 adornos de macramé, mini belén, Reyes y Año
                Nuevo, 50 adornos de fieltro y 32 cajitas. Solo hasta el 8 de diciembre.{" "}
                <Button variant="inlineLink" onClick={toGifts}>
                  Mira tus 5 regalos <ArrowDown size={12} />
                </Button>
              </p>
            </div>
          )}
        </section>
        <div className="marquee" aria-label="Figuras de tu belén">
          <div>
            {Array.from({ length: 2 }, (_, i) => (
              <span key={i} aria-hidden={i === 1}>
                MARÍA <b>•</b> JOSÉ <b>•</b> EL NIÑO <b>•</b> EL BURRO <b>•</b> EL BUEY <b>•</b> LAS
                OVEJAS <b>•</b> LOS PASTORES <b>•</b> LOS REYES MAGOS <b>•</b> EL ÁNGEL <b>•</b> LA
                ESTRELLA <b>•</b> EL POZO <b>•</b> EL HORNO DE PAN <b>•</b> LA PALMERA <b>•</b>{" "}
              </span>
            ))}
          </div>
        </div>
        <section className="section section-tint">
          <div className="inner">
            <Heading label="LO QUE RECIBES" centered>
              TODO PARA TEJER <em>TU BELÉN</em>
            </Heading>
            <div className="benefit-grid">
              {benefits.map(([Icon, title]) => (
                <div className="benefit" key={title}>
                  <span className="icon-disc">
                    <Icon size={21} />
                  </span>
                  <h3>{title}</h3>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section pain-section">
          <div className="inner">
            <Heading label="¿TE SUENA?">
              GANAS NO TE FALTAN. <em>TE FALTABA EL PLAN.</em>
            </Heading>
            <div className="pain-grid">
              {[
                "Guardas mil ideas, pero no sabes por cuál empezar.",
                "Encuentras patrones sueltos… y las figuras no encajan en tamaño.",
                "Cada Navidad piensas: «Este año sí». Y otra vez se queda para después.",
              ].map((t) => (
                <p key={t}>
                  <X size={18} />
                  {t}
                </p>
              ))}
            </div>
            <div className="solution">
              <Check size={23} />
              <p>
                Un solo lugar, todo en español y un orden claro.
                <br />
                <strong>Abres el primer patrón. Y empiezas por María.</strong>
              </p>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="inner">
            <Heading label="EL PLAN">
              UNA FIGURA <em>CADA VEZ</em>
            </Heading>
            <p className="intro">No necesitas hacerlo todo de golpe. Tu belén crece contigo.</p>
            <div className="stage-grid">
              {stages.map((s, i) => (
                <article className="stage" key={s.title}>
                  <img src={s.image} alt={s.title} loading="lazy" />
                  <span className="stage-number">0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
            <p className="handwritten">
              No hace falta tejer los 58 este año. Lo que no termines
              <br className="desktop-break" /> te espera para la próxima Navidad.
            </p>
          </div>
        </section>
        <section className="section forest-section">
          <div className="inner">
            <Heading label="INVENTARIO">58 PROYECTOS EN 5 CUADERNOS</Heading>
            <div className="inventory-layout">
              <img
                src={books.url}
                className="notebooks-photo"
                alt="Los cinco cuadernos: Sagrada Familia, Animales, Escenario, Aldea de Belén y Habitantes"
                loading="lazy"
              />
              <div className="notebook-grid">
                {notebooks.map((n, i) => (
                  <article className="notebook" key={n.title}>
                    <p>CUADERNO {i + 1}</p>
                    <strong>{n.count}</strong>
                    <h3>{n.title}</h3>
                  </article>
                ))}
              </div>
            </div>
            <div className="guides">
              <BookOpen size={22} />
              <p>
                <strong>Y 4 guías para acompañarte</strong>
                <br />
                Para organizarte, elegir tus materiales y montar tu belén con calma.
              </p>
            </div>
          </div>
        </section>
        <section className="section pattern-section">
          <div className="inner">
            <Heading label="POR DENTRO">ASÍ ES UN PATRÓN POR DENTRO</Heading>
            <p className="intro">
              Una muestra de la edición en español y las figuras de tu colección.
            </p>
            <Tabs defaultValue="José">
              <TabsList className="pattern-tabs">
                {["José", "Burro", "Oveja", "Portal"].map((t) => (
                  <TabsTrigger value={t} key={t}>
                    {t}
                  </TabsTrigger>
                ))}
              </TabsList>
              <div className="pattern-checks">
                {[
                  "Materiales y medidas",
                  "Cada pieza dibujada",
                  "Las vueltas, una a una",
                  "Cómo se monta",
                ].map((t) => (
                  <p key={t}>
                    <Check size={15} />
                    {t}
                  </p>
                ))}
              </div>
              {[
                { name: "José", image: jose.url },
                { name: "Burro", image: animals.url },
                { name: "Oveja", image: animals.url },
                { name: "Portal", image: hero.url },
              ].map((p) => (
                <TabsContent key={p.name} value={p.name}>
                  <div className={`pattern-photo pattern-${p.name}`}>
                    <img
                      src={p.image}
                      alt={
                        p.name === "José"
                          ? "Página ilustrada del patrón de José: materiales y paso a paso"
                          : `${p.name} tejido de la colección Belenísimo`
                      }
                      loading="lazy"
                    />
                    <Button
                      variant="forest"
                      onClick={() =>
                        setViewer({
                          image: p.image,
                          title: p.name === "José" ? "El patrón de José" : `${p.name} · Belenísimo`,
                        })
                      }
                    >
                      <Expand size={15} />
                      Ver en grande
                    </Button>
                  </div>
                </TabsContent>
              ))}
            </Tabs>
          </div>
        </section>
        <section className="section reviews-section">
          <div className="inner">
            <div className="reviews-heading">
              <Heading label="ELLAS YA HAN EMPEZADO">LO QUE NOS ESCRIBEN POR WHATSAPP</Heading>
              <div className="rail-controls">
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Depoimento anterior"
                  onClick={() => reviewRail.current?.scrollBy({ left: -340, behavior: "smooth" })}
                >
                  <ChevronLeft />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Siguiente testimonio"
                  onClick={() => reviewRail.current?.scrollBy({ left: 340, behavior: "smooth" })}
                >
                  <ChevronRight />
                </Button>
              </div>
            </div>
            <p className="intro">Mensajes de tejedoras que ya tienen su colección.</p>
            <div className="review-rail" ref={reviewRail}>
              {reviews.map((r) => (
                <article className="review" key={r.image}>
                  <div className="review-screen">
                    <p>
                      <span />
                      WhatsApp · clienta Belenísimo
                    </p>
                    <img
                      src={r.image}
                      alt="Mensaje original de una clienta de Belenísimo por WhatsApp"
                      loading="lazy"
                    />
                    <Button
                      variant="forest"
                      onClick={() =>
                        setViewer({ image: r.image, title: "WhatsApp · clienta Belenísimo" })
                      }
                    >
                      <Expand size={13} />
                      Ver completa
                    </Button>
                  </div>
                  <blockquote>
                    <MessageCircle size={17} />«{r.quote}»
                  </blockquote>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section level-section">
          <div className="inner">
            <Heading label="NIVEL" centered>
              ¿ES PARA TI?
            </Heading>
            <div className="level-grid">
              <article className="level-yes">
                <span className="level-icon">
                  <Check />
                </span>
                <h3>Sí, si ya haces amigurumis</h3>
                <p>Anillo mágico, punto bajo, aumentos y disminuciones: con eso te basta.</p>
              </article>
              <article className="level-no">
                <span className="icon-disc">
                  <X />
                </span>
                <h3>No, si empiezas de cero</h3>
                <p>No es un curso de ganchillo. Y recibes los patrones, no figuras tejidas.</p>
              </article>
            </div>
          </div>
        </section>
        <section className="section section-tint" id="regalos">
          <div className="inner">
            <Heading label="REGALOS DE NAVIDAD">
              TU BELÉN… <em>Y LA NAVIDAD ENTERA,</em>
              <br /> DE REGALO
            </Heading>
            <p className="intro">
              Hasta el 8 de diciembre, el día de montar el belén, te damos más. Con tu Belenísimo
              Completo, por los mismos 23,99 €, te llevas 5 colecciones navideñas para decorar toda
              la casa y tener regalos hechos por ti.
            </p>
            <div className="gift-grid">
              {gifts.map((g, i) => (
                <article className="gift-card" key={g.title}>
                  <div className="gift-image">
                    {g.image ? (
                      <img src={g.image} alt={g.title} loading="lazy" />
                    ) : (
                      <div className="felt-art">
                        <Scissors size={46} />
                        <span>Estrellas · botas · campanas · coronas</span>
                        <strong>50 adornos de fieltro</strong>
                      </div>
                    )}
                    <span className="gift-label">REGALO {i + 1}</span>
                  </div>
                  <div className="gift-copy">
                    <h3>{g.title}</h3>
                    <p>{g.text}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="gift-total">
              <h3>
                Tu belén completo + <em>5 regalos</em> = 23,99 €
              </h3>
              <p>
                Un solo pago. Los regalos llegan en el mismo correo de tu compra, junto a tu belén.
              </p>
              {active ? (
                <BuyButton onClick={toOffers}>Quiero mi belén con los 5 regalos</BuyButton>
              ) : (
                <p>La promoción de regalos ha finalizado.</p>
              )}
              <small>
                Los regalos de Navidad se acaban el martes 8 de diciembre a las 23:59 (hora
                peninsular).
              </small>
            </div>
          </div>
        </section>
        <section className="guarantee-section">
          <div className="inner guarantee-content">
            <div className="guarantee-seal">
              <strong>7</strong>
              <span>DÍAS</span>
              <ShieldCheck size={24} />
            </div>
            <div>
              <p className="eyebrow">TEJE CON TRANQUILIDAD</p>
              <h2>GARANTÍA DE 7 DÍAS</h2>
              <p>
                Abre tus patrones, mira las instrucciones y decide con calma. Si no es lo que
                esperabas, tienes 7 días para solicitar la devolución.
              </p>
            </div>
          </div>
        </section>
        <section className="section pricing-section" id="coleccion">
          <div className="inner">
            <Heading label="TU COLECCIÓN" centered>
              ELIGE TU <em>BELENÍSIMO</em>
            </Heading>
            <p className="intro centered">Un pago. Tu colección. Muchas Navidades por delante.</p>
            <div className="pricing-grid">
              <article className="price-card">
                <p className="plan-label">PARA EMPEZAR</p>
                <h3>Básico</h3>
                <p>Lo esencial para dar el primer punto.</p>
                <div className="plan-price">
                  {plans.basic.price.toFixed(2).replace(".", ",")} <span>€</span>
                </div>
                <p className="price-detail">Pago único · producto digital</p>
                <ul>
                  {[
                    "28 patrones ilustrados",
                    "Cuadernos 1 y 2",
                    "Sagrada Familia, pastores y Reyes",
                    "Animales, ángeles y estrella",
                    "En español, punto a punto",
                    "Acceso inmediato",
                  ].map((t) => (
                    <li key={t}>
                      <Check size={17} />
                      {t}
                    </li>
                  ))}
                </ul>
                <BuyButton outline onClick={() => setCheckout("Belenísimo Básico · 14,99 €")}>
                  Quiero el Básico
                </BuyButton>
              </article>
              <article className="price-card complete-card">
                <span className="popular">
                  <Sparkles size={14} />
                  MÁS ELEGIDO
                </span>
                <p className="plan-label">TU BELÉN COMPLETO</p>
                <h3>Completo</h3>
                <p>Figura a figura, tu Navidad entera.</p>
                <div className="plan-price">
                  {plans.complete.price.toFixed(2).replace(".", ",")} <span>€</span>
                </div>
                <p className="price-detail">Pago único · producto digital</p>
                <ul>
                  {[
                    "58 patrones ilustrados",
                    "Los 5 cuadernos completos",
                    "4 guías de acompañamiento",
                    "Portal, animales, pueblo y vecinos",
                    "Extras para tu colección",
                    ...(active ? ["Los 5 regalos de Navidad"] : []),
                    "En español, punto a punto",
                    "Acceso inmediato",
                  ].map((t) => (
                    <li key={t}>
                      <Check size={17} />
                      {t}
                    </li>
                  ))}
                </ul>
                <BuyButton onClick={() => setCheckout("Belenísimo Completo · 23,99 €")}>
                  Quiero mi Belenísimo
                </BuyButton>
              </article>
            </div>
            <p className="pricing-assurance">
              <ShieldCheck size={16} />7 días de garantía · Sin suscripciones · Acceso inmediato
            </p>
          </div>
        </section>
        <section className="section delivery-section">
          <div className="inner">
            <Heading label="ENTREGA" centered>
              ASÍ LO RECIBES
            </Heading>
            <div className="delivery-grid">
              {[
                {
                  icon: CreditCard,
                  title: "Elige y haz tu pago",
                  text: "Escoge Básico o Completo. Un único pago, sin cuotas.",
                },
                {
                  icon: Mail,
                  title: "Revisa tu correo",
                  text: "Recibes el acceso a tu colección por correo electrónico.",
                },
                {
                  icon: Download,
                  title: "Abre tu biblioteca",
                  text: "Descarga tus patrones y empieza por tu primera figura.",
                },
              ].map((s, i) => (
                <article key={s.title}>
                  <span className="delivery-number">0{i + 1}</span>
                  <s.icon size={27} />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section section-tint">
          <div className="inner faq-inner">
            <Heading label="DUDAS">
              ANTES DE DAR <em>EL PRIMER PUNTO</em>
            </Heading>
            <Accordion type="single" collapsible>
              {faqs.map(([q, a], i) => (
                <AccordionItem value={`faq-${i}`} key={q}>
                  <AccordionTrigger>{q}</AccordionTrigger>
                  <AccordionContent>{a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
        <section className="section forest-section closing-section">
          <div className="inner">
            <div className="closing-gallery">
              {[
                { image: crafting.url, text: "Una figura, con calma" },
                { image: family.url, text: "Montarlo en familia" },
                { image: holyFamily.url, text: "Tu rincón de Navidad" },
              ].map((s) => (
                <figure key={s.text}>
                  <img src={s.image} alt={s.text} loading="lazy" />
                  <figcaption>{s.text}</figcaption>
                </figure>
              ))}
            </div>
            <div className="closing-copy">
              <span className="closing-star">✧</span>
              <h2>
                ESTE AÑO, EL BELÉN
                <br /> <em>LO TEJES TÚ.</em>
              </h2>
              <p>Empieza esta semana por María.</p>
              <BuyButton onClick={toOffers}>Quiero mi Belenísimo · 23,99 €</BuyButton>
              <p className="microcopy">Producto digital · 7 días de garantía · Acceso inmediato</p>
            </div>
          </div>
        </section>
      </main>
      <footer className="footer">
        <span className="brand">
          <span className="brand-mark">✺</span>Belenísimo
        </span>
        <p>Patrones para crear una Navidad hecha por ti.</p>
        <p className="microcopy">
          Producto digital. No incluye figuras físicas ni materiales.
          <br />© 2026 Belenísimo. Todos los derechos reservados.
        </p>
      </footer>
      <div className={`sticky-purchase ${sticky ? "is-visible" : ""}`} aria-hidden={!sticky}>
        <div>
          <strong>Belenísimo Completo</strong>
          <span>58 patrones {active ? "+ 5 regalos" : ""}</span>
        </div>
        <Button variant="purchase" onClick={toOffers} tabIndex={sticky ? 0 : -1}>
          Quiero mi Belenísimo <span>23,99 €</span>
          <ArrowRight />
        </Button>
      </div>
      <Dialog
        open={viewer !== null}
        onOpenChange={(open) => {
          if (!open) setViewer(null);
        }}
      >
        <DialogContent className="image-dialog">
          <DialogTitle>{viewer?.title}</DialogTitle>
          <DialogDescription className="sr-only">
            Imagen original de Belenísimo ampliada.
          </DialogDescription>
          {viewer && <img src={viewer.image} alt={viewer.title} />}
        </DialogContent>
      </Dialog>
      <Dialog
        open={checkout !== null}
        onOpenChange={(open) => {
          if (!open) setCheckout(null);
        }}
      >
        <DialogContent>
          <DialogTitle>{checkout}</DialogTitle>
          <DialogDescription>
            La compra todavía no está disponible. Estamos preparando el pago de esta colección.
          </DialogDescription>
          <Button variant="forest" onClick={() => setCheckout(null)}>
            Volver a la colección
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
