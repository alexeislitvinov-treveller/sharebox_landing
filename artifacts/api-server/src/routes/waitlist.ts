import { Router } from "express";
import { db, waitlistEmailsTable } from "@workspace/db";
import { JoinWaitlistBody } from "@workspace/api-zod";

const router = Router();

router.post("/waitlist", async (req, res) => {
  const parsed = JoinWaitlistBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false });
    return;
  }

  try {
    await db
      .insert(waitlistEmailsTable)
      .values({ email: parsed.data.email.toLowerCase().trim() })
      .onConflictDoNothing();
  } catch (err) {
    req.log.error({ err }, "Failed to insert waitlist email");
    res.status(500).json({ success: false });
    return;
  }

  res.json({ success: true });
});

export default router;
