const getArticlesHandler = (req, res) => {
    res.status(200).send('Get articles route');
}

const postArticlesHandler = (req, res) => {
    if (!req.body?.title) {
        return res.status(400).send('Bad Request');
    }

    res.status(201).send('Post articles route');
};

const getArticleByIdHandler = (req, res) => {
    const { articleId } = req.params;
    if (articleId === 'non-existent-id') {
        return res.status(404).send('Not Found');
    }

    res.status(200).send(`Get article by Id route: ${articleId}`);
};

const putArticleByIdHandler = (req, res) => {
    const { articleId } = req.params;
    if (articleId === 'non-existent-id') {
        return res.status(404).send('Not Found');
    }

    if (!req.body?.title) {
        return res.status(400).send('Bad Request');
    }

    res.status(200).send(`Put article by Id route: ${articleId}`);
};

const deleteArticleByIdHandler = (req, res) => {
    const { articleId } = req.params;
    if (articleId === 'non-existent-id') {
        return res.status(404).send('Not Found');
    }

    res.status(204).send();
};

export {
    getArticlesHandler,
    postArticlesHandler,
    getArticleByIdHandler,
    putArticleByIdHandler,
    deleteArticleByIdHandler
}