import React, { useState, useEffect, useRef } from 'react';

const API_URL = 'http://localhost:5000/api/chat';

const ChatBotWidget = () => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    const user = localStorage.getItem('user');
    setIsLoggedIn(!!user);
  }, []);

  useEffect(() => {
    if (open && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, open]);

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

  if (!isLoggedIn) return null;

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-6 right-6 z-50 bg-blue-700 hover:bg-blue-800 text-white rounded-full shadow-lg w-16 h-16 flex items-center justify-center text-3xl focus:outline-none"
        aria-label="Open ChatBot"
      >
        <span role="img" aria-label="chat">💬</span>
      </button>

      {/* Chat Popup */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 max-w-[95vw] bg-white rounded-xl shadow-2xl flex flex-col">
          <div className="flex items-center justify-between px-4 py-3 border-b bg-blue-700 rounded-t-xl">
            <span className="text-white font-bold text-lg">AI Assistant</span>
            <button onClick={() => setOpen(false)} className="text-white hover:text-gray-200 text-xl">×</button>
          </div>
          <div className="flex-1 p-4 overflow-y-auto max-h-80" style={{ minHeight: 200 }}>
            {messages.length === 0 && (
              <div className="text-gray-400 text-center mt-8">Ask me anything about your orders, menu, or inventory!</div>
            )}
            {messages.map((msg, idx) => (
              <div key={idx} className={`mb-3 flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`px-4 py-2 rounded-lg max-w-[80%] ${msg.sender === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-800'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={chatEndRef} />
          </div>
          <form onSubmit={sendPrompt} className="flex border-t p-2 bg-gray-50 rounded-b-xl">
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              className="flex-1 border rounded-l px-3 py-2 focus:outline-none"
              placeholder="Ask Gemini..."
              disabled={loading}
            />
            <button
              type="submit"
              className="bg-blue-700 text-white px-4 rounded-r font-semibold hover:bg-blue-800 transition"
              disabled={loading || !input.trim()}
            >
              {loading ? '...' : 'Send'}
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default ChatBotWidget; 