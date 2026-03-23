const router=require("express").Router();
const auth=require("../middleware/authMiddleware");
const {createTask,getTasks,updateTask,deleteTask}=require("../controllers/taskController");

router.route("/")
.post(auth,createTask)
.get(auth,getTasks);

router.route("/:id")
.put(auth,updateTask)
.delete(auth,deleteTask);

module.exports=router;