import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { recipesTable } from "@/db/schema";

export async function getRecipes() {
  return await db.select().from(recipesTable).orderBy(asc(recipesTable.title));
}

export async function getRecipe(id: number) {
  const recipes = await db.select().from(recipesTable).where(eq(recipesTable.id, id));
  return recipes[0];
}