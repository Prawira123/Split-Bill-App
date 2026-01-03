import '../index.css'
import {useState} from 'react'

function FormAddFriends({onAddFriends}){

    const [name, setName] = useState('')
    const [image, setImage] = useState("https://i.pravatar.cc/48")

    function handleSubmit(e){
        e.preventDefault()

        if(!name || !image) return;

        const id = crypto.randomUUID()
        const newFriend = {
            name, 
            id, 
            image: `${image}?=${id}`,
            balance: 0
        }

        onAddFriends(newFriend)
        setName('')
        setImage("https://i.pravatar.cc/48")
    }
    return(
        <form action="" className="form-add-friend" onSubmit={handleSubmit}>
            <label htmlFor="">Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)}/>

            <label htmlFor="">Gambar</label>
            <input type="text" value={image} onChange={(e) => setImage(e.target.value)}/>

            <button type="submit" className="button">Tambah</button>
        </form>
    )
}

export default FormAddFriends