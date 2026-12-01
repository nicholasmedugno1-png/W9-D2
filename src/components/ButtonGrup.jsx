import {  Button, ButtonGroup } from "react-bootstrap";


function MyButtonGrup({priceOrder, toggleState}) {
    return(
        <ButtonGroup aria-label="Ordina per prezzo" className="my-4">
                    <Button
                        variant={priceOrder === "default" ? "dark" : "outline-dark"}
                        onClick={() => toggleState("default")}
                    >
                        Titolo
                    </Button>
                    <Button
                        variant={priceOrder === "asc" ? "dark" : "outline-dark"}
                        onClick={() => toggleState("asc")}
                    >
                        Prezzo ↑
                    </Button>
                    <Button
                        variant={priceOrder === "desc" ? "dark" : "outline-dark"}
                        onClick={() => toggleState("desc")}
                    >
                        Prezzo ↓
                    </Button>
                </ButtonGroup>
    )
}

export default MyButtonGrup