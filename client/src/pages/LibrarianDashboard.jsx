import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

function LibrarianDashboard() {
  const [requests, setRequests] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const token = localStorage.getItem('token');

  // Load borrowing requests and bookings
  const fetchDashboardData = async () => {
    setLoading(true);
    setError('');

    try {
      const headers = {
        Authorization: `Bearer ${token}`,
      };

      const [requestsResponse, bookingsResponse] = await Promise.all([
        fetch(`${API_URL}/borrow-requests`, { headers }),
        fetch(`${API_URL}/bookings`, { headers }),
      ]);

      if (!requestsResponse.ok || !bookingsResponse.ok) {
        throw new Error('Unable to load dashboard information.');
      }

      const requestsData = await requestsResponse.json();
      const bookingsData = await bookingsResponse.json();

      setRequests(requestsData);
      setBookings(bookingsData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Update borrowing request status
  const updateRequest = async (id, status) => {
    setMessage('');
    setError('');

    try {
      const response = await fetch(
        `${API_URL}/borrow-requests/${id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update request.');
      }

      setMessage(`Borrowing request successfully updated to ${status}.`);

      await fetchDashboardData();
    } catch (err) {
      setError(err.message);
    }
  };

  // Update booking status
  const updateBooking = async (id, status) => {
    setMessage('');
    setError('');

    try {
      const response = await fetch(
        `${API_URL}/bookings/${id}`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update booking.');
      }

      setMessage(`Booking successfully updated to ${status}.`);

      await fetchDashboardData();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="catalog">
      <div className="catalog-header">
        <h1>Librarian Dashboard</h1>
        <p>Manage borrowing requests and library bookings.</p>
      </div>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p>Loading dashboard...</p>
      ) : (
        <>
          {/* Borrowing Requests */}
          <section>
            <h2>Borrowing Requests ({requests.length})</h2>

            {requests.length === 0 ? (
              <p>No borrowing requests found.</p>
            ) : (
              <div className="book-grid">
                {requests.map((request) => (
                  <div className="book-card" key={request.id}>
                    <div className="book-info">
                      <h3>{request.book?.title}</h3>

                      <p>Patron: {request.user?.name}</p>

                      <p>Email: {request.user?.email}</p>

                      <p>
                        Status: <strong>{request.status}</strong>
                      </p>

                      <p>
                        Due Date:{' '}
                        {new Date(request.dueDate).toLocaleDateString()}
                      </p>

                      <p>Fine: {request.fineAmount}</p>

                      {request.status === 'PENDING' && (
                        <>
                          <button
                            onClick={() =>
                              updateRequest(request.id, 'APPROVED')
                            }
                          >
                            Approve
                          </button>

                          <button
                            onClick={() =>
                              updateRequest(request.id, 'REJECTED')
                            }
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {request.status === 'APPROVED' && (
                        <button
                          onClick={() =>
                            updateRequest(request.id, 'BORROWED')
                          }
                        >
                          Mark as Borrowed
                        </button>
                      )}

                      {request.status === 'BORROWED' && (
                        <button
                          onClick={() =>
                            updateRequest(request.id, 'RETURNED')
                          }
                        >
                          Mark as Returned
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Space Bookings */}
          <section>
            <h2>Space Bookings ({bookings.length})</h2>

            {bookings.length === 0 ? (
              <p>No space bookings found.</p>
            ) : (
              <div className="book-grid">
                {bookings.map((booking) => (
                  <div className="book-card" key={booking.id}>
                    <div className="book-info">
                      <h3>{booking.space?.name}</h3>

                      <p>Patron: {booking.user?.name}</p>

                      <p>
                        Start:{' '}
                        {new Date(booking.startTime).toLocaleString()}
                      </p>

                      <p>
                        End:{' '}
                        {new Date(booking.endTime).toLocaleString()}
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
          </section>
        </>
      )}
    </div>
  );
}

export default LibrarianDashboard;