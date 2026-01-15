import { getallusers } from "../db/index.js";

const get = async () => {
    return await getallusers()
}

export default get