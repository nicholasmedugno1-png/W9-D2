import { Component } from "react";
import fantasy from "../data/fantasy.json";
import MyCardBook from "./MyCard";
import MyButtonGrup from "./ButtonGrup";
import MySearch from "./MySearch";


class SectionBook extends Component {
    state = {
        priceOrder: "default",
        selectValue: "",
        searchValue: ""
    };

    toggleState = (priceOrder) => {
        this.setState({ priceOrder })
    }

    setSelectValue = (selectValue) => {
        this.setState({ selectValue });
    };

    setSearchValue = (searchValue) => {
        this.setState({ searchValue });
    };

    filterBooks = (books, selectValue, searchValue) => {
        const query = searchValue.trim().toLowerCase();
        const maxPrice = selectValue ? Number(selectValue) : null;

        return books.filter((book) => {
            const matchesTitle =
                !query || book.title.toLowerCase().includes(query);
            const matchesPrice =
                maxPrice === null || Number(book.price) <= maxPrice;

            return matchesTitle && matchesPrice;
        });
    };

    sortByTitleAsc = (books) =>
        [...books].sort((a, b) =>
            a.title.localeCompare(b.title, "it", { sensitivity: "base" })
        );

    sortByPriceAsc = (books) =>
        [...books].sort((a, b) => Number(a.price) - Number(b.price));

    sortByPriceDesc = (books) =>
        [...books].sort((a, b) => Number(b.price) - Number(a.price));

    render() {
        const { priceOrder, selectValue, searchValue } = this.state;

        const MyArrayFilter = this.filterBooks(fantasy, selectValue, searchValue);

        const sortedBooks =
            priceOrder === "asc"
                ? this.sortByPriceAsc(MyArrayFilter)
                : priceOrder === "desc"
                    ? this.sortByPriceDesc(MyArrayFilter)
                    : this.sortByTitleAsc(MyArrayFilter);

        const numBooks = MyArrayFilter.length
        return (
            <section>

                <MySearch
                    selectValue={selectValue}
                    getFilter={this.setSelectValue}
                    searchValue={searchValue}
                    getSearch={this.setSearchValue}
                />
                <MyButtonGrup
                    priceOrder={priceOrder}
                    toggleState={this.toggleState}
                />
                <p>{numBooks} libri trovati</p>
                <MyCardBook array={sortedBooks} />
            </section >
        );
    }
}



export default SectionBook;
