import React from 'react';

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const BehanceIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 12a3 3 0 1 0 0-6H3v6h9zm0 0H3v6h9a3 3 0 1 0 0-6z" />
    <path d="M17 9h6" />
  </svg>
);

const WhatsappIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" fill="currentColor"/>
  </svg>
);

export default function About() {
  const socials = [
    { name: 'Instagram', icon: InstagramIcon, href: 'https://instagram.com' },
    { name: 'LinkedIn', icon: LinkedinIcon, href: 'https://linkedin.com' },
    { name: 'Behance', icon: BehanceIcon, href: 'https://behance.net' },
    { name: 'WhatsApp', icon: WhatsappIcon, href: 'https://wa.me/212600000000' },
  ];

  return (
    <section id="about" className="about-section">
      <div className="about-container">
        
        <div className="founder-composition">
          <div className="founder-left-stack">
            <div className="founder-name-block">
              <div className="founder-eyebrow">— THE FOUNDER</div>
              <h2>Ahmed Arjdal</h2>
            </div>

            <div className="founder-main-row">
              <div className="founder-left-column">
                <p className="founder-top-quote">
                  “I believe great design is quiet confidence. It doesn’t shout. It resonates. Every choice is intentional, every detail considered.”
                </p>
                
                <div className="founder-socials">
                  {socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="about-social-btn"
                      aria-label={social.name}
                    >
                      <social.icon />
                    </a>
                  ))}
                </div>
              </div>

              <div className="founder-image-stack">
                <div className="about-img-container">
                  <img 
                    src="/portrait.png" 
                    alt="Ahmed Arjdal" 
                    className="about-portrait-img" 
                  />
                  <div className="about-img-overlay" />
                </div>
                
                <p className="founder-bottom-quote">
                  “I believe great design is quiet confidence. It doesn’t shout. It resonates. Every choice is intentional, every detail considered.”
                </p>
              </div>

              <div className="founder-content">
                <h3 className="about-right-heading">
                  Designer &<br />Creative Director
                </h3>
                
                <p className="about-bio-para">
                  With over 8 years of experience in the design industry, I've built a reputation for creating brand identities and digital experiences that are both visually striking and strategically sound. Based in Agadir, Morocco, I work with clients across Africa, Europe, and the Middle East — helping startups launch with confidence and established brands find their next visual chapter.
                </p>

                <div className="about-tags-container">
                  {/* Row 1 of tags */}
                  <div className="about-tags-row">
                    <span className="about-tag">Brand Strategy</span>
                    <span className="about-tag">Copywriting</span>
                    <span className="about-tag">Photography Direction</span>
                  </div>
                  
                  {/* Row 2 of tags */}
                  <div className="about-tags-row">
                    <span className="about-tag">Photography Direction</span>
                    <span className="about-tag">Brand Strategy</span>
                    <a href="#cta" className="about-tag about-tag-lime">
                      More About Me &rarr;
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
