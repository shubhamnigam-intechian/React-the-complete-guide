import Header from './components/Header/header.jsx'
import Footer from './components/Footer/Footer.jsx'
import CoreComponent from './components/core-components.jsx'
import './App.css'
import { CORE_CONCEPT } from './components/data.js'

function App() {
  const reactDescription = ["Fundamental","Core","Crucial"]
  function genRandomInt(max){
    return Math.floor(Math.random() * max);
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
      <Footer/>
    </>
  )
}

export default App
