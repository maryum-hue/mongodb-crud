import { postdata } from "../db/index.js";

const post = async (data) => {
    return await postdata(data)
}

export default post