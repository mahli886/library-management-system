import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

function SpaceBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const token = localStorage.getItem('token');

  const fetchBookings = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/bookings`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Unable to load space bookings.');
      }

      const data = await response.json();
      setBookings(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateBooking = async (id, status) => {
    setMessage('');
    setError('');

    try {
      const response = await fetch(`${API_URL}/bookings/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update booking.');
      }

      setMessage(`Booking successfully updated to ${status}.`);

      await fetchBookings();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="catalog">
      <div className="catalog-header">
        <h1>Space Bookings</h1>
        <p>Review and manage library space booking requests.</p>
      </div>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p>Loading space bookings...</p>
      ) : bookings.length === 0 ? (
        <p>No space bookings found.</p>
      ) : (
        <div className="book-grid">
          {bookings.map((booking) => (
            <div className="book-card" key={booking.id}>
              <div className="book-info">
                <h3>{booking.space?.name}</h3>

                <p>Patron: {booking.user?.name}</p>

                <p>
                  Start: {new Date(booking.startTime).toLocaleString()}
                </p>

                <p>
                  End: {new Date(booking.endTime).toLocaleString()}
                </p>

                <p>
                  Status: <strong>{booking.status}</strong>
                </p>

                {booking.status === 'PENDING' && (
                  <>
                    <button
                      onClick={() =>
                        updateBooking(booking.id, 'CONFIRMED')
                      }
                    >
                      Confirm Booking
                    </button>

                    <button
                      onClick={() =>
                        updateBooking(booking.id, 'CANCELLED')
                      }
                    >
                      Cancel Booking
                    </button>
                  </>
                )}

                {booking.status === 'CONFIRMED' && (
                  <button
                    onClick={() =>
                      updateBooking(booking.id, 'CANCELLED')
                    }
                  >
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default SpaceBookingsPage;