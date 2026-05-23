import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import './LandingPage.css';

type Product = {
  image: string;
  title: string;
  text: string;
};

type Faq = {
  question: string;
  answer: string;
};

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#productos', label: 'Productos' },
  { href: '#galeria', label: 'Galeria' },
  { href: '#mapa', label: 'Mapa' },
  { href: '#contacto', label: 'Contacto' },
];

const products: Product[] = [
  {
    image: '/product1.jpg',
    title: 'Taiyaki Signature',
    text: 'Crujiente por fuera, suave por dentro y servido al momento.',
  },
  {
    image: '/product2.jpg',
    title: 'Helado Artesanal',
    text: 'Sabores rotativos con ingredientes de temporada.',
  },
  {
    image: '/product3.jpg',
    title: 'Cold Brew House',
    text: 'Cafe de especialidad para balancear cada bocado.',
  },
  {
    image: '/product4.jpg',
    title: 'Creaciones Premium',
    text: 'Combinaciones con toppings y salsas exclusivas Goodfellas.',
  },
  {
    image: '/producto5.jpg',
    title: 'Ediciones Limitadas',
    text: 'Menu cambiante para descubrir algo nuevo en cada visita.',
  },
  {
    image: '/producto6.jpg',
    title: 'Postres de Autor',
    text: 'Diseño visual y sabor en un mismo plato.',
  },
];

const gallery = [
  '/galeria2.jpg',
  '/galeria3.jpg',
  '/galeria4.jpg',
  '/galeria5.jpg',
  '/galeria6.jpg',
  '/galeria7.jpg',
  '/galeria8.jpg',
  '/galeria9.jpg',
];

const faqs: Faq[] = [
  {
    question: 'Que es el taiyaki?',
    answer:
      'Es un postre japones en forma de pez. En Goodfellas lo servimos con rellenos, toppings y helado artesanal.',
  },
  {
    question: 'Tienen opciones de temporada?',
    answer:
      'Si. Renovamos sabores y presentaciones para que cada visita tenga algo distinto.',
  },
  {
    question: 'Cual es el horario?',
    answer: 'Martes a domingo de 12:30 PM a 8:30 PM.',
  },
  {
    question: 'Donde estan ubicados?',
    answer: 'Calle Miguel Hidalgo 32, Centro, Queretaro, Qro.',
  },
];

const revealUp = {
  hidden: { opacity: 0, y: 36 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.2, 0.65, 0.2, 1] },
  },
};

export default function LandingPage() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [activeSection, setActiveSection] = useState('#inicio');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const offset = 140;
      const sections = navLinks
        .map((link) => document.querySelector(link.href) as HTMLElement | null)
        .filter(Boolean);

      const current = sections.find((section) => {
        const top = section!.offsetTop - offset;
        const bottom = top + section!.offsetHeight;
        return window.scrollY >= top && window.scrollY < bottom;
      });

      if (current?.id) {
        setActiveSection(`#${current.id}`);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveProduct((prev) => (prev + 1) % products.length);
    }, 4200);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const closeOnEsc = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', closeOnEsc);
    return () => window.removeEventListener('keydown', closeOnEsc);
  }, [mobileOpen]);

  const handleNavClick = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMobileOpen(false);
  };

  return (
    <div className="landing-root">
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="shell header-shell">
          <a href="#inicio" className="brand" onClick={(e) => { e.preventDefault(); handleNavClick('#inicio'); }}>
            <img src="/goodfellas logo.webp" alt="Goodfellas" />
          </a>

          <nav className="desktop-nav" aria-label="Navegacion principal">
            {navLinks.map((link) => (
              <button
                key={link.href}
                type="button"
                className={activeSection === link.href ? 'active' : ''}
                onClick={() => handleNavClick(link.href)}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="visit-btn"
            onClick={() => handleNavClick('#mapa')}
          >
            Visitanos
          </button>

          <button
            type="button"
            className={`menu-toggle ${mobileOpen ? 'is-open' : ''}`}
            aria-label="Abrir menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.aside
            className="mobile-panel"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <motion.div
              className="mobile-inner"
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.2, 0.65, 0.2, 1] }}
            >
              {navLinks.map((link, index) => (
                <motion.button
                  key={link.href}
                  type="button"
                  className={activeSection === link.href ? 'active' : ''}
                  initial={{ opacity: 0, x: -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + index * 0.05 }}
                  onClick={() => handleNavClick(link.href)}
                >
                  {link.label}
                </motion.button>
              ))}
            </motion.div>
          </motion.aside>
        )}
      </AnimatePresence>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-bg-grid" />
          <div className="shell hero-shell">
            <motion.div
              className="hero-copy"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.45 }}
              variants={revealUp}
            >
              <p className="eyebrow">Taiyaki Mafia Cafe</p>
              <h1>
                Goodfellas
                <span>Helado, cafe y estilo propio</span>
              </h1>
              <p>
                Una experiencia visual y de sabor: postres japoneses, recetas artesanales y un ambiente urbano en el corazon de Queretaro.
              </p>
              <div className="hero-actions">
                <button type="button" className="primary" onClick={() => handleNavClick('#productos')}>
                  Ver menu
                </button>
                <button type="button" className="ghost" onClick={() => handleNavClick('#mapa')}>
                  Como llegar
                </button>
              </div>
            </motion.div>

            <motion.div
              className="hero-card"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, ease: [0.2, 0.65, 0.2, 1] }}
            >
              <img src="/galeria1.jpg" alt="Postre Goodfellas" />
              <div className="hero-card-meta">
                <strong>Signature Drop</strong>
                <span>Reposteria cambiante cada semana</span>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="experience" id="experiencia">
          <div className="shell">
            <motion.div
              className="section-head"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.6 }}
              variants={revealUp}
            >
              <p className="eyebrow">Experiencia Goodfellas</p>
              <h2>Diseno, textura y sabor en cada capa</h2>
            </motion.div>

            <div className="feature-grid">
              {[
                {
                  title: 'Taiyaki recien hecho',
                  text: 'Masa fresca, dorado exacto y rellenos balanceados.',
                },
                {
                  title: 'Cafe de especialidad',
                  text: 'Extracciones cuidadas para pairing con cada postre.',
                },
                {
                  title: 'Ritmo creativo',
                  text: 'Recetas y montaje visual en evolucion constante.',
                },
              ].map((item, index) => (
                <motion.article
                  key={item.title}
                  className="feature-card"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ delay: index * 0.07, duration: 0.55 }}
                  whileHover={{ y: -8 }}
                >
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="products" id="productos">
          <div className="shell products-shell">
            <motion.div
              className="section-head light"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.55 }}
              variants={revealUp}
            >
              <p className="eyebrow">Menu visual</p>
              <h2>Nuestros productos</h2>
            </motion.div>

            <div className="product-showcase">
              <div className="product-preview">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={products[activeProduct].image}
                    src={products[activeProduct].image}
                    alt={products[activeProduct].title}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.45 }}
                  />
                </AnimatePresence>
                <div className="product-overlay">
                  <strong>{products[activeProduct].title}</strong>
                  <p>{products[activeProduct].text}</p>
                </div>
              </div>

              <div className="product-list">
                {products.map((product, index) => (
                  <button
                    key={product.title}
                    type="button"
                    className={activeProduct === index ? 'is-active' : ''}
                    onClick={() => setActiveProduct(index)}
                  >
                    <span>{`0${index + 1}`.slice(-2)}</span>
                    <div>
                      <strong>{product.title}</strong>
                      <p>{product.text}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="gallery" id="galeria">
          <div className="shell">
            <motion.div
              className="section-head"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.55 }}
              variants={revealUp}
            >
              <p className="eyebrow">Galeria</p>
              <h2>Espacio, equipo y creaciones</h2>
            </motion.div>

            <div className="gallery-grid">
              {gallery.map((image, index) => (
                <motion.figure
                  key={image}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.04, duration: 0.45 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <img src={image} alt={`Goodfellas ${index + 1}`} />
                </motion.figure>
              ))}
            </div>
          </div>
        </section>

        <section className="map-section" id="mapa">
          <div className="shell map-shell">
            <motion.div
              className="map-copy"
              initial={{ opacity: 0, x: -26 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
            >
              <p className="eyebrow">Ubicacion</p>
              <h2>Visitanos en el centro de Queretaro</h2>
              <p>
                Calle Miguel Hidalgo 32, Centro, Queretaro, Qro. Estamos cerca de zonas historicas y puntos de interes para una visita completa.
              </p>
              <ul>
                <li>Martes a domingo: 12:30 PM - 8:30 PM</li>
                <li>Ambiente familiar y pet friendly en areas seleccionadas</li>
                <li>Recibe recomendaciones del dia al llegar</li>
              </ul>
              <div className="map-actions">
                <a href="https://maps.google.com/?q=Calle+Miguel+Hidalgo+32+Centro+Queretaro" target="_blank" rel="noreferrer">
                  Abrir en Google Maps
                </a>
                <a href="https://wa.me/524421234567" target="_blank" rel="noreferrer">
                  Reservar por WhatsApp
                </a>
              </div>
            </motion.div>

            <motion.div
              className="map-frame"
              initial={{ opacity: 0, x: 26 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.6 }}
            >
              <iframe
                title="Mapa Goodfellas"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Calle+Miguel+Hidalgo+32+Centro+Queretaro&output=embed"
              />
            </motion.div>
          </div>
        </section>

        <section className="contact" id="contacto">
          <div className="shell contact-shell">
            <motion.div
              className="contact-form"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <p className="eyebrow">Contacto</p>
              <h2>Hablemos de tu siguiente visita</h2>
              <form>
                <input type="text" placeholder="Nombre" />
                <input type="email" placeholder="Correo" />
                <textarea rows={5} placeholder="Mensaje" />
                <button type="submit">Enviar</button>
              </form>
            </motion.div>

            <motion.div
              className="faq"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <p className="eyebrow">FAQ</p>
              <h2>Preguntas frecuentes</h2>
              <div className="faq-list">
                {faqs.map((faq, index) => {
                  const isOpen = openFaq === index;
                  return (
                    <div key={faq.question} className={`faq-item ${isOpen ? 'open' : ''}`}>
                      <button type="button" onClick={() => setOpenFaq(isOpen ? null : index)}>
                        <span>{faq.question}</span>
                        <strong>{isOpen ? '-' : '+'}</strong>
                      </button>
                      <AnimatePresence>
                        {isOpen && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.28 }}
                          >
                            {faq.answer}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell footer-shell">
          <div>
            <img src="/goodfellas logo.webp" alt="Goodfellas" />
            <p>Disculpa las molestias, estamos cambiando la forma de comer helado.</p>
          </div>
          <p>Goodfellas | Queretaro, Mexico</p>
        </div>
      </footer>
    </div>
  );
}
