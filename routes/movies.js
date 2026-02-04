// import express from "express"
// const router = express.Router();
// let movies=[];

// router.get("/",(req,res)=>{
//     const 
// })
//what is parseint 
// y did we not keep it in code?
// y id should not become an int 
import express from 'express';

const router = express.Router();

let movies = [];

router.get('/', (req, res) => {
  res.json(movies);
});

router.get('/:id', (req, res) => {
  const movie = movies.find(m => m.id === req.params.id);
  if (!movie) return res.status(404).json({ error: 'Movie not found' });
  res.json(movie);
});

router.post('/', (req, res) => {
  const movie = { id: Date.now().toString(), ...req.body };
  movies.push(movie);
  res.status(201).json(movie);
});

router.patch('/:id', (req, res) => {
  const movie = movies.find(m => m.id === req.params.id);
  if (!movie) return res.status(404).json({ error: 'Movie not found' });

  Object.assign(movie, req.body);
  res.json(movie);
});

router.delete('/:id', (req, res) => {
  movies = movies.filter(m => m.id !== req.params.id);
  res.status(204).send();
});

export default router;