import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

function BorrowRequestsPage() {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const token = localStorage.getItem('token');

  const fetchRequests = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API_URL}/borrow-requests`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error('Unable to load borrowing requests.');
      }

      const data = await response.json();
      setRequests(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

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

      setMessage(
        `Borrowing request successfully updated to ${status}.`,
      );

      await fetchRequests();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="catalog">
      <div className="catalog-header">
        <h1>Borrowing Requests</h1>
        <p>Review and manage patron borrowing requests.</p>
      </div>

      {message && <p className="success-message">{message}</p>}
      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p>Loading borrowing requests...</p>
      ) : requests.length === 0 ? (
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
    </div>
  );
}

export default BorrowRequestsPage;