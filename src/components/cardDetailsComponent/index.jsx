import React from 'react'
import { Card } from 'react-bootstrap'
import 'bootstrap/dist/css/bootstrap.min.css';

function CardDetails({ card }) {
    if (!card) {
        return (
            <div className="d-flex align-items-center justify-content-center h-100 text-white">
                Select a card to view details.
            </div>
        )
    }
    return (
        <div style={{maxHeight:"100vh",padding:"10px"}}>
            <Card>
                <Card.Img variant='top' src={card.bigImg} style={{height:"500px"}}/>
                <Card.Body>
                    <Card.Title className='fs-3'>{card.name}</Card.Title>
                    <Card.Text className='fs-4' style={{overflowY:"auto",height:"140px"}}>{card.description}</Card.Text>
                </Card.Body>
            </Card>

        </div>
    )
}

export default CardDetails
