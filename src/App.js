import React, { Component } from 'react';
import './App.css';

import SearchBar from './components/SearchBar';
// Temp
import './data.json';

// NavBar
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import NavDropdown from 'react-bootstrap/NavDropdown';

const API_KEY = '6fa4610f';
const API_URL = `http://www.omdbapi.com/?apikey=${API_KEY}&`;
const SEARCH = 's';
const TITLE = 't';
const MOVIE_ID = 'i';
const TYPE_MOVIE = 'type=movie';

function Background(props) {
	return <div className='background'>{props.children}</div>;
}

function NavBar() {
	return (
		<Navbar variant='dark' bg='dark' expand='lg' fixed='top' className='navbar'>
			<Navbar.Brand href='#home'>muvispedia</Navbar.Brand>
			<Navbar.Toggle aria-controls='basic-navbar-nav' />
			<Navbar.Collapse id='basic-navbar-nav'>
				<Nav className='mr-auto'>
					<Nav.Link href='#home'>Home</Nav.Link>
					<Nav.Link href='#link'>Link</Nav.Link>
					<NavDropdown title='Dropdown' id='basic-nav-dropdown'>
						<NavDropdown.Item href='#action/3.1'>Action</NavDropdown.Item>
						<NavDropdown.Item href='#action/3.2'>Another action</NavDropdown.Item>
						<NavDropdown.Item href='#action/3.3'>Something</NavDropdown.Item>
						<NavDropdown.Divider />
						<NavDropdown.Item href='#action/3.4'>Separated link</NavDropdown.Item>
					</NavDropdown>
				</Nav>
				{/*<Form inline>
					<FormControl type='text' placeholder='Título' className='mr-sm-2' />
					<Button variant='outline-success'>Buscar</Button>
				</Form>*/}
			</Navbar.Collapse>
		</Navbar>
	);
}

class App extends Component {
	constructor(props) {
		super(props);
		//this.handleInputChange = this.handleInputChange.bind(this);
		//this.handleClick = this.handleClick.bind(this);
		this.state = { searchResults: [], isLoading: true };
      
      // this.getSearchResults(API_URL, SEARCH, 'guardian');
   }
   
   getSearchResults = async (url, method, searchTerm) => {
      try {
         let response = await fetch(`${url}&${method}=${searchTerm}&${TYPE_MOVIE}&page=1`);
         let data = await response.json();
         this.setState({ searchResults: data, isLoading: false });
         console.log('estado nuevo', data);
      } catch (error) {
         this.setState({
            isLoading: false,
            error
         });
         console.log('Error!', error);
      }
   };

	render() {
		return (
			<Background>
				<NavBar />
				<main>
					<SearchBar onSearchTermChange={term => this.getSearchResults(API_URL, SEARCH, term)} />
				</main>
			</Background>
		);
	}
}

export default App;
