import express from "express";
import {
    GetAllUsers,
    AddUsers,
    DeleteAllUsers,
    GetUserById,
    UpdateUserById,
    DeleteUserById
} from "../controllers/users.js"

const router = express.Router();


//static routes
router
    .route("/")
    .get(GetAllUsers())
    .post(AddUsers())
    .delete(DeleteAllUsers())

    //dynamic path routes
router.route("/:id")
    .get(GetUserById())
    .patch(UpdateUserById())
    .delete(DeleteUserById())


export default router;