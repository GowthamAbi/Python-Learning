import mongoose from 'mongoose';
const schema = new mongoose.Schema({ email: {type:String,unique:true,required:true}, passwordHash:{type:String,required:true}, progress:{type:Map,of:new mongoose.Schema({code:String,passed:Boolean,updatedAt:Date},{_id:false}),default:{}} });
export default mongoose.model('User',schema);
