import type { CollectionItem } from "../types/collection";
import type { Company } from "../types/interview";
import type { QuestionDetail } from "../types/question";
import { hasAuthToken } from "./auth";

export interface FilterOption {
  value: string;
  label: string;
}

export interface CollectionFilterOptions {
  specializations: FilterOption[];
  companies: FilterOption[];
}

function uniqueByValue(options: FilterOption[]): FilterOption[] {
  const seen = new Set<string>();

  return options.filter((option) => {
    if (seen.has(option.value)) {
      return false;
    }

    seen.add(option.value);
    return true;
  });
}

export function extractCollectionFilterOptions(
  collections: CollectionItem[],
): CollectionFilterOptions {
  const specializations = uniqueByValue(
    collections.flatMap((collection) =>
      (collection.specializations ?? []).map((specialization) => ({
        value: String(specialization.id),
        label: specialization.title,
      })),
    ),
  );

  const companies = uniqueByValue(
    collections.flatMap((collection) =>
      (collection.companies ?? []).map((company) => ({
        value: String(company.id),
        label: company.title,
      })),
    ),
  );

  return { specializations, companies };
}

export function toggleFilterValue(
  currentValue: string | undefined,
  nextValue: string,
): string | undefined {
  const values = new Set(
    currentValue
      ?.split(",")
      .map((value) => value.trim())
      .filter(Boolean) ?? [],
  );

  if (values.has(nextValue)) {
    values.delete(nextValue);
  } else {
    values.add(nextValue);
  }

  return values.size > 0 ? Array.from(values).join(",") : undefined;
}

export function isFilterValueActive(
  currentValue: string | undefined,
  targetValue: string,
): boolean {
  return (
    currentValue
      ?.split(",")
      .map((value) => value.trim())
      .filter(Boolean)
      .includes(targetValue) ?? false
  );
}

export function getCollectionPrimaryCompany(
  collection: CollectionItem,
): Company | null {
  return collection.companies?.[0] ?? null;
}

export function getCollectionImage(collection: CollectionItem): string | null {
  return collection.imageSrc || getCollectionPrimaryCompany(collection)?.imageSrc || null;
}

export function getCollectionQuestionCount(collection: CollectionItem): number {
  return collection.questions?.length ?? 0;
}

export function getCollectionAccessLabel(collection: CollectionItem): string {
  return collection.isFree ? "Для всех" : "Для участников";
}

export function canAccessCollection(collection: CollectionItem): boolean {
  return collection.isFree || hasAuthToken();
}

export function getCollectionSpecializationLabels(
  collection: CollectionItem,
): string[] {
  return (collection.specializations ?? []).map((item) => item.title);
}

export function getCollectionKeywordLabels(collection: CollectionItem): string[] {
  return collection.keywords.filter(Boolean);
}

export function getQuestionSkillLabels(question: QuestionDetail): string[] {
  if (question.questionSkills.length > 0) {
    return question.questionSkills.map((skill) => skill.title);
  }

  return question.keywords.filter(Boolean);
}

export function getQuestionKeywordLabels(question: QuestionDetail): string[] {
  return question.keywords.filter(Boolean);
}
