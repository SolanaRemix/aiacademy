//#region node_modules/.nitro/vite/services/ssr/assets/models-ChwuQh0B.js
/** Pure model-engineering rules. No database, no network, no training. */
var DATASET_LICENSES = [
	"cc0",
	"mit",
	"apache-2.0",
	"owned",
	"public-domain"
];
var TRAIN_METHODS = [
	"sft",
	"lora",
	"qlora"
];
var PRECISIONS = [
	"fp16",
	"int8",
	"int4"
];
/** Size labels for class. No checkpoint is downloaded and none of these ids is an inference endpoint. */
var STUDY_BASES = [
	{
		id: "study:1b",
		billion: 1,
		label: "1B-class open-weight study label"
	},
	{
		id: "study:7b",
		billion: 7,
		label: "7B-class open-weight study label"
	},
	{
		id: "study:8b",
		billion: 8,
		label: "8B-class open-weight study label"
	},
	{
		id: "study:13b",
		billion: 13,
		label: "13B-class open-weight study label"
	},
	{
		id: "study:70b",
		billion: 70,
		label: "70B-class open-weight study label"
	}
];
function studyBase(id) {
	return STUDY_BASES.find((item) => item.id === id) ?? null;
}
var SECRET = /(sk-|api[_-]?key\s*[:=]|bearer\s+[a-z0-9]|password\s*[:=])/i;
var EMAIL = /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i;
var SSN = /\b\d{3}-\d{2}-\d{4}\b/;
function parseDataset(format, raw) {
	if (raw.length > 2e5) return {
		records: [],
		errors: ["The file is larger than 200,000 characters."]
	};
	if (format === "jsonl") return parseJsonl(raw);
	if (format === "csv") return parseCsv(raw);
	return {
		records: [],
		errors: ["Use JSONL or CSV."]
	};
}
function parseJsonl(raw) {
	const lines = raw.split(/\n/).map((line) => line.trim()).filter(Boolean);
	if (lines.length > 200) return {
		records: [],
		errors: ["More than 200 records. Split the file."]
	};
	const records = [];
	const errors = [];
	lines.forEach((line, index) => {
		try {
			const record = asRecord(JSON.parse(line));
			if (!record) errors.push(`Line ${index + 1} is not an object of strings.`);
			else records.push(record);
		} catch {
			errors.push(`Line ${index + 1} is not valid JSON.`);
		}
	});
	return {
		records,
		errors
	};
}
function parseCsv(raw) {
	const rows = parseCsvRows(raw);
	if (rows.length < 2) return {
		records: [],
		errors: ["CSV needs a header and at least one row."]
	};
	if (rows.length > 201) return {
		records: [],
		errors: ["More than 200 records. Split the file."]
	};
	const header = rows[0]?.map((cell) => cell.slice(0, 40)) ?? [];
	if (new Set(header).size !== header.length) return {
		records: [],
		errors: ["CSV headers must be unique."]
	};
	const records = [];
	const errors = [];
	rows.slice(1).forEach((row, index) => {
		if (row.length !== header.length) {
			errors.push(`Row ${index + 2} has ${row.length} cells, expected ${header.length}.`);
			return;
		}
		const record = {};
		header.forEach((key, cell) => {
			record[key] = (row[cell] ?? "").slice(0, 4e3);
		});
		records.push(record);
	});
	return {
		records,
		errors
	};
}
function parseCsvRows(raw) {
	const rows = [];
	let row = [];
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
function asRecord(value) {
	if (!value || typeof value !== "object" || Array.isArray(value)) return null;
	const record = {};
	for (const [key, entry] of Object.entries(value)) {
		if (typeof entry !== "string" || key.length > 40) return null;
		record[key] = entry.slice(0, 4e3);
	}
	return record;
}
function validateDataset(records, license) {
	const schemaErrors = [];
	const warnings = [];
	if (!DATASET_LICENSES.includes(license)) schemaErrors.push("Choose a license: cc0, mit, apache-2.0, owned, or public-domain.");
	let invalid = 0;
	let duplicates = 0;
	let missing = 0;
	const seen = /* @__PURE__ */ new Set();
	for (const record of records) {
		if (!(record.text?.trim() || record.instruction?.trim() || record.messages?.trim() || "")) {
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
		ready
	};
}
function splitCounts(count) {
	if (count < 3) return {
		train: count,
		validation: 0,
		test: 0
	};
	const test = Math.max(1, Math.floor(count * .1));
	const validation = Math.max(1, Math.floor(count * .1));
	return {
		train: count - validation - test,
		validation,
		test
	};
}
function validateTraining(input) {
	const errors = [];
	if (!TRAIN_METHODS.includes(input.method)) errors.push("Method must be sft, lora, or qlora.");
	if (!(input.learningRate > 0 && input.learningRate <= .01)) errors.push("Learning rate must be greater than 0 and at most 0.01.");
	if (!Number.isInteger(input.epochs) || input.epochs < 1 || input.epochs > 3) errors.push("Epochs must be an integer from 1 to 3 in this studio.");
	if (!Number.isInteger(input.batchSize) || input.batchSize < 1 || input.batchSize > 8) errors.push("Batch size must be an integer from 1 to 8.");
	if ((input.method === "lora" || input.method === "qlora") && ![
		4,
		8,
		16
	].includes(input.loraRank)) errors.push("LoRA rank must be 4, 8, or 16.");
	if (![
		256,
		512,
		1024
	].includes(input.maxSequence)) errors.push("Maximum sequence length must be 256, 512, or 1024.");
	return {
		ok: errors.length === 0,
		errors
	};
}
function trainingBackends(env) {
	return [{
		id: "huggingface",
		env: "HF_TOKEN",
		note: "No Hugging Face job is submitted unless HF_TOKEN is set. Transformers, PEFT, TRL, and PyTorch are not installed here."
	}, {
		id: "together",
		env: "TOGETHER_API_KEY",
		note: "No Together fine-tune call is made unless TOGETHER_API_KEY is set."
	}].map((item) => ({
		...item,
		configured: Boolean(env[item.env])
	}));
}
function hostingBackends(env) {
	return [{
		id: "huggingface-inference",
		env: "HF_TOKEN",
		configured: Boolean(env.HF_TOKEN),
		note: "No inference endpoint is created unless a hosting credential and a real artifact both exist."
	}];
}
function anyConfigured(backends) {
	return backends.some((item) => item.configured);
}
function estimateWeights(parametersBillion, precision) {
	if (!(parametersBillion > 0 && parametersBillion <= 80)) return {
		ok: false,
		error: "Parameter count must be greater than 0 and at most 80 billion for this planner."
	};
	if (!PRECISIONS.includes(precision)) return {
		ok: false,
		error: "Precision must be fp16, int8, or int4."
	};
	const bytes = precision === "fp16" ? 2 : precision === "int8" ? 1 : .5;
	const gib = parametersBillion * 1e9 * bytes / 1024 ** 3;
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
				"1 GiB is 1024 cubed bytes."
			],
			source: "Academy teaching formula, not a vendor specification.",
			checked: "2026-11-28"
		}
	};
}
function deployGate(model) {
	if (model.artifactKind !== "live_artifact") return {
		ok: false,
		reason: "No trained artifact exists. A simulation record cannot be deployed."
	};
	if (model.evaluationStatus !== "approved") return {
		ok: false,
		reason: "Evaluation is not approved. A finished job is not enough."
	};
	if (model.securityStatus !== "reviewed") return {
		ok: false,
		reason: "Security review is not recorded."
	};
	return {
		ok: true,
		reason: "Eligible to request a host. The host must still accept the job."
	};
}
var CARD_FIELDS = [
	"intended",
	"outOfScope",
	"methodology",
	"results",
	"limitations",
	"safety",
	"deployment"
];
function cardComplete(card) {
	return CARD_FIELDS.every((key) => (card[key] || "").trim().length >= 12);
}
//#endregion
export { cardComplete as a, hostingBackends as c, studyBase as d, trainingBackends as f, anyConfigured as i, parseDataset as l, validateTraining as m, PRECISIONS as n, deployGate as o, validateDataset as p, STUDY_BASES as r, estimateWeights as s, DATASET_LICENSES as t, splitCounts as u };
