import '../index.css'
import {useState} from 'react'

function FormSplitBill({selectedFriend, onAddBalance}){
    
    const [totalTagihan, setTotalTagihan] = useState(0)
    const [tagihanSaya, setTagihanSaya] = useState(0)
    const [tagihanFriend, setTagihanFriend] = useState(0)
    const [pembayar, setPembayar] = useState('kamu')
    function tagihanTotal(e){
        const value = Number(e.target.value)
        setTotalTagihan(value)

        if(value > tagihanSaya){
            setTagihanFriend(value)
        }else{
            setTagihanFriend(0)
        }
    }

    function handleTagihanSaya(e){
        const value = Number(e.target.value)
        setTagihanSaya(value)

        if(value > 0){
            setTagihanFriend(totalTagihan - value)
        }else{
            setTagihanFriend(0)
        }
    }
    
    function handlePenerima(e){
        const value = e.target.value
        setPembayar(value)
    }


    function handleSubmit(e){
        e.preventDefault();

        if(!totalTagihan || !tagihanSaya) return;

        onAddBalance(pembayar === 'kamu' ? tagihanFriend : -tagihanSaya)
    }

    return(
        <form action="" className="form-split-bill" onSubmit={handleSubmit}>

            <h2>Patungan Bareng Si {selectedFriend.name}</h2>

            <label htmlFor="">Total Tagihan</label>
            <input type="text" onChange={tagihanTotal} value={totalTagihan}/>

            <label htmlFor="">Tagihan Kamu</label>
            <input type="text" value={tagihanSaya} onChange={handleTagihanSaya}/>

            <label htmlFor="">Tagihan Si {selectedFriend.name}</label>
            <input type="text" value={tagihanFriend}/>

            <label htmlFor="">Ditalangin sama Siapa</label>
            <select name="" id="" onChange={handlePenerima}>
                <option value="kamu">Kamu</option>
                <option value={selectedFriend.name}>Si {selectedFriend.name}</option>
            </select>

            <button className="button" type='submit'>Tambah</button>
        </form>
    )
}

export default FormSplitBill