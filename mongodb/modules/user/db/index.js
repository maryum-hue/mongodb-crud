import USER from "../model/index.js";

const getallusers = async () => {
    let user =  await USER.find()
    return user;
} 

const postdata = async (data) => {
    const user = new USER(data);
    user.save()
    return user
};




export {getallusers, postdata}