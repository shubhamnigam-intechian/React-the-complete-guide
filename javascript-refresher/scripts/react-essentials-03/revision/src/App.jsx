import './App.css'
import Header from './components/header.jsx'
import Footer from './components/footer.jsx'
import Menu from './components/menu.jsx'
import { TAB_DATA } from './components/data.js'
import './components/menu.css'
import { useState } from 'react'

function App() {
  const [data, setData] = useState("");
  function handleSelect(selectedButton) {
    setData(selectedButton);
  }
  return (
    <>
      <h1>Revision of props, state</h1>
      <Header />
      <menu className='tabs'>
        <Menu onSelect={() => handleSelect('Home')}>Home</Menu>
        <Menu onSelect={() => handleSelect('About')}>About</Menu>
        <Menu onSelect={() => handleSelect('Contact')}>Contact</Menu>
      </menu>
      <p>
        {
          !data ? <b>Please select a tab</b> : 'Welcome to ' + data + ' page'
        }
      </p>
      {data &&
        (
          <div>
            <h3>Id : {TAB_DATA[data].id}</h3>
            <h3>Description : {TAB_DATA[data].desc}</h3>
            <h3>Managed By : {TAB_DATA[data].manageBy}</h3>
          </div>
        )
      }
      <Footer />
    </>
  )
}

export default App
