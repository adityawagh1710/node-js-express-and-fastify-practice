import express, { Request, Response } from 'express'
import UserModel from '../models/UserModel'

const UserController = {
    getList: async (req:Request, res:Response) => {
        let mydata = await UserModel.getlist();
        res.json({data:mydata});
    }   
}

export default UserController