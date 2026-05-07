import { useState } from 'react';
import './App.css';
import FeedbackForm from './FeedbackForm';
import FeedbackList from './FeedbackList';

function App() {
  const [feedbacks, setFeedbacks] = useState([]);

  const handleAddFeedback = (newFeedback) => {
    setFeedbacks((prev) => [newFeedback, ...prev]);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Student Feedback Portal</h1>
        <p>Submit your feedback and view all responses below.</p>
      </header>

      <main className="App-content">
        <FeedbackForm onSubmit={handleAddFeedback} />
        <FeedbackList feedbacks={feedbacks} />
      </main>
    </div>
  );
}

export default App;