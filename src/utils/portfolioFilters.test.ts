import assert from 'node:assert/strict';
import test from 'node:test';
import { PORTFOLIO_PROJECTS, SERVICES } from '../data/siteConfig';
import {
  filterProjects,
  getProjectsByService,
  getServiceBySlug,
  paginateTestimonials,
  validateContactForm,
} from './portfolioFilters';

test('filterProjects filters by category and search query accurately', () => {
  const all = filterProjects(PORTFOLIO_PROJECTS, 'All', '');
  assert.equal(all.length, PORTFOLIO_PROJECTS.length);

  const mobile = filterProjects(PORTFOLIO_PROJECTS, 'Mobile App', '');
  assert.equal(mobile.length, 2);
  assert.ok(mobile.every((p) => p.category === 'Mobile App'));

  const searchByTech = filterProjects(PORTFOLIO_PROJECTS, 'All', 'flutter');
  assert.equal(searchByTech.length, 1);
  assert.equal(searchByTech[0].slug, 'nusapay-superwallet');

  const noMatch = filterProjects(PORTFOLIO_PROJECTS, 'Web Platform', 'nonexistent-keyword');
  assert.equal(noMatch.length, 0);
});

test('getServiceBySlug returns matched service or falls back to first service', () => {
  const buildService = getServiceBySlug(SERVICES, 'build-applications');
  assert.equal(buildService.slug, 'build-applications');

  const fallback = getServiceBySlug(SERVICES, 'unknown-slug');
  assert.equal(fallback.slug, SERVICES[0].slug);
});

test('getProjectsByService returns projects linked to a service', () => {
  const designProjects = getProjectsByService(PORTFOLIO_PROJECTS, 'product-design');
  assert.ok(designProjects.length >= 1);
  assert.ok(designProjects.every((p) => p.serviceSlug === 'product-design'));
});

test('paginateTestimonials wraps smoothly around array boundaries', () => {
  const items = ['A', 'B', 'C', 'D'];
  assert.deepEqual(paginateTestimonials(items, 0, 2), ['A', 'B']);
  assert.deepEqual(paginateTestimonials(items, 3, 2), ['D', 'A']);
  assert.deepEqual(paginateTestimonials([], 0, 2), []);
});

test('validateContactForm catches empty/invalid fields and accepts valid submissions', () => {
  const invalid = validateContactForm({
    fullName: '',
    email: 'not-an-email',
    company: '',
    service: '',
    budget: '',
    message: 'short',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.fullName);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.company);
  assert.ok(invalid.errors.service);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    fullName: 'Rizky Hidayat',
    email: 'rizky@company.co.id',
    company: 'PT Maju Bersama',
    service: 'Build Applications',
    budget: '$15k - $35k',
    message: 'We need a customer-facing mobile application for logistics tracking.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});
