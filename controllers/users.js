// import express from "express"
import { User } from "../models/user.js"

function GetAllUsers() {
    return async (req, res) => {

        const users = await User.find();
        res.json(users)
    }
}

function AddUsers() {
    return (req, res) => {
            const users = req.body
            users.forEach(async (user) => {
                  if (!user.name || !user.gender || !user.email || !user.country) {
                res.status(400).send(`All fields are mandatory`);
            }
            try {
                await User.create(users)
            } catch (error) {
                console.log(error);
            }
            });         
            res.send({status:"added"})
    }
}
function DeleteAllUsers() {
    return async (req, res) => {
            try {
                await User.deleteMany({})
            } catch (error) {
                console.log(error);
            }
            res.send({status: "cleared"})
        }
}
function GetUserById() {
    return async (req, res) => {
            const user = await User.findById(req.params.id)
            res.json(user)
        }
}
function UpdateUserById() {
    return async (req, res) => {
            const userNewInfo = req.body;
            await User.findByIdAndUpdate(req.params.id, userNewInfo)
            res.json({ status: "updated", id: req.params.id});
        }
}
function DeleteUserById() {
    return async (req, res) => {
        const id = req.params.id
        await User.findByIdAndDelete(id)
        res.json({status:"deleted"})
        
    }
}


export {
    GetAllUsers,
    AddUsers,
    DeleteAllUsers,
    GetUserById,
    UpdateUserById,
    DeleteUserById
}
