import { Component } from "react";
import { Container, Row, Col, Form } from "react-bootstrap";

class MySearch extends Component {
    selectChange = (event) => {
        this.props.getFilter(event.target.value);
    };

    searchChange = (event) => {
        this.props.getSearch(event.target.value);
    };

    render() {
        const { selectValue, searchValue } = this.props;

        return (
            <Container className="mt-4">
                <Row>
                    <Col sm={12} md={9}>
                        <Form.Group controlId="searchInput" className="mb-2">
                            <Form.Label>Cerca un libro:</Form.Label>
                            <Form.Control
                                type="text"
                                placeholder="Titolo..."
                                value={searchValue}
                                onChange={this.searchChange}
                            />
                        </Form.Group>
                    </Col>
                    <Col sm={12} md={3}>
                        <Form.Group controlId="priceFilter">
                            <Form.Label>Prezzo massimo:</Form.Label>
                            <Form.Select
                                value={selectValue}
                                onChange={this.selectChange}
                            >
                                <option value="">Tutti</option>
                                {[10, 15, 20, 50].map((price) => (
                                    <option key={price} value={`${price}`}>
                                        Fino a {price}€
                                    </option>
                                ))}
                            </Form.Select>
                        </Form.Group>
                    </Col>
                </Row>
            </Container>
        );
    }
}

export default MySearch;