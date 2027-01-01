import Header from './components/Header/header.jsx'
import Footer from './components/Footer/Footer.jsx'
import CoreComponent from './components/core-components.jsx'
import './App.css'
import { CORE_CONCEPT } from './components/data.js'
import TabButton from './components/tab-button-props.jsx'
import { useState } from 'react'
import { TAB_CONTENT } from './components/data.js'

function App() {
  const [data,setData] = useState("");
  const reactDescription = ["Fundamental","Core","Crucial"]
  function genRandomInt(max){
    return Math.floor(Math.random() * max);
  }
  function handleSelect(selectedButton){
    setData(selectedButton);
  }
  return (
    <>
      <Header />
      <section id="center">
        <div>
          <h4>Get started</h4>
          {/* <p> {reactDescription[genRandomInt(2)]} React concepts you will need for almost any app you are going to build !</p> */}
          <p> {reactDescription.join(' ')} React concepts you will need for almost any app you are going to build !</p>
          <ul>
            <CoreComponent title="first name is shubham" description="Use to pass data into a component"/>
            <CoreComponent title="last name is nigam" description="Use to pass data into a component"/>
            {
              CORE_CONCEPT.map((concept)=>{
                  return <CoreComponent 
                    title = {concept.name}
                    publisher = {concept.publisher}
                    address = {concept.address}
                  />

                })
            }
          </ul>
          
        </div>
      </section>
      <section id="examples"> 
            <h2>Children Props Examples</h2>
            <menu>
              {/* between component closing and opening tag whatever comes will be considered as children prop */}
              {/* here basically we are passing two props one is Children like Components, JSX etc and another is whole function */}
              <TabButton onSelect={()=>handleSelect('Components')}>Components</TabButton>
              <TabButton onSelect={()=>handleSelect('JSX')}>JSX</TabButton> 
              <TabButton onSelect={()=>handleSelect('Props')}>Props</TabButton>
              <TabButton onSelect={()=>handleSelect('State')}>State</TabButton>
            </menu>

            {/* Dynamic Content to be come here */}
            {!data && <p>Please select button</p>}
            {data && (
              <div id="tab-content">
                <h3>{TAB_CONTENT[data].title}</h3>
                <p>{TAB_CONTENT[data].description}</p>
                <pre>
                  <code>{TAB_CONTENT[data].code}</code>
                </pre>
              </div>
            )}
      </section>
      <Footer/>
    </>
  )
}

export default App
