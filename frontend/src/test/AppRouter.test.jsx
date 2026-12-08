import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import AppRouter from '../routes/AppRouter.jsx';

describe('AppRouter foundation', () => {
  it('renders the JAMVA foundation heading on the root route', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRouter />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'JAMVA – Restaurant OS' })).toBeInTheDocument();
    expect(
      screen.getByText(
        'Application foundation initialized. Feature modules are not yet implemented.'
      )
    ).toBeInTheDocument();
  });

  it('redirects unknown routes to the home foundation page', () => {
    render(
      <MemoryRouter initialEntries={['/unknown-module']}>
        <AppRouter />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'JAMVA – Restaurant OS' })).toBeInTheDocument();
  });
});
