import post from "../services/post.js";

const postdata = async(req, res) =>{
try{
    let user = await post()
    res.status(200).send({user, msg: 'succesfully done'})
}catch(err){
console.log(err)
res.status(400).send({err: err.detail})
}
}

export default postdata