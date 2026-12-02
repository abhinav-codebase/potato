import type { OptionalId } from "mongodb";

export type Recipe = OptionalId<{
  title: string;
  desc: string;
  ingredients: string[];
  instructions: string[];
  author: string;
  image: string;
  isDeleted: boolean;
  createdAt: Date;
  updatedAt: Date;
}>;
