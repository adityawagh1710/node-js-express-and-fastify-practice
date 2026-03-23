import { PrismaClient } from "@prisma/client"; 

console.log("Hello !!");

const prisma = new PrismaClient();


const main = async () => {
    console.log("Hello");
    

    const post = await prisma.Posts.create({
        data : {
            title: "Prisma Post",
            comment: "Test body"
        }
    })
    console.log(post);
};

main()
.catch((e) => console.error(e))
.finally(async () => {
    await prisma.$disconnect();
});