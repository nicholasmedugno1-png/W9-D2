
import MyHeader from './components/componentsFixed/Header'
import MyHero from './components/componentsFixed/Hero'
import MyCard from './components/Card'
import './App.css'
import { Container } from 'react-bootstrap'

function App() {
  

  return (
    <>
      <MyHeader />
      <MyHero />
      <Container> 
        <MyCard />
      </Container>
    </>
  )
}

export default App
