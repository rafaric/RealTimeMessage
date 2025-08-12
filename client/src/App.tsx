import { useChatStore } from './store/chat';
import { Chat } from './components/Chat';
import { Login } from './components/Login';

function App() {
  const { user } = useChatStore();

  return (
    <div className="App">
      {user ? <Chat /> : <Login />}
    </div>
  );
}

export default App;
