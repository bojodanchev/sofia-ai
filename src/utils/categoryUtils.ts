import { ServiceCategory } from "../types/services";

/**
 * Groups service categories by priority/usage patterns
 */

export const getPopularCategories = (categories: ServiceCategory[]): ServiceCategory[] => {
  const popularIds = ["documents", "transport", "taxes", "health"];
  return categories.filter(category => popularIds.includes(category.id));
};

export const getEssentialCategories = (categories: ServiceCategory[]): ServiceCategory[] => {
  const essentialIds = ["social", "emergency", "education", "construction"];
  return categories.filter(category => essentialIds.includes(category.id));
};

export const getAdditionalCategories = (categories: ServiceCategory[]): ServiceCategory[] => {
  const additionalIds = ["culture", "environment"];
  return categories.filter(category => additionalIds.includes(category.id));
};

export const groupCategoriesByPriority = (categories: ServiceCategory[]) => {
  return {
    popular: getPopularCategories(categories),
    essential: getEssentialCategories(categories),
    additional: getAdditionalCategories(categories),
  };
};

/**
 * Distributes all categories evenly across 3 horizontal scrollable rows
 */
export const distributeIntoThreeRows = (categories: ServiceCategory[]) => {
  // Ensure we have all categories in a consistent order
  const orderedCategories = [
    ...categories.filter(c => c.id === "documents"),
    ...categories.filter(c => c.id === "construction"), 
    ...categories.filter(c => c.id === "transport"),
    ...categories.filter(c => c.id === "environment"),
    ...categories.filter(c => c.id === "social"),
    ...categories.filter(c => c.id === "taxes"),
    ...categories.filter(c => c.id === "health"),
    ...categories.filter(c => c.id === "education"),
    ...categories.filter(c => c.id === "culture"),
    ...categories.filter(c => c.id === "emergency"),
  ];

  // Distribute into 3 rows: 4, 4, 2 categories
  return {
    row1: orderedCategories.slice(0, 4), // Documents, Construction, Transport, Environment
    row2: orderedCategories.slice(4, 8), // Social, Taxes, Health, Education  
    row3: orderedCategories.slice(8, 10), // Culture, Emergency
  };
};

/**
 * Gets categories that are most relevant to citizens
 */
export const getMostUsedCategories = (categories: ServiceCategory[]): ServiceCategory[] => {
  // Sort by service count (higher = more services = more used)
  return [...categories]
    .sort((a, b) => b.serviceCount - a.serviceCount)
    .slice(0, 6);
};

/**
 * Filters categories based on search query
 */
export const searchCategories = (categories: ServiceCategory[], query: string): ServiceCategory[] => {
  if (!query.trim()) return categories;
  
  const lowercaseQuery = query.toLowerCase();
  return categories.filter(category =>
    category.name.toLowerCase().includes(lowercaseQuery) ||
    category.nameEn.toLowerCase().includes(lowercaseQuery) ||
    category.description.toLowerCase().includes(lowercaseQuery)
  );
};

/**
 * Gets category by ID
 */
export const getCategoryById = (categories: ServiceCategory[], id: string): ServiceCategory | undefined => {
  return categories.find(category => category.id === id);
};

/**
 * Gets selected categories from a list
 */
export const getSelectedCategories = (
  categories: ServiceCategory[], 
  selectedIds: string[]
): ServiceCategory[] => {
  return categories.filter(category => selectedIds.includes(category.id));
};

/**
 * Gets unselected categories from a list
 */
export const getUnselectedCategories = (
  categories: ServiceCategory[], 
  selectedIds: string[]
): ServiceCategory[] => {
  return categories.filter(category => !selectedIds.includes(category.id));
};