import "./App.css";

import Profile from "./component/Profile";
import FriendList from "./component/FriendList";
import TransactionHistory from "./component/TransactionHistory";
import Statistics from "./component/Statistics";

import data from "./data/data.json";

function App() {
  const { user, friends, transactions, stats } = data;

  return (
    <div className="app">
      <div className="card">
        <Profile {...user} />
        <Statistics title="Upload stats" stats={stats} />
      </div>

      <div className="card">
        <h2 className="card-title">Friends</h2>
        <FriendList friends={friends} />
      </div>

      <div className="card">
        <h2 className="card-title">Transaction history</h2>
        <TransactionHistory items={transactions} />
      </div>
    </div>
  );
}

export default App;
