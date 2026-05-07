import './App.css';

function FeedbackList({ feedbacks }) {
  return (
    <div className="feedback-panel">
      <h2>Submitted Feedback</h2>
      {feedbacks.length === 0 ? (
        <p className="empty-state">No feedback submitted yet.</p>
      ) : (
        <ul className="feedback-list">
          {feedbacks.map((entry) => (
            <li key={entry.id} className="feedback-item">
              <div className="feedback-item-header">
                <strong>{entry.studentName}</strong>
                <span>{entry.email}</span>
              </div>
              <div className="feedback-item-details">
                <p><strong>Contact:</strong> {entry.contact}</p>
                <p>{entry.message}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FeedbackList;
