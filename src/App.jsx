import './App.css'
import {Routes, Route} from 'react-router'
import Homepage from './pages/HomePage/HomePage'
import Navbar from './components/NavBar'
import MailboxDetails from './pages/MailboxDetails/MailboxDetails'
import MailboxForm from './pages/MailboxForm/MailboxForm'
import MailboxList from './pages/MailboxList/MailboxList'

function App() {

  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/mailboxes" element={<MailboxList />} />
        <Route path="/mailboxes/:id" element={<MailboxDetails />} />
        <Route path="/new-mailbox" element={<MailboxForm />} />
      </Routes>
    </div>
  )
}

export default App
