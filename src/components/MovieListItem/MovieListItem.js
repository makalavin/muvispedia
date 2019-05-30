import React, { Component, Fragment } from 'react';
import './MovieListItem.css';

// Card
import Card from 'react-bootstrap/Card';
import Image from 'react-bootstrap/Image';

class MovieListItem extends Component {
	constructor(props) {
		super(props);
		this.state = {
			isLoading: props.isLoading,
			//movieList: props.movieList
			movie: props.movie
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
					<Card className='card' key={imdbID}>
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

	handleClick() {}
}

export default MovieListItem;
