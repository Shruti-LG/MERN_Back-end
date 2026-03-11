import express from "express"

import {create, getAllUsers, getUserById, update, deleteUser} from "../controller/userController.js"

const route = express.Router();

route.post("/user", create);
// route.post("/example/:shruti1/:shruti2", (req,res, next)=>{
//     next();
//     return;
//     if(req.body.email === "kcbindu143@gmail.com"){
//     }else{
//         res.status(401).send("wrong email");
//     }
// }, 
// (req, res,)=>{
//     console.log(req.query);
//     console.log(req.params.shruti1);
//     console.log(req.params.shruti2);
//     console.log(req.headers["authorization"].split(" ")[1])
//     res.status(200).send(req.body);
// }
// )
route.get("/users", getAllUsers);
route.get("/user/:id", getUserById);
route.put("/update/user/:id", update);
route.delete("/delete/user/:id", deleteUser)

export default route;