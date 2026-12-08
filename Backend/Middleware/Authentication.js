import jwt from "jsonwebtoken";
export default function authenticate(req,res,next) {
  const token=req.headers.authorization?.startsWith("Bearer ")?req.headers.authorization.slice(7):null;
  if(!token)return res.status(401).json({message:"Please sign in to continue."});
  try {
    const payload=jwt.verify(token,process.env.JWT_SECRET);
    if(payload.role!=="member")return res.status(403).json({message:"This account cannot access member resources."});
    req.auth=payload; next();
  }catch{return res.status(401).json({message:"Your session is invalid or has expired. Please sign in again."});}
}
