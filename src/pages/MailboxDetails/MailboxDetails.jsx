import { useParams } from 'react-router'
import { useEffect, useState } from 'react'
import axios from 'axios'

function MailboxDetails() {
  const [mailbox, setMailbox] = useState(null)
  const { id } = useParams()

  async function getMailboxDetails(){
        const oneMailbox = await axios.get('https://mailbox-lab.onrender.com/mailboxes/' + id)
        setMailbox(oneMailbox.data)
  }

  useEffect(()=>{
        getMailboxDetails()
  },[])

  return (
    <div>
      {mailbox ? (<>
      <h2>Mailbox Details</h2>
      <p>Boxholder: {mailbox.owner}</p>
      <p>Box Size: {mailbox.size}</p></>
      ) : <p>Loading...</p>}
      
    </div>
  )
}

export default MailboxDetails