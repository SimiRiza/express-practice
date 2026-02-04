import express from 'express';

import movies from './movies.js';
import reviews from './reviews.js';
import users from './users.js';

const router = express.Router();

router.use('/movies', movies);
router.use('/movies/:movieId/reviews', reviews);
router.use('/users', users);

export default router;