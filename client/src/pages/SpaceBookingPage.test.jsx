import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach,
  vi,
} from 'vitest';

import SpaceBookingPage from './SpaceBookingPage';

const mockSpaces = [
  { id: 1, name: 'Study Room' },
  { id: 2, name: 'Meeting Room' },
  { id: 3, name: 'Reading Area' },
  { id: 4, name: 'Computer Lab' },
];

function mockResponse(data, ok = true) {
  return {
    ok,
    json: async () => data,
  };
}

describe('SpaceBookingPage', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_API_URL', 'http://localhost:3000');

    localStorage.setItem('token', 'test-patron-token');

    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(mockResponse(mockSpaces))
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
    localStorage.clear();
  });

  it('should display the booking page and form', async () => {
    render(<SpaceBookingPage />);

    expect(
      screen.getByRole('heading', {
        name: /book a library space/i,
      })
    ).toBeInTheDocument();

    expect(screen.getByLabelText(/select your space/i))
      .toBeInTheDocument();

    expect(screen.getByLabelText(/booking date/i))
      .toBeInTheDocument();

    expect(screen.getByLabelText(/start time/i))
      .toBeInTheDocument();

    expect(screen.getByLabelText(/end time/i))
      .toBeInTheDocument();

    await screen.findByRole('option', { name: 'Study Room' });
  });

  it('should load available spaces from the backend', async () => {
    render(<SpaceBookingPage />);

    await screen.findByRole('option', { name: 'Computer Lab' });

    const spaceSelect = screen.getByLabelText(/select your space/i);

    expect(spaceSelect.querySelectorAll('option')).toHaveLength(5);

    expect(fetch).toHaveBeenCalledWith(
      'http://localhost:3000/spaces',
      {
        headers: {
          Authorization: 'Bearer test-patron-token',
        },
      }
    );
  });

  it('should submit a valid booking to the backend', async () => {
    const user = userEvent.setup();

    fetch
      .mockResolvedValueOnce(mockResponse(mockSpaces))
      .mockResolvedValueOnce(
        mockResponse({ id: 10, status: 'PENDING' })
      );

    render(<SpaceBookingPage />);

    await screen.findByRole('option', { name: 'Study Room' });

    await user.selectOptions(
      screen.getByLabelText(/select your space/i),
      '1'
    );

    await user.type(
      screen.getByLabelText(/booking date/i),
      '2030-05-20'
    );

    await user.type(
      screen.getByLabelText(/start time/i),
      '09:00'
    );

    await user.type(
      screen.getByLabelText(/end time/i),
      '11:00'
    );

    await user.click(
      screen.getByRole('button', { name: /confirm booking/i })
    );

    await waitFor(() => {
      expect(fetch).toHaveBeenCalledTimes(2);
    });

    expect(fetch).toHaveBeenLastCalledWith(
      'http://localhost:3000/bookings',
      expect.objectContaining({
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer test-patron-token',
        },
        body: JSON.stringify({
          spaceId: 1,
          startTime: new Date('2030-05-20T09:00').toISOString(),
          endTime: new Date('2030-05-20T11:00').toISOString(),
        }),
      })
    );

    expect(
      await screen.findByText(/awaiting librarian confirmation/i)
    ).toBeInTheDocument();

    expect(screen.getByLabelText(/select your space/i))
      .toHaveValue('');

    expect(screen.getByLabelText(/booking date/i))
      .toHaveValue('');
  });

  it('should display a backend error when a space is already booked', async () => {
    const user = userEvent.setup();

    fetch
      .mockResolvedValueOnce(mockResponse(mockSpaces))
      .mockResolvedValueOnce(
        mockResponse(
          {
            message:
              'This space is already booked during the selected time',
          },
          false
        )
      );

    render(<SpaceBookingPage />);

    await screen.findByRole('option', { name: 'Study Room' });

    await user.selectOptions(
      screen.getByLabelText(/select your space/i),
      '1'
    );

    await user.type(
      screen.getByLabelText(/booking date/i),
      '2030-05-20'
    );

    await user.type(
      screen.getByLabelText(/start time/i),
      '09:00'
    );

    await user.type(
      screen.getByLabelText(/end time/i),
      '11:00'
    );

    await user.click(
      screen.getByRole('button', { name: /confirm booking/i })
    );

    expect(
      await screen.findByText(
        /already booked during the selected time/i
      )
    ).toBeInTheDocument();

    expect(screen.getByLabelText(/select your space/i))
      .toHaveValue('1');
  });

  it('should reject an end time earlier than the start time', async () => {
    const user = userEvent.setup();

    render(<SpaceBookingPage />);

    await screen.findByRole('option', { name: 'Study Room' });

    await user.selectOptions(
      screen.getByLabelText(/select your space/i),
      '1'
    );

    await user.type(
      screen.getByLabelText(/booking date/i),
      '2030-05-20'
    );

    await user.type(
      screen.getByLabelText(/start time/i),
      '11:00'
    );

    await user.type(
      screen.getByLabelText(/end time/i),
      '09:00'
    );

    await user.click(
      screen.getByRole('button', { name: /confirm booking/i })
    );

    expect(
      screen.getByText(/end time must be later than start time/i)
    ).toBeInTheDocument();

    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it('should clear the error when the user changes a field', async () => {
    const user = userEvent.setup();

    render(<SpaceBookingPage />);

    await screen.findByRole('option', { name: 'Study Room' });

    await user.selectOptions(
      screen.getByLabelText(/select your space/i),
      '1'
    );

    await user.type(
      screen.getByLabelText(/booking date/i),
      '2030-05-20'
    );

    await user.type(
      screen.getByLabelText(/start time/i),
      '11:00'
    );

    await user.type(
      screen.getByLabelText(/end time/i),
      '09:00'
    );

    await user.click(
      screen.getByRole('button', { name: /confirm booking/i })
    );

    expect(
      screen.getByText(/end time must be later than start time/i)
    ).toBeInTheDocument();

    await user.selectOptions(
      screen.getByLabelText(/select your space/i),
      '2'
    );

    expect(
      screen.queryByText(/end time must be later than start time/i)
    ).not.toBeInTheDocument();
  });
});