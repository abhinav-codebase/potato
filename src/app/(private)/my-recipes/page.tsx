import RecipeCard from "@/features/recipe/components/recipe-card";

const MyRecipePage = () => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      <RecipeCard title="Chocolate Cake" time={45} />
      <RecipeCard title="Vegetable Soup" time={30} />
      <RecipeCard title="Chicken Biryani" time={60} />
      <RecipeCard title="Pasta Alfredo" time={25} />
      <RecipeCard title="Mango Cheesecake" time={90} />
    </div>
  );
};

export default MyRecipePage;
