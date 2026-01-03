import '../index.css'
import {GlobalContext} from '../context'
import { useContext } from 'react';


function Friend(friend){

      const { handleSelectedFriend, selectFriend} = useContext(GlobalContext)


    return (
        <li>
            <img src={friend.image} alt="" />
            <h3>{friend.name}</h3>
            {friend.balance < 0 && (
                <p className="red">
                    Kamu Berhutang Rp. {Math.abs(friend.balance)} ke {friend.name}
                </p>
            )}
            {friend.balance > 0 &&(
                <p className="green">
                    {friend.name} Berhutang ke Kamu Rp. {Math.abs(friend.balance)}
                </p>
            )}
            {friend.balance === 0 &&(
                <p>
                    Kamu dan {friend.name} tidak memiliki hutang
                </p>
            )}
            <button className="button" onClick={() => handleSelectedFriend(friend)}>{selectFriend?.id === friend.id ? 'Tutup' : 'Pilih'}</button>
        </li>
    )
}

export default Friend