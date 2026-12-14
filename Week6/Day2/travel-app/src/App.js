import React from "react";
import { createStore } from "redux";
import { Provider, connect } from "react-redux";

//DATA
const COUNTRIES = [
  {
      country: "Italy",
      id: 0,
      visited: "Yes",
      year: "2012"
  },
  {
      country: "Japan",
      id: 1,
      visited: "No",
      year: "2023"
  },
  {
      country: "Chile",
      id: 2,
      visited: "No",
      year: "2025"
  }
];

class Main extends React.Component {
  render(){
    return (
      <div className="p-3">
        <h1 className="text-danger">My Travel Plans</h1>
        <hr />
        <AddCountry addCountry={this.props.addCountry} />
        <hr />
        <div className="mx-2">
          <th className="w-25 text-center">Country</th>
          <th className="w-25 text-center">Visited</th>
          <th className="w-25 text-center">Year</th>
          <CountriesList countries={this.props.countries} />
        </div>
      </div>
    );
  }
}

const CountriesList = (props) => {
  return (
    <ul className="list-group">
      {props.countries.map((country) => (
        <li key={country.id} className="list-group-item">
          <Country country={country} />
        </li>
     ))}
    </ul>
  );
}

class AddCountry extends React.Component {
  constructor (props) {
    super (props) ;

    this.inputCountry = this.inputCountry;
    this.inputVisited = this.inputVisited;
    this.inputYear = this.inputYear;

    this.setTextInputRef = (inputElement) => {
      console.log(inputElement.id);
      switch (inputElement.id) {
        case "country":
          this.inputCountry = inputElement;
          break;
        case "visited":
          this.inputVisited = inputElement;
          break;
        case "year":
          this.inputYear = inputElement;
          break;
      }
    }
  }
  handleSubmit = (e) => {
    e.preventDefault();
    this.props. addCountry (
      this.inputCountry. value,
      this.inputVisited. value,
      this.inputYear. value
    );
    e.target.reset ();
  }
  render() {
    return (
      <form onSubmit={this.handleSubmit} className="mx-3">
        <label for="country">Country </label>
        <input
          id="country"
          type="text"
          ref={this.setTextInputRef}
          className="d-block mb-2"
        />
        <label for="visited"> Visited? </label>
        <input
          id="visted"
          type="text"
          ref={this.setTextInputRef}
          className="d-block mb-2"
        />
        <label for="year"> Year Visited/To Visit </label>
        <input
          id="year"
          type="text"
          ref={this.setTextInputRef}
          className="d-block mb-3"
        />
        <button type="submit"> Add Country</button>
      </form>
    )
  }
}


export default App;
