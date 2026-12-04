interface RecipeCardProps {
  title: string;
  time: number;
}

const RecipeCard = ({ title, time }: RecipeCardProps) => {
  return (
    <div className="w-full min-w-0">
      <div className="aspect-3/2 w-full rounded-xl bg-neutral-100"></div>

      <div className="mt-2 flex items-start justify-between gap-2 px-1">
        <h3 className="line-clamp-2 min-w-0 flex-1 text-base font-medium tracking-tighter capitalize sm:text-lg">
          {title}
        </h3>

        <p className="text-muted-foreground shrink-0 text-xs tracking-tight whitespace-nowrap sm:text-sm">
          {time} min
        </p>
      </div>
    </div>
  );
};

export default RecipeCard;
