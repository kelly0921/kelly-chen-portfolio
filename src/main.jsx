import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import './styles.css';
import { preloadProjectPreview, ProjectPreviewDialog, ProjectPreviewMedia } from './ProjectPreviewMedia';
import { CommunityStories } from './CommunityStories';
import { SpeakingTopics } from './SpeakingTopics';
import { collaborationEmail, CreatorPortfolio } from './CreatorPortfolio';
import { getSectionAnchor, getSiteRoute, isAcceleratorRoute, isProjectRoute, rememberSectionLink } from './siteRouting';
import {
  audiencePathways,
  communityExperiences,
  conferencePlannerProduct,
  experiences,
  currentFocusNotes,
  navItems,
  projectActions,
  projects,
  projectStudies,
  skillGroups,
  speakingEvents,
  speakingMoments,
  writeGuardCaseStudy,
} from './portfolioData';

function getRoute() {
  return getSiteRoute(window.location.pathname, window.location.hash);
}

function scrollToPortfolioSection(anchor, behavior = 'smooth') {
  const scroll = () => {
    // The Home navigation is sticky, so use its stationary parent for the scroll position.
    const target = document.getElementById(anchor === 'explore' ? 'root' : anchor);
    target?.scrollIntoView({
      behavior,
      block: 'start',
    });
    if (['career', 'education', 'community-2027', 'portfolio-guide', 'current-focus', 'speaking-recording', 'audience-overview', 'audience-details'].includes(anchor) || /-(build|decisions)$/.test(anchor)) {
      target?.focus({ preventScroll: true });
    }
    if (anchor === 'release-stop') document.querySelector('.story-skip')?.focus({ preventScroll: true });
  };

  const frameId = window.requestAnimationFrame(scroll);
  return () => window.cancelAnimationFrame(frameId);
}

const pageMetadata = {
  ...Object.fromEntries(projects.map(project => [
    project.slug, { title: `Kelly Chen | ${project.title}`, description: project.description },
  ])),
  home: {
    title: 'Kelly Chen | Software Engineer & Independent Builder',
    description: 'Kelly Chen is a software engineer and independent builder in New York. Explore her engineering work, independent products, talks, writing, and community projects.',
  },
  experience: {
    title: 'Kelly Chen | Experience',
    description:
      'Kelly Chen’s engineering work at Bloomberg, JPMorgan Chase, and Visa, and her computer science and business education at Lehigh.',
  },
  projects: {
    title: 'Kelly Chen | Projects',
    description:
      'Product and engineering case studies from Kelly Chen, including fintech MVPs, AI workflow tools, opportunity systems, and technical infrastructure projects.',
  },
  curio: {
    title: 'Kelly Chen | Curio',
    description:
      'Curio is Kelly Chen\'s invite-only private-beta AI knowledge app for turning saved social videos and links into researched, searchable resources.',
  },
  speaking: {
    title: 'Kelly Chen | Speaking',
    description:
      'Kelly Chen speaks about careers in a changing tech industry, engineering with AI, building products, and creating opportunities through community.',
  },
  community: {
    title: 'Kelly Chen | Community',
    description:
      'A community for learning and career growth in development for 2027, alongside Kelly Chen’s work at Lehigh and with Rewriting the Code.',
  },
  content: {
    title: 'Kelly Chen | Content Creation',
    description:
      'Kelly Chen shares what she learns as an engineer, builder, and community organizer. Explore her work on technology, business, professional growth, and the people she meets along the way.',
  },
};

function usePageMetadata(route) {
  useEffect(() => {
    const meta = pageMetadata[route] || pageMetadata.home;
    document.title = meta.title;

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute('content', meta.description);
    }
  }, [route]);
}

function useProductPageMotion(route) {
  useEffect(() => {
    const isProjectStory = Object.hasOwn(projectStudies, route);
    const sharedMotionSelector = [
      '.page-hero',
      '.section-heading',
      '.audience-pathways',
      '.project-card',
      '.event-card',
      '.topic-card',
      '.community-card',
      '.media-card',
      '.content-desk',
      '.content-ready-item',
      '.content-pipeline-item',
      '.content-hero',
      '.media-kit-row',
      '.content-proof-card',
      '.content-runway-row',
      '.collab-offer',
      '.collab-note',
      '.speaking-moment',
      '.community-moment',
    ].join(', ');

    document.body.classList.toggle('motion-ready', isProjectStory);
    document.body.classList.add('page-motion-ready');

    const elements = Array.from(
      document.querySelectorAll(isProjectStory ? `${sharedMotionSelector}, .product-reveal` : sharedMotionSelector),
    );
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return () => {
        document.body.classList.remove('motion-ready');
        document.body.classList.remove('page-motion-ready');
      };
    }

    elements.forEach((element) => element.classList.remove('is-visible'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px 0px 0px', threshold: 0 },
    );

    let secondFrameId = 0;
    const safetyRevealId = window.setTimeout(() => {
      elements.forEach((element) => element.classList.add('is-visible'));
    }, 1200);

    const frameId = window.requestAnimationFrame(() => {
      secondFrameId = window.requestAnimationFrame(() => {
        elements.forEach((element) => {
          const rect = element.getBoundingClientRect();
          if (rect.bottom > 0 && rect.top < window.innerHeight * 0.94) {
            element.classList.add('is-visible');
          }
          observer.observe(element);
        });
      });
    });

    return () => {
      window.clearTimeout(safetyRevealId);
      window.cancelAnimationFrame(frameId);
      window.cancelAnimationFrame(secondFrameId);
      observer.disconnect();
      document.body.classList.remove('motion-ready');
      document.body.classList.remove('page-motion-ready');
    };
  }, [route]);
}

function App() {
  const [route, setRoute] = useState(getRoute);
  const currentRoute = useRef(route);
  const onAcceleratorRoute = isAcceleratorRoute(route);

  useEffect(() => {
    const onHashChange = () => {
      const nextRoute = getRoute();
      const sectionAnchor = getSectionAnchor(window.location.hash);
      const from = currentRoute.current;
      currentRoute.current = nextRoute;
      // A link within the mounted case study already scrolls and focuses its native target.
      if (from === nextRoute && sectionAnchor && isProjectRoute(nextRoute)) return;
      const update = () => {
        if (getRoute() !== nextRoute) return;
        flushSync(() => setRoute(nextRoute));
        if (from !== nextRoute || !sectionAnchor) {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        if (isProjectRoute(nextRoute) && !sectionAnchor) {
          document.querySelector('#main-content h1')?.focus({ preventScroll: true });
        } else if (from === 'home' && nextRoute !== 'home' && !sectionAnchor) {
          const heading = document.querySelector('#main-content h1');
          if (heading) {
            heading.tabIndex = -1;
            heading.focus({ preventScroll: true });
          }
        }
        if (sectionAnchor && from === nextRoute) scrollToPortfolioSection(sectionAnchor, 'auto');
      };
      const caseLink = from === 'projects' && Object.hasOwn(projectStudies, nextRoute);
      const motionAllowed = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!caseLink || !motionAllowed || !document.startViewTransition) {
        update();
        return;
      }
      const card = document.querySelector(`#project-${nextRoute} .project-preview-image`);
      if (card) card.style.viewTransitionName = 'selected-project';
      document.startViewTransition(() => {
        update();
        const hero = document.querySelector('.case-journal-hero-side');
        if (hero) {
          hero.classList.add('is-visible');
          hero.style.viewTransitionName = 'selected-project';
        }
      }).finished.finally(() => {
        document.querySelectorAll('[style*="selected-project"]').forEach(element => element.style.removeProperty('view-transition-name'));
      });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const sectionAnchor = getSectionAnchor(window.location.hash);
    if (!sectionAnchor) return undefined;

    if (route === 'projects') {
      document.getElementById(sectionAnchor)?.focus({ preventScroll: true });
    }
    return scrollToPortfolioSection(sectionAnchor, 'auto');
  }, [route]);

  useProductPageMotion(route);
  usePageMetadata(route);

  const page = useMemo(() => {
    if (isProjectRoute(route)) {
      const project = projects.find(item => item.slug === route);
      const study = projectStudies[route];
      return study
        ? <ProjectCaseStudyPage key={route} caseStudy={study} project={project} />
        : <ProjectNotesPage key={route} project={project} />;
    }
    switch (route) {
      case 'experience':
        return <ExperiencePage />;
      case 'projects':
        return <ProjectsPage />;
      case 'speaking':
        return <SpeakingPage />;
      case 'community':
        return <CommunityPage />;
      case 'content':
        return <MediaPage />;
      case 'accelerator-redirect':
        return <ExternalProgramRedirect />;
      default:
        return <HomePage />;
    }
  }, [route]);

  return (
    <>
      <a className="site-skip-link" href="#main-content" onClick={event => {
        event.preventDefault();
        const main = document.getElementById('main-content');
        main.scrollIntoView({ block: 'start', behavior: 'instant' });
        main.focus({ preventScroll: true });
      }}>Skip to content</a>
      {onAcceleratorRoute ? null : <Navbar activeRoute={route} />}
      <main id="main-content" tabIndex={-1}>{page}</main>
      {onAcceleratorRoute ? null : <Footer home={route === 'home'} />}
    </>
  );
}

function ExternalProgramRedirect() {
  useEffect(() => {
    window.location.replace('https://recruiting-accelerator-apply.pages.dev/');
  }, []);

  return (
    <section className="section-shell external-redirect" aria-labelledby="external-redirect-title">
      <p className="eyebrow">Mentorship</p>
      <h1 id="external-redirect-title">Opening Recruiting Season Accelerator.</h1>
      <p>
        The program now lives on its dedicated application site.
      </p>
      <a className="button primary" href="https://recruiting-accelerator-apply.pages.dev/">
        Open the Program
      </a>
    </section>
  );
}

function Navbar({ activeRoute }) {
  const navActiveRoute = isProjectRoute(activeRoute) ? 'projects' : activeRoute;
  const onAcceleratorRoute = isAcceleratorRoute(activeRoute);
  function scrollToCurrentPage(event) {
    const hash = event.currentTarget.hash;
    if (hash === '#explore' && location.hash === hash && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      event.preventDefault();
      scrollToPortfolioSection('explore', 'auto');
      return;
    }
    if (onAcceleratorRoute || hash !== `#${activeRoute}` || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (window.location.hash !== hash) window.history.pushState(null, '', hash);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  return (
    <header className="site-header" id={activeRoute === 'home' ? 'explore' : undefined}>
      <nav className="nav-links" aria-label="Primary navigation">
        {navItems.map((item) =>
          item.href.startsWith('#') ? (
            <a
              key={item.label}
              className={navActiveRoute === getSiteRoute('/', item.href) ? 'active' : ''}
              aria-current={navActiveRoute === getSiteRoute('/', item.href) ? 'page' : undefined}
              href={onAcceleratorRoute ? `/${item.href}` : item.href}
              onClick={scrollToCurrentPage}
            >
              {item.label}
            </a>
          ) : (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ),
        )}
      </nav>
    </header>
  );
}

function HomePage() {
  return <>
    <div className="section-shell home-opening">
      <header className="home-identity">
        <h1>Kelly Chen</h1>
        <p>I’m a software engineer in New York. I’m curious about how technology changes a business, so I build things to find out. I also bring people together to learn from the paths they’ve taken.</p>
        <a href="#release-stop">Read the lantern story</a>
      </header>
      <CurrentFocus items={currentFocusNotes} />
    </div>
    <nav id="portfolio-guide" tabIndex={-1} className="section-shell visitor-guide" aria-labelledby="visitor-guide-title" onClick={rememberSectionLink}>
      <h2 id="visitor-guide-title">Explore my work</h2>
      <ul className="visitor-paths">
        {audiencePathways.map(({ title, artwork, focus, links }) => (
          <li key={title}>
            <div className="path-art"><img src={artwork} alt="" style={{ objectPosition: focus }} loading="lazy" /></div>
            <div>
              <h3>{title}</h3>
              <div className="path-links">
                {links.map(link => <a key={link.href} href={link.href}>{link.label}</a>)}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </nav>
  </>;
}

function ExperienceCard({ organization, logo, role, context, type, dates, location, contributions, skills }) {
  return (
    <article className="experience-card">
      <header className="experience-heading">
        <div className="experience-title-row">
          <span className="company-logo has-image">
            <img src={logo} alt="" width="46" height="46" loading="lazy" />
          </span>
          <div>
            <div className="experience-meta"><span>{type}</span><span className="experience-dates">{dates}</span></div>
            <h3>{organization}</h3>
            <p>{role}</p>
            {location && <p className="experience-location">{location}</p>}
          </div>
        </div>
        {context && <strong>{context}</strong>}
      </header>
      {contributions && <ul>
        {contributions.map(contribution => <li key={contribution}>{contribution}</li>)}
      </ul>}
      <TagCloud tags={skills} />
    </article>
  );
}

function CareerTimeline() {
  const listRef = useRef(null);

  useEffect(() => {
    const list = listRef.current;
    const stops = Array.from(list.children);
    const tracks = stops.map(stop => stop.querySelector('.career-track'));
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;

    function paint() {
      frame = 0;
      const readingLine = window.innerHeight * 0.42;
      const bounds = tracks.map(track => track.getBoundingClientRect());
      bounds.forEach(({ top, height }, index) => {
        const reached = top <= readingLine;
        const next = bounds[index + 1];
        let phase = 'upcoming';
        if (reached) phase = next && next.top <= readingLine ? 'past' : 'active';
        const fill = height ? Math.min(1, Math.max(0, (readingLine - top) / height)) : 0;
        stops[index].style.setProperty('--fill', fill);
        if (stops[index].dataset.phase !== phase) stops[index].dataset.phase = phase;
      });
    }

    function schedulePaint() {
      if (!reducedMotion.matches && !frame) frame = window.requestAnimationFrame(paint);
    }

    const observer = new ResizeObserver(schedulePaint);
    stops.forEach(stop => observer.observe(stop));
    window.addEventListener('scroll', schedulePaint, { passive: true });
    window.addEventListener('resize', schedulePaint);
    reducedMotion.addEventListener('change', schedulePaint);
    schedulePaint();
    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener('scroll', schedulePaint);
      window.removeEventListener('resize', schedulePaint);
      reducedMotion.removeEventListener('change', schedulePaint);
    };
  }, []);

  return (
    <ol className="timeline" role="list" ref={listRef} aria-label="Career history, most recent first">
      {experiences.map(experience => (
        <li className="career-stop" key={experience.organization}>
          <span className="career-track" aria-hidden="true" />
          <ExperienceCard {...experience} />
        </li>
      ))}
    </ol>
  );
}

function ExperiencePage() {
  return (
    <div className="career-page">
      <PageHero
        artwork="/assets/header-work-history.webp"
        title="Engineering experience"
        body="Software engineering at Bloomberg, with earlier work in digital currency research, event onboarding, and billing systems."
      >
        <a className="chapter-header-link" href="/Kelly-Chen-Resume.pdf" target="_blank" rel="noreferrer">
          View résumé <span aria-hidden="true">↗</span>
        </a>
      </PageHero>
      <section id="career" tabIndex={-1} className="section-shell two-column" aria-label="Career history">
        <div>
          <SectionHeading title="Career history" />
          <CareerTimeline />
          <a className="career-link career-projects-link" href="#projects">Explore projects <span aria-hidden="true">→</span></a>
        </div>
        <aside className="skills-panel" aria-label="Technical Toolkit">
          <h2>Technical Toolkit</h2>
          <dl>
            {skillGroups.map(({ title, items }) => (
              <div key={title}>
                <dt>{title}</dt>
                <dd>{items.join(' · ')}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </section>
      <section id="education" tabIndex={-1} className="section-shell career-education" aria-labelledby="career-education-title">
        <div>
          <p className="career-kicker">Education</p>
          <h2 id="career-education-title">Lehigh University</h2>
          <p className="career-date">Bethlehem, PA · May 2025</p>
        </div>
        <div>
          <h3>B.S. in Computer Science and Business (Honors)</h3>
          <p className="career-education-note">At Lehigh, Kelly explored technology, business, and entrepreneurship. Beyond the classroom, she experimented with product ideas, participated in hackathons, and founded the Girls Who Code College Loop.</p>
          <a className="career-link" href="#lehigh-loop">Girls Who Code at Lehigh <span aria-hidden="true">→</span></a>
        </div>
      </section>
    </div>
  );
}

const featuredProjectSlugs = ['beamcash', 'applyfirst', 'writeguard'];

function ProjectJumpList({ items }) {
  const menu = useRef(null);
  const summary = useRef(null);
  useEffect(() => {
    function closeOutside(event) {
      if (menu.current.open && !menu.current.contains(event.target)) menu.current.open = false;
    }
    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, []);
  return (
    <details className="project-jump" ref={menu}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) e.currentTarget.open = false; }}
      onKeyDown={e => {
        if (e.key === 'Escape' && menu.current.open) {
          menu.current.open = false;
          summary.current.focus();
        }
      }}>
      <summary ref={summary}>Browse all {items.length}<span aria-hidden="true">⌄</span></summary>
      <nav aria-label="Jump to a project">
        {items.map(({ slug, title }) => (
          <a key={slug} href={`#project-${slug}`} onClick={e => {
            if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
            document.getElementById(`project-${slug}`)?.focus({ preventScroll: true });
            menu.current.open = false;
          }}>{title}</a>
        ))}
      </nav>
    </details>
  );
}

function ProjectsPage() {
  const [openProject, setOpenProject] = useState(null);
  const featured = featuredProjectSlugs.map(slug => projects.find(project => project.slug === slug));
  const more = projects.filter(project => !featuredProjectSlugs.includes(project.slug))
    .sort((a, b) => a.title.localeCompare(b.title));

  function preview(project) {
    return <ProjectPreview key={project.slug} project={project} open={openProject === project.slug} setOpenProject={setOpenProject} />;
  }

  return (
    <>
      <PageHero
        artwork="/assets/header-projects.webp"
        title="Projects & Prototypes"
        body="I’ve built a checkout for street sellers, a way to follow programs between application cycles, and tools for working with AI. These are the decisions behind each one."
      />
      <div className="section-shell project-collection">
        <section aria-labelledby="featured-projects-title">
          <div className="project-collection-heading">
            <h2 id="featured-projects-title">Selected projects</h2>
            <ProjectJumpList items={[...featured, ...more]} />
          </div>
          <div className="project-features">
            {featured.map(preview)}
          </div>
        </section>
        <section aria-labelledby="more-projects-title">
          <h2 id="more-projects-title">More projects</h2>
          <div className="project-index">
            {more.map(preview)}
          </div>
        </section>
      </div>
      <PageCTA
        eyebrow="Open to conversation"
        title="Fintech, Product, AI"
        body="I like talking with people who care about reducing product friction and turning rough ideas into useful workflows."
        href="https://github.com/kelly0921"
        label="View GitHub"
      />
    </>
  );
}

const speakingInquiry = 'mailto:kellychenmeiyi@gmail.com?subject=Speaking%20invitation';

function SpeakingPage() {
  const upcoming = speakingEvents.filter(event => event.status === 'Upcoming');
  const past = speakingEvents.filter(event => event.status !== 'Upcoming');
  const [workshopPhoto, audiencePhoto] = speakingMoments;
  const sessions = new Map();
  for (const event of past) {
    if (!sessions.has(event.topic)) sessions.set(event.topic, []);
    sessions.get(event.topic).push(event);
  }

  return (
    <div className="speaking-page">
      <PageHero artwork="/assets/header-speaking-wings.webp" focus="87% 45%" title="Speaking & Events"
        body="I speak about navigating a changing technology industry, building with AI, turning ideas into products, and creating opportunities through people and communities.">
        <a className="chapter-header-link speaking-invite" href={speakingInquiry}>Invite me to speak <span aria-hidden="true">↗</span></a>
        <a className="chapter-header-link speaking-history-link" href="#past-sessions">Browse past sessions <span aria-hidden="true">↓</span></a>
      </PageHero>

      <SpeakingTopics />

      {upcoming.length > 0 && <section className="section-shell"><SectionHeading title="Upcoming sessions" />
        <div className="event-grid">{upcoming.map(event => <EventCard key={event.event} {...event} />)}</div>
      </section>}

      <section id="past-sessions" className="section-shell speaking-sessions" aria-labelledby="speaker-sessions">
        <h2 id="speaker-sessions">Past sessions</h2>
        {[...sessions].map(([topic, events]) => {
          const photo = events.find(event => event.image);
          const recorded = events.find(event => event.recording);
          return <article className="speaking-engagement" key={topic}>
            {photo && <figure className="speaking-stage-photo">
              <img src={photo.image} alt={photo.imageAlt} loading="lazy" width="960" height="1080" />
              <figcaption>{photo.event} · {photo.location}</figcaption>
            </figure>}
            <div className="speaking-session-copy">
              <h3>{topic}</h3>
              <p className="speaking-session-subtitle">{events[0].subtitle}</p>
              {events[0].focus && <p>{events[0].focus}</p>}
              {topic === 'The Unspoken Playbook' && <div className="session-exercise">
                <h4>From the workshop</h4>
                <p>Think of one decision you made on a project. What did you trade off, and who benefited from that choice?</p>
              </div>}
              {recorded && <a className="speaking-text-link" id="speaking-recording" href={recorded.recording}>Watch my Women in Tech Global Conference talk (18 min) <span aria-hidden="true">↗</span></a>}
              <div className="speaking-appearances">
                {events.map(event => <details key={event.event}>
                  <summary>
                    <span><strong>{event.event}</strong><span>{event.date} · {event.format}</span></span>
                  </summary>
                  <div>
                    {event.sessionTitle && <p><em>{event.sessionTitle}</em></p>}
                    <p>{event.description}</p><p className="speaking-location">{event.role} · {event.location}</p>
                  </div>
                </details>)}
              </div>
            </div>
          </article>;
        })}
        <article className="speaking-workshop">
          <div className="speaking-session-copy">
            <h3>From Conferences to Careers</h3>
            <p>In this student workshop, I share how to approach someone at a conference and turn a first conversation into a professional connection.</p>
            <p>I draw on organizing conference access at Lehigh. Students can use my Conference Leverage Planner to weigh the cost, look for funding, and plan their follow-up.</p>
            <a className="speaking-text-link" href="/assets/conference-leverage-planner/06-one-page-final-plan.png">View the one-page planning worksheet <span aria-hidden="true">→</span></a>
          </div>
          <figure className="speaking-workshop-photos">
            <div className="workshop-photo-pair">
              <img src={workshopPhoto.src} alt={workshopPhoto.alt} width="960" height="720" loading="lazy" />
              <img src={audiencePhoto.src} alt={audiencePhoto.alt} width="960" height="1280" loading="lazy" />
            </div>
            <figcaption>Presenting <em>From Conferences to Careers</em> and working with students at Lehigh.</figcaption>
          </figure>
        </article>
      </section>

      <section className="section-shell speaking-contact">
        <div><h2>Invite me to your event</h2>
          <p>I’m a software engineer at Bloomberg. I’ve coached students at CodePath, founded Lehigh’s Girls Who Code chapter, and built payment and AI prototypes.</p>
          <p>For a talk, panel, or hands-on workshop, tell me who’s coming, the date or timeframe, and what you’d like people to take away.</p>
        </div>
        <div><a className="button primary" href={speakingInquiry}>Email Kelly</a>
          <a className="speaking-text-link" href="https://www.linkedin.com/in/kellychen0921/">Message on LinkedIn <span aria-hidden="true">↗</span></a>
          <a className="speaking-text-link" href="#content">Explore my content <span aria-hidden="true">→</span></a>
        </div>
      </section>
    </div>
  );
}

function CommunityInitiative() {
  const interestForm = import.meta.env.VITE_COMMUNITY_2027_NOTION_FORM_URL?.trim();
  const interestEmail = 'mailto:kellychenmeiyi@gmail.com?subject=Interest%20in%20the%202027%20community';
  const collaborationEmail = 'mailto:kellychenmeiyi@gmail.com?subject=Collaborating%20on%20the%202027%20community';
  return <section id="community-2027" tabIndex={-1} className="section-shell community-initiative" aria-labelledby="initiative-title">
    <header className="community-section-intro">
      <div>
        <p className="community-credit">NYC &amp; virtual · In development for 2027</p>
        <h2 id="initiative-title">There's more than one way forward.</h2>
      </div>
      <p>I want to build a community people can grow with throughout their careers. I’m starting with early-career professionals figuring out where to go next as AI changes their work. Some get to try new tools on the job. Others need a place to learn together.</p>
    </header>
    <ol className="initiative-stages" aria-label="How members could grow with the community">
      <li>Discover</li><li><strong>Develop</strong> <small>our starting point</small></li><li>Expand</li><li>Give back</li>
    </ol>
    <ul className="initiative-experiences" aria-label="Experiences under consideration">
      {communityExperiences.map(({ name, lead, description, image, alt, credit, focus }) => (
        <li key={name}>
          <div>
            <h3>{name}</h3>
            <p><strong>{lead}</strong> {description}</p>
          </div>
          <figure>
            <img src={image} alt={alt} loading="lazy" style={{ objectPosition: focus }} />
            <figcaption>{credit}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
    <div className="initiative-invitation">
      <a className="initiative-interest" href={interestForm || interestEmail}
        aria-label={interestForm ? undefined : "Be part of what's next by email"}>Be part of what's next</a>
      <p>Want to speak, host, or collaborate? <a className="speaking-text-link" href={collaborationEmail}>Get in touch</a>.</p>
    </div>
  </section>;
}

function CommunityPage() {
  return (
    <div className="community-page">
      <PageHero artwork="/assets/header-community.webp" focus="86% 58%" title="Community Building"
        body="At Lehigh, I saw what changed when students could get into the room and take on a real role. In New York, I’m exploring how that kind of access can grow with us throughout our careers." />
      <nav className="section-shell community-contents" aria-label="On the Community page">
        <a href="#community-2027">Looking to 2027</a>
        <a href="#lehigh-loop">Lehigh</a>
        <a href="#nyc-tech-hub">NYC meetups</a>
        <a href="#community-mentoring">Mentoring</a>
        <a href="#community-resources">Resources</a>
      </nav>
      <CommunityInitiative />
      <CommunityStories />

      <section id="community-mentoring" tabIndex={-1} className="section-shell community-notebook" aria-labelledby="mentoring-title">
        <div className="community-section-intro">
          <h2 id="mentoring-title">Mentoring</h2>
        </div>
        <div className="community-notebook-entries">
          <article>
            <h3>CodePath</h3>
            <p className="community-credit">Tech Fellow · Sep 2024 – May 2025</p>
            <p>Coached students in data structures and algorithms, from solving interview problems to explaining why a solution works.</p>
          </article>
          <article>
            <h3>Recruiting Season Accelerator</h3>
            <p className="community-credit">Mentor and organizer · Fall 2026</p>
            <p>I tested a more personal approach to recruiting support. I reviewed 26 applications for eight spots and structured the cohort around individual résumé feedback, one-on-one sessions, and a 60-day plan.</p>
            <a className="speaking-text-link" href="https://recruiting-accelerator-apply.pages.dev/" target="_blank" rel="noreferrer">Visit the Accelerator <span aria-hidden="true">↗</span></a>
          </article>
        </div>
        <details className="campus-affiliations"><summary>Earlier campus involvement · 2023–2025</summary>
          <p>I shared opportunities as a Visa campus ambassador and took part in LehighSiliconValley in 2024. Through CSBA, NCWIT, AnitaB.org, and MLH, I met other students trying out ideas in tech and entrepreneurship.</p>
        </details>
      </section>

      <section id="community-resources" tabIndex={-1} className="section-shell community-access" aria-labelledby="community-resource-title">
        <div className="community-section-intro">
          <h2 id="community-resource-title">For students finding their way</h2>
          <p>Students kept asking me how to afford a conference and how to catch programs before they close. Those questions led to two different tools.</p>
        </div>
        <div className="community-resource-rows">
          <article>
            <h3>Conference Playbook</h3>
            <p>Plan what to do before, during, and after a conference. The worksheet turns funding options, people to meet, and follow-up steps into a plan you can take with you.</p>
            <a href="/assets/conference-leverage-planner/06-one-page-final-plan.png">Open the worksheet <span aria-hidden="true">→</span></a>
            <a href={conferencePlannerProduct.secondaryCta.href}>Request the free lite kit <span aria-hidden="true">↗</span></a>
            <a href={conferencePlannerProduct.primaryCta.href}>Request the full planner <span aria-hidden="true">↗</span></a>
          </article>
          <article>
            <h3>Find programs with ApplyFirst</h3>
            <p>Follow selective career-launch programs across application cycles. The private beta checks official sources and emails students when an opening matches their preferences.</p>
            <a href="https://applyfirst-careers.pages.dev/#waitlist">Join the beta waitlist <span aria-hidden="true">↗</span></a>
            <a href="#applyfirst">Read the project story <span aria-hidden="true">→</span></a>
          </article>
          <article>
            <h3>Hear about future mentorship cohorts</h3>
            <p>The Accelerator’s founding cohort has closed applications. You can leave your interest for a future cohort.</p>
            <a href="https://recruiting-accelerator-apply.pages.dev/interest">Join the future-cohort list <span aria-hidden="true">↗</span></a>
          </article>
        </div>
      </section>
      <div className="section-shell community-invitation">
        <div>
          <h2>Let's create more possibilities together.</h2>
          <p>I'm interested in connecting with people and organizations exploring new ways to help others learn, grow, and access opportunities.</p>
          <p>Whether you have an idea, an experience to share, or something you'd like to build together, I'd love to hear from you.</p>
        </div>
        <a href="mailto:kellychenmeiyi@gmail.com?subject=Community%20collaboration">Let's collaborate <span aria-hidden="true">→</span></a>
      </div>
    </div>
  );
}

function CaseStudyImage({ image, loading = 'lazy' }) {
  const imageElement = <img src={image.src} alt={image.alt} loading={loading} />;

  if (image.kind === 'mobile') {
    return <span className="phone-device">{imageElement}</span>;
  }

  if (image.fit === 'zoom') {
    return <span className="screenshot-zoom-frame">{imageElement}</span>;
  }

  return imageElement;
}

const caseStudyPageProfiles = {
  BeamCash: {
    mode: 'product',
    badge: 'Checkout prototype',
    storyTitle: 'One QR, accountless buyer checkout, organized seller follow-through.',
    proofEyebrow: 'Buyer and seller workflow',
    proofTitle: 'The payment handoff from table to dashboard.',
    proofBody:
      'The workflow focuses on the moments that matter most: display the QR, let the buyer confirm and pay, then give the seller one place to track readiness and activity.',
    signalTitle: 'Build Signal',
    signalBody:
      'The build connects payment reach, mobile UX, QR signage, seller readiness, and future processor boundaries into one testable checkout MVP.',
  },
  WebPilot: {
    mode: 'product',
    badge: 'Prototype',
    storyTitle: 'Context, AI drafts, review state, and handoff stay connected.',
    proofEyebrow: 'Workflow screens',
    proofTitle: 'From website context to reviewed handoff.',
    proofBody:
      'A consultant can trace a proposed change to the original brief, edit it, and hand the reviewed instructions to the person doing the work.',
    signalTitle: 'Operational AI Signal',
    signalBody:
      'The build makes AI output accountable by tying generated work to context, evidence, review state, and implementation readiness.',
  },
  WriteGuard: {
    mode: 'technical',
    badge: 'Technical case study',
    storyTitle: 'A runtime boundary for uncertain writes.',
    proofEyebrow: 'Architecture and evidence',
    proofTitle: 'When the guard allows another attempt',
    proofBody:
      'The diagrams trace where AI can recommend, where developers approve, where generation stays deterministic, and how runtime state handles UNKNOWN outcomes.',
    signalTitle: 'Technical Proof',
    signalBody:
      'I used typed contracts and verification receipts so a developer can see why an operation stopped or resumed.',
  },
  ApplyFirst: {
    mode: 'student-product',
    badge: 'Private beta',
    storyTitle: 'Discovery, timing, confidence, and next action in one place.',
    proofEyebrow: 'Product preview',
    proofTitle: 'A clearer way to track opportunity timing.',
    proofBody:
      'These screens show how students follow a program, set preferences, and see which opening dates have been confirmed.',
    signalTitle: 'Product Signal',
    signalBody:
      'I keep a program’s usual cycle separate from a confirmed opening. Only the latter can trigger a matched opening alert.',
  },
  Curio: {
    mode: 'product',
    badge: 'Private beta',
    storyTitle: 'A mobile-first knowledge layer above social saves.',
    proofEyebrow: 'Mobile product flow',
    proofTitle: 'From saved source to reusable knowledge.',
    proofBody:
      'The product flow focuses on the useful moments: capture a source, turn it into a researched resource, then resurface patterns across saves without creating another content feed.',
    signalTitle: 'Product and Technical Signal',
    signalBody:
      'The build connects mobile capture, AI extraction, cited research, source provenance, user-scoped storage, search, and evidence-gated synthesis into a private-beta knowledge workflow.',
  },
};

function getCaseStudyPageProfile(caseStudy) {
  return caseStudyPageProfiles[caseStudy.eyebrow] || {
    mode: 'product',
    badge: 'Product case study',
    storyTitle: caseStudy.overviewTitle,
    proofEyebrow: caseStudy.screenshotEyebrow || 'Screens',
    proofTitle: caseStudy.screenshotTitle,
    signalTitle: 'Build Signal',
    signalBody: caseStudy.buildSummary || caseStudy.learned,
  };
}

function compactCaseStudyImages(caseStudy, heroImage, profile) {
  const allImages = caseStudy.galleryImages || (heroImage?.kind === 'mobile' ? caseStudy.images : caseStudy.images.slice(1));
  const limit = profile.mode === 'technical' ? 4 : 3;

  return allImages.slice(0, limit);
}

function CaseStudyAction({ href, label, secondary = false }) {
  const isExternal = href?.startsWith('http');

  return (
    <a
      className={secondary ? 'button secondary-button' : 'button primary'}
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
    >
      {label}
    </a>
  );
}

function CaseJournalChapter({ number, eyebrow, title, body }) {
  return (
    <div className="case-journal-chapter">
      <span aria-hidden="true">{number}</span>
      <div>
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2>{title}</h2>
        {body ? <p>{body}</p> : null}
      </div>
    </div>
  );
}

function CaseJournalVisual({ image, loading = 'lazy' }) {
  if (!image) {
    return null;
  }

  return (
    <figure
      className={[
        'case-journal-visual',
        'product-shot',
        image.kind === 'mobile' ? 'case-journal-visual-mobile' : '',
        image.kind === 'diagram' ? 'case-journal-visual-diagram' : '',
        image.kind === 'physical' ? 'case-journal-visual-physical' : '',
        image.fit === 'contain' ? 'case-journal-visual-contain' : '',
        image.fit === 'zoom' ? 'case-journal-visual-zoom' : '',
        image.crop === 'wide' ? 'case-journal-visual-crop-wide' : '',
      ].filter(Boolean).join(' ')}
    >
      <CaseStudyImage image={image} loading={loading} />
      <figcaption>
        <strong>{image.title}</strong>
        {image.caption ? <span>{image.caption}</span> : null}
      </figcaption>
    </figure>
  );
}

function CaseJournalProof({ images, scenes }) {
  if (scenes.length) {
    return (
      <div className="case-journal-storyboard">
        {scenes.slice(0, 3).map((scene, index) => (
          <article className="case-journal-scene product-reveal" key={scene.title}>
            <span className="case-journal-scene-number">{String(index + 1).padStart(2, '0')}</span>
            <div
              className={[
                'case-journal-scene-media',
                scene.layout ? `case-journal-scene-media-${scene.layout}` : '',
                `case-journal-scene-media-count-${scene.images.length}`,
              ].filter(Boolean).join(' ')}
            >
              {scene.images.slice(0, 2).map((image) => (
                <CaseJournalVisual image={image} key={image.title} />
              ))}
            </div>
            <div className="case-journal-scene-copy">
              {scene.label ? <p>{scene.label}</p> : null}
              <h3>{scene.title}</h3>
              <span>{scene.caption}</span>
            </div>
          </article>
        ))}
      </div>
    );
  }

  return (
    <div className={`case-journal-proof-grid case-journal-proof-count-${Math.min(images.length, 4)}`}>
      {images.map((image) => (
        <CaseJournalVisual image={image} key={image.title} />
      ))}
    </div>
  );
}

function ProjectCaseStudyPage({ caseStudy, project }) {
  const caseSlug = project.slug;
  const caseMark = caseStudy.eyebrow.slice(0, 2).toUpperCase();
  const heroImage = caseStudy.heroImage || caseStudy.images[0];
  const profile = getCaseStudyPageProfile(caseStudy);
  const galleryImages = compactCaseStudyImages(caseStudy, heroImage, profile);
  const storyboardScenes = caseStudy.storyboardScenes || [];
  const valuePitch = caseStudy.valuePitch;
  const valueSteps = valuePitch?.storyboard || valuePitch?.steps || [];
  const buildHighlights = (caseStudy.whatIBuilt || []).slice(0, 6);
  const decisionHighlights = (caseStudy.productDecisions || []).slice(0, 4);
  const technicalNotes = caseStudy.technicalFlow?.length
    ? caseStudy.technicalFlow.map((step) => ({ title: step.title, text: step.text })).slice(0, 3)
    : (caseStudy.technicalHighlights || []).slice(0, 3).map((text) => ({
        title: null,
        text,
      }));
  const lessons = (caseStudy.lessons || []).slice(0, 3);
  const nextSteps = (caseStudy.nextSteps || []).slice(0, 3);
  const signalItems = [
    {
      label: 'Current stage',
      title: caseStudy.status,
      text: project.proof,
    },
    technicalNotes.length
      ? {
          label: caseStudy.technicalEyebrow || 'Technical signal',
          title: caseStudy.technicalTitle || 'Implementation Shape',
          text: technicalNotes[0].text,
        }
      : null,
  ].filter(Boolean);
  const ctaHref = caseStudy.ctaHref || 'https://www.linkedin.com/in/kellychen0921/';
  const ctaLabel = caseStudy.ctaLabel || 'Connect';

  return (
    <div className={`case-journal case-journal-${profile.mode} case-showcase-${caseSlug}`} data-mark={caseMark}>
      <section className="case-journal-hero section-shell product-page-stage">
        <ProjectReturnLink project={project} />
        <div className="case-journal-hero-copy product-reveal">
          <p className="case-study-profile-badge">{profile.badge}</p>
          <h1 tabIndex={-1}>{caseStudy.eyebrow}</h1>
          <p className="case-study-product-line">{caseStudy.title}</p>
          <p className="case-journal-promise">{project.preview}</p>
          <div className="case-study-hero-actions">
            <CaseStudyAction href={ctaHref} label={ctaLabel} />
            <a className="text-link" href={`#${caseSlug}-build`}>What I built</a>
            <a className="text-link" href={`#${caseSlug}-decisions`}>Design decisions</a>
          </div>
        </div>
        <div className="case-journal-hero-side product-reveal product-reveal-delay-1">
          <CaseJournalVisual image={heroImage} loading="eager" />
        </div>
        <div className="case-journal-meta product-reveal product-reveal-delay-2" aria-label={`${caseStudy.eyebrow} project snapshot`}>
          <article>
            <span>Status</span>
            <strong>{caseStudy.status}</strong>
          </article>
          <article>
            <span>Role</span>
            <strong>{caseStudy.role}</strong>
          </article>
          <article>
            <span>Stack</span>
            <TagCloud tags={caseStudy.stack} />
          </article>
        </div>
      </section>

      <div className="section-shell project-brief-section">
        <details className="project-brief">
          <summary>Project brief and links</summary>
          <ProjectCard {...project} />
        </details>
      </div>
      <section className="case-journal-noticed section-shell product-reveal">
        <CaseJournalChapter
          number="01"
          eyebrow={caseStudy.overviewEyebrow || 'Noticed'}
          title={caseStudy.overviewTitle || profile.storyTitle}
          body={caseStudy.overview}
        />
        <div className="case-journal-noticed-grid">
          <article>
            <span>{caseStudy.problemEyebrow || 'What changed'}</span>
            <h3>{caseStudy.problemTitle || 'What needed to improve'}</h3>
            <p>{caseStudy.problem}</p>
          </article>
          {caseStudy.systemLens ? (
            <article>
              <span>{caseStudy.systemLens.eyebrow}</span>
              <h3>{caseStudy.systemLens.title}</h3>
              <p>{caseStudy.systemLens.body}</p>
            </article>
          ) : null}
        </div>
      </section>

      <section className="case-journal-built section-shell product-reveal" id={`${caseSlug}-build`} tabIndex={-1}>
        <CaseJournalChapter
          number="02"
          eyebrow={caseStudy.buildEyebrow || 'Built'}
          title={caseStudy.buildTitle || 'What I Built'}
          body={caseStudy.buildSummary}
        />
        <div className="case-journal-build-grid">
          {buildHighlights.map((item, index) => (
            <article key={item}>
              <span>{caseStudy.buildLabels?.[index] || `Part ${index + 1}`}</span>
              <p>{item}</p>
            </article>
          ))}
        </div>
        {caseStudy.developmentPreviews && <section className="case-development" aria-label="Related ApplyFirst previews">
          <div>
            <h3>Also in development</h3>
            {caseStudy.developmentPreviews.map(({ title, stage, text }) => <div className="case-development-note" key={title}>
              <h4>{title}</h4><small>{stage}</small><p>{text}</p>
            </div>)}
          </div>
          <figure>
            <a href={caseStudy.previewEvidence.src} aria-label="View the complete Résumé Coach example screen">
              <img src={caseStudy.previewEvidence.src} alt={caseStudy.previewEvidence.alt} width="1440" height="2114" loading="lazy" />
            </a>
            <figcaption>Résumé Coach · fictional example <a href={caseStudy.previewEvidence.src}>View full screen</a></figcaption>
          </figure>
        </section>}
      </section>

      <section className="case-journal-flow section-shell product-reveal">
        <CaseJournalChapter
          number="03"
          eyebrow={profile.proofEyebrow}
          title={profile.proofTitle}
          body={profile.proofBody}
        />
        {valueSteps.length ? (
          <ol className="case-journal-flow-strip" aria-label={`${caseStudy.eyebrow} core flow`}>
            {valueSteps.slice(0, 3).map((step, index) => (
              <li key={step.title}>
                <span>{step.label || String(index + 1).padStart(2, '0')}</span>
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        ) : null}
        <CaseJournalProof
          images={galleryImages.length ? galleryImages : caseStudy.images}
          scenes={storyboardScenes}
        />
      </section>

      {caseStudy.demo ? (
        <section className="case-study-demo-link section-shell product-reveal">
          <div>
            <p className="eyebrow">{caseStudy.demo.eyebrow || 'Demo'}</p>
            <h2>{caseStudy.demo.title}</h2>
            <p>{caseStudy.demo.body}</p>
          </div>
          <a className="button secondary-button" href={caseStudy.demo.href} target="_blank" rel="noreferrer">
            {caseStudy.demo.label || 'Watch Demo'}
          </a>
        </section>
      ) : null}

      <section className="case-journal-signal section-shell product-reveal">
        <CaseJournalChapter
          number="04"
          eyebrow="Signal"
          title={profile.signalTitle}
          body={profile.signalBody}
        />
        <div className="case-journal-signal-grid">
          {signalItems.map((item) => (
            <article key={`${item.label}-${item.title}`}>
              <span>{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-journal-decisions section-shell product-reveal" id={`${caseSlug}-decisions`} tabIndex={-1}>
        <CaseJournalChapter
          number="05"
          eyebrow={caseStudy.decisionEyebrow || 'Design choices'}
          title={caseStudy.decisionTitle || 'Why It Works This Way'}
          body={caseStudy.decisionIntro || caseStudy.systemLens?.body}
        />
        <div className="case-journal-decision-list">
          {decisionHighlights.map((decision) => (
            <article key={decision.title}>
              <h3>{decision.title}</h3>
              <p>{decision.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="case-journal-reflection section-shell product-reveal">
        <article>
          <CaseJournalChapter
            number="06"
            eyebrow="Learned"
            title="What This Taught Me"
          />
          <ul>
            {lessons.map((lesson) => (
              <li key={lesson}>{lesson}</li>
            ))}
          </ul>
        </article>
        <article>
          <p className="eyebrow">Next</p>
          <h2>Where It Goes Next</h2>
          <ul>
            {nextSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </article>
      </section>

      <PageCTA
        eyebrow="Project conversation"
        title={caseStudy.ctaTitle}
        body={caseStudy.ctaBody}
        href={ctaHref}
        label={ctaLabel}
      />
      <div className="section-shell project-return"><ProjectReturnLink project={project} /></div>
    </div>
  );
}

function MediaPage() {
  return (
    <div className="creator-page">
      <PageHero title="Content Creation" artwork="/assets/header-content-video.webp" focus="81% 46%"
        body="I’m an engineer who builds products and organizes meetups. I share what I learn from testing an idea, digging into how a company works, or talking with someone whose path is different from mine.">
        <div className="creator-header-actions">
          <a className="chapter-header-link" href={collaborationEmail}>Discuss a collaboration <span aria-hidden="true">↗</span></a>
          <a className="chapter-header-link" href="#selected-writing">Explore my work <span aria-hidden="true">↓</span></a>
        </div>
      </PageHero>
      <CreatorPortfolio />
    </div>
  );
}

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="section-heading reveal">
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2>{title}</h2>
    </div>
  );
}

function PageHero({ artwork, focus = '76% 52%', title, body, children }) {
  return (
    <section className="chapter-header section-shell">
      <img className="chapter-header-art" src={artwork} alt="" fetchPriority="high" style={{ objectPosition: focus }} />
      <div className="chapter-header-copy">
        <h1>{title}</h1>
        <p>{body}</p>
        {children}
      </div>
    </section>
  );
}

function PillarCard({ id, title, description, href }) {
  return (
    <article className={`pillar-card pillar-${id}`}>
      <div className="pillar-card-top">
        <SignatureMark variant={id} />
        <span className="pillar-label">{title}</span>
      </div>
      <p>{description}</p>
      <a href={href}>Explore</a>
    </article>
  );
}

function SignatureMark({ variant }) {
  return (
    <span className={`signature-mark mark-${variant}`} aria-hidden="true">
      <i />
      <b />
      <em />
    </span>
  );
}

function CurrentFocus({ items }) {
  return (
    <section id="current-focus" tabIndex={-1} aria-labelledby="current-focus-title" onClick={rememberSectionLink}>
      <h2 id="current-focus-title">Current focus</h2>
      <div className="current-focus-entries">
        {items.map(({ title, description, action, href, image, imageAlt, imageWidth, screenshots }) => (
          <article className="current-focus-entry" key={title}>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
              <a href={href}>{action}</a>
            </div>
            {screenshots ? (
              <span className="focus-screenshots" role="img" aria-label={imageAlt}>
                {screenshots.map(name => <img key={name} src={`/assets/project-previews/small/${name}.webp`} alt="" loading="lazy" />)}
              </span>
            ) : <img src={image} alt={imageAlt || ''} width={imageWidth} loading="lazy" />}
          </article>
        ))}
      </div>
    </section>
  );
}


function getQuickAction({ slug, title }) {
  if (slug === 'writeguard') return writeGuardCaseStudy.demo;
  const action = projectActions[title];
  if (!action) return null;
  if (action.href) return action;
  if (action.primaryHref === `#${slug}`) return { href: action.secondaryHref, label: action.previewLabel || action.secondaryLabel };
  return { href: action.primaryHref, label: action.previewLabel || action.primaryLabel };
}

const galleryHover = '(hover: hover) and (pointer: fine) and (min-width: 761px)';

function ProjectPreview({ project, open, setOpenProject }) {
  const { slug, title, preview, availability, contribution } = project;
  const [inspecting, setInspecting] = useState(false);
  const [showingDetail, setShowingDetail] = useState(false);
  const card = useRef(null);
  const trigger = useRef(null);
  const action = getQuickAction(project);
  const detailLabel = projectStudies[slug] ? 'Case study' : 'Project notes';
  const panelId = `quick-look-${slug}`;

  useEffect(() => {
    if (!open || inspecting) return;
    function dismiss(event) {
      if (event.type === 'pointerdown' && card.current.contains(event.target)) return;
      if (event.type === 'keydown') {
        if (event.key !== 'Escape') return;
        if (card.current.contains(document.activeElement)) trigger.current.focus({ preventScroll: true });
      }
      setOpenProject(null);
    }
    document.addEventListener('keydown', dismiss);
    document.addEventListener('pointerdown', dismiss);
    return () => {
      document.removeEventListener('keydown', dismiss);
      document.removeEventListener('pointerdown', dismiss);
    };
  }, [open, inspecting, setOpenProject]);

  function closePreview() {
    setOpenProject(current => current === slug ? null : current);
  }
  function rememberPreview(event) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    // The previous history entry should bring the reader back to this project.
    window.history.replaceState(window.history.state, '', `#project-${slug}`);
  }
  return (
    <article className="project-preview" ref={card} id={`project-${slug}`} tabIndex={-1}
      aria-labelledby={`preview-title-${slug}`} data-open={open}
      onPointerLeave={() => { if (matchMedia(galleryHover).matches && !card.current.contains(document.activeElement)) closePreview(); }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) closePreview(); }}>
      <ProjectPreviewMedia project={project} detail={open} onDisplay={setShowingDetail} onPointerEnter={event => {
        if (event.pointerType !== 'mouse' || !matchMedia(galleryHover).matches) return;
        if (!document.activeElement.closest('.project-quick-panel')) setOpenProject(slug);
      }} />
      <header className="project-preview-heading">
        <small>{availability}</small>
        <h3 id={`preview-title-${slug}`}>{title}</h3>
      </header>
      <p className="project-purpose">{preview}</p>
      <div className="project-preview-controls">
        <button type="button" ref={trigger} aria-haspopup="dialog"
          aria-label={`Quick look at ${title}`}
          onPointerEnter={() => preloadProjectPreview(project)} onPointerDown={() => preloadProjectPreview(project)}
          onFocus={e => { preloadProjectPreview(project); if (e.currentTarget.matches(':focus-visible') && matchMedia(galleryHover).matches) setOpenProject(slug); }}
          onClick={() => setInspecting(true)}>
          <span className="project-disclosure-mark" aria-hidden="true">+</span> Quick look
        </button>
        <a href={`#${slug}`} onClick={rememberPreview} aria-label={`${detailLabel} for ${title}`}>
          {detailLabel} <span aria-hidden="true">→</span>
        </a>
      </div>
      <div className="project-quick-panel" id={panelId} inert={!open}>
        <p>{showingDetail ? project.quickContribution : contribution}</p>
        {action && <a href={action.href}>{action.label} <span aria-hidden="true">↗</span></a>}
      </div>
      {inspecting && <ProjectPreviewDialog project={project} action={action} detailLabel={detailLabel}
        onNavigate={rememberPreview} onClose={() => {
          setInspecting(false);
          trigger.current?.focus({ preventScroll: true });
          closePreview();
        }} />}
    </article>
  );
}

function ProjectReturnLink({ project }) {
  return <a className="back-link" href={`#project-${project.slug}`}>Back to Projects</a>;
}

function ProjectNotesPage({ project }) {
  return (
    <section className="section-shell project-notes-page">
      <ProjectReturnLink project={project} />
      <ProjectCard {...project} standalone />
      <ProjectReturnLink project={project} />
    </section>
  );
}

function ProjectCard({ slug, title, mark, status, description, image, imageFit, imageFrame, imageAlt, problem, user, role, learned, proof, tags, standalone }) {
  const projectAction = projectActions[title];
  const visualClasses = [
    'project-visual',
    `project-visual-${slug}`,
    imageFit === 'contain' ? 'project-visual-contain' : '',
    imageFrame === 'desktop' ? 'project-visual-desktop' : '',
    imageFrame === 'phone' ? 'project-visual-phone' : '',
  ].filter(Boolean).join(' ');

  return (
    <article className={`project-card project-showcase project-showcase-${slug}`}>
      <div className={visualClasses}>
        {imageFrame === 'phone' ? (
          <span className="phone-device project-phone-device">
            <img src={image} alt={imageAlt} loading="lazy" />
          </span>
        ) : (
          <img src={image} alt={imageAlt} loading="lazy" />
        )}
      </div>
      <div className="project-copy">
        <div className="project-heading">
          <ProjectMark mark={mark} title={title} />
          <div>
            <span>{status}</span>
            {standalone ? <h1 tabIndex={-1}>{title}</h1> : <h3>{title}</h3>}
          </div>
        </div>
        <div className="project-card-callout">
          <p>{description}</p>
        </div>
        <dl>
          <div>
            <dt>Problem</dt>
            <dd>{problem}</dd>
          </div>
          <div>
            <dt>Built for</dt>
            <dd>{user}</dd>
          </div>
          <div>
            <dt>Proof</dt>
            <dd>{proof}</dd>
          </div>
          {standalone && <>
            <div><dt>My role</dt><dd>{role}</dd></div>
            <div><dt>What I learned</dt><dd>{learned}</dd></div>
          </>}
        </dl>
        <TagCloud tags={tags} />
        {projectAction ? <ProjectAction {...projectAction} currentHref={`#${slug}`} /> : null}
      </div>
    </article>
  );
}

function ProjectMark({ mark, title }) {
  const text = mark?.text || title.slice(0, 2).toUpperCase();
  const tone = mark?.tone || 'teal';
  const label = mark?.label || title;
  const src = mark?.src;
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  return (
    <span className={`project-mark project-mark-${tone} project-mark-${slug}`} aria-label={`${label} mark`} title={label}>
      {src ? <img src={src} alt="" loading="lazy" /> : text}
    </span>
  );
}

function EventCard({ event, role, topic, subtitle, focus, date, format, location, description, href, linkLabel, image, imageAlt }) {
  return (
    <article className="event-card">
      {image ? (
        <figure className="event-photo">
          <img src={image} alt={imageAlt || `${event} visual`} loading="lazy" />
        </figure>
      ) : null}
      <span>{role}</span>
      <h3>{event}</h3>
      <div className="event-talk">
        <p>{topic}</p>
        {subtitle ? <p>{subtitle}</p> : null}
        {focus ? <p>{focus}</p> : null}
      </div>
      <dl>
        <div>
          <dt>Date</dt>
          <dd>{date}</dd>
        </div>
        <div>
          <dt>Format</dt>
          <dd>{format}</dd>
        </div>
        <div>
          <dt>Location</dt>
          <dd>{location}</dd>
        </div>
      </dl>
      <p>{description}</p>
      {href ? (
        <a className={linkLabel ? 'event-link event-link-cta' : 'event-link'} href={href} target="_blank" rel="noreferrer">
          {linkLabel || 'Event site'}
        </a>
      ) : null}
    </article>
  );
}



function ProjectAction({ body, href, label, primaryHref, primaryLabel, secondaryHref, secondaryLabel, currentHref }) {
  const actions = [
    primaryHref ? { href: primaryHref, label: primaryLabel, kind: 'primary' } : null,
    secondaryHref ? { href: secondaryHref, label: secondaryLabel, kind: 'secondary' } : null,
    href ? { href, label, kind: 'primary' } : null,
  ].filter(action => action && action.href !== currentHref);

  return (
    <aside className="project-action">
      {body ? <p>{body}</p> : null}
      <div className="project-action-links">
        {actions.map((action) => {
          const isExternal = action.href.startsWith('http');
          return (
            <a
              className={action.kind === 'secondary' ? 'secondary-action' : undefined}
              href={action.href}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noreferrer' : undefined}
              key={`${action.label}-${action.href}`}
            >
              {action.label}
            </a>
          );
        })}
      </div>
    </aside>
  );
}


function TagCloud({ tags }) {
  return (
    <div className="tag-cloud">
      {tags.map((tag) => (
        <span className="tag" key={tag}>
          {tag}
        </span>
      ))}
    </div>
  );
}

function PageCTA({ eyebrow, title, body, href, label }) {
  const isExternal = href.startsWith('http');

  return (
    <section className="page-cta section-shell">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{body}</p>
      <a className="button primary" href={href} target={isExternal ? '_blank' : undefined} rel={isExternal ? 'noreferrer' : undefined}>
        {label}
      </a>
    </section>
  );
}

function Footer({ home }) {
  const profiles = (
    <nav className="footer-links" aria-label="Profiles and résumé">
      <ul>
        <li><a href="https://www.linkedin.com/in/kellychen0921/" target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a></li>
        <li><a href="https://github.com/kelly0921" target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a></li>
        <li><a href="/Kelly-Chen-Resume.pdf" target="_blank" rel="noreferrer">Résumé <span className="footer-filetype">PDF</span></a></li>
      </ul>
    </nav>
  );
  return (
    <footer className="site-footer" id={home ? 'connect' : undefined}>
      {home ? (
        <section className="footer-contact" aria-labelledby="footer-contact-title">
          <div className="contact-invitation">
            <h2 id="footer-contact-title">Let’s connect</h2>
            <p>What are you working on? I’d love to hear the idea, even if it’s still taking shape.</p>
          </div>
          <div className="contact-signoff">
            <img src="/assets/footer-portrait.webp" width="96" height="120" loading="lazy" alt="Kelly Chen" />
            <div>
              <address className="footer-signature"><a href="mailto:kellychenmeiyi@gmail.com">kellychenmeiyi@gmail.com</a></address>
              {profiles}
            </div>
          </div>
        </section>
      ) : (
        <a className="footer-signature footer-name" href="#explore" aria-label="Kelly Chen, home">
          <img src="/assets/footer-portrait.webp" width="54" height="54" loading="lazy" alt="" />
          Kelly Chen
        </a>
      )}
      {!home && profiles}
    </footer>
  );
}

createRoot(document.getElementById('root')).render(<App />);
