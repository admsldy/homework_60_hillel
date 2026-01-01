import { Router } from 'express';

import {
    getArticlesHandler,
    postArticlesHandler,
    getArticleByIdHandler,
    putArticleByIdHandler,
    deleteArticleByIdHandler
} from '../controllers/articles.mjs';

const router = Router();
router
    .route('/')
    .get(getArticlesHandler)
    .post(postArticlesHandler);

router
    .route('/:articleId')
    .get(getArticleByIdHandler)
    .put(putArticleByIdHandler)
    .delete(deleteArticleByIdHandler);

export default router;
