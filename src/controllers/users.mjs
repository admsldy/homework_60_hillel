const getUsersHandler = (req, res) => {
    res.status(200).send('Get users route');
};

const postUsersHandler = (req, res) => {
    if (!req.body?.name) {
        return res.status(400).send('Bad Request');
    }
    res.status(201).send('Post users route');
};

const getUserByIdHandler = (req, res) => {
    const { userId } = req.params;
    if (userId === 'non-existent-id') {
        return res.status(404).send('Not Found');
    }

    res.status(200).send(`Get user by Id route: ${userId}`);
};

const putUserByIdHandler = (req, res) => {
    const { userId } = req.params;
    if (userId === 'non-existent-id') {
        return res.status(404).send('Not Found');
    }

    if (!req.body?.name) {
        return res.status(400).send('Bad Request');
    }

    res.status(200).send(`Put user by Id route: ${userId}`);
};

const deleteUserByIdHandler = (req, res) => {
    const { userId } = req.params;
    if (userId === 'non-existent-id') {
        return res.status(404).send('Not Found');
    }

    res.status(204).send();
};

export {
    getUsersHandler,
    postUsersHandler,
    getUserByIdHandler,
    putUserByIdHandler,
    deleteUserByIdHandler
};