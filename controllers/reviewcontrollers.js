import router from "./moviecontrollers";

let reviews = [];

export const getOne = (req, res) => {
    const review = reviews.filter(r => r.id === req.params.id);
    if (review) {
        res.json(review);
    } else {
        res.status(404).json({message: "Review not found"});
    }
};
export const create = (req, res) => {
    const review = { id: Date.now().toString(), ...req.body 
        ,         movieId: req.params.movieId 
        ,         userId: req.user.id };
    reviews.push(review);
    res.status(201).json(review);
};

export default router;