function Dashboard() {
    const stats = [
        { title: "Monthly Income", amount: "£3,500", color: "#4CAF50", icon: "💵" },
        { title: "Total Expenses", amount: "£2,100", color: "#f44336", icon: "💸" },
        { title: "Savings", amount: "£1,400", color: "#00aeef", icon: "🏦" },
        { title: "Investments", amount: "£500", color: "#FF9800", icon: "📈" },
    ];

    return (
        <div style={styles.container}>
            <h2 style={styles.heading}>Financial Overview</h2>
            <div style={styles.cardGrid}>
                {stats.map((stat,index) => (
                    <div key={index} style={{ ...styles.card, borderTop: `4px solid ${stat.color}`}}>
                        <span style={styles.icon}>{stat.icon}</span>
                        <h3 style={styles.cardTitle}>{stat.title}</h3>
                        <p style={{ ...styles.amount, color:stat.color }}>{stat.amount}</p>
                    </div>
                ))}
            </div>
            <div>
                <h3 style={{ marginBottom: '16px' }}>Recent Transactions</h3>
                {transactions.map((t, index) => (
                    <div key={index} style={styles.transactionRow}>
                        <div>
                            <p style={styles.transName}>{t.name}</p>
                            <p style={styles.transDate}>{t.date} · {t.category}</p>
                        </div>
                        <p style={{ color: t.amount.startsWith('+') ? '#4CAF50' : '#f44336', fontWeight: 'bold' }}>
                            {t.amount}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}

const styles = {
  container: {
    padding: '32px',
  },
  heading: {
    fontSize: '24px',
    marginBottom: '24px',
    color: '#333',
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(4, 1fr)',
    gap: '20px',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    textAlign: 'center',
  },
  icon: {
    fontSize: '32px',
  },
  cardTitle: {
    fontSize: '14px',
    color: '#888',
    margin: '8px 0',
  },
  amount: {
    fontSize: '24px',
    fontWeight: 'bold',
    margin: 0,
  },
  transactionBox: {
    marginTop: '32px',
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '24px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  transactionRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px 0',
    borderBottom: '1px solid #f0f0f0',
  },
  transName: {
    margin: 0,
    fontWeight: '600',
    color: '#333',
  },
  transDate: {
    margin: 0,
    fontSize: '12px',
    color: '#aaa',
  },
};

const transactions = [
  { name: "Grocery Shopping", amount: "-£85", date: "Today", category: "Food" },
  { name: "Salary Credit", amount: "+£3,500", date: "01 Feb", category: "Income" },
  { name: "Netflix", amount: "-£15", date: "28 Jan", category: "Entertainment" },
  { name: "Electricity Bill", amount: "-£120", date: "27 Jan", category: "Utilities" },
  { name: "Freelance Payment", amount: "+£500", date: "25 Jan", category: "Income" },
];

export default Dashboard;