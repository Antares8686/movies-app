import React from 'react'
import Rating from './Rating';
import Movies from '../pages/Movies';

export default function MovieCard({movie, featured = false, styles}) {
  const Stars = [0, 1, 2, 3, 4];
  return (
    <div className={`rounded-md flex flex-col gap-3 p-2 items-center justify-around 
                      hover:scale-105 transition-all duration-500 ease-in-out cursor-pointer`}>

        <img 
          src={movie.image} 
          alt={movie.title} 
          className={`w-full rounded-2xl shadow-2xs`} />

        <div className={`flex flex-col items-center justify-center gap-1`}>
            <h1 className='text-xl capitalize '>{movie.title}</h1>
            <Rating rating={movie.rating} />
            <h3>{movie.views}</h3>
        </div>

    </div>
  )
}
