import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import {
  render,
  screen,
  fireEvent,
  waitFor,
  cleanup,
} from '@testing-library/react';

import SpaceBookingPage from './SpaceBookingPage';

const mockSpaces = [
  { id: 1, name: 'Study Room' },
  { id: 2, name: 'Meeting Room' },
  { id: 3, name: 'Reading Area' },
  { id: 4, name: 'Computer Lab' },
];

const mockBookings = [
  {
    id: 10,
    status: 'PENDING',
    startTime: '2030-05-20T12:00:00.000Z',
    endTime: '2030-05-20T14:00:00.000Z',
    space: {
      id: 1,
      name: 'Study Room',
    },
  },
];

describe('SpaceBookingPage', () => {
  beforeEach(() => {
    localStorage.setItem('token', 'test-token');

    global.fetch = vi.fn().mockImplementation((url, options = {}) => {
      if (url.includes('/bookings/my-bookings')) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockBookings),
        });
      }

      if (url.includes('/spaces')) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockSpaces),
        });
      }

      if (
        url.includes('/bookings') &&
        options.method === 'POST'
      ) {
        return Promise.resolve({
          ok: true,
          json: () =>
            Promise.resolve({
              id: 20,
              status: 'PENDING',
            }),
        });
      }

      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      });
    });
  });

  afterEach(() => {
    cleanup();
    localStorage.clear();
    vi.restoreAllMocks();
  });

  it('should display the booking page and form', async () => {
    render(<SpaceBookingPage />);

    expect(
      screen.getByRole('heading', {
        name: /book a library space/i,
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('heading', {
        name: /make a reservation/i,
      })
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/select your space/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/booking date/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/start time/i)
    ).toBeInTheDocument();

    expect(
      screen.getByLabelText(/end time/i)
    ).toBeInTheDocument();

    await screen.findByRole('option', {
      name: 'Study Room',
    });
  });

  it('should load available spaces', async () => {
    render(<SpaceBookingPage />);

    expect(
      await screen.findByRole('option', {
        name: 'Study Room',
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('option', {
        name: 'Meeting Room',
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('option', {
        name: 'Reading Area',
      })
    ).toBeInTheDocument();

    expect(
      screen.getByRole('option', {
        name: 'Computer Lab',
      })
    ).toBeInTheDocument();
  });

  it('should load the patron booking history', async () => {
    render(<SpaceBookingPage />);

    expect(
      await screen.findByRole('heading', {
        name: 'Study Room',
      })
    ).toBeInTheDocument();

    expect(screen.getByText('PENDING')).toBeInTheDocument();

    expect(
      screen.getByText(
        'Your request has been submitted and is awaiting librarian confirmation.'
      )
    ).toBeInTheDocument();

    expect(global.fetch).toHaveBeenCalledWith(
      expect.stringContaining('/bookings/my-bookings'),
      expect.objectContaining({
        headers: expect.objectContaining({
          Authorization: 'Bearer test-token',
        }),
      })
    );
  });

  it('should submit a valid booking to the backend', async () => {
    render(<SpaceBookingPage />);

    // Wait until spaces have loaded and the button is enabled.
    await screen.findByRole('option', {
      name: 'Study Room',
    });

    fireEvent.change(
      screen.getByLabelText(/select your space/i),
      {
        target: { value: '1' },
      }
    );

    fireEvent.change(
      screen.getByLabelText(/booking date/i),
      {
        target: { value: '2030-06-15' },
      }
    );

    fireEvent.change(
      screen.getByLabelText(/start time/i),
      {
        target: { value: '10:00' },
      }
    );

    fireEvent.change(
      screen.getByLabelText(/end time/i),
      {
        target: { value: '12:00' },
      }
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: /confirm booking/i,
      })
    );

    await waitFor(() => {
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('/bookings'),
        expect.objectContaining({
          method: 'POST',
        })
      );
    });

    expect(
      await screen.findByText(
        'Your booking request has been submitted successfully! It is awaiting librarian confirmation.',
        { exact: true }
      )
    ).toBeInTheDocument();
  });

  it('should display a backend error when a space is already booked', async () => {
    global.fetch = vi.fn().mockImplementation((url, options = {}) => {
      if (url.includes('/bookings/my-bookings')) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockBookings),
        });
      }

      if (url.includes('/spaces')) {
        return Promise.resolve({
          ok: true,
          json: () => Promise.resolve(mockSpaces),
        });
      }

      if (
        url.includes('/bookings') &&
        options.method === 'POST'
      ) {
        return Promise.resolve({
          ok: false,
          status: 409,
          json: () =>
            Promise.resolve({
              message:
                'This space is already booked for the selected time.',
            }),
        });
      }

      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve([]),
      });
    });

    render(<SpaceBookingPage />);

    await screen.findByRole('option', {
      name: 'Study Room',
    });

    fireEvent.change(
      screen.getByLabelText(/select your space/i),
      {
        target: { value: '1' },
      }
    );

    fireEvent.change(
      screen.getByLabelText(/booking date/i),
      {
        target: { value: '2030-06-15' },
      }
    );

    fireEvent.change(
      screen.getByLabelText(/start time/i),
      {
        target: { value: '10:00' },
      }
    );

    fireEvent.change(
      screen.getByLabelText(/end time/i),
      {
        target: { value: '12:00' },
      }
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: /confirm booking/i,
      })
    );

    expect(
      await screen.findByText(
        /this space is already booked for the selected time/i
      )
    ).toBeInTheDocument();
  });

  it('should reject an end time earlier than the start time', async () => {
    render(<SpaceBookingPage />);

    await screen.findByRole('option', {
      name: 'Study Room',
    });

    fireEvent.change(
      screen.getByLabelText(/select your space/i),
      {
        target: { value: '1' },
      }
    );

    fireEvent.change(
      screen.getByLabelText(/booking date/i),
      {
        target: { value: '2030-06-15' },
      }
    );

    fireEvent.change(
      screen.getByLabelText(/start time/i),
      {
        target: { value: '14:00' },
      }
    );

    fireEvent.change(
      screen.getByLabelText(/end time/i),
      {
        target: { value: '12:00' },
      }
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: /confirm booking/i,
      })
    );

    expect(
      await screen.findByText(
        /end time must be later than start time/i
      )
    ).toBeInTheDocument();

    const postCalls = global.fetch.mock.calls.filter(
      ([url, options = {}]) =>
        url.includes('/bookings') &&
        options.method === 'POST'
    );

    expect(postCalls).toHaveLength(0);
  });

  it('should clear the error when the user changes a field', async () => {
    render(<SpaceBookingPage />);

    await screen.findByRole('option', {
      name: 'Study Room',
    });

    const dateInput = screen.getByLabelText(
      /booking date/i
    );

    fireEvent.change(dateInput, {
      target: { value: '2030-06-15' },
    });

    fireEvent.change(
      screen.getByLabelText(/select your space/i),
      {
        target: { value: '1' },
      }
    );

    fireEvent.change(
      screen.getByLabelText(/start time/i),
      {
        target: { value: '14:00' },
      }
    );

    fireEvent.change(
      screen.getByLabelText(/end time/i),
      {
        target: { value: '12:00' },
      }
    );

    fireEvent.click(
      screen.getByRole('button', {
        name: /confirm booking/i,
      })
    );

    expect(
      await screen.findByText(
        /end time must be later than start time/i
      )
    ).toBeInTheDocument();

    fireEvent.change(dateInput, {
      target: { value: '2030-06-16' },
    });

    await waitFor(() => {
      expect(
        screen.queryByText(
          /end time must be later than start time/i
        )
      ).not.toBeInTheDocument();
    });
  });
});