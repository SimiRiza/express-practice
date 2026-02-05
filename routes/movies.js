// // import express from "express"
// // const router = express.Router();
// // let movies=[];

// // router.get("/",(req,res)=>{
// //     const 
// // })
// //what is parseint 
// // y did we not keep it in code?
// // y id should not become an int 
// import express from 'express';

// const router = express.Router();

// let movies = [];

// router.get('/', (req, res) => {
//   res.json(movies);
// });

// router.get('/:id', (req, res) => {
//   const movie = movies.find(m => m.id === req.params.id);
//   if (!movie) return res.status(404).json({ error: 'Movie not found' });
//   res.json(movie);
// });

// router.post('/', (req, res) => {
//   const movie = {
//      id: movies.length+1,
//     title: req.body.title,
// genre: req.body.genre };
//   movies.push(movie);
//   res.send(movie);
// });
// router.put('/', (req, res) => {
//   const movie = movies.find(m => m.id === req.params.id);
//   if (!movie) return res.status(404).json({ error: 'Movie not found' });
//   res.json(movie);
//   movie.title=req.body.title;
//   movie.genre=req.body.genre;
//   movies.push(movie);
//   res.send(movie);
// });

// // router.patch('/:id', (req, res) => {
// //   const movie = movies.find(m => m.id === req.params.id);
// //   if (!movie) return res.status(404).json({ error: 'Movie not found' });

// //   Object.assign(movie, req.body);
// //   res.json(movie);
// // });

// router.delete('/:id', (req, res) => {
//   movies = movies.filter(m => m.id !== req.params.id);
//   res.status(204).send();
// });

// export default router;
import express from "express";
import * as cont from "../controllers/moviecontrollers.js";

const router = express.Router();

router.get("/", cont.getAll);
router.get("/:id", cont.getById);
router.post("/", cont.create);
router.put("/:id", cont.update);
router.delete("/:id", cont.remove);

export default router;