import { Col, Container, Row } from 'react-bootstrap'
import './App.css'
import CardList from './components/cardListComponent'
import cardData from './components/dataComponent'
import { useState } from 'react'
import CardDetails from './components/cardDetailsComponent'

function App() {

  const [selectedCard, setSelectedCard] = useState(null)
  return (

    <Container fluid>
      <Row>
        <Col
          xs={12}
          lg={3}
          md={4} style={{ backgroundColor: "black", height: "100vh" }}>
          <CardList cards={cardData} onSelect={setSelectedCard} />
        </Col>
        <Col xs={12} md={8} lg={9} style={{ height: "100vh", backgroundColor: "black" }} >
          <CardDetails card={selectedCard} />
        </Col>
      </Row>
    </Container>
  )
}

export default App
