let user = [];

export const getAll = (req, res) => {
    res.json(user);
};

export const create = (req, res) => {
    const newUser = { id: Date.now().toString(), ...req.body };
    user.push(newUser);
    res.status(201).json(newUser);
};

export default router;