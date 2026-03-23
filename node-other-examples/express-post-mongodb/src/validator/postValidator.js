import {body} from 'express-validator';

export const postValidator = [
    body('title', 'Title should not Empty').not().isEmpty(),
    body('comment', 'Comment should not Empty').not().isEmpty(),
]