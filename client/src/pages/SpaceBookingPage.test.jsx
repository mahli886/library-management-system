import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';

import SpaceBookingPage from './SpaceBookingPage';

describe('SpaceBookingPage', () => {
  it('should display the booking page and form', () => {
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
  });

  it('should display all available spaces', () => {
    render(<SpaceBookingPage />);

    const spaceSelect = screen.getByLabelText(/select your space/i);

    expect(spaceSelect).toHaveValue('');

    expect(spaceSelect.querySelectorAll('option')).toHaveLength(5);

    expect(spaceSelect.querySelector('[value="Study Room"]'))
      .toBeInTheDocument();

    expect(spaceSelect.querySelector('[value="Meeting Room"]'))
      .toBeInTheDocument();

    expect(spaceSelect.querySelector('[value="Reading Area"]'))
      .toBeInTheDocument();

    expect(spaceSelect.querySelector('[value="Computer Lab"]'))
      .toBeInTheDocument();
  });

  it('should successfully submit valid booking details', async () => {
    const user = userEvent.setup();

    render(<SpaceBookingPage />);

    await user.selectOptions(
      screen.getByLabelText(/select your space/i),
      'Study Room'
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
      screen.getByText(
        /your booking details have been submitted successfully/i
      )
    ).toBeInTheDocument();

    expect(screen.getByLabelText(/select your space/i))
      .toHaveValue('');

    expect(screen.getByLabelText(/booking date/i))
      .toHaveValue('');

    expect(screen.getByLabelText(/start time/i))
      .toHaveValue('');

    expect(screen.getByLabelText(/end time/i))
      .toHaveValue('');
  });

  it('should reject an end time earlier than the start time', async () => {
    const user = userEvent.setup();

    render(<SpaceBookingPage />);

    await user.selectOptions(
      screen.getByLabelText(/select your space/i),
      'Study Room'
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
  });

  it('should clear the error when the user changes a field', async () => {
    const user = userEvent.setup();

    render(<SpaceBookingPage />);

    await user.selectOptions(
      screen.getByLabelText(/select your space/i),
      'Study Room'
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
      'Meeting Room'
    );

    expect(
      screen.queryByText(/end time must be later than start time/i)
    ).not.toBeInTheDocument();
  });
});