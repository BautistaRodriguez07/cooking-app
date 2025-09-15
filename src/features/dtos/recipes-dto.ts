export interface GetManyRecipesDto {
  query?: string | null;
  filters?: {
    mealType?: string | null;
    tag?: string | null;
  } | null;
}
