import { Card, Col, Row } from "react-bootstrap";

const euro = new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
});



function MyCardBook({array}) {
    return (
        <Row xs={1} md={2} lg={3} xl={4} className="g-4">
                    {array.map((item) => (
                        <Col key={item.asin}>
                            <Card className="h-100">
                                <Card.Img
                                    className="h-75"
                                    variant="top"
                                    src={item.img}
                                    alt={item.title}
                                />
                                <Card.Body className="d-flex flex-column justify-content-between">
                                    <div>
                                        <Card.Title>{item.title}</Card.Title>
                                        <Card.Text>
                                            {euro.format(item.price)}
                                        </Card.Text>
                                    </div>

                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
    )

}

export default MyCardBook