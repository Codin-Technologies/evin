import { randomBytes } from "node:crypto";
import { createClient } from "@/lib/supabase/server";

export const MAX_BYTES = 5 * 1024 * 1024;
const ZIP = [0x50, 0x4b, 0x03, 0x04]; // docx, xlsx and pptx are zip containers
const TYPES: Record<string, { mime: string; magic: number[] }> = {
  pdf: { mime: "application/pdf", magic: [0x25, 0x50, 0x44, 0x46] },
  jpg: { mime: "image/jpeg", magic: [0xff, 0xd8, 0xff] },
  jpeg: { mime: "image/jpeg", magic: [0xff, 0xd8, 0xff] },
  png: { mime: "image/png", magic: [0x89, 0x50, 0x4e, 0x47] },
  docx: { mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document", magic: ZIP },
  xlsx: { mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", magic: ZIP },
  pptx: { mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation", magic: ZIP },
};
export type Area = "applications" | "resources" | "submissions";
export const TYPE_HELP: Record<Area, string> = { applications: "PDF, JPG or PNG", resources: "PDF, Word, Excel, PowerPoint, JPG or PNG", submissions: "PDF, Word, Excel, PowerPoint, JPG or PNG" };
const allowed = (area: Area) => (area === "applications" ? ["pdf", "jpg", "jpeg", "png"] : Object.keys(TYPES));
const bucket: Record<Area, string> = {
  applications: "application-documents",
  resources: "course-materials",
  submissions: "assignment-submissions",
};

export async function saveUpload(file: File, area: Area, scope: { userId: string; parentId: string; programmeSlug?: string }, maxBytes = area === "resources" ? 15 * 1024 * 1024 : MAX_BYTES): Promise<{ ok: true; filename: string; storedName: string; mime: string; size: number } | { ok: false; error: string }> {
  if (!file || file.size === 0) return { ok: false, error: "Choose a file to upload." };
  if (file.size > maxBytes) return { ok: false, error: `The file is larger than ${Math.round(maxBytes / 1048576)} MB.` };
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  const type = allowed(area).includes(ext) ? TYPES[ext] : undefined;
  if (!type) return { ok: false, error: `Only ${TYPE_HELP[area]} files are accepted.` };
  const buf = Buffer.from(await file.arrayBuffer());
  if (!type.magic.every((b, i) => buf[i] === b)) return { ok: false, error: "The file content does not match its type." };
  if (!scope.userId || !scope.parentId || (area === "resources" && !scope.programmeSlug)) {
    return { ok: false, error: "The upload scope is incomplete." };
  }
  const prefix = area === "resources"
    ? `${scope.programmeSlug}/${scope.parentId}`
    : `${scope.userId}/${scope.parentId}`;
  const storedName = `${prefix}/${randomBytes(16).toString("hex")}.${ext}`;
  const { error } = await createClient().storage.from(bucket[area]).upload(storedName, buf, { contentType: type.mime, upsert: false });
  if (error) return { ok: false, error: "The file could not be uploaded. Please try again." };
  return { ok: true, filename: file.name.replace(/[^\w.\- ]+/g, "_").slice(0, 120), storedName, mime: type.mime, size: buf.length };
}

export async function readStored(storedName: string, area: Area): Promise<Buffer> {
  const { data, error } = await createClient().storage.from(bucket[area]).download(storedName);
  if (error) throw error;
  return Buffer.from(await data.arrayBuffer());
}

export async function removeStored(storedName: string, area: Area): Promise<void> {
  const { error } = await createClient().storage.from(bucket[area]).remove([storedName]);
  if (error) throw error;
}
