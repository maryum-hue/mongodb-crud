import mongoose, {Schema} from 'mongoose';

const mySchema = new Schema({
    name:{
        type: String,
        require: true
    },
    email:{
        type: String,
        require: true,
    
    },
    password:{
        type: String,
        require: true
    }

})

const USER = mongoose.model('user', mySchema);

export default USER;