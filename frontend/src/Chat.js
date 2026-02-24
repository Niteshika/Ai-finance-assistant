import { useState } from 'react';

function Chat() {
  const [messages, setMessages] = useState([
    { role: 'assistant', text: 'Hi! I am your AI Finance Assistant 👋 Ask me anything about your finances!' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
        const response  = await fetch('http://localhost:8000/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify({message:input}),
        });

        const data = await response.json();
        setMessages(prev => [...prev, { role: 'assistent', text: data.reply }]);
    } catch (error) {
        setMessages(prev => [...prev, { 
            role: 'assistent', 
            text: 'Sorry, I could not connect to the AI. Please try again.' 
        }]);
    } finally {
        setLoading(false);
    }
  };

  const getSmartReply = (question) => {
    const q = question.toLowerCase();
    if (q.includes('save') || q.includes('saving'))
      return 'Based on your profile, you are saving £1,400/month. Try the 50/30/20 rule — 50% needs, 30% wants, 20% savings!';
    if (q.includes('expense') || q.includes('spending'))
      return 'Your biggest expenses are Utilities (£120) and Food (£85). Consider reviewing your subscriptions to cut costs.';
    if (q.includes('invest'))
      return 'You currently have £500 in investments. Consider diversifying into index funds or ISAs for long-term growth.';
    if (q.includes('budget'))
      return 'Your monthly budget looks healthy! Income: £3,500, Expenses: £2,100, leaving £1,400 for savings and investments.';
    return 'Great question! Based on your financial data, I recommend reviewing your monthly subscriptions and setting up an emergency fund of at least 3 months expenses (£6,300).';
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>💬 AI Finance Chat</h2>
      <p style={styles.subtitle}>Ask me anything about your finances</p>

      <div style={styles.chatBox}>
        {messages.map((msg, index) => (
          <div key={index} style={{
            ...styles.bubble,
            alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start',
            backgroundColor: msg.role === 'user' ? '#00aeef' : '#f0f0f0',
            color: msg.role === 'user' ? 'white' : '#333',
          }}>
            {msg.text}
          </div>
        ))}
        {loading && (
          <div style={{ ...styles.bubble, backgroundColor: '#f0f0f0', color: '#999' }}>
            Thinking...
          </div>
        )}
      </div>

      <div style={styles.inputRow}>
        <input
          style={styles.input}
          type="text"
          placeholder="e.g. How can I save more money?"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
        />
        <button style={styles.button} onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

const styles = {
  container: { padding: '32px' },
  heading: { fontSize: '24px', color: '#333', marginBottom: '4px' },
  subtitle: { color: '#888', marginBottom: '24px' },
  chatBox: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    minHeight: '400px',
    maxHeight: '400px',
    overflowY: 'auto',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  bubble: {
    padding: '12px 16px',
    borderRadius: '18px',
    maxWidth: '70%',
    lineHeight: '1.5',
    fontSize: '14px',
  },
  inputRow: {
    display: 'flex',
    gap: '12px',
    marginTop: '16px',
  },
  input: {
    flex: 1,
    padding: '14px 18px',
    borderRadius: '25px',
    border: '1px solid #ddd',
    fontSize: '14px',
    outline: 'none',
  },
  button: {
    padding: '14px 28px',
    borderRadius: '25px',
    backgroundColor: '#00aeef',
    color: 'white',
    border: 'none',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: 'bold',
  },
};

export default Chat;