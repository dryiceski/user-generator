import { User } from "../models/user.js";

function isIdValid() {
    return async (req, res, next) => {
        const id = req.params.id
        if (await User.findById(id)) {
            next();
        }
        else {
            res.status(400)
            res.send(`Bad Request - Id not Found`)
        }
    }
}
export {isIdValid}