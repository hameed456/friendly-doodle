import { Router } from "express";
import { db, categoriesTable } from "@workspace/db";
import { asc } from "drizzle-orm";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const categories = await db
      .select()
      .from(categoriesTable)
      .orderBy(asc(categoriesTable.sortOrder));

    const result = await Promise.all(
      categories.map(async (cat) => {
        const { sql, count } = await import("drizzle-orm");
        const { productsTable } = await import("@workspace/db");
        const [{ total }] = await db
          .select({ total: count() })
          .from(productsTable)
          .where(sql`${productsTable.categoryId} = ${cat.id} AND ${productsTable.isAvailable} = true`);
        return { ...cat, productCount: Number(total) };
      })
    );

    res.json(result);
  } catch (err) {
    req.log.error({ err }, "Failed to list categories");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
