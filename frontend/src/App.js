import Navbar from './Navbar';
import Dashboard from './Dashboard';
import Chat from './Chat';
function App() {
  return (
    <div style={{ backgroundColor: '#f5f7fa', minHeight: '100vh'}}>
      <Navbar />
      <Dashboard />
      <Chat />
    </div>
  );
}

export default App;
