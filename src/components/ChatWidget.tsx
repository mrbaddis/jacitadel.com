import { useEffect, useRef, useState } from 'react';
import { botReplies, chatQuickReplies } from '../data/content';

interface ChatMessage {
  text: string;
  type: 'bot' | 'user';
  time: string;
}

function formatTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      text: "Hi! 👋 I'm here to help. How can we assist you today?",
      type: 'bot',
      time: formatTime(),
    },
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const messagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const getReply = (text: string) => {
    const key = text.toLowerCase();
    for (const [k, v] of Object.entries(botReplies)) {
      if (key.includes(k)) return v;
    }
    return 'Thank you for your message! A member of our team will follow up with you shortly. You can also call us at (876) 979-9590.';
  };

  const sendBotReply = (userText: string) => {
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        { text: getReply(userText), type: 'bot', time: formatTime() },
      ]);
    }, 1000);
  };

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [...prev, { text, type: 'user', time: formatTime() }]);
    setInput('');
    sendBotReply(text);
  };

  const handleQuickReply = (key: string, label: string) => {
    setMessages((prev) => [...prev, { text: label, type: 'user', time: formatTime() }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          text: botReplies[key] || 'Thank you! A member of our team will be with you shortly.',
          type: 'bot',
          time: formatTime(),
        },
      ]);
    }, 1000);
  };

  return (
    <>
      <button className="chat-bubble" onClick={() => setOpen(!open)} aria-label="Open chat">
        💬
        <span className="badge-dot" />
      </button>

      <div className={`chat-window ${open ? 'open' : ''}`}>
        <div className="chat-header">
          <div className="chat-header-info">
            <div className="chat-avatar">🏢</div>
            <div>
              <h4>CITADEL Support</h4>
              <p>Typically replies instantly</p>
            </div>
          </div>
          <button className="chat-close" onClick={() => setOpen(false)} aria-label="Close chat">
            ✕
          </button>
        </div>

        <div className="chat-messages" ref={messagesRef}>
          {messages.map((msg, i) => (
            <div key={i} className={`chat-msg ${msg.type}`}>
              <span dangerouslySetInnerHTML={{ __html: msg.text }} />
              <div className="chat-msg-time">{msg.time}</div>
            </div>
          ))}
          {typing && (
            <div className="chat-msg bot">
              <div className="typing-dots">
                <span />
                <span />
                <span />
              </div>
            </div>
          )}
        </div>

        <div className="chat-quick-replies">
          {chatQuickReplies.map((qr) => (
            <button
              key={qr.key}
              className="quick-reply"
              onClick={() => handleQuickReply(qr.key, qr.label)}
            >
              {qr.label}
            </button>
          ))}
        </div>

        <div className="chat-input-area">
          <input
            className="chat-input"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage(input)}
          />
          <button className="chat-send" onClick={() => sendMessage(input)} aria-label="Send">
            ➤
          </button>
        </div>
        <p className="powered-by">Powered by CITADEL</p>
      </div>
    </>
  );
}
