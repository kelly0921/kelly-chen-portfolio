import { projects, projectStudies } from './portfolioData.js';

const legacyAcceleratorBase = '/recruiting-season-accelerator';
const projectSlugs = projects.map(project => project.slug);

export function isProjectRoute(route) {
  return projectSlugs.includes(route);
}

export const portfolioRoutes = Object.freeze([
  'home',
  'experience',
  'projects',
  ...projectSlugs,
  'speaking',
  'community',
  'content',
  'media',
]);

const sectionRoutes = Object.freeze({
  ...Object.fromEntries(projectSlugs.map(slug => [`project-${slug}`, 'projects'])),
  ...Object.fromEntries(Object.keys(projectStudies).flatMap(slug => [[`${slug}-build`, slug], [`${slug}-decisions`, slug]])),
  education: 'experience',
  career: 'experience',
  'available-resources': 'content',
  'selected-writing': 'content',
  'audience-overview': 'content',
  'audience-details': 'content',
  partnerships: 'content',
  'lehigh-loop': 'community',
  'nyc-tech-hub': 'community',
  'community-mentoring': 'community',
  'community-2027': 'community',
  'community-resources': 'community',
  'past-sessions': 'speaking',
  'speaking-recording': 'speaking',
  explore: 'home',
  connect: 'home',
  'current-focus': 'home',
  'portfolio-guide': 'home',
  'release-stop': 'home',
  'graduation-stop': 'home',
  'nyc-stop': 'home',
  'building-stop': 'home',
  'speaking-stop': 'home',
  'community-stop': 'home',
});

export function getSectionAnchor(hash = '') {
  const anchor = hash.replace(/^#/, '').toLowerCase();
  return Object.hasOwn(sectionRoutes, anchor) ? anchor : null;
}

export function rememberSectionLink(event) {
  if (event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey && event.target.closest('a[href^="#"]')) {
    window.history.replaceState(window.history.state, '', '#' + event.currentTarget.id);
  }
}

function normalizePath(pathname = '/') {
  const normalized = pathname.replace(/\/+$/, '');
  return normalized || '/';
}

export function getSiteRoute(pathname = '/', hash = '') {
  const path = normalizePath(pathname);

  if (path === legacyAcceleratorBase || path.startsWith(`${legacyAcceleratorBase}/`)) {
    return 'accelerator-redirect';
  }

  const hashRoute = hash.replace(/^#/, '').toLowerCase();
  if (hashRoute === 'ticket-assistant' || hashRoute === 'project-ticket-assistant') return 'projects';
  if (hashRoute === 'media') return 'content';
  const section = getSectionAnchor(hash);
  if (section) return sectionRoutes[section];
  return portfolioRoutes.includes(hashRoute) ? hashRoute : 'home';
}

export function isAcceleratorRoute(route) {
  return route === 'accelerator-redirect';
}
