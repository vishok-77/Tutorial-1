import { useState } from 'react';
import './App.css';

function FeedbackForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    studentName: '',
    email: '',
    contact: '',
    message: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.studentName || !formData.email || !formData.contact || !formData.message) {
      return;
    }

    onSubmit({
      id: Date.now(),
      ...formData,
    });

    setFormData({
      studentName: '',
      email: '',
      contact: '',
      message: '',
    });
  };

  return (
    <div className="feedback-panel">
      <h2>Submit Feedback</h2>
      <form className="feedback-form" onSubmit={handleSubmit}>
        <label>
          Student Name
          <input
            type="text"
            name="studentName"
            value={formData.studentName}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </label>

        <label>
          Email ID
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Enter your email"
            required
          />
        </label>

        <label>
          Contact No.
          <input
            type="tel"
            name="contact"
            value={formData.contact}
            onChange={handleChange}
            placeholder="Enter your contact number"
            required
          />
        </label>

        <label>
          Feedback Message
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            placeholder="Write your feedback"
            rows="5"
            required
          />
        </label>

        <button type="submit">Submit Feedback</button>
      </form>
    </div>
  );
}

export default FeedbackForm;
