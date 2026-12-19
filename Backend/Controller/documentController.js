import { parseUpload } from "../Middleware/Upload.js";
import pool from "../Config/Database.js";
import cloudinary, { isCloudinaryConfigured } from "../Config/Cloudinary.js";
import { listMemberDocuments, createDocument } from "../Models/Document.js";
const allowedTypes = new Set([
  "PDF",
  "Image",
  "Identity",
  "Proof of Address",
  "Other",
]);
const decodeDataUrl = (value) => parseUpload(value);
function withDownloadUrl(document) {
  if (document.cloudinary_public_id && isCloudinaryConfigured) {
    return {
      ...document,
      file_url: cloudinary.url(document.cloudinary_public_id, {
        resource_type: "raw",
        type: "authenticated",
        sign_url: true,
        secure: true,
      }),
    };
  }
  return document;
}
export async function getMyDocuments(req, res, next) {
  try {
    const documents = await listMemberDocuments(req.auth.sub);
    res.json({ documents: documents.map(withDownloadUrl) });
  } catch (e) {
    next(e);
  }
}
export async function uploadMyDocument(req, res, next) {
  try {
    const { name, type = "Other", description, fileData } = req.body;
    const parsed = decodeDataUrl(fileData);
    if (!name?.trim() || !parsed || !allowedTypes.has(type))
      return res
        .status(400)
        .json({
          message:
            "Provide a document name, supported PDF/image file (maximum 8 MB), and valid document type.",
        });
    if (!isCloudinaryConfigured)
      return res
        .status(503)
        .json({ message: "Document storage is not configured yet." });
    const upload = await cloudinary.uploader.upload(parsed.data, {
      folder:
        process.env.CLOUDINARY_DOCUMENT_FOLDER || "lightweb-global/documents",
      resource_type: "raw",
      type: "authenticated",
      access_mode: "authenticated",
      use_filename: false,
    });
    const document = await createDocument({
      userId: req.auth.sub,
      name: name.trim(),
      type,
      description,
      url: upload.public_id,
    });
    res
      .status(201)
      .json({
        message: "Document uploaded and submitted for review.",
        document,
      });
  } catch (e) {
    next(e);
  }
}
export async function getAllDocuments(req, res, next) {
  try {
    const r = await pool.query(
      `SELECT d.id,d.user_id,d.name,d.document_type,d.description,d.file_url,d.cloudinary_public_id,d.status,d.review_note,d.uploaded_by,d.created_at,u.full_name,u.email,u.member_id FROM documents d JOIN users u ON u.id=d.user_id ORDER BY d.created_at DESC`,
    );
    res.json({ documents: r.rows.map(withDownloadUrl) });
  } catch (e) {
    next(e);
  }
}
export async function uploadForMember(req, res, next) {
  try {
    const userId = Number(req.params.userId);
    const { name, type = "Other", description, fileData } = req.body;
    const parsed = decodeDataUrl(fileData);
    if (
      !Number.isSafeInteger(userId) ||
      userId < 1 ||
      !name?.trim() ||
      !parsed ||
      !allowedTypes.has(type)
    )
      return res
        .status(400)
        .json({
          message:
            "Provide a valid member, document name, type and PDF/image file (maximum 8 MB).",
        });
    if (!isCloudinaryConfigured)
      return res
        .status(503)
        .json({ message: "Document storage is not configured yet." });
    const exists = await pool.query("SELECT id FROM users WHERE id=$1", [
      userId,
    ]);
    if (!exists.rowCount)
      return res.status(404).json({ message: "Member not found." });
    const upload = await cloudinary.uploader.upload(parsed.data, {
      folder:
        process.env.CLOUDINARY_DOCUMENT_FOLDER || "lightweb-global/documents",
      resource_type: "raw",
      type: "authenticated",
      access_mode: "authenticated",
    });
    const document = await createDocument({
      userId,
      name: name.trim(),
      type,
      description,
      url: upload.public_id,
      uploadedBy: "Admin",
    });
    res
      .status(201)
      .json({ message: "Document uploaded for the member.", document });
  } catch (e) {
    next(e);
  }
}
export async function reviewDocument(req, res, next) {
  try {
    const { status, reviewNote = "" } = req.body;
    const allowed = ["Approved", "Rejected", "Needs Attention"];
    if (!allowed.includes(status))
      return res
        .status(400)
        .json({ message: "Choose Approved, Rejected, or Needs Attention." });
    const r = await pool.query(
      `UPDATE documents SET status=$1,review_note=$2,reviewed_by=$3,updated_at=NOW() WHERE id=$4 RETURNING id,user_id,name,status,review_note`,
      [status, String(reviewNote).trim() || null, req.auth.sub, req.params.id],
    );
    if (!r.rowCount)
      return res.status(404).json({ message: "Document not found." });
    await pool.query(
      `INSERT INTO notifications(user_id,title,body,category) VALUES($1,$2,$3,'Document')`,
      [
        r.rows[0].user_id,
        "Document status updated",
        `${r.rows[0].name}: ${status}${reviewNote ? `. ${reviewNote}` : ""}`,
      ],
    );
    res.json({ message: "Document review saved.", document: r.rows[0] });
  } catch (e) {
    next(e);
  }
}
