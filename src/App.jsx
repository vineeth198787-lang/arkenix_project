import React, { useEffect, useState } from "react";

const contactDetails = {
  address:
    "2nd Floor Hussan's Building, Near Regional Canara Bank, Chalappuram, Kozhikode, Pin: 673002, Kerala, India",
  phone: "+91-8330055733",
  email: "arkenix.india@gmail.com",
};

const navItems = [
  ["Home", "hero"],
  ["About", "about"],
  ["Services", "services"],
  ["Team", "team"],
  ["Contact", "contact"],
];

function Header({ isHome }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("mobile-nav-active", menuOpen);
    return () => document.body.classList.remove("mobile-nav-active");
  }, [menuOpen]);

  useEffect(() => {
    const updateScrollState = () => {
      document.body.classList.toggle("scrolled", window.scrollY > 100);
    };
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    return () => window.removeEventListener("scroll", updateScrollState);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header id="header" className="header d-flex align-items-center fixed-top">
      <div className="container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
        <a href="/" className="logo d-flex align-items-center" onClick={closeMenu}>
          <h1 className="sitename">Arkenix</h1>
        </a>
        <nav id="navmenu" className="navmenu" aria-label="Main navigation">
          <ul>
            {navItems.map(([label, section]) => (
              <li key={section}>
                <a
                  href={isHome ? `#${section}` : `/#${section}`}
                  className={isHome && section === "hero" ? "active" : undefined}
                  onClick={closeMenu}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className={`mobile-nav-toggle d-xl-none bi ${menuOpen ? "bi-x" : "bi-list"}`}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          />
        </nav>
      </div>
    </header>
  );
}

function FormFeedback({ status }) {
  if (!status) return null;
  return (
    <p
      className={`form-feedback form-feedback--${status.type}`}
      role={status.type === "error" ? "alert" : "status"}
      aria-live="polite"
    >
      {status.message}
    </p>
  );
}

function NewsletterForm() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState(null);

  async function submit(event) {
    event.preventDefault();
    setPending(true);
    setStatus(null);
    const form = event.currentTarget;
    const email = new FormData(form).get("email");
    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Subscription could not be sent.");
      setStatus({ type: "success", message: result.message });
      form.reset();
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Subscription could not be sent." });
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="php-email-form" onSubmit={submit}>
      <div className="newsletter-form">
        <input type="email" name="email" aria-label="Email address" required />
        <input type="submit" value={pending ? "Sending..." : "Subscribe"} disabled={pending} />
      </div>
      <FormFeedback status={status} />
    </form>
  );
}

function Footer() {
  return (
    <footer id="footer" className="footer dark-background">
      <div className="container footer-top">
        <div className="row gy-4">
          <div className="col-lg-4 col-md-6 footer-about">
            <a href="/" className="logo d-flex align-items-center">
              <span className="sitename">Arkenix</span>
            </a>
            <div className="footer-contact pt-3">
              <p>{contactDetails.address}</p>
              <p className="mt-3">
                <strong>Phone:</strong> <a href={`tel:${contactDetails.phone}`}>{contactDetails.phone}</a>
              </p>
              <p>
                <strong>Email:</strong> <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
              </p>
            </div>
          </div>
          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Useful Links</h4>
            <ul>
              <li><a href="/#hero">Home</a></li>
              <li><a href="/#about">About us</a></li>
              <li><a href="/#services">Services</a></li>
              <li><a href="/#contact">Contact</a></li>
            </ul>
          </div>
          <div className="col-lg-2 col-md-3 footer-links">
            <h4>Our Services</h4>
            <ul>
              <li><a href="https://www.paanigraha.com">Paanigraha</a></li>
              <li><a href="/service-details.html">Dating App</a></li>
              <li><a href="/#services">Business Consultation</a></li>
            </ul>
          </div>
          <div className="col-lg-4 col-md-12 footer-newsletter">
            <h4>Our Newsletter</h4>
            <p>Subscribe to our newsletter and receive the latest news about our products and services!</p>
            <NewsletterForm />
          </div>
        </div>
      </div>
      <div className="container copyright text-center mt-4">
        <p>© <span>Copyright</span> <strong className="px-1 sitename">Arkenix</strong> <span>All Rights Reserved</span></p>
        <div className="credits">
          Designed by <a href="https://bootstrapmade.com/">BootstrapMade</a>
        </div>
      </div>
    </footer>
  );
}

function PageTitle({ title }) {
  return (
    <div className="page-title dark-background">
      <div className="container">
        <h1>{title}</h1>
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href="/">Home</a></li>
            <li className="current" aria-current="page">{title}</li>
          </ol>
        </nav>
      </div>
    </div>
  );
}

function ScrollTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const update = () => setVisible(window.scrollY > 100);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <a
      href="#"
      id="scroll-top"
      className={`scroll-top d-flex align-items-center justify-content-center${visible ? " active" : ""}`}
      aria-label="Scroll to top"
      onClick={(event) => {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      <i className="bi bi-arrow-up-short" aria-hidden="true" />
    </a>
  );
}

function SiteEffects({ pageClass, title }) {
  useEffect(() => {
    document.body.classList.add(pageClass);
    document.title = title;
    window.AOS?.init({
      duration: 600,
      easing: "ease-in-out",
      once: true,
      mirror: false,
    });
    return () => document.body.classList.remove(pageClass);
  }, [pageClass, title]);
  return null;
}

const heroSlides = [
  {
    image: "/assets/img/hero-carousel/hero-carousel-1.jpg",
    heading: <>Welcome to Arkenix<br /></>,
    description:
      "We believe in shaping the future through groundbreaking technological advancements. Our mission is to revolutionize industries by leveraging AI, robotics, and cutting-edge solutions to solve real-world problems.",
    kicker: "AI • Robotics • Next-Gen Systems",
  },
  {
    image: "/assets/img/hero-carousel/hero-carousel-2.jpg",
    heading: '"Innovating the Future, One Breakthrough at a Time."',
  },
  {
    image: "/assets/img/hero-carousel/hero-carousel-3.jpg",
    heading: '"Empowering Tomorrow with Cutting-Edge Technology."',
  },
];

function HeroCarousel() {
  const [slide, setSlide] = useState(0);
  const [paused, setPaused] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % heroSlides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const move = (offset) => {
    setSlide((current) => (current + offset + heroSlides.length) % heroSlides.length);
  };

  return (
    <section id="hero" className="hero section dark-background">
      <div id="hero-carousel" className="carousel slide carousel-fade" aria-roledescription="carousel">
        <div className="hero-cyber-grid" aria-hidden="true" />
        <div className="carousel-inner">
          {heroSlides.map((item, index) => (
            <div className={`carousel-item${index === slide ? " active" : ""}`} key={item.image} aria-hidden={index !== slide}>
              <img src={item.image} alt="" />
              <div className="carousel-container">
                {item.kicker && (
                  <span className="hero-kicker">
                    <span className="hero-kicker-dot" aria-hidden="true" />
                    {item.kicker}
                  </span>
                )}
                {index === 0 ? <h2>{item.heading}</h2> : <h5>{item.heading}</h5>}
                {item.description && <p>{item.description}</p>}
                <a href="#about" className="btn-get-started">Read More</a>
              </div>
            </div>
          ))}
        </div>
        <button type="button" className="carousel-control-prev" aria-label="Previous slide" onClick={() => move(-1)}>
          <span className="carousel-control-prev-icon bi bi-chevron-left" aria-hidden="true" />
        </button>
        <button type="button" className="carousel-control-next" aria-label="Next slide" onClick={() => move(1)}>
          <span className="carousel-control-next-icon bi bi-chevron-right" aria-hidden="true" />
        </button>
        <ol className="carousel-indicators" aria-label="Choose a slide">
          {heroSlides.map((item, index) => (
            <li
              key={item.image}
              className={index === slide ? "active" : ""}
              role="button"
              tabIndex={0}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === slide ? "true" : undefined}
              onClick={() => setSlide(index)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") setSlide(index);
              }}
            />
          ))}
        </ol>
        <button
          type="button"
          className="hero-carousel-pause"
          aria-label={paused ? "Play hero slideshow" : "Pause hero slideshow"}
          onClick={() => setPaused((value) => !value)}
        >
          <i className={`bi ${paused ? "bi-play-fill" : "bi-pause-fill"}`} aria-hidden="true" />
          <span>{paused ? "Play" : "Pause"}</span>
        </button>
      </div>
    </section>
  );
}

function AboutSection() {
  const [videoOpen, setVideoOpen] = useState(false);
  useEffect(() => {
    if (!videoOpen) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setVideoOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [videoOpen]);

  return (
    <section id="about" className="about section">
      <div className="container">
        <div className="row gy-4">
          <div className="col-lg-5 position-relative" data-aos="fade-up" data-aos-delay="200">
            <img src="/assets/img/about.jpg" className="img-fluid" alt="Arkenix technology and innovation" />
            <button type="button" className="glightbox pulsating-play-btn" aria-label="Play Arkenix introduction video" onClick={() => setVideoOpen(true)} />
          </div>
          <div className="col-lg-7 content ps-lg-4" data-aos="fade-up" data-aos-delay="100">
            <h3>About Us</h3>
            <h6><i>Pioneering Tomorrow, Empowering Humanity</i></h6>
            <h5><b>Who We Are</b></h5>
            <p>
              We are architects of the future. Founded on the belief that technology should serve humanity, we are a
              global leader in futuristic innovation, dedicated to creating solutions that transcend today’s
              limitations. Our team of visionaries, engineers, and thinkers harness cutting-edge advancements to
              redefine how people live, work, and thrive.
            </p>
            <ul>
              <li><i className="bi bi-diagram-3" /><div><h5>Enterprise Software Solutions</h5><p>Custom-built software for business automation and efficiency.</p></div></li>
              <li><i className="bi bi-fullscreen-exit" /><div><h5>Cloud Computing Services</h5><p>Secure cloud storage, computing, and SaaS applications.</p></div></li>
              <li><i className="bi bi-broadcast" /><div><h5>Data Analytics &amp; AI Solutions</h5><p>Big data processing, machine learning, and predictive analytics.</p></div></li>
            </ul>
            <h5><b>Our Mission</b></h5>
            <p>
              To bridge the gap between possibility and reality. We design technologies that not only solve complex
              challenges but also elevate the human experience. From AI-driven healthcare to sustainable smart cities,
              our products and services are crafted to empower individuals, communities, and industries to unlock their
              full potential.
            </p>
          </div>
        </div>
      </div>
      {videoOpen && (
        <div className="video-modal" role="dialog" aria-modal="true" aria-label="Arkenix introduction video" onClick={() => setVideoOpen(false)}>
          <div className="video-modal__content" onClick={(event) => event.stopPropagation()}>
            <button type="button" className="video-modal__close" aria-label="Close video" onClick={() => setVideoOpen(false)}>×</button>
            <iframe
              src="https://www.youtube-nocookie.com/embed/Y7f98aduVJ8?autoplay=1"
              title="Arkenix introduction video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </section>
  );
}

function Counter({ value }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let frame;
    let startedAt;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const animate = (time) => {
        startedAt ??= time;
        const progress = Math.min((time - startedAt) / 1000, 1);
        setCount(Math.floor(value * progress));
        if (progress < 1) frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
    }, { threshold: 0.25 });
    const target = document.getElementById(`counter-${value}`);
    if (target) observer.observe(target);
    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [value]);
  return <span id={`counter-${value}`}>{count}</span>;
}

function StatsSection() {
  const stats = [
    ["bi-emoji-smile", 232, "Happy Clients", "consequuntur quae"],
    ["bi-journal-richtext", 521, "Projects", "adipisci atque cum quia aut"],
    ["bi-headset", 1453, "Hours Of Support", "aut commodi quaerat"],
    ["bi-people", 32, "Hard Workers", "rerum asperiores dolor"],
  ];
  return (
    <section id="stats" className="stats section light-background">
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row gy-4">
          {stats.map(([icon, value, label, caption]) => (
            <div className="col-lg-3 col-md-6" key={label}>
              <div className="stats-item">
                <i className={`bi ${icon}`} />
                <Counter value={value} />
                <p><strong>{label}</strong> <span>{caption}</span></p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SectionTitle({ title, lead }) {
  return (
    <div className="container section-title" data-aos="fade-up">
      <h2>{title}</h2>
      <div><span>{lead}</span> <span className="description-title">{title}</span></div>
    </div>
  );
}

function ServicesSection() {
  const services = [
    {
      icon: "bi-briefcase",
      title: "Paanigraha",
      description:
        "PAANIGRAHA is a premier wedding company offering personalized matchmaking services to individuals seeking life partners. With its roots in Kerala, PAANIGRAHA aims to blend traditional values with modern conveniences, helping clients find compatible matches based on cultural, religious, and personal preferences.",
      href: "https://www.paanigraha.com",
    },
    {
      icon: "bi-card-checklist",
      title: "Dating App",
      description:
        "Our upcoming dating app is a digital platform that connects individuals seeking relationships, friendships, or meaningful connections. It offers profile creation, matchmaking algorithms, chat messaging, and interest-based compatibility to help users find a match in a safe and interactive way.",
      href: "/service-details.html",
    },
    {
      icon: "bi-bar-chart",
      title: "Business Consultation",
      description:
        "Business consultation helps organizations and entrepreneurs improve operations, optimize strategies, and achieve their goals. We analyze challenges, offer innovative solutions, and guide decisions across management, marketing, finance, and technology.",
      href: "/service-details.html",
    },
  ];
  return (
    <section id="services" className="services section">
      <SectionTitle title="Services" lead="Check Our" />
      <div className="container">
        <div className="row gy-4">
          {services.map((service, index) => (
            <div className="col-lg-4 col-md-6 service-item d-flex" data-aos="fade-up" data-aos-delay={(index + 1) * 100} key={service.title}>
              <div className="icon flex-shrink-0"><i className={`bi ${service.icon}`} /></div>
              <div>
                <h4 className="title">{service.title}</h4>
                <p className="description">{service.description}</p>
                <a href={service.href} className="readmore stretched-link"><span>Learn More</span><i className="bi bi-arrow-right" /></a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CallToAction() {
  return (
    <section id="call-to-action" className="call-to-action section dark-background">
      <img src="/assets/img/cta-bg.jpg" alt="" />
      <div className="container">
        <div className="row justify-content-center" data-aos="zoom-in" data-aos-delay="100">
          <div className="col-xl-10">
            <div className="text-center">
              <h3>Ready to Transform Your Business?</h3>
              <p>Join hands with Arkenix and unlock the potential of futuristic technology. Let’s innovate together.</p>
              <a className="cta-btn" href="#contact">Get in Touch</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  const team = [
    ["team-1.jpg", "Sohin S Sunder.", "Director"],
    ["team-2.jpg", "Sijin", "Director"],
    ["team-5.jpg", "Vineeth Pokkavayalil", "Director"],
  ];
  return (
    <section id="team" className="team section">
      <SectionTitle title="Team" lead="Check Our" />
      <div className="container">
        <div className="row gy-4 justify-content-between">
          {team.map(([image, name, role], index) => (
            <div className="col-xl-3 col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay={(index + 1) * 100} key={name}>
              <div className="member">
                <img src={`/assets/img/team/${image}`} className="img-fluid" alt={name} />
                <div className="member-info">
                  <div className="member-info-content"><h4>{name}</h4><span>{role}</span></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState(null);

  async function submit(event) {
    event.preventDefault();
    setPending(true);
    setStatus(null);
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Your message could not be sent.");
      setStatus({ type: "success", message: result.message });
      form.reset();
    } catch (error) {
      setStatus({ type: "error", message: error.message || "Your message could not be sent." });
    } finally {
      setPending(false);
    }
  }

  return (
    <form className="php-email-form" onSubmit={submit} data-aos="fade-up" data-aos-delay="200">
      <div className="row gy-4">
        <div className="col-md-6"><input type="text" name="name" className="form-control" placeholder="Your Name" autoComplete="name" maxLength={120} required /></div>
        <div className="col-md-6"><input type="email" name="email" className="form-control" placeholder="Your Email" autoComplete="email" maxLength={254} required /></div>
        <div className="col-12"><input type="text" name="subject" className="form-control" placeholder="Subject" maxLength={160} required /></div>
        <div className="col-12"><textarea className="form-control" name="message" rows="6" placeholder="Message" maxLength={5000} required /></div>
        <div className="col-12 text-center">
          <button type="submit" disabled={pending}>{pending ? "Sending..." : "Send Message"}</button>
          <FormFeedback status={status} />
        </div>
      </div>
    </form>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="contact section">
      <SectionTitle title="Contact" lead="Need Help?" />
      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row gy-4">
          <div className="col-lg-6">
            <div className="row gy-4">
              <div className="col-md-6"><div className="info-item" data-aos="fade" data-aos-delay="200"><i className="bi bi-geo-alt" /><h3>Address</h3><p>2nd Floor Hussan's Building, Near Regional Canara Bank, Chalappuram, Kozhikode, Pin: 673002</p></div></div>
              <div className="col-md-6"><div className="info-item" data-aos="fade" data-aos-delay="300"><i className="bi bi-telephone" /><h3>Call Us</h3><p><a href="tel:+918330055733">+91-8330055733</a></p><p><a href="tel:+919645871230">+91-9645871230</a></p></div></div>
              <div className="col-md-6"><div className="info-item" data-aos="fade" data-aos-delay="400"><i className="bi bi-envelope" /><h3>Email Us</h3><p><a href="mailto:arkenix.india@gmail.com">arkenix.india@gmail.com</a></p><p><a href="mailto:hrarkenix@gmail.com">hrarkenix@gmail.com</a></p></div></div>
              <div className="col-md-6"><div className="info-item" data-aos="fade" data-aos-delay="500"><i className="bi bi-clock" /><h3>Open Hours</h3><p>Monday - Friday</p><p>9:00AM - 05:00PM</p></div></div>
            </div>
          </div>
          <div className="col-lg-6"><ContactForm /></div>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <HeroCarousel />
      <AboutSection />
      <StatsSection />
      <ServicesSection />
      <CallToAction />
      <TeamSection />
      <ContactSection />
    </>
  );
}

function ServiceDetailsPage() {
  return (
    <>
      <PageTitle title="Service Details" />
      <section id="service-details" className="service-details section">
        <div className="container">
          <div className="row gy-4">
            <div className="col-lg-4" data-aos="fade-up" data-aos-delay="100">
              <div className="services-list">
                <a href="#service-details" className="active">Web Design</a>
                <a href="#service-details">Software Development</a>
                <a href="#service-details">Product Management</a>
                <a href="#service-details">Graphic Design</a>
                <a href="#service-details">Marketing</a>
              </div>
              <h4>Enim qui eos rerum in delectus</h4>
              <p>Nam voluptatem quasi numquam quas fugiat ex temporibus quo est. Quia aut quam quod facere ut non occaecati ut aut. Nesciunt mollitia illum tempore corrupti sed eum reiciendis. Maxime modi rerum.</p>
            </div>
            <div className="col-lg-8" data-aos="fade-up" data-aos-delay="200">
              <img src="/assets/img/services.jpg" alt="Arkenix services" className="img-fluid services-img" />
              <h3>Temporibus et in vero dicta aut eius lidero plastis trand lined voluptas dolorem ut voluptas</h3>
              <p>Blanditiis voluptate odit ex error ea sed officiis deserunt. Cupiditate non consequatur et doloremque consequuntur. Accusantium labore reprehenderit error temporibus saepe perferendis fuga doloribus vero. Qui omnis quo sit. Dolorem architecto eum et quos deleniti officia qui.</p>
              <ul>
                <li><i className="bi bi-check-circle" /><span>Aut eum totam accusantium voluptatem.</span></li>
                <li><i className="bi bi-check-circle" /><span>Assumenda et porro nisi nihil nesciunt voluptatibus.</span></li>
                <li><i className="bi bi-check-circle" /><span>Ullamco laboris nisi ut aliquip ex ea</span></li>
              </ul>
              <p>Est reprehenderit voluptatem necessitatibus asperiores neque sed ea illo. Deleniti quam sequi optio iste veniam repellat odit. Aut pariatur itaque nesciunt fuga.</p>
              <p>Sunt rem odit accusantium omnis perspiciatis officia. Laboriosam aut consequuntur recusandae mollitia doloremque est architecto cupiditate ullam. Quia est ut occaecati fuga. Distinctio ex repellendus eveniet velit sint quia sapiente cumque. Et ipsa perferendis ut nihil. Laboriosam vel voluptates tenetur nostrum. Eaque iusto cupiditate et totam et quia dolorum in. Sunt molestiae ipsum at consequatur vero. Architecto ut pariatur autem ad non cumque nesciunt qui maxime. Sunt eum quia impedit dolore alias explicabo ea.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function StarterPage() {
  return (
    <>
      <PageTitle title="Starter Page" />
      <section id="starter-section" className="starter-section section">
        <SectionTitle title="Starter Section" lead="Check Our" />
        <div className="container" data-aos="fade-up">
          <p>Use this page as a starter for your own custom pages.</p>
        </div>
      </section>
    </>
  );
}

export default function App() {
  const pathname = window.location.pathname.toLowerCase();
  const isServiceDetails = pathname.endsWith("/service-details.html") || pathname.endsWith("/service-details");
  const isStarterPage = pathname.endsWith("/starter-page.html") || pathname.endsWith("/starter-page");
  const isHome = !isServiceDetails && !isStarterPage;
  const pageClass = isServiceDetails ? "service-details-page" : isStarterPage ? "starter-page-page" : "index-page";
  const title = isServiceDetails
    ? "Service Details | Arkenix"
    : isStarterPage
      ? "Starter Page | Arkenix"
      : "Arkenix | AI, Robotics & Next-Gen Systems";

  return (
    <>
      <SiteEffects pageClass={pageClass} title={title} />
      <div className="cyber-scroll-progress" aria-hidden="true" />
      <Header isHome={isHome} />
      <main className="main">
        {isServiceDetails ? <ServiceDetailsPage /> : isStarterPage ? <StarterPage /> : <HomePage />}
      </main>
      <Footer />
      <ScrollTop />
    </>
  );
}
