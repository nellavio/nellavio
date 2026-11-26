import fs from "fs";
import path from "path";

import { apiFetch } from "@/services/apiFetch";

import type { AnalyticsViewProps } from "../components/views/analytics/types";
import type { CalendarEvent } from "../components/views/calendar/types";
import type { Customer } from "../components/views/customers/types";
import type { HomepageViewProps } from "../components/views/homepage/types";
import type { OrderType } from "../components/views/orders/types";
import type { Product } from "../components/views/products/types";
import { hasValidBackendUrl } from "../utils/presentationMode";

interface PageDataMap {
  orders: OrderType[];
  customers: Customer[];
  products: Product[];
  events: CalendarEvent[];
  analytics: AnalyticsViewProps["analyticsData"];
  homepage: HomepageViewProps["homepageData"];
}

type PageName = keyof PageDataMap;

const ENDPOINT_MAP: Record<PageName, string> = {
  analytics: "/api/data/analytics",
  events: "/api/data/events",
  customers: "/api/data/customers",
  homepage: "/api/data/homepage",
  orders: "/api/data/orders",
  products: "/api/data/products",
};

/**
 * Retrieves mock data from backendBackup.json for standalone mode.
 *
 * @template T - Page name type
 * @param {T} pageName - Page identifier
 * @returns {PageDataMap[T]} Mock data for the page
 * @private
 */
const getBackupData = <T extends PageName>(pageName: T): PageDataMap[T] => {
  const backupFilePath = path.join(
    process.cwd(),
    "public",
    "backendBackup.json",
  );

  const raw = fs.readFileSync(backupFilePath, "utf-8");
  const allData = JSON.parse(raw) as PageDataMap;

  return allData[pageName];
};

/**
 * Fetches dashboard data with automatic fallback to mock data.
 * Works in standalone mode (no backend) or connected mode (REST backend).
 *
 * @template T - Page name type
 * @param {T} pageName - Page identifier ('orders' | 'customers' | 'products' | 'events' | 'analytics' | 'homepage')
 * @returns {Promise<PageDataMap[T]>} Strongly-typed page data
 * @throws {Error} If the backend request fails
 *
 * @see {@link https://github.com/nellavio/nellavio-backend Backend setup}
 */
export const getData = async <T extends PageName>(
  pageName: T,
): Promise<PageDataMap[T]> => {
  if (!hasValidBackendUrl()) {
    return getBackupData(pageName);
  }

  return apiFetch<PageDataMap[T]>(ENDPOINT_MAP[pageName]);
};
