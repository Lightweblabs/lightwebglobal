import pool from "../Config/Database.js";
import cloudinary, { isCloudinaryConfigured } from "../Config/Cloudinary.js";
const shape = (u) => ({
  memberId:u.member_id, fullName:u.full_name, email:u.email, accountType:u.account_type,
  phone:u.phone, country:u.country, city:u.city, occupation:u.occupation, company:u.company,
  profilePicture:u.profile_picture, emailVerified:u.email_verified, createdAt:u.created_at,
});
export async function getProfile(req,res,next) {
  try {
    const r=await pool.query("SELECT member_id,full_name,email,account_type,phone,country,city,occupation,company,profile_picture,email_verified,created_at FROM users WHERE id=$1",[req.auth.sub]);
    if(!r.rowCount) return res.status(404).json({message:"Profile not found."});
    res.json({profile:shape(r.rows[0])});
  } catch(e){next(e);}
}
export async function updateProfile(req,res,next) {
  try {
    const {fullName,phone,country,city,occupation,company,profilePicture}=req.body;
    if (fullName !== undefined && !String(fullName).trim()) return res.status(400).json({message:"Full name cannot be empty."});
    let pictureUrl;
    if (profilePicture) {
      if (typeof profilePicture !== "string" || !/^data:image\/(png|jpeg|webp);base64,/.test(profilePicture)) return res.status(400).json({message:"Upload a PNG, JPG or WebP image."});
      if (profilePicture.length > 5*1024*1024) return res.status(413).json({message:"Profile picture must be 3.5 MB or smaller."});
      if (!isCloudinaryConfigured) return res.status(503).json({message:"Profile picture storage is not configured yet."});
      const uploaded=await cloudinary.uploader.upload(profilePicture,{folder:process.env.CLOUDINARY_FOLDER||"lightweb-global/profiles",resource_type:"image",transformation:[{width:800,height:800,crop:"limit"}]});
      pictureUrl=uploaded.secure_url;
    }
    const r=await pool.query(
      `UPDATE users SET full_name=COALESCE($1,full_name),phone=COALESCE($2,phone),country=COALESCE($3,country),city=COALESCE($4,city),occupation=COALESCE($5,occupation),company=CASE WHEN $6::boolean THEN $7 ELSE company END,profile_picture=COALESCE($8,profile_picture),updated_at=NOW()
       WHERE id=$9 RETURNING member_id,full_name,email,account_type,phone,country,city,occupation,company,profile_picture,email_verified,created_at`,
      [fullName?.trim()||null,phone?.trim()||null,country?.trim()||null,city?.trim()||null,occupation?.trim()||null,company!==undefined,company?.trim()||null,pictureUrl||null,req.auth.sub]
    );
    if(!r.rowCount)return res.status(404).json({message:"Profile not found."});
    res.json({message:"Profile updated successfully.",profile:shape(r.rows[0])});
  }catch(e){next(e);}
}
