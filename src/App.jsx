
import MyHeader from './components/componentsFixed/Header'
import MyHero from './components/componentsFixed/Hero'
import MyCard from './components/Card'
import './App.css'
import { Container } from 'react-bootstrap'
import Footer from './components/componentsFixed/Footer'

function App() {
  

  return (
    <>
      <MyHeader />
      <MyHero />
      <Container as='main'> 
        <MyCard />
      </Container>
      <Footer/>
    </>
  )
}

export default App
