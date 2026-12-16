"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { recipesTable } from "@/db/schema";

function readRecipeForm(formData: FormData) {
  return {
    title: String(formData.get("title")).trim(),
    category: String(formData.get("category")),
    prepTime: Number(formData.get("prepTime")),
    servings: Number(formData.get("servings")),
    vegetarian: formData.get("vegetarian") === "on",
    ingredients: String(formData.get("ingredients")).trim(),
  };
}

export async function createRecipe(formData: FormData) {
  const recipes = await db
    .insert(recipesTable)
    .values(readRecipeForm(formData))
    .returning({ id: recipesTable.id });
  revalidatePath("/");
  redirect(`/recipes/${recipes[0].id}`);
}

export async function updateRecipe(id: number, formData: FormData) {
  await db
    .update(recipesTable)
    .set(readRecipeForm(formData))
    .where(eq(recipesTable.id, id));
  revalidatePath("/");
  revalidatePath(`/recipes/${id}`);
  redirect(`/recipes/${id}`);
}

export async function deleteRecipe(id: number) {
  await db.delete(recipesTable).where(eq(recipesTable.id, id));
  revalidatePath("/");
  redirect("/");
}