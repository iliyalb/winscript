/* Bootstraps the entire page HTML and behaviors without any external JS libs. */
import './styles/grid.css';
import './styles/animations.css';
import { animate, inView } from 'motion';
import '/lib/font-awesome/css/font-awesome.min.css';
import '/css/style.css';

function setHtmlLangAttribute(lang: string): void {
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('xmlns', 'http://www.w3.org/1999/xhtml');
}

function setHead(): void {
  // Do not clear head; keep Vite/HMR and CSS <link> tags injected by imports

  const metaCharset = document.createElement('meta');
  metaCharset.setAttribute('charset', 'utf-8');
  document.head.appendChild(metaCharset);

  const title = document.createElement('title');
  title.textContent = 'WinScript';
  document.head.appendChild(title);

  const metaDesc = document.createElement('meta');
  metaDesc.name = 'description';
  metaDesc.content = 'winscript programming team';
  document.head.appendChild(metaDesc);

  const metaKeywords = document.createElement('meta');
  metaKeywords.name = 'keywords';
  metaKeywords.content = 'augmented reality, web development, programming';
  document.head.appendChild(metaKeywords);

  const metaVerify = document.createElement('meta');
  metaVerify.name = 'ocs-site-verification';
  metaVerify.content = '0c3d57d415d8b2d8adfd7262cc3878a4';
  document.head.appendChild(metaVerify);

  const metaViewport = document.createElement('meta');
  metaViewport.name = 'viewport';
  metaViewport.content = 'width=device-width, initial-scale=1.0';
  document.head.appendChild(metaViewport);

  const favicon = document.createElement('link');
  favicon.rel = 'icon';
  favicon.href = '/img/favicon.png';
  document.head.appendChild(favicon);

  // CSS imported via ES modules at top; no link tags needed
}

function setBody(): void {
  document.body.innerHTML = `
    <!-- Header -->
    <header id="header">
        <div class="container">
            <div id="logo" class="pull-left">
                <a href="#hero">
                    <img src="img/label.webp" alt="Logo" title="WinScript" width="30%" height="auto" /></img></a>
            </div>
            <nav id="nav-menu-container">
                <ul class="nav-menu">
                    <li class="menu-active"><a href="#hero">Home</a></li>
                    <li><a href="#about-us">Project</a></li>
                    <li><a href="#services">Services</a></li>
                    <li><a href="#portfolio">Our Work</a></li>
                    <li><a href="#team">Team</a></li>
                    <li><a href="#contact">Contact Us</a></li>
                </ul>
            </nav>
        </div>
    </header>

    <!-- Hero Section -->
    <section>
        <div id="hero">
            <div class="hero-container">
                <h1>augmented reality</h1>
                <h2>Reality is best seen augmented</h2>
                <a href="#about-us" class="btn-get-started">Start</a>
            </div>
        </div>
    </section>

    <main id="main">
        <!-- About Us Section -->
        <section id="about-us">
            <div>
                <div class="video-wrapper">
                    <video id="vid" src="vid/background.mp4" autoplay loop muted style="margin-top: -5%"></video>
                </div>
                <div class="container wow fadeIn">
                    <div class="row">
                        <div class="col-md-6 col-lg-6" style="direction: ltr; text-align: justify; overflow-wrap: break-word;">
                            <div class="about-content">
                                <span>
                                    <h2>ShamsipourAR Project</h2>
                                </span>
                                <h3>The WinScript engineering team intends to use augmented reality technology for the first time among all universities across the country to facilitate some tasks and familiarize students and interested parties with digital realities. The software source and documentation, along with the necessary explanations, are available to all dear ones. Among the positive points of this software are the Vuforia SDK development tool with fast image processing speed.</h3>
                            </div>
                        </div>
                        <div class="col-md-3 col-lg-3">
                            <img src="img/Shamsipour/mockup.webp" style="margin-top: 5%;" alt="About">
                        </div>
                        <div class="col-md-3 col-lg-3 downloadLinks">
                            <ul>
                                <li>
                                    <a href="https://github.com/iliyalb/shamsipour-ar/releases/download/v1.0.1/ShamsipourAR_1.0.1.apk">
                                        <div class="download android">
                                            <i class="fa fa-android fa-2x"></i>
                                            <span class="df">Download for</span>
                                            <span class="dfn">Android</span>
                                        </div>
                                    </a>
                                </li>
                                <li>
                                    <a href="https://github.com/iliyalb/ShamsipourAR/tree/master/Builds/iOS">
                                        <div class="download apple" id="ios">
                                            <i class="fa fa-apple fa-2x"></i>
                                            <span class="df">Download for</span>
                                            <span class="dfn">iOS</span>
                                        </div>
                                    </a>
                                </li>
                                <li>
                                    <a href="https://github.com/iliyalb/shamsipour-ar/releases/download/v1.0.1/ShamsipourAR_1.0.1_ARM.appx">
                                        <div class="download windows">
                                            <i class="fa fa-windows fa-2x"></i>
                                            <span class="df">Download for</span>
                                            <span class="dfn">Windows</span>
                                        </div>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Facts Section -->
        <section id="facts" style="overflow-wrap: break-word;">
            <div class="container wow fadeIn">
                <div class="section-header">
                    <h3 class="section-title">Facts</h3>
                    <p class="section-description">Interesting facts about augmented reality that you should know</p>
                </div>
                <div class="row counters">
                    <div class="col-lg-3 col-6 text-center">
                        <span data-toggle="counter-up">1968</span>
                        <p>Invention</p>
                    </div>
                    <div class="col-lg-3 col-6 text-center">
                        <span data-toggle="counter-up">2008</span>
                        <p>First mobile implementation</p>
                    </div>
                    <div class="col-lg-3 col-6 text-center">
                        <span data-toggle="counter-up">5100</span>
                        <p>Worldwide startups</p>
                    </div>
                    <div class="col-lg-3 col-6 text-center">
                        <span data-toggle="counter-up">40</span>
                        <p>Billion dollar market</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Services Section -->
        <section id="services">
            <div class="container wow fadeIn">
                <div class="section-header">
                    <h3 class="section-title">Services</h3>
                    <p class="section-description">Types of projects we take interest in</p>
                </div>
                <div class="row">
                    <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.2s">
                        <div class="box">
                            <div class="icon"><a><i class="fa fa-photo"></i></a></div>
                            <h4 class="title"><a>Graphics</a></h4>
                            <p class="description">Multimedia, posters, and designs</p>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.4s">
                        <div class="box">
                            <div class="icon"><a><i class="fa fa-mobile"></i></a></div>
                            <h4 class="title"><a>Mobile</a></h4>
                            <p class="description">App development for smartphones</p>
                        </div>
                    </div>
                    <div class="col-lg-4 col-md-6 wow fadeInUp" data-wow-delay="0.6s">
                        <div class="box">
                            <div class="icon"><a><i class="fa fa-internet-explorer"></i></a></div>
                            <h4 class="title"><a>Web</a></h4>
                            <p class="description">SPA, ERP, WASM development</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Call To Action Section -->
        <section id="call-to-action">
            <div class="container wow fadeIn">
                <div class="row">
                    <div class="col-lg-9 text-center text-lg-left">
                        <h3 class="cta-title"><a class="fa fa-code" style="color: #2dc997"></a>Open Source</h3>
                        <p class="cta-text" dir="ltr">
                        We trust the FOSS community and believe in helping others by making our projects open-source.
                        </p>
                    </div>
                    <div class="col-lg-3 cta-btn-container text-center">
                        <a class="cta-btn align-middle" href="https://github.com/iliyalb">Source Code</a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Portfolio Section -->
        <section id="portfolio">
            <div class="container wow fadeInUp">
                <div class="section-header">
                    <h3 class="section-title">Our Work</h3>
                    <p class="section-description">A look at our completed projects</p>
                </div>
                <div class="row">
                    <div class="col-lg-12">
                        <ul id="portfolio-flters">
                            <li data-filter=".filter-app, .filter-card, .filter-logo, .filter-web" class="filter-active">All</li>
                            <li data-filter=".filter-app">Apps</li>
                            <li data-filter=".filter-card">Graphics</li>
                            <li data-filter=".filter-web">Web</li>
                        </ul>
                    </div>
                </div>
                <div class="row" id="portfolio-wrapper">
                    <div class="col-lg-3 col-md-6 portfolio-item filter-app">
                        <a>
                            <img src="img/portfolio/app1.webp" alt="" />
                            <div class="details">
                                <h4 dir="ltr">HECS AI</h4>
                                <span>Turing test chatbot</span>
                            </div>
                        </a>
                    </div>
                    <div class="col-lg-3 col-md-6 portfolio-item filter-web">
                        <a>
                            <img src="img/portfolio/web1.webp" alt="" />
                            <div class="details">
                                <h4>Kazheh.ir</h4>
                                <span>Institute website</span>
                            </div>
                        </a>
                    </div>
                    <div class="col-lg-3 col-md-6 portfolio-item filter-web">
                        <a>
                            <img src="img/portfolio/web2.webp" alt="" />
                            <div class="details">
                                <h4>Persian-Today.com</h4>
                                <span>Tourism page design</span>
                            </div>
                        </a>
                    </div>
                    <div class="col-lg-3 col-md-6 portfolio-item filter-web">
                        <a>
                            <img src="img/portfolio/web3.webp" alt="" />
                            <div class="details">
                                <h4>M30SE.ir</h4>
                                <span dir="ltr">Book publishing website</span>
                            </div>
                        </a>
                    </div>
                    <div class="col-lg-3 col-md-6 portfolio-item filter-web">
                        <a>
                            <img src="img/portfolio/web4.webp" alt="" />
                            <div class="details">
                                <h4>WinScript.ir</h4>
                                <span>Previous portfolios</span>
                            </div>
                        </a>
                    </div>
                    <div class="col-lg-3 col-md-6 portfolio-item filter-card">
                        <a>
                            <img src="img/portfolio/card1.webp" alt="" />
                            <div class="details">
                                <h4>Temporary design</h4>
                                <span>Example of a page under construction</span>
                            </div>
                        </a>
                    </div>
                    <div class="col-lg-3 col-md-6 portfolio-item filter-card">
                        <a>
                            <img src="img/portfolio/card3.webp" alt="" />
                            <div class="details">
                                <h4>WinScript tract 1</h4>
                                <span>Tract ad for web design</span>
                            </div>
                        </a>
                    </div>
                    <div class="col-lg-3 col-md-6 portfolio-item filter-card">
                        <a>
                            <img src="img/portfolio/card4.webp" alt="" />
                            <div class="details">
                                <h4>WinScript tract 2</h4>
                                <span>Tract ad for computer services</span>
                            </div>
                        </a>
                    </div>
                </div>
            </div>
        </section>

        <!-- Team Section -->
        <section id="team">
            <div class="container wow fadeInUp">
                <div class="section-header">
                    <h3 class="section-title">Team</h3>
                    <p class="section-description">Our members</p>
                </div>
                <div class="row">
                    <div class="col-lg-3 col-md-6">
                        <div class="member">
                            <div class="pic">
                                <img src="img/Team/team-1.webp" alt="team member 1" />
                            </div>
                            <h4>Alireza Mirzaghavami</h4>
                            <h5>PROJECT MANAGER</h5>
                            <div class="social"></div>
                        </div>
                    </div>
                    <div class="col-lg-3 col-md-6">
                        <div class="member">
                            <div class="pic">
                                <img src="img/Team/team-2.webp" alt="team member 1" />
                            </div>
                            <h4>Iliya Lesani</h4>
                            <h5>DEVELOPER</h5>
                            <div class="social"></div>
                        </div>
                    </div>
                    <div class="col-lg-3 col-md-6">
                        <div class="member">
                            <div class="pic">
                                <a href="mailto:info@winscript.ir?subject=Joining WinScript">
                                    <img src="img/Team/join.webp" alt="" />
                                </a>
                            </div>
                            <h4>Interested?</h4>
                            <h5>JOIN US</h5>
                            <div class="social"></div>
                        </div>
                    </div>
                    <div class="col-lg-3 col-md-6">
                        <div class="member">
                            <div class="pic">
                                <a href="mailto:info@winscript.ir?subject=Joining WinScript">
                                    <img src="img/Team/join.webp" alt="" />
                                </a>
                            </div>
                            <h4>Join our team</h4>
                            <h5>JOIN US</h5>
                            <div class="social"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Contact Section -->
        <section id="contact">
            <div class="container wow fadeInUp">
                <div class="section-header">
                    <h3 class="section-title">Contact us</h3>
                    <p class="section-description">Ways of communicating with us</p>
                </div>
            </div>
            <div class="container wow fadeInUp ">
                <div class="row justify-content-center" style="text-align: center;">
                    <div class="contactrow col-sm-4">
                        <i class="fa fa-phone"></i>
                        <h3>Phone</h3>
                        <p>+98 930 270 7868</p>
                    </div>
                    <div class="contactrow col-sm-4">
                        <i class="fa fa-envelope"></i>
                        <h3>Email</h3>
                        <p>info@winscript.ir</p>
                    </div>
                    <div class="contactrow col-sm-4">
                        <i class="fa fa-map-marker"></i>
                        <h3>Address</h3>
                        <p>Tehran, Pastor Avenue</p>
                    </div>
                </div>
            </div>
            <div class="container">
                <div class="row justify-content-center">
                    <div class="social-links">
                        <a href="https://t.me/WinScript" class="telegram"><i class="fa fa-telegram"></i></a>
                        <a href="https://www.instagram.com/ghavami.alireza77/" class="instagram"><i class="fa fa-instagram"></i></a>
                        <a href="https://www.linkedin.com/in/alirezaghavami98/" class="linkedin"><i class="fa fa-linkedin"></i></a>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- Footer -->
    <footer id="footer">
        <div class="footer-top">
            <div class="container"></div>
        </div>
        <div class="container">
            <div class="copyright">
                <p>©</p>
                Copyleft <strong>WinScript</strong>. No Rights Reserved
            </div>
            <div class="credits">
                Source repository in <a href="https://github.com/iliyalb/winscript">GitHub</a>
            </div>
        </div>
    </footer>

    <a href="#" class="back-to-top"><i class="fa fa-chevron-up"></i></a>
  `;
}

function bindBehaviors(): void {
  const backToTop = document.querySelector<HTMLAnchorElement>('.back-to-top');
  const header = document.querySelector<HTMLElement>('#header');

  const onScroll = (): void => {
    const scrolled = window.scrollY > 100;
    if (backToTop) backToTop.style.display = scrolled ? 'block' : 'none';
    if (header) header.classList.toggle('header-fixed', scrolled);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (backToTop) {
    backToTop.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // Smooth scroll for hash links
  document.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector<HTMLElement>(href);
      if (target) {
        e.preventDefault();
        const headerEl = document.querySelector<HTMLElement>('#header');
        const topSpace = headerEl ? (headerEl.classList.contains('header-fixed') ? headerEl.offsetHeight : Math.max(headerEl.offsetHeight - 20, 0)) : 0;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - topSpace;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
        const li = a.closest('li');
        document.querySelectorAll('.nav-menu .menu-active').forEach(el => el.classList.remove('menu-active'));
        if (li) li.classList.add('menu-active');
        document.body.classList.remove('mobile-nav-active');
        const icon = document.querySelector('#mobile-nav-toggle i');
        if (icon) icon.classList.toggle('fa-times');
        if (icon) icon.classList.toggle('fa-bars');
        const overlay = document.querySelector<HTMLElement>('#mobile-body-overly');
        if (overlay) overlay.style.display = 'none';
      }
    });
  });

  // Simple mobile navigation clone/toggle
  const navContainer = document.querySelector('#nav-menu-container');
  if (navContainer) {
    const mobileNav = navContainer.cloneNode(true) as HTMLElement;
    mobileNav.id = 'mobile-nav';
    const ul = (mobileNav.querySelector(':scope > ul') || mobileNav.querySelector('ul')) as HTMLElement | null;
    if (ul) {
      ul.removeAttribute('class');
      ul.removeAttribute('id');
    }
    document.body.appendChild(mobileNav);
    const toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.id = 'mobile-nav-toggle';
    toggleBtn.innerHTML = '<i class="fa fa-bars"></i>';
    document.body.prepend(toggleBtn);
    const overlay = document.createElement('div');
    overlay.id = 'mobile-body-overly';
    overlay.style.display = 'none';
    document.body.appendChild(overlay);

    toggleBtn.addEventListener('click', () => {
      const active = document.body.classList.toggle('mobile-nav-active');
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-times', active);
        icon.classList.toggle('fa-bars', !active);
      }
      overlay.style.display = active ? 'block' : 'none';
    });

    document.addEventListener('click', (e) => {
      const target = e.target as Node;
      const container = document.querySelector('#mobile-nav');
      const toggle = document.querySelector('#mobile-nav-toggle');
      if (container && toggle && !container.contains(target) && !toggle.contains(target)) {
        if (document.body.classList.contains('mobile-nav-active')) {
          document.body.classList.remove('mobile-nav-active');
          const icon = toggle.querySelector('i');
          if (icon) {
            icon.classList.toggle('fa-times', false);
            icon.classList.toggle('fa-bars', true);
          }
          overlay.style.display = 'none';
        }
      }
    });
  }

  // Portfolio filters
  const filterItems = document.querySelectorAll<HTMLLIElement>('#portfolio-flters li');
  const portfolioWrapper = document.querySelector<HTMLElement>('#portfolio-wrapper');
  filterItems.forEach(li => {
    li.addEventListener('click', () => {
      filterItems.forEach(x => x.classList.remove('filter-active'));
      li.classList.add('filter-active');
      const selected = li.getAttribute('data-filter');
      if (!selected || !portfolioWrapper) return;
      portfolioWrapper.style.opacity = '0';
      const items = Array.from(document.querySelectorAll<HTMLElement>('.portfolio-item'));
      items.forEach(it => {
        it.style.display = 'none';
        it.style.transform = 'scale(0)';
      });
      window.setTimeout(() => {
        const show = Array.from(document.querySelectorAll<HTMLElement>(selected));
        show.forEach(it => {
          it.style.display = '';
          it.style.transform = 'scale(1)';
        });
        portfolioWrapper.style.opacity = '1';
      }, 300);
    });
  });

  // Counter up
  const counters = document.querySelectorAll<HTMLElement>('[data-toggle="counter-up"]');
  const animateCounter = (el: HTMLElement): void => {
    const finalVal = parseInt(el.textContent || '0', 10);
    if (Number.isNaN(finalVal)) return;
    const durationMs = 1000;
    const start = performance.now();
    const step = (now: number): void => {
      const progress = Math.min(1, (now - start) / durationMs);
      const current = Math.floor(finalVal * progress);
      el.textContent = String(current);
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = String(finalVal);
    };
    requestAnimationFrame(step);
  };
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target as HTMLElement);
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  counters.forEach(c => io.observe(c));

  // Motion One: animate .wow elements when in view (fadeInUp)
  document.querySelectorAll<HTMLElement>('.wow').forEach((el) => {
    el.style.opacity = '0';
    inView(el, () => {
      animate(el, { opacity: 1, transform: ['translateY(20px)', 'translateY(0px)'] }, { duration: 0.8, easing: 'ease-out' });
    }, { amount: 0.2 });
  });

  // iOS click alert
  const ios = document.querySelector<HTMLElement>('#ios');
  if (ios) {
    ios.addEventListener('click', (e) => {
      e.preventDefault();
      alert('در حال حاضر نسخه iOS موجود نیست');
    });
  }
}

function bootstrap(): void {
  setHtmlLangAttribute('en');
  setHead();
  setBody();
  bindBehaviors();
}

bootstrap();


