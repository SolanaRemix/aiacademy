/** Pure model-engineering rules. No database, no network, no training. */

export const DATASET_LICENSES = ["cc0", "mit", "apache-2.0", "owned", "public-domain"] as const;
export const TRAIN_METHODS = ["sft", "lora", "qlora"] as const;
export const PRECISIONS = ["fp16", "int8", "int4"] as const;

/** Size labels for class. No checkpoint is downloaded and none of these ids is an inference endpoint. */
export const STUDY_BASES = [
  { id: "study:1b", billion: 1, label: "1B-class open-weight study label" },
  { id: "study:7b", billion: 7, label: "7B-class open-weight study label" },
  { id: "study:8b", billion: 8, label: "8B-class open-weight study label" },
  { id: "study:13b", billion: 13, label: "13B-class open-weight study label" },
  { id: "study:70b", billion: 70, label: "70B-class open-weight study label" },
] as const;

export function studyBase(id: string) {
  return STUDY_BASES.find((item) => item.id === id) ?? null;
}

const SECRET = /(sk-|api[_-]?key\s*[:=]|bearer\s+[a-z0-9]|password\s*[:=])/i;
const EMAIL = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i;
const SSN = /\b\d{3}-\d{2}-\d{4}\b/;

export type DatasetRecord = Record<string, string>;
export type ValidationReport = {
  valid: number;
  invalid: number;
  duplicates: number;
  missing: number;
  schemaErrors: string[];
  tokenEstimate: number;
  tokenNote: string;
  warnings: string[];
  ready: boolean;
};

export function parseDataset(format: string, raw: string): { records: DatasetRecord[]; errors: string[] } {
  if (raw.length > 200_000) return { records: [], errors: ["The file is larger than 200,000 characters."] };
  if (format === "jsonl") return parseJsonl(raw);
  if (format === "csv") return parseCsv(raw);
  return { records: [], errors: ["Use JSONL or CSV."] };
}

function parseJsonl(raw: string): { records: DatasetRecord[]; errors: string[] } {
  const lines = raw.split(/\n/).map((line) => line.trim()).filter(Boolean);
  if (lines.length > 200) return { records: [], errors: ["More than 200 records. Split the file."] };
  const records: DatasetRecord[] = [];
  const errors: string[] = [];
  lines.forEach((line, index) => {
    try {
      const value = JSON.parse(line) as unknown;
      const record = asRecord(value);
      if (!record) errors.push(`Line ${index + 1} is not an object of strings.`);
      else records.push(record);
    } catch {
      errors.push(`Line ${index + 1} is not valid JSON.`);
    }
  });
  return { records, errors };
}

function parseCsv(raw: string): { records: DatasetRecord[]; errors: string[] } {
  const rows = parseCsvRows(raw);
  if (rows.length < 2) return { records: [], errors: ["CSV needs a header and at least one row."] };
  if (rows.length > 201) return { records: [], errors: ["More than 200 records. Split the file."] };
  const header = rows[0]?.map((cell) => cell.slice(0, 40)) ?? [];
  if (new Set(header).size !== header.length) return { records: [], errors: ["CSV headers must be unique."] };
  const records: DatasetRecord[] = [];
  const errors: string[] = [];
  rows.slice(1).forEach((row, index) => {
    if (row.length !== header.length) {
      errors.push(`Row ${index + 2} has ${row.length} cells, expected ${header.length}.`);
      return;
    }
    const record: DatasetRecord = {};
    header.forEach((key, cell) => {
      record[key] = (row[cell] ?? "").slice(0, 4000);
    });
    records.push(record);
  });
  return { records, errors };
}

function parseCsvRows(raw: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < raw.length; i += 1) {
    const char = raw[i];
    if (quoted && char === "\"" && raw[i + 1] === "\"") {
      cell += "\"";
      i += 1;
    } else if (char === "\"") quoted = !quoted;
    else if (char === "," && !quoted) {
      row.push(cell);
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && raw[i + 1] === "\n") i += 1;
      row.push(cell);
      if (row.some((item) => item.length)) rows.push(row);
      row = [];
      cell = "";
    } else cell += char;
  }
  row.push(cell);
  if (row.some((item) => item.length)) rows.push(row);
  return rows;
}

function asRecord(value: unknown): DatasetRecord | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const record: DatasetRecord = {};
  for (const [key, entry] of Object.entries(value)) {
    if (typeof entry !== "string" || key.length > 40) return null;
    record[key] = entry.slice(0, 4000);
  }
  return record;
}

export function validateDataset(records: DatasetRecord[], license: string): ValidationReport {
  const schemaErrors: string[] = [];
  const warnings: string[] = [];
  if (!DATASET_LICENSES.includes(license as (typeof DATASET_LICENSES)[number])) {
    schemaErrors.push("Choose a license: cc0, mit, apache-2.0, owned, or public-domain.");
  }
  let invalid = 0;
  let duplicates = 0;
  let missing = 0;
  const seen = new Set<string>();
  for (const record of records) {
    const text = record.text?.trim() || record.instruction?.trim() || record.messages?.trim() || "";
    if (!text) {
      missing += 1;
      invalid += 1;
      continue;
    }
    const blob = JSON.stringify(record);
    if (SECRET.test(blob) || EMAIL.test(blob) || SSN.test(blob)) {
      invalid += 1;
      schemaErrors.push("A record looks like a secret, an email, or a government id. Remove it before training.");
      continue;
    }
    const key = blob.toLowerCase().replace(/\s+/g, " ");
    if (seen.has(key)) {
      duplicates += 1;
      continue;
    }
    seen.add(key);
  }
  if (records.length < 3) warnings.push("Add at least 3 records so a train, validation, and test split exists.");
  const ready = records.length >= 3 && invalid === 0 && duplicates === 0 && schemaErrors.length === 0;
  const chars = records.reduce((sum, record) => sum + Object.values(record).join(" ").length, 0);
  return {
    valid: Math.max(0, records.length - invalid - duplicates),
    invalid,
    duplicates,
    missing,
    schemaErrors: [...new Set(schemaErrors)].slice(0, 8),
    tokenEstimate: Math.ceil(chars / 4),
    tokenNote: "Estimated as characters divided by 4. This is not a model tokenizer.",
    warnings,
    ready,
  };
}

export function splitCounts(count: number): { train: number; validation: number; test: number } {
  if (count < 3) return { train: count, validation: 0, test: 0 };
  const test = Math.max(1, Math.floor(count * 0.1));
  const validation = Math.max(1, Math.floor(count * 0.1));
  const train = count - validation - test;
  return { train, validation, test };
}

export function validateTraining(input: { method: string; learningRate: number; epochs: number; batchSize: number; loraRank: number; maxSequence: number }): { ok: boolean; errors: string[] } {
  const errors: string[] = [];
  if (!TRAIN_METHODS.includes(input.method as (typeof TRAIN_METHODS)[number])) errors.push("Method must be sft, lora, or qlora.");
  if (!(input.learningRate > 0 && input.learningRate <= 0.01)) errors.push("Learning rate must be greater than 0 and at most 0.01.");
  if (!Number.isInteger(input.epochs) || input.epochs < 1 || input.epochs > 3) errors.push("Epochs must be an integer from 1 to 3 in this studio.");
  if (!Number.isInteger(input.batchSize) || input.batchSize < 1 || input.batchSize > 8) errors.push("Batch size must be an integer from 1 to 8.");
  if ((input.method === "lora" || input.method === "qlora") && ![4, 8, 16].includes(input.loraRank)) errors.push("LoRA rank must be 4, 8, or 16.");
  if (![256, 512, 1024].includes(input.maxSequence)) errors.push("Maximum sequence length must be 256, 512, or 1024.");
  return { ok: errors.length === 0, errors };
}

export type BackendStatus = { id: string; env: string; configured: boolean; note: string };

export function trainingBackends(env: Record<string, string | undefined>): BackendStatus[] {
  const specs = [
    { id: "huggingface", env: "HF_TOKEN", note: "No Hugging Face job is submitted unless HF_TOKEN is set. Transformers, PEFT, TRL, and PyTorch are not installed here." },
    { id: "together", env: "TOGETHER_API_KEY", note: "No Together fine-tune call is made unless TOGETHER_API_KEY is set." },
  ];
  return specs.map((item) => ({ ...item, configured: Boolean(env[item.env]) }));
}

export function hostingBackends(env: Record<string, string | undefined>): BackendStatus[] {
  return [
    { id: "huggingface-inference", env: "HF_TOKEN", configured: Boolean(env.HF_TOKEN), note: "No inference endpoint is created unless a hosting credential and a real artifact both exist." },
  ];
}

export function anyConfigured(backends: BackendStatus[]): boolean {
  return backends.some((item) => item.configured);
}

export type WeightEstimate = {
  weightGib: number;
  estimated: true;
  measured: false;
  price: null;
  priceNote: string;
  fit: string;
  assumptions: string[];
  source: string;
  checked: string;
};

export function estimateWeights(parametersBillion: number, precision: string): { ok: true; estimate: WeightEstimate } | { ok: false; error: string } {
  if (!(parametersBillion > 0 && parametersBillion <= 80)) return { ok: false, error: "Parameter count must be greater than 0 and at most 80 billion for this planner." };
  if (!PRECISIONS.includes(precision as (typeof PRECISIONS)[number])) return { ok: false, error: "Precision must be fp16, int8, or int4." };
  const bytes = precision === "fp16" ? 2 : precision === "int8" ? 1 : 0.5;
  const gib = (parametersBillion * 1e9 * bytes) / (1024 ** 3);
  return {
    ok: true,
    estimate: {
      weightGib: Number(gib.toFixed(2)),
      estimated: true,
      measured: false,
      price: null,
      priceNote: "No provider price list was queried. Cost is not invented.",
      fit: "Not validated against a GPU. Training also needs optimizer state and activations, which this figure does not include.",
      assumptions: [
        "Counts stored weights only.",
        "fp16 is 2 bytes, int8 is 1 byte, and int4 is 0.5 bytes per parameter.",
        "1 GiB is 1024 cubed bytes.",
      ],
      source: "Academy teaching formula, not a vendor specification.",
      checked: "2026-11-28",
    },
  };
}

export function deployGate(model: { artifactKind: string; evaluationStatus: string; securityStatus: string }): { ok: boolean; reason: string } {
  if (model.artifactKind !== "live_artifact") return { ok: false, reason: "No trained artifact exists. A simulation record cannot be deployed." };
  if (model.evaluationStatus !== "approved") return { ok: false, reason: "Evaluation is not approved. A finished job is not enough." };
  if (model.securityStatus !== "reviewed") return { ok: false, reason: "Security review is not recorded." };
  return { ok: true, reason: "Eligible to request a host. The host must still accept the job." };
}

export const CARD_FIELDS = ["intended", "outOfScope", "methodology", "results", "limitations", "safety", "deployment"] as const;

export function cardComplete(card: Record<string, string>): boolean {
  return CARD_FIELDS.every((key) => (card[key] || "").trim().length >= 12);
}
