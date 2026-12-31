import { render, screen } from '@testing-library/react';
import { RouterProvider, createMemoryRouter } from 'react-router-dom';
import { routes } from './router';

function renderAt(path: string) {
  render(<RouterProvider router={createMemoryRouter(routes, { initialEntries: [path] })} />);
}

describe('app routing', () => {
  it('renders the home page with primary sections and navigation', () => {
    renderAt('/');

    expect(screen.getByRole('heading', { level: 1, name: 'Brennan Carson' })).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: 'Main navigation' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /\[\s*about me\s*\]/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /\[\s*projects\s*\]/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /\[\s*posts\s*\]/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /\[\s*contact\s*\]/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'GitHub' })).toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { level: 2, name: 'SELECTED PROJECTS' }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('heading', { level: 2, name: 'LATEST NOTES' }),
    ).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /resume/i })).not.toBeInTheDocument();
    expect(document.querySelector('a[href^="tel:"]')).not.toBeInTheDocument();
    expect(document.body.textContent).not.toMatch(/\b\d{3}[).\s-]+\d{3}[.\s-]+\d{4}\b/);
  });

  it('renders a project detail page', () => {
    renderAt('/projects/watchtower');

    expect(screen.getByRole('heading', { level: 1, name: 'Watchtower' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '← All projects' })).toHaveAttribute(
      'href',
      '/projects',
    );
  });

  it('renders the not-found page for unknown project slugs and routes', () => {
    renderAt('/projects/does-not-exist');
    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  });
});
