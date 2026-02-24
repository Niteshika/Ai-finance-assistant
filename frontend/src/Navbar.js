function Navbar() {
    return(
        <nav style={styles.nav}>
            <h2 style={styles.logo}>FinanceAI</h2>
            <div>
                <a href="#dashboard" style={styles.link}>Dashboard</a>
                <a href="#chat" style={styles.link}>AI Chat</a>
                <a href="#expenses" style={styles.link}>Expenses</a>
            </div>
        </nav>
    );
}

const styles = {
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px 32px',
        backgroundColor: '#00aeef',
        color: 'white',
    },
    logo: {
        margin: 0,
        fontSize: '22px',
    },
    link: {
        color: 'white',
        marginLeft: '24px',
        textDecoration: 'none',
        fontSize: '16px',
    }
};

export default Navbar;