import { useState } from 'react';

function SpaceBookingPage() {
  const [formData, setFormData] = useState({
    space: '',
    date: '',
    startTime: '',
    endTime: '',
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  function handleChange(event) {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });

    setMessage('');
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (formData.endTime <= formData.startTime) {
      setError('End time must be later than start time.');
      return;
    }

    setError('');
    setMessage('Your booking details have been submitted successfully!');

    setFormData({
      space: '',
      date: '',
      startTime: '',
      endTime: '',
    });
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
            <p>Complete the details below to arrange your study session.</p>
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
              >
                <option value="">Choose a space</option>
                <option value="Study Room">Study Room</option>
                <option value="Meeting Room">Meeting Room</option>
                <option value="Reading Area">Reading Area</option>
                <option value="Computer Lab">Computer Lab</option>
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
                min={new Date().toISOString().split('T')[0]}
                required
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
                />
              </div>
            </div>

            {error && <div className="booking-error">{error}</div>}

            {message && (
              <div className="booking-success">{message}</div>
            )}

            <button type="submit" className="booking-submit">
              Confirm Booking →
            </button>
          </form>

          <div className="booking-note">
            💡 Please check your booking details before submitting.
          </div>
        </div>

      </div>
    </div>
  );
}

export default SpaceBookingPage;