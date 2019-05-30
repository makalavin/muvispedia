import React, { Fragment } from 'react';
import './MovieList.css';
import CardDeck from 'react-bootstrap/CardDeck';
import Card from 'react-bootstrap/Card';
// Components
import MovieListItem from './../MovieListItem/MovieListItem';

const MovieList = props => {
	const {
		isLoading,
		searchTerm,
		error,
		searchResults,
		onMovieSelect
	} = props;
	return (
		<div>
			<CardDeck className='movieList'>
				<Fragment>
					{error ? (
						<div className='errorMsg'>
							<p>
								Ha ocurrido un error, por favor <br />
								inténtelo más tarde.
							</p>
						</div>
					) : (
						props.movieList.map(movie => {
							const { imdbID } = movie;
							return (
								<MovieListItem
									onMovieSelect={onMovieSelect}
									key={imdbID}
									movie={movie}
									isLoading={isLoading}
								/>
							);
						})
					)}
				</Fragment>
			</CardDeck>
		</div>
	);
};

export default MovieList;
