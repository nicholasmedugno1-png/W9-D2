import { Component } from "react";
import fantasy from "../data/fantasy.json";
import MyCardBook from "./MyCard";
import MyButtonGrup from "./ButtonGrup";
class SectionBook extends Component {
    state = { priceOrder: 'default' };

    toggleState = (priceOrder) => {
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
                <MyButtonGrup
                    priceOrder={priceOrder}
                    toggleState={this.toggleState}
                />
                <MyCardBook array={sortedBooks} />
            </div >
        );
    }
}



export default SectionBook;
