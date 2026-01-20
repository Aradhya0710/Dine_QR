import React, { useState } from 'react';

const API_URL = 'http://localhost:5000/api/chat';

const ChatBot = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const sendPrompt = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);
    setMessages(msgs => [...msgs, { text: input, sender: 'user' }]);
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: input }),
      });
      const data = await res.json();
      setMessages(msgs => [...msgs, { text: data.response, sender: 'bot' }]);
    } catch {
      setMessages(msgs => [...msgs, { text: 'Error contacting Gemini API.', sender: 'bot' }]);
    }
    setInput('');
    setLoading(false);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">AI ChatBot (Gemini)</h1>
      <div className="bg-gray-100 p-4 rounded mb-4 h-64 overflow-y-auto">
        {messages.map((msg, idx) => (
          <div key={idx} className={msg.sender === 'user' ? 'text-right' : 'text-left'}>
            <span className={msg.sender === 'user' ? 'text-blue-600' : 'text-green-600'}>
              {msg.text}
            </span>
          </div>
        ))}
      </div>
      <form onSubmit={sendPrompt} className="flex">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          className="flex-1 border p-2 rounded-l"
          placeholder="Ask Gemini..."
        />
        <button type="submit" className="bg-blue-600 text-white px-4 rounded-r" disabled={loading}>
          {loading ? 'Sending...' : 'Send'}
        </button>
      </form>
    </div>
  );
};

export default ChatBot; 