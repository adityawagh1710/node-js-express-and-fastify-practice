import { body } from 'express-validator'

export const postValidator = [
    body('title', 'Title should not empty').not().isEmpty(),
    body('comment', 'Comment should not empty').not().isEmpty(),
]