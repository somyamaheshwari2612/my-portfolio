import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { dataSchemas } from "../schemas/data-schemas.mjs";

const dataDir = path.join(process.cwd(), "data");
const jsonFiles = fs
  .readdirSync(dataDir)
  .filter((file) => file.endsWith(".json"))
  .sort();

const ids = new Map();
const relatedRefs = [];
const errors = [];

function visit(value, file, trail = []) {
  if (Array.isArray(value)) {
    value.forEach((item, index) => visit(item, file, [...trail, String(index)]));
    return;
  }

  if (!value || typeof value !== "object") {
    return;
  }

  if (typeof value.id === "string") {
    if (ids.has(value.id)) {
      errors.push(
        `Duplicate id "${value.id}" in ${file} and ${ids.get(value.id)}`
      );
    } else {
      ids.set(value.id, `${file}:${trail.join(".") || "$"}`);
    }
  }

  for (const [key, child] of Object.entries(value)) {
    if (key === "relatedIds") {
      if (!Array.isArray(child)) {
        errors.push(`${file}:${trail.join(".") || "$"} relatedIds must be an array`);
      } else {
        child.forEach((relatedId) => {
          if (typeof relatedId !== "string") {
            errors.push(`${file}:${trail.join(".") || "$"} relatedIds contains a non-string value`);
          } else {
            relatedRefs.push({ file, trail: trail.join(".") || "$", relatedId });
          }
        });
      }
    }

    visit(child, file, [...trail, key]);
  }
}

for (const file of jsonFiles) {
  const filePath = path.join(dataDir, file);

  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8"));
    const schema = dataSchemas[file];

    if (!schema) {
      errors.push(`${file} does not have a registered schema`);
    } else {
      const result = schema.safeParse(parsed);
      if (!result.success) {
        for (const issue of result.error.issues) {
          errors.push(`${file}:${issue.path.join(".") || "$"} ${issue.message}`);
        }
      }
    }

    visit(parsed, file);
  } catch (error) {
    errors.push(`${file} is not valid JSON: ${error.message}`);
  }
}

for (const ref of relatedRefs) {
  if (!ids.has(ref.relatedId)) {
    errors.push(
      `${ref.file}:${ref.trail} references missing relatedId "${ref.relatedId}"`
    );
  }
}

if (errors.length > 0) {
  console.error("Data validation failed:");
  errors.forEach((error) => console.error(`- ${error}`));
  process.exit(1);
}

console.log(`Validated ${jsonFiles.length} data files against schemas.`);
console.log(`Found ${ids.size} ids and ${relatedRefs.length} relatedIds.`);
