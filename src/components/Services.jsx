import { useEffect, useState } from 'react';
import './Services.css';

const SERVICE_ITEMS = [
  {
    icon: 'website',
    title: 'Website Development',
    description:
      'Professional, responsive websites designed to establish your digital presence and connect your business with customers.',
  },
  {
    icon: 'mobile',
    title: 'Mobile App Development',
    description:
      'Innovative mobile applications tailored to your business objectives and customer needs.',
  },
  {
    icon: 'commerce',
    title: 'E-commerce Solutions',
    description:
      'Secure and user-friendly online stores that help businesses sell products and reach new markets.',
  },
  {
    icon: 'software',
    title: 'Custom Software Development',
    description:
      'Tailored software solutions designed to address your unique business requirements, improve workflows and support operational efficiency.',
  },
  {
    icon: 'deployment',
    title: 'Deployment & Hosting',
    description:
      'Reliable deployment and infrastructure solutions that keep your digital products accessible.',
  },
  {
    icon: 'support',
    title: 'Maintenance & Support',
    description:
      'Ongoing technical support, updates and improvements to keep your digital systems operating effectively.',
  },
];

const PACKAGES = [
  {
    name: 'STARTER WEBSITE',
    price: 'From R4,500',
    description:
      'Ideal for individuals, professionals, startups and small businesses looking to establish their online presence.',
    includes: [
      '4–7 responsive pages',
      'Home, About, Services and Contact information',
      'Google Maps integration where needed',
      'Basic performance optimisation',
      'SEO-friendly page structure',
    ],
    extras:
      'Optional extras include email API integration, domain and deployment setup, and additional SEO services.',
    action: 'Request a Quote',
  },
  {
    name: 'BUSINESS WEBSITE',
    price: 'Custom Quote',
    description:
      'Ideal for growing businesses requiring more advanced functionality and editable website content.',
    includes: [
      'Dynamic, editable website content',
      'Admin dashboard and basic content management',
      'Backend and API integrations',
      'Email integration and notifications',
      'Analytics, click tracking and basic reporting',
      'SEO setup, performance optimisation and deployment',
    ],
    action: 'Request a Quote',
  },
  {
    name: 'CUSTOM WEB APPLICATION',
    price: 'Custom Quote',
    description:
      'Ideal for organisations requiring tailored software solutions and digital business systems.',
    includes: [
      'User registration and authentication',
      'Database integration and CRUD functionality',
      'Admin dashboards and data management',
      'User roles and permissions',
      'Custom forms, backend APIs and business workflows',
      'Testing, deployment and SEO where applicable',
    ],
    action: 'Discuss Your Project',
  },
];

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discovery',
    description:
      'We listen to your ideas and understand your business requirements.',
  },
  {
    number: '02',
    title: 'Research & Strategy',
    description:
      'We evaluate your needs and identify the most suitable digital solution.',
  },
  {
    number: '03',
    title: 'Design',
    description:
      'We translate your vision into a visual and functional blueprint.',
  },
  {
    number: '04',
    title: 'Development',
    description:
      'Our developers bring your approved concept to life.',
  },
  {
    number: '05',
    title: 'Testing & Deployment',
    description:
      'We test your solution and prepare it for launch.',
  },
  {
    number: '06',
    title: 'Support & Growth',
    description:
      'We provide agreed ongoing support as your business evolves.',
  },
];

const ICON_PATHS = {
  website: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18M8 4v5m8-5v5M7 13h3m4 0h3m-10 3h3m4 0h3" />
    </>
  ),
  mobile: (
    <>
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <path d="M10 5h4m-3 13h2" />
    </>
  ),
  commerce: (
    <>
      <path d="M3 4h2l2.2 11.2a2 2 0 0 0 2 1.6h8.2a2 2 0 0 0 1.9-1.4L21 8H6" />
      <circle cx="10" cy="20" r="1" />
      <circle cx="18" cy="20" r="1" />
      <path d="M10 11h7m-3.5-3.5V14" />
    </>
  ),
  software: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m9 10-2 2 2 2m6-4 2 2-2 2m-2-5-2 6" />
    </>
  ),
  deployment: (
    <>
      <path d="M12 16V4m-4 4 4-4 4 4" />
      <path d="M5 13v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5" />
      <path d="M8 16h8" />
    </>
  ),
  support: (
    <>
      <path d="M4 13v-2a8 8 0 0 1 16 0v2" />
      <path d="M4 12H3a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2v-7Zm16 0h1a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2v-7Z" />
      <path d="M18 19a6 6 0 0 1-6 3h-1" />
    </>
  ),
};

function ServiceIcon({ name }) {
  return (
    <svg
      className="services-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICON_PATHS[name]}
    </svg>
  );
}

function Services({ onContactClick }) {
  const [reduceMotion, setReduceMotion] = useState(() => (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ));
  const [selectedPackage, setSelectedPackage] = useState(null);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReduceMotion(preference.matches);

    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  const handleExploreClick = () => {
    document.getElementById('services-offerings')?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <div className="services-page">
      <section className="services-hero" aria-labelledby="services-hero-title">
        <video
          className="services-hero-video"
          src="/hero1.mp4"
          autoPlay={!reduceMotion}
          loop
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className="services-hero-overlay" aria-hidden="true" />
        <div className="services-hero-content">
          <span className="services-eyebrow">OUR SERVICES</span>
          <h1 id="services-hero-title">
            Digital Solutions Built Around Your Vision.
          </h1>
          <p>
            From professional websites and mobile applications to custom
            software and e-commerce platforms, we transform your ideas into
            innovative, reliable and scalable digital solutions designed to
            elevate your business.
          </p>
          <div className="services-hero-actions">
            <button
              className="services-button services-button-light"
              type="button"
              onClick={handleExploreClick}
            >
              Explore Our Services
              <span aria-hidden="true">↓</span>
            </button>
            <button
              className="services-button services-button-outline"
              type="button"
              onClick={onContactClick}
            >
              Start a Project
              <span aria-hidden="true">↗</span>
            </button>
          </div>
        </div>
        <span className="services-hero-index" aria-hidden="true">
          VFO_DEV <span> / </span> DIGITAL SOLUTIONS
        </span>
      </section>

      <section
        className="services-section services-offerings"
        id="services-offerings"
        aria-labelledby="services-offerings-title"
      >
        <div className="services-container">
          <div className="services-section-heading">
            <span className="services-section-kicker">WHAT WE DO</span>
            <h2 id="services-offerings-title">Our Core Services</h2>
            <p>
              Thoughtful digital solutions, built to help your business move
              forward.
            </p>
          </div>
          <div className="services-grid">
            {SERVICE_ITEMS.map((service, index) => (
              <article className="service-card" key={service.title}>
                <div className="service-card-topline">
                  <span className="service-card-icon">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <span className="service-card-number">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <button
                  type="button"
                  className="service-text-link"
                  onClick={onContactClick}
                >
                  Request a Quote <span aria-hidden="true">→</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="services-section services-packages"
        aria-labelledby="services-packages-title"
      >
        <div className="services-container">
          <div className="services-section-heading">
            <span className="services-section-kicker">FLEXIBLE BY DESIGN</span>
            <h2 id="services-packages-title">
              Solutions for Every Stage of Your Business
            </h2>
            <p>
              Choose a starting point. We’ll shape the right solution around
              your goals and requirements.
            </p>
          </div>
          <div className="package-grid">
            {PACKAGES.map((packageItem) => (
              <article
                className={`package-card${selectedPackage === packageItem.name ? ' package-card-selected' : ''}`}
                key={packageItem.name}
                tabIndex={0}
                aria-current={selectedPackage === packageItem.name ? 'true' : undefined}
                onClick={() => setSelectedPackage(packageItem.name)}
                onKeyDown={(event) => {
                  if (
                    event.target === event.currentTarget &&
                    (event.key === 'Enter' || event.key === ' ')
                  ) {
                    event.preventDefault();
                    setSelectedPackage(packageItem.name);
                  }
                }}
              >
                <h3>{packageItem.name}</h3>
                <p className="package-price">{packageItem.price}</p>
                <p className="package-description">{packageItem.description}</p>
                <h4>INCLUDES</h4>
                <ul>
                  {packageItem.includes.map((item) => (
                    <li key={item}>
                      <span className="package-check" aria-hidden="true">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                {packageItem.extras && (
                  <p className="package-extras">{packageItem.extras}</p>
                )}
                <button
                  type="button"
                  className="services-button package-button"
                  onClick={onContactClick}
                >
                  {packageItem.action}
                  <span aria-hidden="true">→</span>
                </button>
              </article>
            ))}
          </div>
          <p className="services-pricing-note">
            All prices are in South African Rand (ZAR). Final quotations depend
            on project scope, functionality and complexity. Domain registration,
            hosting and third-party service fees are billed separately unless
            otherwise stated. Additional features outside the agreed scope are
            quoted separately.
          </p>
        </div>
      </section>

      <section
        className="services-section services-process"
        aria-labelledby="services-process-title"
      >
        <div className="services-container">
          <div className="services-section-heading">
            <span className="services-section-kicker">HOW WE WORK</span>
            <h2 id="services-process-title">From Vision to Reality</h2>
            <p>
              A clear, collaborative process from the first conversation
              through launch and beyond.
            </p>
          </div>
          <ol className="process-grid">
            {PROCESS_STEPS.map((step) => (
              <li className="process-step" key={step.number}>
                <span className="process-number">{step.number}</span>
                <span className="process-connector" aria-hidden="true" />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="services-cta" aria-labelledby="services-cta-title">
        <div className="services-cta-inner">
          <span className="services-section-kicker">YOUR NEXT CHAPTER STARTS HERE</span>
          <h2 id="services-cta-title">
            Let&apos;s Build Something Extraordinary.
          </h2>
          <p>
            Whether you&apos;re establishing your digital presence or
            transforming the way your business operates, we&apos;re here to
            turn your vision into reality.
          </p>
          <button
            type="button"
            className="services-button services-button-light"
            onClick={onContactClick}
          >
            Let&apos;s Build Together
            <span aria-hidden="true">↗</span>
          </button>
        </div>
        <span className="services-cta-mark" aria-hidden="true">VFO_DEV</span>
      </section>
    </div>
  );
}

export default Services;
