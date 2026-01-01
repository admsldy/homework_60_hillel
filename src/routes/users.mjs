import {Router} from 'express';
import {
    getUsersHandler,
    postUsersHandler,
    getUserByIdHandler, putUserByIdHandler, deleteUserByIdHandler
} from '../controllers/users.mjs';

const router = Router();

router
    .route('/')
    .get(getUsersHandler)
    .post(postUsersHandler);

router
    .route('/:userId')
    .get(getUserByIdHandler)
    .put(putUserByIdHandler)
    .delete(deleteUserByIdHandler);

export default router;