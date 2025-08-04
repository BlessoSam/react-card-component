import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { Card } from 'react-bootstrap'

function CardList({ cards, onSelect }) {
    return (
        <div style={{height:'100vh' ,overflowY:"auto", padding:"10px"}}>
            {cards.map((card) => (
                <Card key={card.id} className='mb-3' style={{ cursor: "pointer" }} onClick={() => { onSelect(card) }}>
                    <Card.Img variant='top' src={card.img} />
                    <Card.Body>
                        <Card.Title >{card.name}</Card.Title>
                    </Card.Body>

                </Card>
            ))}

        </div>
    )
}

export default CardList
 