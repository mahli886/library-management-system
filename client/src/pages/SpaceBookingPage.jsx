import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

function getLocalDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');

  return `${year}-${month}-${day}`;
}

function SpaceBookingPage() {
  const [spaces, setSpaces] = useState([]);
  const [spacesLoading, setSpacesLoading] = useState(true);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadSpaces() {
      const token = localStorage.getItem('token');

      if (!token) {
        setError('Please log in to view available spaces.');
        setSpacesLoading(false);
        return;
      }

      try {
        const response = await fetch(`${API_URL}/spaces`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Unable to load available library spaces.');
        }

        const data = await response.json();
        setSpaces(data);
      } catch (err) {
        setError(err.message || 'Unable to load library spaces.');
      } finally {
        setSpacesLoading(false);
      }
    }

    loadSpaces();
  }, []);

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });

    setMessage('');
    setError('');
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (formData.endTime <= formData.startTime) {
      setError('End time must be later than start time.');
      return;
    }

    const token = localStorage.getItem('token');

    if (!token) {
      setError('Please log in before submitting a booking.');
      return;
    }

    setLoading(true);
    setError('');
    setMessage('');

    try {
      const startTime = new Date(
        `${formData.date}T${formData.startTime}`
      ).toISOString();

      const endTime = new Date(
        `${formData.date}T${formData.endTime}`
      ).toISOString();

      const response = await fetch(`${API_URL}/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          spaceId: Number(formData.space),
          startTime,
          endTime,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const errorMessage = Array.isArray(data.message)
          ? data.message.join(', ')
          : data.message;

        throw new Error(
          errorMessage || 'Unable to submit your booking.'
        );
      }

      setMessage(
        'Your booking request has been submitted successfully! It is awaiting librarian confirmation.'
      );

      setFormData({
        space: '',
        date: '',
        startTime: '',
        endTime: '',
      });
    } catch (err) {
      setError(
        err.message || 'Something went wrong. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="booking-page">
      <div className="booking-wrapper">
        <div className="booking-intro">
          <span className="booking-icon">📚</span>
          <h1>Book a Library Space</h1>
          <p>
            Find your perfect study spot. Reserve a comfortable space
            for reading, learning, and working.
          </p>
        </div>

        <div className="booking-card">
          <div className="booking-card-heading">
            <h2>Make a Reservation</h2>
            <p>
              Complete the details below to arrange your study session.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-group">
              <label htmlFor="space">Select Your Space</label>

              <select
                id="space"
                name="space"
                value={formData.space}
                onChange={handleChange}
                required
                disabled={spacesLoading || loading}
              >
                <option value="">
                  {spacesLoading
                    ? 'Loading spaces...'
                    : 'Choose a space'}
                </option>

                {spaces.map((space) => (
                  <option key={space.id} value={space.id}>
                    {space.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="date">Booking Date</label>

              <input
                id="date"
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={getLocalDate()}
                required
                disabled={loading}
              />
            </div>

            <div className="booking-time-row">
              <div className="form-group">
                <label htmlFor="startTime">Start Time</label>

                <input
                  id="startTime"
                  type="time"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </div>

              <div className="form-group">
                <label htmlFor="endTime">End Time</label>

                <input
                  id="endTime"
                  type="time"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleChange}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {error && (
              <div className="booking-error" role="alert">
                {error}
              </div>
            )}

            {message && (
              <div className="booking-success" role="status">
                {message}
              </div>
            )}

            <button
              type="submit"
              className="booking-submit"
              disabled={loading || spacesLoading || spaces.length === 0}
            >
              {loading ? 'Submitting...' : 'Confirm Booking →'}
            </button>
          </form>

          <div className="booking-note">
            💡 Please check your booking details before submitting.
            Your request will await librarian confirmation.
          </div>
        </div>
      </div>
    </div>
  );
}

export default SpaceBookingPage;