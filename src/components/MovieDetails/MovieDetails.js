import React from 'react';
import './MovieDetails.css';

class MovieDetails extends React.Component {
	constructor(props) {
		super(props);
		this.state = {
			details: props.details
		};
	}

	render() {
		const { details } = this.state;
		return details;
		/*return details.map(item => {
			console.log(item);
			//const { Title, Year, Genre, Director, Actors, Plot, Poster, Ratings, imdbID } = item;
			return (
				Title, Year, Genre, Director, Actors, Plot, Poster, Ratings, imdbID
			);
		});*/
	}
}

export default MovieDetails;