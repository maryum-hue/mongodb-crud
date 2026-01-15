import { getallusers } from "../services/get.js";

const getdata = async (req, res) => {
    try {
        let user = await getallusers()
        res.status(200).send({ status: 200, user: user })
    } catch (err) {
        res.status(400).send({ status: 400, msg: 'error in code' })
    }
}

export default getdata


