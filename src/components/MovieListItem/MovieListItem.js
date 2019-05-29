import React, { Component } from 'react';
import './MovieListItem.css';

// Card
import Card from 'react-bootstrap/Card';
import Image from 'react-bootstrap/Image';

class MovieListItem extends Component {
	constructor(props) {
		super(props);
		this.state = {
			//isLoading: true,
			movieList: props.movieList
		};
	}

	render() {
		const { movieList } = this.state;

		return movieList.map(movie => {
			const { Poster, Title, Year, imdbID } = movie;
			return (
				<Card className='card' key={imdbID} onClick={this.handleClick()}>
					<Card.Body className='cardBody'>
						<div>
							<Card.Title>{Title}</Card.Title>
							<Card.Subtitle className='mb-2 text-muted'>{Year}</Card.Subtitle>
						</div>
						<div className='cardImg'>
							<Image src={Poster} thumbnail />
						</div>
					</Card.Body>
				</Card>
			);
		});
	}

	handleClick() {
		console.log('Buscando más detalles...', this.state.searchTerm);
		this.props.onSearchTermChange(this.state.searchTerm);
	}
}

export default MovieListItem;
