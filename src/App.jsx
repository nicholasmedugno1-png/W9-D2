
import MyHeader from './components/componentsFixed/Header'
import MyHero from './components/Hero'
import SectionBook from './components/SectionBook'
import './App.css'
import { Container } from 'react-bootstrap'
import Footer from './components/componentsFixed/Footer'

function App() {
  

  return (
    <>
      <MyHeader />
      <MyHero />
      <Container as='main'> 
        <SectionBook />
      </Container>
      <Footer/>
    </>
  )
}

export default App
