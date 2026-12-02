import { Collection, Db } from "mongodb";
import clientPromise from "@/shared/lib/mongodb";
import { Recipe } from "../models/recipe.model";

const client = await clientPromise;
const db: Db = client.db();

export const recipesCollection: Collection<Recipe> = db.collection("recipes");
