import React, { Component } from 'react';
import List from './List';
import { DropdownButton, MenuItem } from 'react-bootstrap';

class FilteredList extends Component {
    constructor(props) {
        super(props);
        this.state = {
            search: "",
            type: "All"  // Add this line
};
    }

    onSearch = (e) => {
        this.setState({search: e.target.value.toLowerCase()});
    }
    onFilter = (eventKey) => {
    this.setState({type: eventKey});
    }
    filterItem = (item) => {
    const matchesSearch = item.name
        .toLowerCase()
        .includes(this.state.search);
    const matchesType = this.state.type === "All" 
        || item.type === this.state.type;
    return matchesSearch && matchesType;
    }

    render() {
        const filteredItems = this.props.items.filter(this.filterItem);
        return (    
            <div>
                <input
                    type="text"
                    placeholder="Search..."
                    onChange={this.onSearch}
                />
                <DropdownButton id="produce-type" title="Filter" onSelect={this.onFilter}>
                    <MenuItem eventKey="All">All</MenuItem>
                    <MenuItem eventKey="Fruit">Fruit</MenuItem>
                    <MenuItem eventKey="Vegetable">Vegetables</MenuItem>
                </DropdownButton>
                <List items={filteredItems} />  
            </div>
        );
    }
}
export default FilteredList;

