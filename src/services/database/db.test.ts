import "fake-indexeddb/auto";
import { afterEach, describe, expect, it } from "vitest";
import { db } from "./db";

afterEach(async () => {
  db.close();
  await db.delete();
});

describe("VITAL360 local database", () => {
  it("opens a versioned local database", async () => {
    await db.open();
    expect(db.name).toBe("vital360-local");
    expect(db.tables.map((table) => table.name)).toContain("weightLogs");
  });

  it("stores and retrieves a weight log", async () => {
    await db.open();
    await db.weightLogs.add({
      id: "weight-test",
      valueKg: 80,
      measuredAt: "2026-01-01T08:00:00.000Z",
    });
    const saved = await db.weightLogs.get("weight-test");
    expect(saved?.valueKg).toBe(80);
  });
});