import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

import { User } from './user.model.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Get user
router.get('/:userId', auth, async (req, res, next) => {
    const requesteduserId = req.params.userId;
    const tokenUserId = req.userId;

    if (requesteduserId !== tokenUserId) {
        const error = new Error('Not allowed');
        error.statusCode = 403;    

        next(error);
        return;
    }

    const user = await User.findOne(
        {_id: requesteduserId},
        {_id: true, name:true, email:true, createdAt:true, updatedAt:true}
    );

    res.json(user);
});

// /api/users/login
router.post('/login', async (req, res, next) => {
    const { email, password } = req.body;

    const user = await User.findOne({
        email,
    });

    if (!user) {
        const error = new Errror("Email or password don't match");
        error.statusCode = 400;

        next(error);
        return;
    }

    const matched = bcrypt.compareSync(password, user.password); 

    if (!matched) {
        const error = new Errror("Invalid credentials");
        error.statusCode = 400;

        next(error);
        return;
    }

    // json token 
    const token = jwt.sign({id:user._id}, process.env.SECRET_KEY, { expiresIn: 60 * 60 });


    res.json({ token })

});

// Create new user
router.post('/', async (req, res, next) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        const error = new Error('All fields are required!');
        error.statusCode = 400;

        next(error);
    }
    
    try {
        const salt = bcrypt.genSaltSync(10);
        const hash = bcrypt.hashSync(password, salt);

        const result = await User.create({
            name,
            email,
            password : hash
        });
    
        res.json({id : result._id});
    } catch(err) {
        next(err)
    }
    
})

export default router;