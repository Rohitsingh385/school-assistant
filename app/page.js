'use client'
import { useState, useEffect, useRef } from 'react'

export default function Home() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [showMobileSidebar, setShowMobileSidebar] = useState(false)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading])

  useEffect(() => {
    const handleKeyDown = (e) => {
      // Close mobile sidebar with Escape key
      if (e.key === 'Escape' && showMobileSidebar) {
        setShowMobileSidebar(false)
      }
      // Focus input with Ctrl/Cmd + K
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault()
        document.querySelector('.message-input')?.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [showMobileSidebar])

  async function sendMessage() {
    if (input.trim() === '') return

    const newMessages = [...messages, { text: input, sender: 'user' }]
    setMessages(newMessages)

    const userInput = input
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: userInput })
      })

      const data = await response.json()
      setMessages([...newMessages, { text: data.reply, sender: 'bot' }])
    } catch (error) {
      setMessages([...newMessages, {
        text: 'Error: Unable to get response. Please try again.',
        sender: 'bot'
      }])
    }

    setIsLoading(false)
  }

  return (
    <div className="container">
      {/* Mobile Overlay */}
      {showMobileSidebar && (
        <div
          className="mobile-overlay"
          onClick={() => setShowMobileSidebar(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`sidebar ${showMobileSidebar ? 'mobile-open' : ''}`}>
        <div className="sidebar-header">
          <button
            className="mobile-close-btn"
            onClick={() => setShowMobileSidebar(false)}
          >
            ×
          </button>
        </div>
        <button
          onClick={() => setMessages([])}
          className="new-chat-btn"
        >
          + New Chat
        </button>
        {/* Add this after New Chat button in sidebar */}
        <a
          href="/dashboard"
          style={{
            display: 'block',
            padding: '12px 16px',
            background: '#34495e',
            border: '2px solid #4a6741',
            borderRadius: '8px',
            color: 'white',
            textDecoration: 'none',
            textAlign: 'center',
            marginBottom: '24px',
            cursor: 'pointer',
            fontWeight: '600',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.background = '#4a6741'
          }}
          onMouseLeave={(e) => {
            e.target.style.background = '#34495e'
          }}
        >
          View Risk Dashboard
        </a>

        <div className="examples">
          <div className="examples-title">Example queries:</div>
          <div className="example-item" onClick={() => setInput('Which students are at-risk?')}>Which students are at-risk?</div>
          <div className="example-item" onClick={() => setInput('Tell me about Arjun')}>Tell me about Arjun</div>
          <div className="example-item" onClick={() => setInput('How is Class 10A doing?')}>How is Class 10A doing?</div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="main-chat">

        {/* Header */}
        <div className="header">
          <button
            className="mobile-menu-btn"
            onClick={() => setShowMobileSidebar(!showMobileSidebar)}
          >
            ☰
          </button>
          <h1>School Assistant</h1>
        </div>

        {/* Messages */}
        <div className="messages-area">
          {messages.length === 0 && (
            <div className="empty-state">
              Start a conversation by asking about students, attendance, or grades
            </div>
          )}

          {messages.map((msg, index) => (
            <div key={index} className="message-row">
              <div className={`avatar ${msg.sender}`}>
                {msg.sender === 'user' ? 'U' : 'AI'}
              </div>
              <div className="message-text">
                {msg.text}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="message-row">
              <div className="avatar bot">AI</div>
              <div className="message-text loading">Thinking...</div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="input-area">
          <div className="input-container">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && !isLoading && sendMessage()}
              placeholder="Send a message (Ctrl+K to focus)"
              disabled={isLoading}
              className="message-input"
              autoComplete="off"
              spellCheck="true"
            />
            <button
              onClick={sendMessage}
              disabled={isLoading || input.trim() === ''}
              className="send-btn"
            >
              Send
            </button>
          </div>
        </div>

      </div>

      <style jsx>{`
        .container {
          display: flex;
          height: 100vh;
          background-color: #ffffff;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
        }

        .sidebar {
          width: 280px;
          background: #2c3e50;
          color: white;
          padding: 24px;
          display: flex;
          flex-direction: column;
          box-shadow: 2px 0 10px rgba(0,0,0,0.1);
        }

        .new-chat-btn {
          padding: 14px 16px;
          background: #34495e;
          border: 2px solid #4a6741;
          border-radius: 8px;
          cursor: pointer;
          font-size: 15px;
          font-weight: 600;
          color: white;
          margin-bottom: 24px;
          transition: all 0.2s ease;
        }

        .new-chat-btn:hover {
          background: #4a6741;
          border-color: #5a7a51;
        }

        .examples {
          flex: 1;
          font-size: 14px;
          color: #ecf0f1;
        }

        .examples-title {
          margin-bottom: 16px;
          font-weight: 700;
          color: white;
          font-size: 16px;
        }

        .example-item {
          margin-bottom: 12px;
          padding: 12px 16px;
          background: #34495e;
          border: 1px solid #4a6741;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 14px;
          font-weight: 500;
          line-height: 1.5;
        }

        .example-item:hover {
          background: #4a6741;
          border-color: #5a7a51;
        }

        .main-chat {
          flex: 1;
          display: flex;
          flex-direction: column;
          background-color: #fafafa;
          position: relative;
        }

        .header {
          padding: 20px 24px;
          background: white;
          border-bottom: 1px solid #e1e5e9;
          box-shadow: 0 2px 4px rgba(0,0,0,0.04);
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .header h1 {
          font-size: 22px;
          font-weight: 800;
          color: #2c3e50;
          margin: 0;
        }

        .mobile-menu-btn {
          display: none;
          background: #f8f9fa;
          border: 2px solid #2c3e50;
          font-size: 18px;
          color: #2c3e50;
          cursor: pointer;
          padding: 8px 12px;
          border-radius: 6px;
          transition: all 0.2s ease;
          font-weight: 600;
        }

        .mobile-menu-btn:hover {
          background: #2c3e50;
          color: white;
        }

        .sidebar-header {
          display: none;
          justify-content: flex-end;
          margin-bottom: 20px;
        }

        .mobile-close-btn {
          display: none;
          background: #34495e;
          border: 2px solid #4a6741;
          color: white;
          font-size: 20px;
          font-weight: 700;
          width: 36px;
          height: 36px;
          border-radius: 6px;
          cursor: pointer;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .mobile-close-btn:hover {
          background: #4a6741;
        }

        .messages-area {
          flex: 1;
          overflow-y: auto;
          padding: 24px;
          background: #fafafa;
        }

        .empty-state {
          text-align: center;
          color: #2c3e50;
          margin-top: 120px;
          font-size: 18px;
          font-weight: 600;
          line-height: 1.7;
          max-width: 500px;
          margin-left: auto;
          margin-right: auto;
        }

        .message-row {
          margin-bottom: 28px;
          display: flex;
          gap: 16px;
          max-width: 900px;
          margin-left: auto;
          margin-right: auto;
        }

        .avatar {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 14px;
          font-weight: 600;
          box-shadow: 0 2px 8px rgba(0,0,0,0.15);
        }

        .avatar.user {
          background: #3498db;
          color: white;
        }

        .avatar.bot {
          background: #2c3e50;
          color: white;
        }

        .message-text {
          flex: 1;
          font-size: 16px;
          font-weight: 500;
          line-height: 1.8;
          color: #2c3e50;
          white-space: pre-wrap;
          word-break: break-word;
          background: white;
          padding: 18px 22px;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
          border: 2px solid #ecf0f1;
        }

        .message-text.loading {
          color: #2c3e50;
          background: #f8f9fa;
          font-weight: 600;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        .input-area {
          padding: 24px;
          background: white;
          border-top: 1px solid #e2e8f0;
          box-shadow: 0 -2px 8px rgba(0,0,0,0.04);
        }

        .input-container {
          max-width: 900px;
          margin: 0 auto;
          display: flex;
          gap: 12px;
          align-items: center;
        }

        .message-input {
          flex: 1;
          padding: 16px 20px;
          font-size: 16px;
          font-weight: 500;
          border: 2px solid #bdc3c7;
          border-radius: 12px;
          outline: none;
          background-color: white;
          color: #2c3e50;
          transition: all 0.2s ease;
        }

        .message-input:focus {
          border-color: #2c3e50;
          background-color: white;
          box-shadow: 0 0 0 3px rgba(44, 62, 80, 0.1);
        }

        .send-btn {
          padding: 16px 24px;
          font-size: 14px;
          border: none;
          border-radius: 24px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          min-width: 80px;
        }

        .send-btn:not(:disabled) {
          background: #2c3e50;
          color: white;
          font-weight: 700;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        .send-btn:disabled {
          background-color: #bdc3c7;
          color: #7f8c8d;
          cursor: not-allowed;
          box-shadow: none;
        }

        .send-btn:not(:disabled):hover {
          background: #34495e;
          box-shadow: 0 4px 8px rgba(0,0,0,0.15);
        }

        /* Mobile First Responsive Design */
        @media (max-width: 768px) {
          .sidebar {
            position: fixed;
            top: 0;
            left: -100%;
            height: 100vh;
            z-index: 1000;
            transition: left 0.3s ease;
            width: 280px;
          }

          .sidebar.mobile-open {
            left: 0;
          }

          .mobile-menu-btn {
            display: block;
          }

          .sidebar-header {
            display: flex;
          }

          .mobile-close-btn {
            display: flex;
          }

          .main-chat {
            width: 100%;
          }

          .header {
            padding: 16px 20px;
            position: relative;
          }

          .header h1 {
            font-size: 18px;
          }

          .messages-area {
            padding: 16px;
          }

          .message-row {
            margin-bottom: 20px;
            gap: 12px;
          }

          .avatar {
            width: 36px;
            height: 36px;
            font-size: 12px;
          }

          .message-text {
            font-size: 15px;
            font-weight: 500;
            padding: 14px 18px;
            border-radius: 10px;
          }

          .input-area {
            padding: 16px;
          }

          .input-container {
            gap: 8px;
          }

          .message-input {
            padding: 14px 18px;
            font-size: 15px;
            font-weight: 500;
            border-radius: 10px;
          }

          .send-btn {
            padding: 14px 22px;
            font-size: 14px;
            font-weight: 700;
            border-radius: 10px;
            min-width: 75px;
          }

          .empty-state {
            margin-top: 80px;
            font-size: 16px;
            font-weight: 600;
            padding: 0 20px;
          }
        }

        /* Small Mobile */
        @media (max-width: 480px) {
          .header {
            padding: 12px 16px;
          }

          .header h1 {
            font-size: 16px;
          }

          .messages-area {
            padding: 12px;
          }

          .message-row {
            gap: 8px;
          }

          .avatar {
            width: 32px;
            height: 32px;
            font-size: 11px;
          }

          .message-text {
            font-size: 14px;
            font-weight: 500;
            padding: 12px 16px;
          }

          .input-area {
            padding: 12px;
          }

          .message-input {
            padding: 12px 16px;
            font-size: 14px;
            font-weight: 500;
          }

          .send-btn {
            padding: 12px 18px;
            font-size: 13px;
            font-weight: 700;
            min-width: 65px;
          }
        }

        /* Tablet Portrait */
        @media (max-width: 1024px) and (min-width: 769px) {
          .sidebar {
            width: 240px;
            padding: 20px;
          }

          .new-chat-btn {
            font-size: 13px;
            padding: 12px 14px;
          }

          .examples {
            font-size: 13px;
          }

          .example-item {
            font-size: 13px;
            font-weight: 500;
            padding: 10px 14px;
          }
        }

        /* Large Desktop */
        @media (min-width: 1440px) {
          .sidebar {
            width: 320px;
            padding: 28px;
          }

          .header h1 {
            font-size: 22px;
          }

          .message-text {
            font-size: 17px;
            font-weight: 500;
            padding: 20px 24px;
          }

          .message-input {
            font-size: 17px;
            font-weight: 500;
            padding: 18px 22px;
          }

          .send-btn {
            font-size: 16px;
            font-weight: 700;
            padding: 18px 28px;
          }
        }

        /* Smooth scrollbar */
        .messages-area::-webkit-scrollbar {
          width: 6px;
        }

        .messages-area::-webkit-scrollbar-track {
          background: transparent;
        }

        .messages-area::-webkit-scrollbar-thumb {
          background: #cbd5e0;
          border-radius: 3px;
        }

        .messages-area::-webkit-scrollbar-thumb:hover {
          background: #a0aec0;
        }

        .mobile-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 999;
          display: none;
        }

        @media (max-width: 768px) {
          .mobile-overlay {
            display: block;
          }
        }
      `}</style>
    </div>
  )
}
