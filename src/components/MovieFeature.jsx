import React from 'react'
import Rating from './Rating';

export default function MovieFeature({movie,featured = true,styles}) {
  return (

     <div
      className={`rounded-md relative flex flex-col items-center transition-all duration-300 cursor-pointer ease-in-out justify-center gap-2 ${styles}`}
    >

        <img
        src={movie.image}
        alt={movie.title}
        className="w-full h-full object-cover rounded-2xl shadow-2xs "
      />

        <div className="absolute bottom-5 left-15 text-(--color-white) flex-col items-center justify-center gap-2">
          <h2 className="text-4xl capitalize">{movie.title}</h2>
          <p>{movie.description}</p>
          <Rating rating={movie.rating} />
        </div>

    </div>

  )
}
