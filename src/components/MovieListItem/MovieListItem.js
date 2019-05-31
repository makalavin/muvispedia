import React, { Component, Fragment } from 'react';
import './MovieListItem.css';

// Card
import Card from 'react-bootstrap/Card';
import Image from 'react-bootstrap/Image';

class MovieListItem extends Component {
	constructor(props) {
		super(props);
		this.handleClick = this.handleClick.bind(this);
		this.state = {
			isLoading: props.isLoading,
			movie: props.movie,
			movieId: ''
		};
	}

	render() {
		const { isLoading } = this.state;
		const { Poster, Title, Year, imdbID } = this.state.movie;
		return (
			<Fragment>
				{isLoading ? (
					<div className='loading'>
						<p>Cargando resultados...</p>
					</div>
				) : (
					<Card className='card' key={imdbID} onClick={event => this.handleMovieSelection((event.target.value))}>
						<Card.Body className='cardBody'>
							<div>
								<Card.Title>{Title}</Card.Title>
								<Card.Subtitle className='mb-2 text-muted'>
									{Year}
								</Card.Subtitle>
							</div>
							<div className='cardImg'>
								<Image src={Poster} thumbnail />
							</div>
						</Card.Body>
					</Card>
				)}
			</Fragment>
		);
	}

	handleMovieSelection(key) {
		this.setState({
			movieId: key
		});
		this.handleClick();
	}

	handleClick() {
		console.log('Buscando...', this.state.movieId);
		this.props.onSelectedMovieClick(this.state.movieId);
	}
}

export default MovieListItem;
