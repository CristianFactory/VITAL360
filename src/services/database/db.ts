import Dexie, { type EntityTable } from "dexie";

export interface Profile {
  id: "local";
  displayName?: string;
  birthDate?: string;
  heightCm?: number;
  preferredLanguage: "es" | "en" | "fr" | "eu" | "de" | "pt";
  createdAt: string;
  updatedAt: string;
}
export interface Goal {
  id: string;
  type: "weight" | "steps" | "water" | "sleep" | "activity";
  target: number;
  unit: string;
  active: boolean;
  createdAt: string;
}
export interface WeightLog { id: string; valueKg: number; measuredAt: string; note?: string; }
export interface WaterLog { id: string; amountMl: number; recordedAt: string; }
export interface MealLog {
  id: string;
  mealType: "breakfast" | "lunch" | "dinner" | "snack";
  eatenAt: string;
  note?: string;
  estimated: boolean;
}
export interface ActivityLog {
  id: string;
  activityType: string;
  durationMinutes: number;
  distanceMeters?: number;
  recordedAt: string;
}
export interface SleepLog {
  id: string;
  startedAt: string;
  endedAt: string;
  quality?: 1 | 2 | 3 | 4 | 5;
  note?: string;
}
export interface HealthRecord {
  id: string;
  kind: "blood-pressure" | "heart-rate" | "temperature" | "glucose" | "oxygen" | "other";
  value: number;
  secondaryValue?: number;
  unit: string;
  measuredAt: string;
  note?: string;
}

class VitalDatabase extends Dexie {
  profiles!: EntityTable<Profile, "id">;
  goals!: EntityTable<Goal, "id">;
  weightLogs!: EntityTable<WeightLog, "id">;
  waterLogs!: EntityTable<WaterLog, "id">;
  meals!: EntityTable<MealLog, "id">;
  activityLogs!: EntityTable<ActivityLog, "id">;
  sleepLogs!: EntityTable<SleepLog, "id">;
  healthRecords!: EntityTable<HealthRecord, "id">;

  constructor() {
    super("vital360-local");
    this.version(1).stores({
      profiles: "id, preferredLanguage",
      goals: "id, type, active, createdAt",
      weightLogs: "id, measuredAt",
      waterLogs: "id, recordedAt",
      meals: "id, mealType, eatenAt",
      activityLogs: "id, activityType, recordedAt",
      sleepLogs: "id, startedAt, endedAt",
      healthRecords: "id, kind, measuredAt",
    });
  }
}
export const db = new VitalDatabase();