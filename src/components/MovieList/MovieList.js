import React from 'react';
import './MovieList.css';
import CardDeck from 'react-bootstrap/CardDeck';

import MovieListItem from './../MovieListItem/MovieListItem';

const MovieList = props => {
	const movieItems = props.searchResults.map(movie => {
		const { imdbID } = movie;
		return <MovieListItem onMovieSelect={props.onMovieSelect} key={imdbID} movie={movie} />;
	});
	return (
		<div>
			<CardDeck className='movieList'>{movieItems}</CardDeck>
		</div>
	);
};

export default MovieList;
