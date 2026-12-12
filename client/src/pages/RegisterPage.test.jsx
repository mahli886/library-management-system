import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

import RegisterPage from './RegisterPage';

function renderRegisterPage() {
  return render(
    <MemoryRouter initialEntries={['/register']}>
      <Routes>
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/login" element={<div>Login Page</div>} />
      </Routes>
    </MemoryRouter>
  );
}

describe('RegisterPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('should display the registration form', () => {
    renderRegisterPage();

    expect(screen.getByLabelText(/full name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: /create account/i })
    ).toBeInTheDocument();
  });

  it('should reject passwords shorter than 8 characters', async () => {
    const user = userEvent.setup();
    const fetchMock = vi.fn();

    vi.stubGlobal('fetch', fetchMock);

    renderRegisterPage();

    await user.type(
      screen.getByLabelText(/full name/i),
      'Test User'
    );

    await user.type(
      screen.getByLabelText(/email address/i),
      'test@example.com'
    );

    await user.type(
      screen.getByLabelText(/password/i),
      'short'
    );

    await user.click(
      screen.getByRole('button', { name: /create account/i })
    );

    expect(
      screen.getByText(/at least 8 characters/i)
    ).toBeInTheDocument();

    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('should display an error when registration fails', async () => {
    const user = userEvent.setup();

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => ({
          message: 'Email already exists',
        }),
      })
    );

    renderRegisterPage();

    await user.type(
      screen.getByLabelText(/full name/i),
      'Test User'
    );

    await user.type(
      screen.getByLabelText(/email address/i),
      'existing@example.com'
    );

    await user.type(
      screen.getByLabelText(/password/i),
      'password123'
    );

    await user.click(
      screen.getByRole('button', { name: /create account/i })
    );

    expect(
      await screen.findByText(/email already exists/i)
    ).toBeInTheDocument();
  });

  it('should register successfully and redirect to login', async () => {
    const user = userEvent.setup();

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({
          message: 'User registered successfully',
        }),
      })
    );

    renderRegisterPage();

    await user.type(
      screen.getByLabelText(/full name/i),
      'Test User'
    );

    await user.type(
      screen.getByLabelText(/email address/i),
      'newuser@example.com'
    );

    await user.type(
      screen.getByLabelText(/password/i),
      'password123'
    );

    await user.click(
      screen.getByRole('button', { name: /create account/i })
    );

    expect(
      screen.getByText(/account created successfully/i)
    ).toBeInTheDocument();

    expect(
      await screen.findByText('Login Page', {}, { timeout: 4000 })
    ).toBeInTheDocument();
  });
});