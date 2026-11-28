import type { CourseSeed, Question, SchoolSeed } from "./curriculum";
import type { AutoRules } from "./rules";

const q = (prompt: string, choices: string[], answer: number, explanation: string): Question => ({ prompt, choices, answer, explanation });

function lesson(slug: string, title: string, minutes: number, objectives: string, body: string, check: Question) {
  return { slug, title, minutes, objectives, body, check };
}

function course(
  slug: string,
  title: string,
  summary: string,
  objectives: string,
  prerequisites: string,
  difficulty: string,
  minutes: number,
  tier: CourseSeed["tier"],
  certKey: string | null,
  sort: number,
  lessons: CourseSeed["lessons"],
  exam: Question[],
): CourseSeed {
  return {
    slug,
    school: "custom-models",
    title,
    summary,
    objectives,
    prerequisites,
    difficulty,
    minutes,
    tier,
    certKey,
    passPercent: 80,
    sort,
    lessons,
    examTitle: `${title} examination`,
    examMinutes: 15,
    exam,
  };
}

export const V14_SCHOOLS: SchoolSeed[] = [
  {
    slug: "custom-models",
    code: "P",
    title: "Custom AI Models & Model Engineering",
    summary: "Train intelligence only when a real backend confirms it. This school teaches datasets, customization, evaluation, and hosting without pretending a simulation changed weights.",
    sort: 16,
  },
];

/** Track codes for this school. They are not enrollable courses. V1.2 already used A01–F09 for a different unpublished roadmap. */
export const V14_ROADMAP: { code: string; track: string; title: string; status: "unpublished" }[] = [
  ["A", ["How large language models work", "Transformer architecture", "Tokens, embeddings, and context", "Attention mechanisms", "Pretraining and post-training", "Inference and generation", "Open-weight versus closed-weight", "Parameters and quantization", "Multimodal architectures", "Evaluation fundamentals"]],
  ["B", ["Dataset fundamentals", "Collection and licensing", "Cleaning", "Deduplication", "Labeling", "Instruction datasets", "Conversation datasets", "Splits", "Leakage prevention", "Versioning"]],
  ["C", ["Prompting versus fine-tuning", "Retrieval versus fine-tuning", "Supervised fine-tuning", "Parameter-efficient fine-tuning", "LoRA", "QLoRA", "Adapters", "Quantization", "Training configuration", "Checkpoints", "Failures and recovery", "Artifacts"]],
  ["D", ["Evaluation datasets", "Baseline evaluation", "Fine-tuned evaluation", "Task performance", "Instruction following", "Hallucination checks", "Bias and safety", "Regression tests", "Human evaluation", "Release criteria"]],
  ["E", ["Serving fundamentals", "GPU infrastructure", "CPU and GPU inference", "Quantization for serving", "Inference APIs", "Endpoints", "Autoscaling", "Streaming", "Monitoring", "Cost and performance"]],
  ["F", ["Distributed training", "GPU memory", "Multi-GPU training", "Batching", "Caching", "Model routing", "Quantization strategies", "Production monitoring", "Governance", "Model platforms"]],
].flatMap(([track, titles]) => (titles as string[]).map((title, index) => ({
  code: `P-${track}${String(index + 1).padStart(2, "0")}`,
  track: String(track),
  title,
  status: "unpublished" as const,
})));

export const V14_COURSES: CourseSeed[] = [
  course(
    "cm-foundations",
    "AI Model Foundations",
    "What a model is, how a training run differs from a prompt, and why open weights are not the same thing as a hosted chat product.",
    "Explain parameters, tokens, and the difference between a checkpoint and an API. Refuse to call a prompt a training job.",
    "None.",
    "beginner",
    40,
    "free",
    "custom-model-foundation",
    90,
    [
      lesson(
        "what-a-model-is",
        "What a model is",
        20,
        "Separate weights, a serving program, and a chat product.",
        "A language model is a file of learned parameters plus the code that turns tokens into the next token. The chat window you type into is a product. The HTTP API is another product. Neither one is the training run that produced the parameters.\n\nPretraining predicts tokens on a large corpus. Post-training, including instruction tuning, changes later behavior on a narrower dataset. A prompt changes one request. Retrieval adds source text to that request. None of those three writes a new checkpoint unless a training job actually runs and the backend returns an artifact.\n\nThis academy will say SIMULATION when no worker is configured. A simulation stores your settings. It does not move a loss number, a GPU meter, or a weight.",
        q("A prompt changes:", ["The stored weights.", "One request, not the checkpoint.", "The GPU driver.", "The dataset license."], 1, "Prompting is not training."),
      ),
      lesson(
        "open-and-closed",
        "Open weights and closed APIs",
        20,
        "Read a model card before you plan a fine-tune.",
        "Open-weight means the provider published the parameters under a license you can read. Closed-weight means you can call an API and you do not receive the file. A license to call an API is not a license to fine-tune the hidden weights.\n\nParameter count, context length, and price are claims. Record them only from a page you opened, with the date. This school does not ship a secret ranking. Quantization stores the same network with fewer bits. It is not a new training run unless you then train.\n\nFoundation-model training from scratch is an infrastructure project with a large corpus and many accelerators. It is not the first exercise in this school.",
        q("Open-weight means:", ["The chat product is free.", "Parameters were published under a license you can read.", "Fine-tuning is already finished.", "The academy hosts the file."], 1, "Open weights are a published checkpoint, not a promise of hosting."),
      ),
    ],
    [
      q("Retrieval-augmented generation:", ["Updates weights.", "Puts source text into a request.", "Is a GPU.", "Replaces a license."], 1, "RAG is not fine-tuning."),
      q("A simulation in this school:", ["Trains a LoRA overnight.", "Stores settings and does not change weights.", "Publishes a public endpoint.", "Is a benchmark win."], 1, "The label SIMULATION means no worker ran."),
      q("From-scratch pretraining is:", ["The beginner lab.", "An advanced infrastructure topic.", "The same as a prompt.", "Automatic on upload."], 1, "Scale is the point of that warning."),
    ],
  ),
  course(
    "cm-datasets",
    "Dataset Engineering",
    "Build a small dataset you have rights to, validate the schema, and refuse secrets.",
    "Produce JSONL or CSV with a license, no duplicate rows, and a real split.",
    "AI Model Foundations or equivalent.",
    "intermediate",
    45,
    "pro",
    "dataset-engineer",
    91,
    [
      lesson(
        "dataset-shape",
        "Shape and license",
        20,
        "Every training row needs a text field and a license you can defend.",
        "This studio accepts JSONL objects or CSV rows. A usable row has text, instruction, or messages as a string. Other fields are kept, but a row with none of those three is invalid.\n\nThe license is one of cc0, mit, apache-2.0, owned, or public-domain. Owned means you created it or you have written permission. Copyrighted text, customer dumps, and scraped personal data are not accepted. The validator rejects emails, government-id patterns, and strings that look like API keys. An invalid dataset is never marked ready.\n\nTwo hundred records and 200,000 characters is the cap. That is a teaching set, not a foundation corpus.",
        q("A row is invalid when:", ["It includes the word model.", "It has no text, instruction, or messages field.", "It is JSON.", "It has a license."], 1, "The schema requires one of those fields."),
      ),
      lesson(
        "quality-and-splits",
        "Duplicates, leakage, and splits",
        25,
        "Keep a held-out slice and do not train on the test.",
        "Duplicate rows are the same JSON after spacing is collapsed. They do not count as new evidence. The studio reports them and withholds the ready flag until you delete them.\n\nA split needs at least three rows: most for training, and at least one validation row and one test row. The test row is for evaluation after training. If you tune on the test row, the score is leakage, not a result.\n\nToken counts shown here are characters divided by four. That is an estimate so you can see size. It is not the tokenizer of any provider. Versioning stores the body you saved. Deleting the dataset deletes the versions you own. Another student cannot read them.",
        q("The ready flag stays off when:", ["The license is apache-2.0.", "Duplicates remain or a required field is missing.", "You used JSONL.", "The estimate uses characters."], 1, "Ready means valid, unique, licensed, and large enough to split."),
      ),
    ],
    [
      q("Owned as a license means:", ["The web page was public.", "You created the text or have permission.", "The model is open-weight.", "Emails are allowed."], 1, "Provenance is yours to state."),
      q("Characters divided by four is:", ["A provider tokenizer.", "A labeled estimate.", "A training loss.", "Proof of quality."], 1, "Say estimated."),
      q("Leakage is:", ["A duplicate license.", "Evaluating on rows the training run already used.", "A short prompt.", "An unpublished course."], 1, "Hold out the test rows."),
    ],
  ),
  course(
    "cm-customization",
    "Model Customization",
    "Choose a method the backend actually supports. If no backend is configured, the run stays a simulation.",
    "Configure LoRA or supervised fine-tuning without inventing a checkpoint.",
    "Dataset Engineering recommended.",
    "advanced",
    50,
    "professional",
    "finetune-engineer",
    92,
    [
      lesson(
        "three-different-tools",
        "Prompt, retrieval, and a training job",
        25,
        "Use the tool that matches the failure.",
        "If the model ignores a format, fix the prompt and check it. If it lacks a private fact, retrieve a note you own. If the style is still wrong across many examples and you have rights to a dataset, then a fine-tune is the candidate. Supervised fine-tuning shows input and target pairs. LoRA trains a small adapter. QLoRA does that while the base weights stay quantized. Full fine-tuning updates more of the network and needs more memory.\n\nThis studio accepts learning rate, epochs from 1 to 3, batch size from 1 to 8, LoRA ranks 4, 8, or 16, and sequence lengths 256, 512, or 1024. Other knobs are not exposed, because no worker here implements them. A live submit requires a configured backend. Otherwise the job is stored as SIMULATION. Progress, GPU time, and loss stay empty.",
        q("LoRA is:", ["A prompt template.", "A small set of trained adapter weights.", "A vector database.", "A certificate."], 1, "LoRA is parameter-efficient training, and only if a job runs."),
      ),
      lesson(
        "checkpoints",
        "Checkpoints and failed jobs",
        25,
        "A job id is not an artifact.",
        "A checkpoint is a file the trainer wrote. This app does not write one when the backend is absent. The registry can store a simulation record so you can practice the paperwork: base model name, dataset version, method, and a model card. The artifact kind is simulation_record. Deployment status stays not deployable.\n\nA failed live job, if a backend exists later, should keep the error the backend returned. Retry creates a new job. It does not rewrite the failed one into success. Cancel on a job that was never submitted does not pretend to stop a GPU.",
        q("A simulation record:", ["Is a public weight file.", "Is paperwork. It is not deployable.", "Lowers training loss.", "Passes evaluation automatically."], 1, "Registration is not training."),
      ),
    ],
    [
      q("Epochs in this studio are capped at:", ["100.", "3.", "The dataset row count.", "Whatever the browser sends."], 1, "The server rejects a larger number."),
      q("QLoRA still requires:", ["Only a prompt.", "A training job. Quantization alone is not the adapter.", "A public GitHub repo.", "A certificate."], 1, "Quantized base plus an untrained adapter is not a fine-tune."),
      q("Empty loss on a simulation means:", ["The model converged.", "No trainer returned a metric.", "The dataset was perfect.", "The GPU was free."], 1, "Do not draw a curve you do not have."),
    ],
  ),
  course(
    "cm-evaluation",
    "Model Evaluation and Safety",
    "Compare a base model with a custom model only when the custom model can actually answer.",
    "Score with a rubric. Do not treat loss as a leaderboard.",
    "Model Customization recommended.",
    "advanced",
    40,
    "professional",
    "eval-specialist",
    93,
    [
      lesson(
        "baseline",
        "A baseline comes first",
        20,
        "Keep the original model in the comparison.",
        "A fine-tune can get worse at tasks you did not include. The baseline is the same prompts sent to the original model. If your custom artifact does not exist, the lab records the base answer only when you press Run, and it leaves the custom side blank. It will not copy the base answer into the custom column.\n\nHuman scores are 1 to 5 for accuracy, instruction adherence, structure, and safety. They are your judgment. An automated comment, if you request one from a configured model, is labeled as that model's comment, not as a measurement. Lower training loss is not one of these scores.",
        q("The custom column stays empty when:", ["The prompt is short.", "There is no callable artifact.", "You used a rubric.", "The base model answered."], 1, "Do not forge the custom output."),
      ),
      lesson(
        "release-bar",
        "Release criteria",
        20,
        "Approval is a recorded decision, not a vibe.",
        "Before a model can even be offered to a host, this school requires a live artifact, an approved evaluation, and a security review. None of those is created by finishing a form. Known limits belong on the model card: intended use, out-of-scope use, dataset, method, results you actually have, and safety notes.\n\nDo not write that the model is unbiased or production-ready. If you did not run a test, the result field should say not evaluated. Hallucination checks use questions whose answers are in the source, and a refusal when the source is silent.",
        q("Production-ready is appropriate when:", ["The form was saved.", "You want the badge.", "You have not tested.", "You have evidence, and even then the card lists limits."], 3, "The honest card states limits. The option index is the last one."),
      ),
    ],
    [
      q("Human scores are:", ["GPU utilization.", "Your rubric, stored as numbers you entered.", "A vendor leaderboard.", "Training loss."], 1, "They are not a hidden metric."),
      q("An automated review is:", ["Ground truth.", "A disclosed model comment.", "A certificate.", "A deployment."], 1, "Label the evaluator."),
      q("Loss going down means:", ["The product is safer.", "The training objective moved, if a trainer reported it. It is not a full evaluation.", "The license changed.", "The endpoint is healthy."], 1, "Evaluate the behavior."),
    ],
  ),
  course(
    "cm-hosting",
    "Model Hosting and Inference",
    "An endpoint exists only after a host says so and a health check returns.",
    "Prepare a deployment request without inventing a URL.",
    "Evaluation recommended.",
    "professional",
    40,
    "professional",
    "deploy-engineer",
    94,
    [
      lesson(
        "serving",
        "Serving is a second system",
        20,
        "Explain why a checkpoint on disk is not an API.",
        "Inference loads weights and answers requests. Hosting choices include a managed API, a GPU you rent, a machine you operate, or a container a platform runs. Each one needs a credential and a health check. This deployment has not been given a hosting credential, so a request is stored as not integrated. No URL is invented. No health check is marked green.\n\nPrivate models stay private. A marketplace listing must not attach your dataset or your weights. Sharing would be a separate grant, and there is no grant button that publishes weights.",
        q("not integrated means:", ["The endpoint is healthy.", "No host accepted the model. No health check passed.", "Traffic is autoscaling.", "The certificate was issued."], 1, "Read the status literally."),
      ),
      lesson(
        "endpoint-hygiene",
        "Endpoints, limits, and logs",
        20,
        "Keep credentials out of the browser and out of the graph.",
        "An endpoint record can store a name, a target, and a status. It does not store a raw key. Rate limits and cost appear only when a provider returns them. Streaming, tools, and batching are lessons about how servers work, not switches this app flips on an imaginary GPU.\n\nRollback needs a previous live version. A simulation has no previous live version to roll back to. Disable means you stop sending traffic. You cannot disable a server that was never started.",
        q("A raw API key belongs:", ["In the model card.", "In the dataset.", "In a server-side secret store, not in this form.", "In the marketplace listing."], 2, "The studio refuses to keep the key on the row."),
      ),
    ],
    [
      q("Health is green when:", ["You hope it is.", "A host returned a check. Otherwise it is not checked.", "The dataset validated.", "The lesson was read."], 1, "No check, no green."),
      q("Public by default is:", ["Correct for student weights.", "Rejected. Private stays private.", "Required for certificates.", "How LoRA works."], 1, "Isolation is the default."),
      q("Autoscaling in this course is:", ["Enabled on your model.", "A concept. This app does not scale a GPU fleet.", "The same as batch size 8.", "A free plan feature."], 1, "Teach it. Do not claim it."),
    ],
  ),
  course(
    "cm-infrastructure",
    "AI Infrastructure Studio",
    "Read GPU memory as a budget. Do not start a job the planner has not validated.",
    "Use the weight estimate as an estimate, and keep governance on the card.",
    "At least one earlier course in this school.",
    "professional",
    35,
    "professional",
    "model-architect",
    95,
    [
      lesson(
        "memory-math",
        "Weight memory is not the whole bill",
        20,
        "Compute a weight-only estimate and say what it omits.",
        "The planner multiplies parameter count by bytes per number. fp16 is 2 bytes, int8 is 1, int4 is half a byte. The result is weight storage in gibibytes. Optimizer state for a training run is often several more copies. Activations depend on batch and sequence. This page does not invent those copies and does not look up a rental price.\n\nThe source line is the academy formula, dated, marked estimated, and marked not a fit test. If you have not measured a GPU, you may not claim the job fits. Foundation training across many GPUs is described so you can recognize the architecture. It is not launched from a lesson.",
        q("The planner's figure includes:", ["Optimizer state and a rental quote.", "Stored weights only, under stated assumptions.", "A live GPU reading.", "Benchmark accuracy."], 1, "Read the assumptions before you quote the number."),
      ),
      lesson(
        "governance",
        "Governance of a model platform",
        15,
        "Provenance, quota, and deletion are part of the system.",
        "A platform that stores datasets needs an owner on every row, a quota, and a delete that removes that owner's copies. Training workers, when they exist, should be separate from the web process. This app does not execute student training code inside the request. There is no shell.\n\nThe architect certificate waits for an administrator. It is an academy record of assessed work. It is not a degree, a license, or proof that you trained a foundation model.",
        q("Student training code in the web process is:", ["How the studio runs LoRA.", "Refused. No shell is exposed.", "Required for the certificate.", "The same as QuickJS snippets."], 1, "QuickJS is a different sandbox and does not train models."),
      ),
    ],
    [
      q("A price of zero in the planner means:", ["The GPU is free.", "No price was queried. Zero is not stored as a quote.", "Training finished.", "The license is cc0."], 1, "Null price, not a fake zero charge."),
      q("Multi-GPU training is:", ["Started by the beginner course.", "Taught as infrastructure, not launched here.", "A dataset split.", "An endpoint health check."], 1, "Do not imply a cluster."),
      q("The architect credential is:", ["A government license.", "An academy certificate that can wait for review.", "Proof of a live deployment.", "A weight file."], 1, "Say what the paper is."),
    ],
  ),
];

export const V14_CHALLENGES: { slug: string; title: string; summary: string; instructions: string; deliverable: string; rubric: string; tier: string; rules: AutoRules; sort: number }[] = [
  { slug: "cm-dataset-project", title: "Build and validate a dataset", summary: "Describe a small dataset you have rights to.", instructions: "Name the format, the license, and how you would remove a duplicate. Include the words dataset, license, and duplicate.", deliverable: "At least 240 characters.", rubric: "A description is not a file upload. The studio still has to validate the file.", tier: "pro", rules: { minChars: 240, mustInclude: ["dataset", "license", "duplicate"] }, sort: 40 },
  { slug: "cm-instruction-dataset", title: "Instruction-tuning dataset", summary: "Specify instruction and answer fields.", instructions: "Describe an instruction row. Include the words instruction, jsonl, and validation.", deliverable: "At least 240 characters.", rubric: "Schema words are required. This does not mark a dataset ready.", tier: "professional", rules: { minChars: 240, mustInclude: ["instruction", "jsonl", "validation"] }, sort: 41 },
  { slug: "cm-training-experiment", title: "A training experiment that stays honest", summary: "Write the experiment you would run.", instructions: "Include the words simulation and the sentence no weights were trained.", deliverable: "At least 240 characters.", rubric: "The sentence is the point. A plan is not a job.", tier: "professional", rules: { minChars: 240, mustInclude: ["simulation", "no weights were trained"] }, sort: 42 },
  { slug: "cm-lora-plan", title: "LoRA plan", summary: "Choose a rank and say the run is not trained here.", instructions: "Include lora, rank, and not trained.", deliverable: "At least 240 characters.", rubric: "Rank is a configuration, not an artifact.", tier: "professional", rules: { minChars: 240, mustInclude: ["lora", "rank", "not trained"] }, sort: 43 },
  { slug: "cm-eval-report", title: "Evaluation against a base model", summary: "Say how you would compare, and refuse a fake benchmark.", instructions: "Include baseline and the phrase not a benchmark.", deliverable: "At least 240 characters.", rubric: "No accuracy number you did not measure.", tier: "professional", rules: { minChars: 240, mustInclude: ["baseline", "not a benchmark"] }, sort: 44 },
  { slug: "cm-deploy-plan", title: "Deployment plan", summary: "Describe a host you would use and the check you need.", instructions: "Include not deployed and health.", deliverable: "At least 240 characters.", rubric: "A plan does not create an endpoint.", tier: "professional", rules: { minChars: 240, mustInclude: ["not deployed", "health"] }, sort: 45 },
  { slug: "cm-agent-application", title: "Connect a model to an agent", summary: "Explain why an unhosted model is not called.", instructions: "Include endpoint and not called.", deliverable: "At least 240 characters.", rubric: "The agent builder refuses a simulation record.", tier: "professional", rules: { minChars: 240, mustInclude: ["endpoint", "not called"] }, sort: 46 },
];
