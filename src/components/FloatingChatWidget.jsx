import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, Calendar, ArrowRight, User, Bot } from 'lucide-react';
import './FloatingChatWidget.css';

export default function FloatingChatWidget({ onOpenContact }) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputMsg, setInputMsg] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'bot',
      text: 'Hello! 👋 Welcome to TCONGS Infotech. How can our engineering team help you build your digital product today?',
      time: 'Just now'
    }
  ]);
  const chatEndRef = useRef(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (textToSend = inputMsg) => {
    const text = textToSend.trim();
    if (!text) return;

    const userMsg = {
      id: Date.now(),
      sender: 'user',
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMsg('');

    // Simulated Bot Response
    setTimeout(() => {
      let botReply = "Thanks for reaching out! Our software architects specialize in Web, Mobile & Cloud solutions. Would you like to schedule a discovery call?";
      const lower = text.toLowerCase();

      if (lower.includes('schedule') || lower.includes('meeting') || lower.includes('call') || lower.includes('contact')) {
        botReply = "Great! Click below or tell us your timeline, and our team will book a 1-on-1 discovery meeting with our technical architects.";
      } else if (lower.includes('service') || lower.includes('web') || lower.includes('app') || lower.includes('mobile')) {
        botReply = "We engineer React/Next.js web platforms, Flutter/Swift mobile apps, e-commerce storefronts, and cloud microservices.";
      } else if (lower.includes('price') || lower.includes('cost') || lower.includes('quote')) {
        botReply = "Project scope varies by feature complexity. Connect with our architects for a transparent, fixed-milestone project proposal!";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'bot',
          text: botReply,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 700);
  };

  return (
    <div className="floating-chat-root">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="floating-chat-window"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header */}
            <div className="chat-header">
              <div className="chat-header-info">
                <div className="chat-avatar-box">
                  <Bot size={18} />
                  <span className="online-indicator-dot" />
                </div>
                <div>
                  <h4 className="chat-title">TCONGS Assistant</h4>
                  <span className="chat-subtitle font-mono">Engineers Online // 24/7 Support</span>
                </div>
              </div>
              <button
                className="chat-close-btn"
                onClick={() => setIsOpen(false)}
                aria-label="Close Chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Messages Container */}
            <div className="chat-messages-body">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`chat-msg-row ${msg.sender === 'user' ? 'user-msg' : 'bot-msg'}`}
                >
                  {msg.sender === 'bot' && (
                    <div className="msg-avatar">
                      <Sparkles size={13} />
                    </div>
                  )}
                  <div className="msg-bubble">
                    <p>{msg.text}</p>
                    <span className="msg-time font-mono">{msg.time}</span>
                  </div>
                </div>
              ))}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Action Chips */}
            <div className="chat-quick-chips">
              <button
                className="quick-chip-btn"
                onClick={() => {
                  setIsOpen(false);
                  onOpenContact();
                }}
              >
                <Calendar size={12} /> Schedule Meeting
              </button>
              <button
                className="quick-chip-btn"
                onClick={() => handleSend('Tell me about your Web & App services')}
              >
                Explore Services
              </button>
            </div>

            {/* Input Form */}
            <form
              className="chat-input-bar"
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
            >
              <input
                type="text"
                placeholder="Ask about your project..."
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                className="chat-text-input"
              />
              <button type="submit" className="chat-send-btn" aria-label="Send message">
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        className={`floating-chat-trigger ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Toggle Live Chat"
      >
        <span className="trigger-pulse-ring" />
        {isOpen ? <X size={22} /> : <MessageSquare size={22} />}
        {!isOpen && <span className="unread-dot" />}
      </motion.button>
    </div>
  );
}
