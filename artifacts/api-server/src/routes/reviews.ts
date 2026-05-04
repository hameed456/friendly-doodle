import { Router } from "express";
import { db, reviewsTable, productsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import { ListReviewsQueryParams } from "@workspace/api-zod";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const parsed = ListReviewsQueryParams.safeParse(req.query);
    const params = parsed.success ? parsed.data : {};

    const query = db.select().from(reviewsTable);
    const reviews = params.productId
      ? await query.where(eq(reviewsTable.productId, params.productId))
      : await query;

    const result = await Promise.all(reviews.map(async (r) => {
      let productName: string | undefined;
      if (r.productId) {
        const [p] = await db.select({ name: productsTable.name }).from(productsTable).where(eq(productsTable.id, r.productId)).limit(1);
        productName = p?.name;
      }
      return { ...r, productName };
    }));

    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to list reviews");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
