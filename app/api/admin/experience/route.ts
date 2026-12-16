import { MongoServerError } from "mongodb";
import { api } from "@/lib/api";
import { ApiError, checkOrigin, limitedJson, requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { experienceSchema } from "@/lib/validation";

export async function PUT(request: Request) {
  return api(async () => {
    checkOrigin(request);
    await requireAdmin();
    // Allow the full list of 25 descriptions, including multi-byte text.
    const { experience, revision } = experienceSchema.parse(
      await limitedJson(request, 160 * 1024),
    );
    const collection = (await db()).collection("settings");
    // Older profiles and newly seeded databases have no revision yet.
    const filter =
      revision === 0
        ? { key: "site", experienceRevision: { $exists: false } }
        : { key: "site", experienceRevision: revision };
    try {
      const result = await collection.updateOne(
        filter,
        {
          $set: { experience },
          $inc: { experienceRevision: 1 },
        },
        { upsert: revision === 0 },
      );
      if (result.matchedCount || result.upsertedCount) {
        return { experience, revision: revision + 1 };
      }
    } catch (error) {
      if (!(error instanceof MongoServerError && error.code === 11000))
        throw error;
    }
    throw new ApiError(
      409,
      "Pengalaman sudah diedit di tab lain. Muat ulang halaman untuk melihat versi terbaru.",
    );
  });
}
