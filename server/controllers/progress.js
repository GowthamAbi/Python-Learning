import User from '../models/User.js';
export async function getProgress(req,res){
  const user=await User.findById(req.userId);
  if(!user)return res.status(404).json({error:'Account not found'});
  res.json(Object.fromEntries(user.progress));
}
export async function saveProgress(req,res){
  const {id}=req.params; const {code,passed}=req.body;
  if(!/^lesson-\d+$/.test(id)||typeof code!=='string'||code.length>50000||typeof passed!=='boolean')return res.status(400).json({error:'Invalid progress'});
  const user=await User.findById(req.userId);
  if(!user)return res.status(404).json({error:'Account not found'});
  const entry={code,passed:passed||Boolean(user.progress.get(id)?.passed),updatedAt:new Date()};
  await User.updateOne({_id:req.userId},{$set:{['progress.'+id]:entry}});
  res.json(entry);
}
