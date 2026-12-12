import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route, useLocation } from 'react-router-dom';
import LoginPage from './LoginPage';

function LocationDisplay() {
  const location = useLocation();
  return <div data-testid="location">{location.pathname}</div>;
}

function renderLoginPage() {
  return render(
    <MemoryRouter initialEntries={['/login']}>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<h1>Home Page</h1>} />
        <Route path="/librarian" element={<h1>Librarian Dashboard</h1>} />
      </Routes>
      <LocationDisplay />
    </MemoryRouter>
  );
}

describe('LoginPage', () => {
  beforeEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('should display the login form', () => {
    renderLoginPage();

    expect(
      screen.getByRole('heading', { name: /welcome back/i })
    ).toBeInTheDocument();

    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument();
  });

  it('should display an error when login fails', async () => {
    const user = userEvent.setup();

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({ message: 'Invalid credentials' }),
      })
    );

    renderLoginPage();

    await user.type(screen.getByLabelText(/email address/i), 'wrong@example.com');
    await user.type(screen.getByLabelText(/password/i), 'wrongpassword');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    expect(await screen.findByText('Invalid credentials')).toBeInTheDocument();
  });

  it('should log in a patron and redirect to the homepage', async () => {
    const user = userEvent.setup();

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          access_token: 'test-patron-token',
          user: {
            id: 1,
            name: 'Test Patron',
            email: 'patron@example.com',
            role: 'PATRON',
          },
        }),
      })
    );

    renderLoginPage();

    await user.type(screen.getByLabelText(/email address/i), 'patron@example.com');
    await user.type(screen.getByLabelText(/password/i), 'password123');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByText('Home Page')).toBeInTheDocument();
    });

    expect(localStorage.getItem('token')).toBe('test-patron-token');
    expect(JSON.parse(localStorage.getItem('user')).role).toBe('PATRON');
  });

  it('should log in a librarian and redirect to the dashboard', async () => {
    const user = userEvent.setup();

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          access_token: 'test-librarian-token',
          user: {
            id: 2,
            name: 'Test Librarian',
            email: 'librarian@example.com',
            role: 'LIBRARIAN',
          },
        }),
      })
    );

    renderLoginPage();

    await user.type(screen.getByLabelText(/email address/i), 'librarian@example.com');
    await user.type(screen.getByLabelText(/password/i), 'password123');
    await user.click(screen.getByRole('button', { name: /sign in/i }));

    await waitFor(() => {
      expect(screen.getByText('Librarian Dashboard')).toBeInTheDocument();
    });

    expect(localStorage.getItem('token')).toBe('test-librarian-token');
  });
});