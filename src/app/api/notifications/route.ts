import fs from "fs";
import { NextResponse } from "next/server";
import path from "path";

import type { Notification } from "@/components/layout/navbar/hooks/useNotificationsData";
import { apiFetch } from "@/services/apiFetch";
import { hasValidBackendUrl } from "@/utils/presentationMode";

/**
 * Notifications API route. Reads from backendBackup.json when no valid
 * backend URL is configured, otherwise queries the backend and returns
 * an empty list when the backend request fails.
 */
export async function GET() {
  try {
    if (!hasValidBackendUrl()) {
      const filePath = path.join(process.cwd(), "public", "backendBackup.json");
      const fileContent = fs.readFileSync(filePath, "utf-8");
      const allData = JSON.parse(fileContent);

      if (!allData.notifications) {
        throw new Error("No notifications found in backup data");
      }

      return NextResponse.json(allData.notifications);
    }

    try {
      const notifications = await apiFetch<Notification[]>(
        "/api/data/notifications",
      );

      return NextResponse.json(notifications);
    } catch (backendError: unknown) {
      console.warn(
        "[Backend Failed] Returning empty notifications list:",
        backendError,
      );
      return NextResponse.json([]);
    }
  } catch (error: unknown) {
    console.error("Error in notifications API route:", error);
    return NextResponse.json(
      { error: "Failed to fetch notifications" },
      { status: 500 },
    );
  }
}
