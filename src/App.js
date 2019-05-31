import React, { Component, Fragment } from 'react';
import './App.css';
// Components
import SearchBar from './components/SearchBar/SearchBar';
import NavBar from './components/NavBar/NavBar';
import MovieList from './components/MovieList/MovieList';
// import MovieListItem from './components/MovieListItem/MovieListItem';
import MovieDetails from './components/MovieDetails/MovieDetails';

const API_KEY = '6fa4610f';
const API_URL = 'http://www.omdbapi.com/';
//const CORS_TRICK = 'https://cors-anywhere.herokuapp.com/'
const SEARCH = 's';
const TITLE = 't';
const MOVIE_ID = 'i';
const TYPE_MOVIE = 'type=movie';

const Background = props => {
	return <div className='background'>{props.children}</div>;
};

class App extends Component {
	constructor(props) {
		super(props);
		this.state = {
			searchTerm: '',
			searchResults: null,
			selectedMovie: '',
			movieDetails: '',
			isLoading: false,
			error: null
		};
	}

	getSearchResults = async (method, searchTerm) => {
		this.setState({ isLoading: true, searchTerm: searchTerm });
		try {
			let response = await fetch(
				`${API_URL}?apikey=${API_KEY}&${method}=${searchTerm}&${TYPE_MOVIE}&page=1`
			);
			let data = await response.json();
			this.setState({ searchResults: data.Search, isLoading: false });
		} catch (error) {
			this.setState({
				isLoading: false,
				error: error
			});
			console.log('Error!', error);
		}
	};

	// onMovieSelect={selectedMovie => {
	//	this.setState({ selectedMovie });
	//	console.log('PELICULA SELECCIONADA', this.state.selectedMovie);
	//}}

	render() {
		const { isLoading, searchTerm, searchResults, error, selectedMovie, movieDetails } = this.state;
		return (
			<Background>
				<NavBar />
				<main>
					<section id='welcome'>
						<h2>Busca tus películas favoritas!</h2>
					</section>
					<section id='search'>
						<SearchBar onSearchTermChange={term => this.getSearchResults(SEARCH, term)} />
					</section>
					<Fragment>
						<section id='displayResults'>
							<MovieList
								movieList={searchResults}
								isLoading={isLoading}
								error={error}
								searchTerm={searchTerm}
							/>
						</section>
					</Fragment>

					<Fragment>
						{searchResults !== null && selectedMovie !== '' ? (
							<MovieDetails
								movieToDisplay={'tt3896198'}
								movieDetails={movieDetails}
								onSelectedMovieClick={movieId => this.getSearchResults(MOVIE_ID, movieId)}
							/>
						) : null}
					</Fragment>
				</main>
			</Background>
		);
	}
}

export default App;
