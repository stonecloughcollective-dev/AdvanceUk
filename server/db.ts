import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertSupporter, InsertUser, InsertIssue, InsertSignature, InsertSurvey, supporters, users, issues, signatures, surveys } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

/**
 * Add a new supporter to the campaign
 */
export async function addSupporter(supporter: InsertSupporter) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const result = await db.insert(supporters).values(supporter);
  return result;
}

/**
 * Get all supporters
 */
export async function getAllSupporters() {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  return await db.select().from(supporters);
}

/**
 * Add a new community issue
 */
export async function addIssue(issue: InsertIssue) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const result = await db.insert(issues).values(issue);
  return result;
}

/**
 * Get all issues, optionally filtered by category
 */
export async function getIssues(category?: string) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  if (category) {
    return await db.select().from(issues).where(eq(issues.category, category as any));
  }
  return await db.select().from(issues);
}

/**
 * Add a new signature to the SKCC Constitution
 */
export async function addSignature(signature: InsertSignature) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const result = await db.insert(signatures).values(signature);
  return result;
}

/**
 * Get all signatures
 */
export async function getSignatures() {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  return await db.select().from(signatures);
}

/**
 * Get signature count for SKCC
 */
export async function getSignatureCount() {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const result = await db.select().from(signatures);
  return result.length;
}


/**
 * Add a new survey response
 */
export async function addSurvey(survey: InsertSurvey) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const result = await db.insert(surveys).values(survey);
  return result;
}

/**
 * Get all surveys
 */
export async function getSurveys() {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  return await db.select().from(surveys);
}

/**
 * Get survey statistics for dashboard
 */
export async function getSurveyStats() {
  const db = await getDb();
  if (!db) {
    throw new Error("Database not available");
  }

  const allSurveys = await db.select().from(surveys);
  
  const housingHighPriority = allSurveys.filter(s => s.housingPriority === "Very High" || s.housingPriority === "High").length;
  const greenspaceHighPriority = allSurveys.filter(s => s.greenspacePriority === "Very High" || s.greenspacePriority === "High").length;
  const youthHighPriority = allSurveys.filter(s => s.youthPriority === "Very High" || s.youthPriority === "High").length;

  return {
    totalResponses: allSurveys.length,
    housingHighPriority,
    greenspaceHighPriority,
    youthHighPriority,
  };
}
