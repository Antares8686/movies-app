import React from 'react';
import pappayLogo from "../assets/image.png";
import MovieCard from '../components/MovieCard';
import MovieFeature from '../components/MovieFeature';
import conjuring from '../assets/conjuring.png';


const movies = [

  {
    id : crypto.randomUUID(),
    title : "The Conjuring",
    rating : 10,
    image : conjuring,
    description : `Lorem ipsum dolor sit amet consectetur adipisicing elit. At, expedita.`,
    views : "2.7K",
    featured : true,
  },
  {
    id : crypto.randomUUID(),
    title : "Pappay",
    rating : 2,
    image : pappayLogo,
    description : `Lorem ipsum dolor sit amet consectetur adipisicing elit. At, expedita.`,
    views : "2.7K",
    featured : false,
  },
  {
   id : crypto.randomUUID(),
    title : "Pappay",
    rating : 10,
    image : pappayLogo,
    description : `Lorem ipsum dolor sit amet consectetur adipisicing elit. At, expedita.`,
    views : "2.7K",
    featured : false,
  },
  {
    id : crypto.randomUUID(),
    title : "Pappay",
    rating : 7,
    image : pappayLogo,
    description : `Lorem ipsum dolor sit amet consectetur adipisicing elit. At, expedita.`,
    views : "2.7K",
    featured : false,
  },
  {
    id : crypto.randomUUID(),
    title : "Pappay",
    rating : 6,
    image : pappayLogo,
    description : `Lorem ipsum dolor sit amet consectetur adipisicing elit. At, expedita.`,
    views : "2.7K",
    featured : false,
  },
  {
    id : crypto.randomUUID(),
    title : "Pappay",
    rating : 3,
    image : pappayLogo,
    description : `Lorem ipsum dolor sit amet consectetur adipisicing elit. At, expedita.`,
    views : "2.7K",
    featured : false,
  },
  {
    id : crypto.randomUUID(),
    title : "Pappay",
    rating : 3,
    image : pappayLogo,
    description : `Lorem ipsum dolor sit amet consectetur adipisicing elit. At, expedita.`,
    views : "2.7K",
    featured : false,
  },
];

export default function Movies() {

  return (
      <>
          <div>
            <div>
              <MovieFeature
                movie={movies[0]}
               featured={true}
                styles={"h-96 px-10 mt-4 my-3 hover:scale-90 transition-all duration-400 ease-in-out "}
              />
            </div>  
          </div>

          <div className={`grid grid-cols-6 gap-3 items-center justify-center`}>
            {movies.slice(1,).map((movie) => (
              <div key = {movie.id}>
                <MovieCard 
                  movie = {movie}
                  featured = {false} 
                />
              </div> 
              ))
            }
          </div>
      </>
  );
}
