import {
  PortfolioCategory,
  PortfolioProject,
  ServiceItem,
  ServiceSlug,
} from '../data/siteConfig';

export interface ContactFormInput {
  fullName: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function filterProjects(
  projects: PortfolioProject[],
  category: 'All' | PortfolioCategory,
  searchQuery: string,
): PortfolioProject[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const searchableText = [
      project.title,
      project.clientName,
      project.subtitle,
      project.industry,
      project.category,
      ...project.tags,
      ...project.techStack,
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(normalizedQuery);
  });
}

export function getServiceBySlug(
  services: ServiceItem[],
  slug: string | undefined,
): ServiceItem {
  const found = services.find((service) => service.slug === (slug as ServiceSlug));
  return found ?? services[0];
}

export function getProjectsByService(
  projects: PortfolioProject[],
  serviceSlug: ServiceSlug,
): PortfolioProject[] {
  return projects.filter((project) => project.serviceSlug === serviceSlug);
}

export function paginateTestimonials<T>(
  items: T[],
  startIndex: number,
  visibleCount = 2,
): T[] {
  if (items.length === 0) {
    return [];
  }
  const result: T[] = [];
  const count = Math.min(visibleCount, items.length);
  for (let i = 0; i < count; i += 1) {
    result.push(items[(startIndex + i) % items.length]);
  }
  return result;
}

export function validateContactForm(input: ContactFormInput): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email.trim() || !emailPattern.test(input.email.trim())) {
    errors.email = 'Please enter a valid work email address.';
  }

  if (!input.company.trim()) {
    errors.company = 'Please enter your company or organization name.';
  }

  if (!input.service.trim()) {
    errors.service = 'Please select a service you are interested in.';
  }

  if (!input.message.trim() || input.message.trim().length < 12) {
    errors.message = 'Please share a brief summary of your project (at least 12 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
