import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from "react-router"

function MailboxForm() {
  const [formData, setFormData] = useState({
    owner: '',
    size: ''
  })
  const navigate = useNavigate()

  async function handleSubmit(event) {
    event.preventDefault()
    const created = await axios.post('https://mailbox-lab.onrender.com/mailboxes', formData)
    navigate('/mailboxes')
  }

  function handleChange(event) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  return (
    <div>
      <h2>Create New Mailbox</h2>

      <form onSubmit={handleSubmit}>

        <label htmlFor="owner">Enter a Boxholder:</label>
        <input value={formData.owner} onChange={handleChange} name='owner' type="text" />

        <label htmlFor="size">Select a Box Size:</label>
        <select name="size" value={formData.size} onChange={handleChange}>
          <option value="small">Small</option>
          <option value="medium">Medium</option>
          <option value="big">Big</option>
        </select>

        <button type="submit">Add Mailbox</button>
      </form>
    </div>
  )
}

export default MailboxForm