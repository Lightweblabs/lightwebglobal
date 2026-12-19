import pool from "../Config/Database.js";
import { listMemberInvestments } from "../Models/Investment.js";
const validStatuses = ["Pending", "Active", "Completed", "Paused", "Cancelled"];
export async function getMyInvestments(req, res, next) {
  try {
    res.json({ investments: await listMemberInvestments(req.auth.sub) });
  } catch (e) {
    next(e);
  }
}
export async function getAllInvestments(_req, res, next) {
  try {
    const r = await pool.query(
      `SELECT i.id,i.user_id,i.reference,i.investment_type,i.description,i.amount,i.currency,i.status,i.start_date,i.maturity_date,i.created_at,u.full_name,u.email,u.member_id FROM investments i JOIN users u ON u.id=i.user_id ORDER BY i.created_at DESC`,
    );
    res.json({ investments: r.rows });
  } catch (e) {
    next(e);
  }
}
export async function createInvestment(req, res, next) {
  try {
    const {
      userId,
      reference,
      investmentType,
      description,
      amount,
      currency = "NGN",
      status = "Pending",
      startDate = null,
      maturityDate = null,
    } = req.body;
    if (
      !Number.isSafeInteger(Number(userId)) ||
      Number(userId) < 1 ||
      !investmentType?.trim() ||
      !validStatuses.includes(status)
    )
      return res
        .status(400)
        .json({
          message: "Member, investment type and valid status are required.",
        });
    if (
      amount !== null &&
      amount !== undefined &&
      (amount === "" || !Number.isFinite(Number(amount)) || Number(amount) < 0)
    )
      return res
        .status(400)
        .json({ message: "Enter a valid non-negative investment amount." });
    const member = await pool.query("SELECT id FROM users WHERE id=$1", [
      Number(userId),
    ]);
    if (!member.rowCount)
      return res.status(404).json({ message: "Member not found." });
    const r = await pool.query(
      `INSERT INTO investments(user_id,reference,investment_type,description,amount,currency,status,start_date,maturity_date) VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING *`,
      [
        Number(userId),
        reference?.trim() || null,
        investmentType.trim(),
        description?.trim() || null,
        amount === "" || amount === undefined ? null : amount,
        currency,
        status,
        startDate || null,
        maturityDate || null,
      ],
    );
    await pool.query(
      `INSERT INTO notifications(user_id,title,body,category) VALUES($1,'Investment record updated',$2,'Investment')`,
      [
        Number(userId),
        `A ${investmentType} investment record has been added to your account.`,
      ],
    );
    res
      .status(201)
      .json({ message: "Investment record created.", investment: r.rows[0] });
  } catch (e) {
    next(e);
  }
}
export async function updateInvestment(req, res, next) {
  try {
    const { status, amount, description } = req.body;
    if (status !== undefined && !validStatuses.includes(status))
      return res.status(400).json({ message: "Invalid investment status." });
    if (
      amount !== undefined &&
      amount !== null &&
      (!Number.isFinite(Number(amount)) || Number(amount) < 0)
    )
      return res
        .status(400)
        .json({ message: "Enter a valid non-negative amount." });
    const r = await pool.query(
      `UPDATE investments SET status=COALESCE($1,status),amount=CASE WHEN $2::boolean THEN $3 ELSE amount END,description=CASE WHEN $4::boolean THEN $5 ELSE description END,updated_at=NOW() WHERE id=$6 RETURNING *`,
      [
        status || null,
        amount !== undefined,
        amount,
        description !== undefined,
        description,
        req.params.id,
      ],
    );
    if (!r.rowCount)
      return res.status(404).json({ message: "Investment record not found." });
    await pool.query(
      `INSERT INTO notifications(user_id,title,body,category) VALUES($1,'Investment record updated',$2,'Investment')`,
      [
        r.rows[0].user_id,
        `Your ${r.rows[0].investment_type} investment record has been updated.`,
      ],
    );
    res.json({ message: "Investment record updated.", investment: r.rows[0] });
  } catch (e) {
    next(e);
  }
}
