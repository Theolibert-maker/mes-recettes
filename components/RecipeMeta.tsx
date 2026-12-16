type RecipeMetaProps = {
  category: string;
  prepTime: number;
  servings: number;
  vegetarian: boolean;
};

export default function RecipeMeta(props: RecipeMetaProps) {
  return (
    <p className="text-sm text-zinc-600">
      {props.category} · {props.prepTime} min · {props.servings} personnes
      {props.vegetarian && " · végétarienne"}
    </p>
  );
}
