import Friend from './friend'
import '../index.css'

function FriendList({friends}) {
    console.log(friends)

    return (
        <ul>
            <h1>Friend List</h1>
            {friends.map((friend) => (
                <Friend {...friend}/>
            ))}
        </ul>
    )
}

export default FriendList