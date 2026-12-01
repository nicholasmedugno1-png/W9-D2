import { Component } from "react";
import { Card, Col, Row, Button, ButtonGroup } from "react-bootstrap";
import fantasy from "../data/fantasy.json";

const euro = new Intl.NumberFormat("it-IT", {
    style: "currency",
    currency: "EUR",
});

class MyCard extends Component {
    state = { priceOrder: 'default' };

    toogleState = (priceOrder) => {
        this.setState({ priceOrder })
    }


     sortByTitleAsc = (books) =>
  [...books].sort((a, b) =>
    a.title.localeCompare(b.title, "it", { sensitivity: "base" })
  );

 sortByPriceAsc = (books) =>
  [...books].sort((a, b) => Number(a.price) - Number(b.price));

 sortByPriceDesc = (books) =>
  [...books].sort((a, b) => Number(b.price) - Number(a.price));

    render() {
        const { priceOrder } = this.state;

const sortedBooks =
  priceOrder === "asc"
    ? this.sortByPriceAsc(fantasy)
    : priceOrder === "desc"
      ? this.sortByPriceDesc(fantasy)
      : this.sortByTitleAsc(fantasy);

return (
  <div>
    <ButtonGroup aria-label="Ordina per prezzo" className="my-4">
      <Button
        variant={priceOrder === "default" ? "dark" : "outline-dark"}
        onClick={() => this.toogleState("default")}
      >
        Tutto
      </Button>
      <Button
        variant={priceOrder === "asc" ? "dark" : "outline-dark"}
        onClick={() => this.toogleState("asc")}
      >
        Prezzo ↑
      </Button>
      <Button
        variant={priceOrder === "desc" ? "dark" : "outline-dark"}
        onClick={() => this.toogleState("desc")}
      >
        Prezzo ↓
      </Button>
    </ButtonGroup>

                <Row xs={1} md={2} lg={3} xl={4} className="g-4">
                    {sortedBooks.map((book) => (
                        <Col key={book.asin}>
                            <Card className="h-100">
                                <Card.Img
                                className="h-75"
                                    variant="top"
                                    src={book.img}
                                    alt={book.title}
                                />
                                <Card.Body className="d-flex flex-column justify-content-between">
                                    <div>
                                        <Card.Title>{book.title}</Card.Title>
                                        <Card.Text>
                                            {euro.format(book.price)}
                                        </Card.Text>
                                    </div>

                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </div >
        );
    }
}

export default MyCard;
