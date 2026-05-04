import { Router } from "express";
import { db, productsTable, categoriesTable, ordersTable, reviewsTable } from "@workspace/db";
import { count, avg, sql } from "drizzle-orm";

const router = Router();

router.get("/overview", async (req, res) => {
  try {
    const [{ total: totalProducts }] = await db.select({ total: count() }).from(productsTable);
    const [{ total: totalCategories }] = await db.select({ total: count() }).from(categoriesTable);
    const [{ total: totalOrders }] = await db.select({ total: count() }).from(ordersTable);
    const [{ total: totalReviews }] = await db.select({ total: count() }).from(reviewsTable);
    const [{ avg: avgRating }] = await db.select({ avg: avg(reviewsTable.rating) }).from(reviewsTable);

    res.json({
      totalProducts: Number(totalProducts),
      totalCategories: Number(totalCategories),
      totalOrders: Number(totalOrders),
      totalReviews: Number(totalReviews),
      averageRating: avgRating ? Number(Number(avgRating).toFixed(1)) : 4.6,
      happyCustomers: Math.max(Number(totalOrders), 583),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
