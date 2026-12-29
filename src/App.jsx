import './App.scss';
import { MoviesList } from './components/MoviesList';
import moviesFromServer from './api/movies.json';
import { useState } from 'react';

function prepareMovies(movies, { query }) {
  let preparedMovies = movies;
  const normalizedQuery = query.trim().toLowerCase();

  if (normalizedQuery) {
    preparedMovies = preparedMovies.filter(
      movie => movie.title.toLowerCase().includes(normalizedQuery)||movie.description.toLowerCase().includes(normalizedQuery),
    );
  }

  // ...

  return preparedMovies;
}

export const App = () => {
  const [query, setQuery] = useState('');
  let visibleMovies = prepareMovies(moviesFromServer,{query})



  return (<div className="page">
    <div className="page-content">
      <div className="box">
        <div className="field">
          <label htmlFor="search-query" className="label">
            Search movie
          </label>

          <div className="control">
            <input
              value={query}
              type="text"
              id="search-query"
              className="input"
              placeholder="Type search word"
              onChange={(event) => {
                setQuery(event.target.value);}}

            />
          </div>
        </div>
      </div>

      <MoviesList movies={visibleMovies} />
    </div>

    <div className="sidebar">Sidebar goes here</div>
  </div>
  );
};
