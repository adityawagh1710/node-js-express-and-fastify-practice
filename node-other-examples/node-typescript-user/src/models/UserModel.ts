import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";
import { entityManager } from "../config/db.config";

@Entity({ name: "User"})
export class User {
    @PrimaryGeneratedColumn()
    id: number

    @Column()
    name: string

    @Column()
    email: string

    @Column()
    gender: number

    @Column()
    status: number

    @Column()
    created: Date

    @Column()
    modified: Date
}

const getlist = () => {
    return new Promise(async (resolve,reject)=>{
        try {
            let data = await entityManager.find(User);
            // let data = await entityManager.query("SELECT * FROM User");
            resolve(data);
        } catch(err) {
            reject(err)
        }
    })
}

export default {
    getlist
}