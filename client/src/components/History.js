// client/src/components/History.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const History = () => {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const token = localStorage.getItem('token'); // Get token from localStorage
        const response = await axios.get(`${process.env.REACT_APP_API_BASE_URL}/api/chat/history`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setHistory(response.data.history);
      } catch (error) {
        console.error('Error while fetching chat history:', error);
        alert('Error while fetching chat history.');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  if (loading) {
    return <div>Loading chat history...</div>;
  }

  return (
    <div className="history-container">
      <h1>Chat History</h1>
      {history.length > 0 ? (
        <div className="history-list">
          {history.map((message, index) => (
            <div key={index} className="history-item">
              <p>
                <strong>{message.sender === 'user' ? 'You' : 'Bot'}:</strong> {message.message}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p>No chat history found.</p>
      )}
    </div>
  );
};

export default History;
