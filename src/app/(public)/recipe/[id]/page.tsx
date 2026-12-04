"use client";
import { useParams } from "next/navigation";

const RecipeDetailedPage = () => {
  const { id } = useParams();
  return <div>RecipeDetailedPage {id}</div>;
};

export default RecipeDetailedPage;
