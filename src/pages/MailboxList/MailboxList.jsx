import { useState, useEffect } from "react"
import axios from 'axios'
import {Link} from 'react-router'

function MailboxList() {
    const [mailboxes, setMailboxes] = useState([])
    async function getAllMailboxes(){
        const allMailboxes = await axios.get('https://mailbox-lab.onrender.com/mailboxes')
        setMailboxes(allMailboxes.data)
    }

    useEffect(()=>{
        getAllMailboxes()
    },[])
  return (
    <div>
        <h1>All Mailboxes</h1>

        {mailboxes.map((oneMailbox, index)=>
        <div key={oneMailbox._id}>
            <Link to={'/mailboxes/' + oneMailbox._id}>Mailbox {index + 1} </Link>
        </div>
        )}
    </div>
  )
}

export default MailboxList