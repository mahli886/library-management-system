import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

import LibrarianDashboard from './LibrarianDashboard';

const mockRequests = [
  {
    id: 1,
    status: 'PENDING',
    dueDate: '2026-12-20T00:00:00.000Z',
    fineAmount: 0,
    book: { title: 'The Alchemist' },
    user: {
      name: 'Test Patron',
      email: 'patron@example.com',
    },
  },
  {
    id: 2,
    status: 'APPROVED',
    dueDate: '2026-12-20T00:00:00.000Z',
    fineAmount: 0,
    book: { title: 'Things Fall Apart' },
    user: {
      name: 'Another Patron',
      email: 'another@example.com',
    },
  },
  {
    id: 3,
    status: 'BORROWED',
    dueDate: '2026-12-20T00:00:00.000Z',
    fineAmount: 1000,
    book: { title: 'Purple Hibiscus' },
    user: {
      name: 'Third Patron',
      email: 'third@example.com',
    },
  },
];

const mockBookings = [
  {
    id: 10,
    status: 'PENDING',
    startTime: '2026-12-15T09:00:00.000Z',
    endTime: '2026-12-15T11:00:00.000Z',
    space: { name: 'Study Room A' },
    user: { name: 'Test Patron' },
  },
  {
    id: 11,
    status: 'CONFIRMED',
    startTime: '2026-12-16T09:00:00.000Z',
    endTime: '2026-12-16T11:00:00.000Z',
    space: { name: 'Study Room B' },
    user: { name: 'Another Patron' },
  },
];

function mockFetchSuccess() {
  return vi.fn().mockImplementation((url, options = {}) => {
    if (
      url.includes('/borrow-requests') &&
      options.method === 'PATCH'
    ) {
      return Promise.resolve({
        ok: true,
        json: async () => ({ message: 'Request updated' }),
      });
    }

    if (
      url.includes('/bookings') &&
      options.method === 'PATCH'
    ) {
      return Promise.resolve({
        ok: true,
        json: async () => ({ message: 'Booking updated' }),
      });
    }

    if (url.includes('/borrow-requests')) {
      return Promise.resolve({
        ok: true,
        json: async () => mockRequests,
      });
    }

    if (url.includes('/bookings')) {
      return Promise.resolve({
        ok: true,
        json: async () => mockBookings,
      });
    }

    return Promise.reject(new Error('Unexpected API request'));
  });
}

describe('LibrarianDashboard', () => {
  beforeEach(() => {
    localStorage.setItem('token', 'test-token');
    vi.stubGlobal('fetch', mockFetchSuccess());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    localStorage.clear();
  });

  it('should display the dashboard heading', async () => {
    render(<LibrarianDashboard />);

    expect(
      screen.getByRole('heading', {
        name: /librarian dashboard/i,
      })
    ).toBeInTheDocument();

    expect(
      await screen.findByText('The Alchemist')
    ).toBeInTheDocument();
  });

  it('should load borrowing requests and bookings', async () => {
    render(<LibrarianDashboard />);

    expect(
      await screen.findByText('The Alchemist')
    ).toBeInTheDocument();

    expect(
      screen.getByText('Study Room A')
    ).toBeInTheDocument();

    expect(
      screen.getByText('Borrowing Requests (3)')
    ).toBeInTheDocument();

    expect(
      screen.getByText('Space Bookings (2)')
    ).toBeInTheDocument();
  });

  it('should display an error when dashboard data fails to load', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: false,
        json: async () => [],
      })
    );

    render(<LibrarianDashboard />);

    expect(
      await screen.findByText(
        /unable to load dashboard information/i
      )
    ).toBeInTheDocument();
  });

  it('should approve a pending borrowing request', async () => {
    const user = userEvent.setup();
    const fetchMock = mockFetchSuccess();

    vi.stubGlobal('fetch', fetchMock);

    render(<LibrarianDashboard />);

    await user.click(
      await screen.findByRole('button', { name: 'Approve' })
    );

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        expect.stringContaining('/borrow-requests/1'),
        expect.objectContaining({
          method: 'PATCH',
          body: JSON.stringify({ status: 'APPROVED' }),
        })
      );
    });

    expect(
      await screen.findByText(
        /borrowing request successfully updated to approved/i
      )
    ).toBeInTheDocument();
  });

  it('should reject a pending borrowing request', async () => {
    const user = userEvent.setup();
    const fetchMock = mockFetchSuccess();

    vi.stubGlobal('fetch', fetchMock);

    render(<LibrarianDashboard />);

    await user.click(
      await screen.findByRole('button', { name: 'Reject' })
    );

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        expect.stringContaining('/borrow-requests/1'),
        expect.objectContaining({
          method: 'PATCH',
          body: JSON.stringify({ status: 'REJECTED' }),
        })
      );
    });
  });

  it('should mark an approved request as borrowed', async () => {
    const user = userEvent.setup();
    const fetchMock = mockFetchSuccess();

    vi.stubGlobal('fetch', fetchMock);

    render(<LibrarianDashboard />);

    await user.click(
      await screen.findByRole('button', {
        name: 'Mark as Borrowed',
      })
    );

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        expect.stringContaining('/borrow-requests/2'),
        expect.objectContaining({
          method: 'PATCH',
          body: JSON.stringify({ status: 'BORROWED' }),
        })
      );
    });
  });

  it('should mark a borrowed request as returned', async () => {
    const user = userEvent.setup();
    const fetchMock = mockFetchSuccess();

    vi.stubGlobal('fetch', fetchMock);

    render(<LibrarianDashboard />);

    await user.click(
      await screen.findByRole('button', {
        name: 'Mark as Returned',
      })
    );

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        expect.stringContaining('/borrow-requests/3'),
        expect.objectContaining({
          method: 'PATCH',
          body: JSON.stringify({ status: 'RETURNED' }),
        })
      );
    });
  });

  it('should confirm a pending booking', async () => {
    const user = userEvent.setup();
    const fetchMock = mockFetchSuccess();

    vi.stubGlobal('fetch', fetchMock);

    render(<LibrarianDashboard />);

    await user.click(
      await screen.findByRole('button', {
        name: 'Confirm Booking',
      })
    );

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        expect.stringContaining('/bookings/10'),
        expect.objectContaining({
          method: 'PATCH',
          body: JSON.stringify({ status: 'CONFIRMED' }),
        })
      );
    });

    expect(
      await screen.findByText(
        /booking successfully updated to confirmed/i
      )
    ).toBeInTheDocument();
  });

  it('should cancel a pending booking', async () => {
    const user = userEvent.setup();
    const fetchMock = mockFetchSuccess();

    vi.stubGlobal('fetch', fetchMock);

    render(<LibrarianDashboard />);

    await user.click(
      await screen.findAllByRole('button', {
        name: 'Cancel Booking',
      }).then((buttons) => buttons[0])
    );

    await waitFor(() => {
      expect(fetchMock).toHaveBeenCalledWith(
        expect.stringContaining('/bookings/10'),
        expect.objectContaining({
          method: 'PATCH',
          body: JSON.stringify({ status: 'CANCELLED' }),
        })
      );
    });
  });
});