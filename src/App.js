import React, { Component, Fragment } from 'react';
import './App.css';
// Components
import SearchBar from './components/SearchBar/SearchBar';
import MovieList from './components/MovieList/MovieList';
// import MovieListItem from './components/MovieListItem/MovieListItem';
import MovieDetails from './components/MovieDetails/MovieDetails';

// NavBar
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import NavDropdown from 'react-bootstrap/NavDropdown';

const API_KEY = '6fa4610f';
const API_URL = `http://www.omdbapi.com/?apikey=${API_KEY}`;
const SEARCH = 's';
const TITLE = 't';
const MOVIE_ID = 'i';
const TYPE_MOVIE = 'type=movie';

const Background = props => {
	return <div className='background'>{props.children}</div>;
};

const NavBar = () => {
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
};

/*const MovieList = props => {
	return (
		<div>
			<CardDeck className='movieList'>{props.children}</CardDeck>
		</div>
	);
};*/

class App extends Component {
	constructor(props) {
		super(props);
		this.state = {
			searchResults: [],
			selectedMovie: '',
			error: null
		};
	}

	getSearchResults = async (url, method, searchTerm) => {
		this.setState({ isLoading: true });
		try {
			let response = await fetch(`${url}&${method}=${searchTerm}&${TYPE_MOVIE}&page=1`);
			let data = await response.json();
			this.setState({ searchResults: data.Search, isLoading: false });
			console.log('estado App:', this.state);
		} catch (error) {
			this.setState({
				isLoading: false,
				error: error
			});
			console.log('Error!', error);
		}
	};

	// onMovieSelect={selectedMovie => {this.setState({ selectedMovie });}}

	render() {
		const { isLoading, searchResults, error, selectedMovie } = this.state;
		return (
			<Background>
				<NavBar />
				<main>
					<section id='search'>
						<SearchBar
							onSearchTermChange={term => this.getSearchResults(API_URL, SEARCH, term)}
						/>
					</section>
					<section id='displayResults'>
						<Fragment>
							{error ? (
								<div className='errorMsg'>
									<p>
										Ha ocurrido un error, por favor <br />
										inténtelo más tarde.
									</p>
								</div>
							) : null}

							{!isLoading ? (
								<MovieList movieList={searchResults}>
									{/*<MovieListItem movieList={searchResults} />*/}
								</MovieList>
							) : (
								<div className='loading'>
									<p>Cargando resultados...</p>
								</div>
							)}
						</Fragment>
						{/*<MovieDetails />*/}
					</section>
				</main>
			</Background>
		);
	}
}

export default App;
