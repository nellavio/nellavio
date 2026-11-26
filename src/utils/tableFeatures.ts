import {
  columnFilteringFeature,
  columnVisibilityFeature,
  createFilteredRowModel,
  createSortedRowModel,
  globalFilteringFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_text,
  tableFeatures,
} from "@tanstack/react-table";

/**
 * TanStack Table v9 feature set shared by the orders, customers, advanced and
 * user tables. InventoryTable and BasicTable declare their own local sets.
 *
 * v9 no longer bundles every feature into the table hook - each one has to be
 * declared up front. Keeping a single definition here means the tables using
 * it and the prop types describing them cannot drift apart.
 */
export const appTableFeatures = tableFeatures({
  columnFilteringFeature,
  columnVisibilityFeature,
  globalFilteringFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text },
});

export type AppTableFeatures = typeof appTableFeatures;
