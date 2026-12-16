import Button from "@/components/Button";
import Checkbox from "@/components/Checkbox";
import Field from "@/components/Field";
import Select from "@/components/Select";
import TextArea from "@/components/TextArea";
import { categories } from "@/lib/categories";

type RecipeFormProps = {
  action: (formData: FormData) => Promise<void>;
  submitLabel: string;
  recipe?: {
    title: string;
    category: string;
    prepTime: number;
    servings: number;
    vegetarian: boolean;
    ingredients: string;
  };
};

export default function RecipeForm(props: RecipeFormProps) {
  return (
    <form action={props.action} className="mt-6 flex flex-col gap-4">
      <Field
        label="Titre"
        name="title"
        required
        maxLength={255}
        defaultValue={props.recipe?.title}
      />
      <Select
        label="Catégorie"
        name="category"
        required
        options={categories}
        defaultValue={props.recipe?.category ?? ""}
      />
      <Field
        label="Temps de préparation (minutes)"
        name="prepTime"
        type="number"
        required
        min={1}
        defaultValue={props.recipe?.prepTime}
      />
      <Field
        label="Nombre de personnes"
        name="servings"
        type="number"
        required
        min={1}
        defaultValue={props.recipe?.servings ?? 4}
      />
      <Checkbox
        label="Recette végétarienne"
        name="vegetarian"
        defaultChecked={props.recipe?.vegetarian}
      />
      <TextArea
        label="Ingrédients"
        name="ingredients"
        required
        defaultValue={props.recipe?.ingredients}
      />
      <Button type="submit" className="self-start">
        {props.submitLabel}
      </Button>
    </form>
  );
}
