import FriendList from './components/friendList'
import './index.css'
import FormAddFriends from './components/FormAddFriends'
import FormSplitBill from './components/FormSplitBill'
import {useState} from 'react'
import {GlobalContext} from './context'
import dataFriends from './friends.json'


function App() {
  const [showAddFriend, setShowAddFriend] = useState(false)
  const [selectFriend, setSelectFriend] = useState(null)
  const [friends, setFriends] = useState(dataFriends)

  function handleShowAddFriends(){
    setShowAddFriend((showAddFriend) => !showAddFriend)
    setSelectFriend(false);
  }


  function handleAddFriends(friend){
    setFriends((friends) => [...friends, friend])
  }

  function handleSelectedFriend(friend){
      setSelectFriend((selected) => 
        selected?.id === friend.id ? null : friend
      );

      setShowAddFriend(false);
  }

  function handleAddBalance(value){
    setFriends(
      friends.map((friend) => {
        if(friend.id === selectFriend?.id){
          return {
            ...friend,
            balance: friend.balance + value
          }
        }
        return friend;
      })
    );
    setSelectFriend(null);
  }

  return (
    <div className="app">
      <div className="sidebar">
        <GlobalContext.Provider value={{ handleSelectedFriend, selectFriend }}>
          <FriendList friends={friends}/>
        </GlobalContext.Provider>
        {showAddFriend && <FormAddFriends onAddFriends={handleAddFriends}/>}
        <button className="button" onClick={handleShowAddFriends}>{showAddFriend ? 'Tutup' : 'Tambah Teman'}</button>
      </div>
      {selectFriend && <FormSplitBill selectedFriend={selectFriend} onAddBalance={handleAddBalance}/>}
    </div>
  )
}

export default App
