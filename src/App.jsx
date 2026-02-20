import './App.css'
import Profile from './components/Profile.jsx'
import Statistic from './components/Statistic.jsx'
import Friend from './components/Friend.jsx'
import  Transaction from './components/Transaction.jsx'


// data
import userInfomation from './data/user.json'
import friends from './data/friends.json'
import transactions from './data/transactions.json'

function App() {
  return (
    <>
    <h1>My Profile</h1>
      <Profile
        username={userInfomation.username}
        tag={userInfomation.tag}
        location={userInfomation.location}
        avatar={userInfomation.avatar}
        stats={userInfomation.stats}
    />
    <Statistic/>
    <ul className='friend-list'>
      {friends.map(friend => (
        <Friend
          key={friend.id}
          avatar={friend.avatar}
          name={friend.name}
          isOnline={friend.isOnline}
        />
      ))}
    </ul>
        <table className="transaction-history">
      <thead>
        <tr>
          <th>Type</th>
          <th>Amount</th>
          <th>Currency</th>
        </tr>
      </thead>

      <tbody>
        {transactions.map(transaction => (
          <Transaction
            key={transaction.id}
            transaction={transaction}
          />
        ))}
      </tbody>
    </table>
    </>
  )
}

export default App
