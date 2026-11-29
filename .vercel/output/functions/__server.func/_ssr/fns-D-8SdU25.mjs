import { i as TSS_SERVER_FUNCTION, n as createMiddleware, r as createServerFn } from "./ssr.mjs";
import { A as parseClientGraph, H as usernameOk, f as XAI_CHAT } from "./rules-BOl-910C.mjs";
import { t as authMiddleware } from "./middleware-BSnZ2F9-.mjs";
import { d as studyBase, t as DATASET_LICENSES } from "./models-ChwuQh0B.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/fns-D-8SdU25.js
var createServerRpc = (serverFnMeta, splitImportFn) => {
	const url = "/_serverFn/" + serverFnMeta.id;
	return Object.assign(splitImportFn, {
		url,
		serverFnMeta,
		[TSS_SERVER_FUNCTION]: true
	});
};
var optionalUser = createMiddleware({ type: "function" }).client(async ({ next }) => {
	const { getBearerToken } = await import("./client-IWHfIGH2.mjs").then((n) => n.n).then((n) => n.n);
	return next({ sendContext: { bearerToken: getBearerToken() ?? void 0 } });
}).server(async ({ next, context }) => {
	const { assertSameSiteRequest } = await import("./isolation.server-CGNg1r0B.mjs");
	const { getSessionUser } = await import("./verify.server-CbvieD3m.mjs");
	assertSameSiteRequest();
	return next({ context: { userId: (await getSessionUser(context.bearerToken))?.id ?? null } });
});
function text(value, max) {
	if (typeof value !== "string") throw new Error("Invalid input");
	const trimmed = value.trim();
	if (!trimmed || trimmed.length > max) throw new Error("Invalid input");
	return trimmed;
}
function optionalText(value, max) {
	if (typeof value !== "string") return "";
	return value.trim().slice(0, max);
}
var getHome_createServerFn_handler = createServerRpc({
	id: "88d6191d8bdcacd26ccda9c3d6c7a2514eed080eb6bec0ac5962abc3c62d6881",
	name: "getHome",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getHome.__executeServer(opts));
var getHome = createServerFn({ method: "GET" }).handler(getHome_createServerFn_handler, async () => {
	const { publicHome } = await import("./ops.server-CkCAUkYQ.mjs");
	return publicHome();
});
var getDesk_createServerFn_handler = createServerRpc({
	id: "c418af006655b3918d44e2081b3201a7815b68337773f05b6f4a81beab4049b2",
	name: "getDesk",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getDesk.__executeServer(opts));
var getDesk = createServerFn({ method: "GET" }).middleware([optionalUser]).handler(getDesk_createServerFn_handler, async ({ context }) => {
	const { academyDesk } = await import("./ops.server-CkCAUkYQ.mjs");
	return academyDesk(context.userId);
});
var saveAssessment_createServerFn_handler = createServerRpc({
	id: "e25b4f63d9b036194f75a89e81db1a54ee189b11a9198cbc052404c6a6e0b400",
	name: "saveAssessment",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveAssessment.__executeServer(opts));
var saveAssessment = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	usedChat: input?.usedChat === true,
	knowsLimits: input?.knowsLimits === true,
	calledApi: input?.calledApi === true,
	wantsBusiness: input?.wantsBusiness === true
})).handler(saveAssessment_createServerFn_handler, async ({ data, context }) => {
	const { saveAssessment: save } = await import("./ops.server-CkCAUkYQ.mjs");
	return save(context.userId, data);
});
var getPassport_createServerFn_handler = createServerRpc({
	id: "87b21f18ebbf7759b414de967e282630fe49012b74699059b6a4f36ec81b7ad9",
	name: "getPassport",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getPassport.__executeServer(opts));
var getPassport = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getPassport_createServerFn_handler, async ({ context }) => {
	const { careerPassport } = await import("./ops.server-CkCAUkYQ.mjs");
	return careerPassport(context.userId);
});
var getLearning_createServerFn_handler = createServerRpc({
	id: "1e529df549d7a919f8c9dd6af750b8f35b2f883699e126fed7362effe657cd06",
	name: "getLearning",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getLearning.__executeServer(opts));
var getLearning = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getLearning_createServerFn_handler, async ({ context }) => {
	const { myLearning } = await import("./ops.server-CkCAUkYQ.mjs");
	return myLearning(context.userId);
});
var getCatalog_createServerFn_handler = createServerRpc({
	id: "3acfb65e1ac85d3e0dd5b533e7ae4349fe568e6b7575b9b957e392ec9ced1980",
	name: "getCatalog",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getCatalog.__executeServer(opts));
var getCatalog = createServerFn({ method: "GET" }).handler(getCatalog_createServerFn_handler, async () => {
	const { catalog } = await import("./ops.server-CkCAUkYQ.mjs");
	return catalog();
});
var getSchool_createServerFn_handler = createServerRpc({
	id: "5a0fcfd7b55ee33424c02c3ad67bdb7428d836673b09b853120967078fd29a80",
	name: "getSchool",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getSchool.__executeServer(opts));
var getSchool = createServerFn({ method: "GET" }).validator((slug) => text(slug, 80)).handler(getSchool_createServerFn_handler, async ({ data }) => {
	const { schoolDetail } = await import("./ops.server-CkCAUkYQ.mjs");
	return schoolDetail(data);
});
var getCourse_createServerFn_handler = createServerRpc({
	id: "45a634d9322d4796ec3c659e4f043869c016e178f419d3b472c910750315588a",
	name: "getCourse",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getCourse.__executeServer(opts));
var getCourse = createServerFn({ method: "GET" }).middleware([optionalUser]).validator((slug) => text(slug, 80)).handler(getCourse_createServerFn_handler, async ({ data, context }) => {
	const { courseDetail } = await import("./ops.server-CkCAUkYQ.mjs");
	return courseDetail(data, context.userId);
});
var getLesson_createServerFn_handler = createServerRpc({
	id: "5d90a06e9753e90c689c362fbd1438e748662741f634d63de2c69a90f48101d8",
	name: "getLesson",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getLesson.__executeServer(opts));
var getLesson = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((input) => ({
	course: text(input?.course, 80),
	lesson: text(input?.lesson, 80)
})).handler(getLesson_createServerFn_handler, async ({ data, context }) => {
	const { lessonDetail } = await import("./ops.server-CkCAUkYQ.mjs");
	return lessonDetail(data.course, data.lesson, context.userId);
});
var enrollCourse_createServerFn_handler = createServerRpc({
	id: "5caea561b92c1816ed4d5246ae98612b1b4e3a15a60d2297af96206768a2fd84",
	name: "enrollCourse",
	filename: "src/lib/academy/fns.ts"
}, (opts) => enrollCourse.__executeServer(opts));
var enrollCourse = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((slug) => text(slug, 80)).handler(enrollCourse_createServerFn_handler, async ({ data, context }) => {
	const { enroll } = await import("./ops.server-CkCAUkYQ.mjs");
	return enroll(context.userId, data);
});
var submitLessonCheck_createServerFn_handler = createServerRpc({
	id: "3b6d16f010521fe97a234410e0fc353a6b287f4bdcf945612822ed5ec8db7914",
	name: "submitLessonCheck",
	filename: "src/lib/academy/fns.ts"
}, (opts) => submitLessonCheck.__executeServer(opts));
var submitLessonCheck = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const lessonId = Number(input?.lessonId);
	const choice = Number(input?.choice);
	if (!Number.isInteger(lessonId) || !Number.isInteger(choice) || choice < 0 || choice > 6) throw new Error("Invalid input");
	return {
		lessonId,
		choice
	};
}).handler(submitLessonCheck_createServerFn_handler, async ({ data, context }) => {
	const { submitCheck } = await import("./ops.server-CkCAUkYQ.mjs");
	return submitCheck(context.userId, data.lessonId, data.choice);
});
var revealLessonCard_createServerFn_handler = createServerRpc({
	id: "3feb3fa8f599db2aa1065759d916073d4bf13cfa1e709f508789549d1f793e81",
	name: "revealLessonCard",
	filename: "src/lib/academy/fns.ts"
}, (opts) => revealLessonCard.__executeServer(opts));
var revealLessonCard = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => {
	const questionId = Number(id);
	if (!Number.isInteger(questionId) || questionId < 1) throw new Error("Invalid input");
	return questionId;
}).handler(revealLessonCard_createServerFn_handler, async ({ data, context }) => {
	const { revealCard } = await import("./ops.server-CkCAUkYQ.mjs");
	return revealCard(context.userId, data);
});
var reviewLessonCard_createServerFn_handler = createServerRpc({
	id: "28c11f04f7af23c5cc75e0b745cfa02f36e84d468ac514f60fd8e820490ff2ca",
	name: "reviewLessonCard",
	filename: "src/lib/academy/fns.ts"
}, (opts) => reviewLessonCard.__executeServer(opts));
var reviewLessonCard = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const questionId = Number(input?.questionId);
	if (!Number.isInteger(questionId) || questionId < 1) throw new Error("Invalid input");
	if (input?.rating !== "know" && input?.rating !== "again") throw new Error("Invalid input");
	return {
		questionId,
		rating: input.rating
	};
}).handler(reviewLessonCard_createServerFn_handler, async ({ data, context }) => {
	const { reviewCard } = await import("./ops.server-CkCAUkYQ.mjs");
	return reviewCard(context.userId, data.questionId, data.rating);
});
var getExams_createServerFn_handler = createServerRpc({
	id: "42fa21fb65880796d08d34380f5cd51ddd27b2804c203f7db8d047288766b2fd",
	name: "getExams",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getExams.__executeServer(opts));
var getExams = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getExams_createServerFn_handler, async ({ context }) => {
	const { examBoard } = await import("./ops.server-CkCAUkYQ.mjs");
	return examBoard(context.userId);
});
var openExam_createServerFn_handler = createServerRpc({
	id: "3d6c390d4ddac25c68a6b588627393b902a8fe246ca96743dbf28d70f94df4fe",
	name: "openExam",
	filename: "src/lib/academy/fns.ts"
}, (opts) => openExam.__executeServer(opts));
var openExam = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((slug) => text(slug, 80)).handler(openExam_createServerFn_handler, async ({ data, context }) => {
	const { startExam } = await import("./ops.server-CkCAUkYQ.mjs");
	return startExam(context.userId, data);
});
var finishExam_createServerFn_handler = createServerRpc({
	id: "1f14283960413860fff908b46817b51e35fe8ebe3a14986dfb2dd67a84556102",
	name: "finishExam",
	filename: "src/lib/academy/fns.ts"
}, (opts) => finishExam.__executeServer(opts));
var finishExam = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const attemptId = Number(input?.attemptId);
	if (!Number.isInteger(attemptId) || !Array.isArray(input?.answers) || input.answers.length > 30) throw new Error("Invalid input");
	return {
		attemptId,
		answers: input.answers.map((value) => {
			const choice = Number(value);
			if (!Number.isInteger(choice) || choice < 0 || choice > 8) throw new Error("Invalid input");
			return choice;
		})
	};
}).handler(finishExam_createServerFn_handler, async ({ data, context }) => {
	const { submitExam } = await import("./ops.server-CkCAUkYQ.mjs");
	return submitExam(context.userId, data.attemptId, data.answers);
});
var getModels_createServerFn_handler = createServerRpc({
	id: "0ee417207909626afe7173d84972d0921a12d39bc80321aad533163a160a1ced",
	name: "getModels",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getModels.__executeServer(opts));
var getModels = createServerFn({ method: "GET" }).handler(getModels_createServerFn_handler, async () => {
	const { models } = await import("./ops.server-CkCAUkYQ.mjs");
	return models();
});
var getLab_createServerFn_handler = createServerRpc({
	id: "c15cc5ee4319f07ccc0a00468eed3aa330f86966ea15d73f0c50320ec48a53dc",
	name: "getLab",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getLab.__executeServer(opts));
var getLab = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getLab_createServerFn_handler, async ({ context }) => {
	const { labLibrary } = await import("./ops.server-CkCAUkYQ.mjs");
	return labLibrary(context.userId);
});
var storePrompt_createServerFn_handler = createServerRpc({
	id: "c3aac9c725ace1c169b3852f49e18955089d9840175ae5dcf4c5aa20d6857c40",
	name: "storePrompt",
	filename: "src/lib/academy/fns.ts"
}, (opts) => storePrompt.__executeServer(opts));
var storePrompt = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	id: input?.id ? Number(input.id) : void 0,
	title: text(input?.title, 120),
	body: text(input?.body, 8e3),
	mode: text(input?.mode, 40)
})).handler(storePrompt_createServerFn_handler, async ({ data, context }) => {
	const { savePrompt } = await import("./ops.server-CkCAUkYQ.mjs");
	return savePrompt(context.userId, data);
});
var scoreTemplate_createServerFn_handler = createServerRpc({
	id: "eee64e5bd3a003b96569e2910724ae86b513e4f02f8d417dc2ca5454b5d392a4",
	name: "scoreTemplate",
	filename: "src/lib/academy/fns.ts"
}, (opts) => scoreTemplate.__executeServer(opts));
var scoreTemplate = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	id: Number(input?.id),
	stars: Number(input?.stars)
})).handler(scoreTemplate_createServerFn_handler, async ({ data, context }) => {
	const { rateTemplate } = await import("./ops.server-CkCAUkYQ.mjs");
	return rateTemplate(context.userId, data.id, data.stars);
});
var copyTemplate_createServerFn_handler = createServerRpc({
	id: "59f206ca35558d008745137bde5804005e2497b81fb8b8bca54556ca2d162515",
	name: "copyTemplate",
	filename: "src/lib/academy/fns.ts"
}, (opts) => copyTemplate.__executeServer(opts));
var copyTemplate = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(copyTemplate_createServerFn_handler, async ({ data, context }) => {
	const { duplicateTemplate } = await import("./ops.server-CkCAUkYQ.mjs");
	return duplicateTemplate(context.userId, data);
});
var executePrompt_createServerFn_handler = createServerRpc({
	id: "de31a7aa59d2fca4624ff383740f6c61b2f6949dadc16e12b39836e34fb27ea3",
	name: "executePrompt",
	filename: "src/lib/academy/fns.ts"
}, (opts) => executePrompt.__executeServer(opts));
var executePrompt = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((prompt) => text(prompt, 4e3)).handler(executePrompt_createServerFn_handler, async ({ data, context }) => {
	const { runLab } = await import("./ops.server-CkCAUkYQ.mjs");
	return runLab(context.userId, data);
});
var tutorAsk_createServerFn_handler = createServerRpc({
	id: "de95c26e219b88f1bd38ff1938ca8d6484a39d8201eedd82316ff3ff320127e7",
	name: "tutorAsk",
	filename: "src/lib/academy/fns.ts"
}, (opts) => tutorAsk.__executeServer(opts));
var tutorAsk = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	courseSlug: text(input?.courseSlug, 80),
	lessonSlug: text(input?.lessonSlug, 80),
	question: text(input?.question, 1e3)
})).handler(tutorAsk_createServerFn_handler, async ({ data, context }) => {
	const { askTutor } = await import("./ops.server-CkCAUkYQ.mjs");
	return askTutor(context.userId, data);
});
var getStudio_createServerFn_handler = createServerRpc({
	id: "53bfd5b07acdfb9ef5bfa7f88e54b04a1406f6d6d7fcd3ded0ec53020364f7ec",
	name: "getStudio",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getStudio.__executeServer(opts));
var getStudio = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getStudio_createServerFn_handler, async ({ context }) => {
	const { studioList } = await import("./ops.server-CkCAUkYQ.mjs");
	return studioList(context.userId);
});
var getChallenge_createServerFn_handler = createServerRpc({
	id: "1d566ce810e1bd8f3c742540c205bac6a783c5784310495806c406343014d516",
	name: "getChallenge",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getChallenge.__executeServer(opts));
var getChallenge = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((slug) => text(slug, 80)).handler(getChallenge_createServerFn_handler, async ({ data, context }) => {
	const { studioOne } = await import("./ops.server-CkCAUkYQ.mjs");
	return studioOne(context.userId, data);
});
var sendChallenge_createServerFn_handler = createServerRpc({
	id: "be2666d1c9e5f076b6e283b9e09668368941ecd1955f959c014b4ad3e0b18fbc",
	name: "sendChallenge",
	filename: "src/lib/academy/fns.ts"
}, (opts) => sendChallenge.__executeServer(opts));
var sendChallenge = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	slug: text(input?.slug, 80),
	body: text(input?.body, 8e3)
})).handler(sendChallenge_createServerFn_handler, async ({ data, context }) => {
	const { submitChallenge } = await import("./ops.server-CkCAUkYQ.mjs");
	return submitChallenge(context.userId, data.slug, data.body);
});
var publishWork_createServerFn_handler = createServerRpc({
	id: "2553afd3b17f4e5ecafb01e4d7326574134f9c0123ea18c91eb7e5e983a9297d",
	name: "publishWork",
	filename: "src/lib/academy/fns.ts"
}, (opts) => publishWork.__executeServer(opts));
var publishWork = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	id: Number(input?.id),
	published: Boolean(input?.published)
})).handler(publishWork_createServerFn_handler, async ({ data, context }) => {
	const { setPublished } = await import("./ops.server-CkCAUkYQ.mjs");
	return setPublished(context.userId, data.id, data.published);
});
var getProjects_createServerFn_handler = createServerRpc({
	id: "07d462ae9e55d33de54b75607ccbf5a4ab21a429f34f4216e78d7c7686edbe3d",
	name: "getProjects",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getProjects.__executeServer(opts));
var getProjects = createServerFn({ method: "GET" }).middleware([optionalUser]).handler(getProjects_createServerFn_handler, async ({ context }) => {
	const { projects } = await import("./ops.server-CkCAUkYQ.mjs");
	return projects(context.userId);
});
var getAchievements_createServerFn_handler = createServerRpc({
	id: "31beb016b85e875c210f84940b8b498c2dfee4d5a4b05fc86e9c3ed83125fa86",
	name: "getAchievements",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getAchievements.__executeServer(opts));
var getAchievements = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getAchievements_createServerFn_handler, async ({ context }) => {
	const { achievementBoard } = await import("./ops.server-CkCAUkYQ.mjs");
	return achievementBoard(context.userId);
});
var getCertificates_createServerFn_handler = createServerRpc({
	id: "3c83923621f96b6e4a4ccc499459ac4548d28774fc4ccf69b514123953591d74",
	name: "getCertificates",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getCertificates.__executeServer(opts));
var getCertificates = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getCertificates_createServerFn_handler, async ({ context }) => {
	const { certificateDesk } = await import("./ops.server-CkCAUkYQ.mjs");
	return certificateDesk(context.userId);
});
var requestCertificate_createServerFn_handler = createServerRpc({
	id: "94832943fef0d57e60a2757a242e8647f7f0417724d636870eb32e402b00f47a",
	name: "requestCertificate",
	filename: "src/lib/academy/fns.ts"
}, (opts) => requestCertificate.__executeServer(opts));
var requestCertificate = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((key) => text(key, 40)).handler(requestCertificate_createServerFn_handler, async ({ data, context }) => {
	const { issueCertificate } = await import("./ops.server-CkCAUkYQ.mjs");
	return issueCertificate(context.userId, data);
});
var lookupCertificate_createServerFn_handler = createServerRpc({
	id: "a68f15f10ffc8ad4fa0c9936be71212f36123f7b7c51c9f8f39f1d8c615a197c",
	name: "lookupCertificate",
	filename: "src/lib/academy/fns.ts"
}, (opts) => lookupCertificate.__executeServer(opts));
var lookupCertificate = createServerFn({ method: "GET" }).validator((number) => text(number, 40)).handler(lookupCertificate_createServerFn_handler, async ({ data }) => {
	const { verifyCertificate } = await import("./ops.server-CkCAUkYQ.mjs");
	return verifyCertificate(data);
});
var downloadCertificate_createServerFn_handler = createServerRpc({
	id: "7df376f4a792d3fa1f78b906045d92e9d24e11e2028995b2335becec5685dc45",
	name: "downloadCertificate",
	filename: "src/lib/academy/fns.ts"
}, (opts) => downloadCertificate.__executeServer(opts));
var downloadCertificate = createServerFn({ method: "GET" }).validator((number) => text(number, 40)).handler(downloadCertificate_createServerFn_handler, async ({ data }) => {
	const { certificateFile } = await import("./ops.server-CkCAUkYQ.mjs");
	return certificateFile(data);
});
var getCommunity_createServerFn_handler = createServerRpc({
	id: "08147f7a3d639e5f11a3950794a98e02778cb8034ad3c4b2b3d484d10d311057",
	name: "getCommunity",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getCommunity.__executeServer(opts));
var getCommunity = createServerFn({ method: "GET" }).middleware([optionalUser]).handler(getCommunity_createServerFn_handler, async ({ context }) => {
	const { communityFeed } = await import("./ops.server-CkCAUkYQ.mjs");
	return communityFeed(context.userId);
});
var addPost_createServerFn_handler = createServerRpc({
	id: "dcd6f88195d97420a56ff0aac6f34d1c916b08bea81b068e537663ca95955707",
	name: "addPost",
	filename: "src/lib/academy/fns.ts"
}, (opts) => addPost.__executeServer(opts));
var addPost = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	title: text(input?.title, 140),
	body: text(input?.body, 4e3),
	courseSlug: input?.courseSlug ? text(input.courseSlug, 80) : null
})).handler(addPost_createServerFn_handler, async ({ data, context }) => {
	const { createPost } = await import("./ops.server-CkCAUkYQ.mjs");
	return createPost(context.userId, data);
});
var flagPost_createServerFn_handler = createServerRpc({
	id: "721fbcbb594ad06fe7c53725a61e5b0c41b5c528b631d0296c1ffb33b2124697",
	name: "flagPost",
	filename: "src/lib/academy/fns.ts"
}, (opts) => flagPost.__executeServer(opts));
var flagPost = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	id: Number(input?.id),
	reason: text(input?.reason, 300)
})).handler(flagPost_createServerFn_handler, async ({ data, context }) => {
	const { reportPost } = await import("./ops.server-CkCAUkYQ.mjs");
	return reportPost(context.userId, data.id, data.reason);
});
var blockAuthor_createServerFn_handler = createServerRpc({
	id: "d295e12ecccd36ec09725adafb2d6ac9e4aa81bc2b5910a70d84857dfa324098",
	name: "blockAuthor",
	filename: "src/lib/academy/fns.ts"
}, (opts) => blockAuthor.__executeServer(opts));
var blockAuthor = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => text(id, 80)).handler(blockAuthor_createServerFn_handler, async ({ data, context }) => {
	const { blockUser } = await import("./ops.server-CkCAUkYQ.mjs");
	return blockUser(context.userId, data);
});
var getNews_createServerFn_handler = createServerRpc({
	id: "f08e1376a9ace4e21b5aaf0b4d31823acc73c9071113e244dbbe55719c8d616c",
	name: "getNews",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getNews.__executeServer(opts));
var getNews = createServerFn({ method: "GET" }).handler(getNews_createServerFn_handler, async () => {
	const { newsRoom } = await import("./ops.server-CkCAUkYQ.mjs");
	return newsRoom();
});
var openSession_createServerFn_handler = createServerRpc({
	id: "d8425ed8b1d0d48fc587310a87acd096252c5f3fed7e5ae088e7f7c1ce9b1a24",
	name: "openSession",
	filename: "src/lib/academy/fns.ts"
}, (opts) => openSession.__executeServer(opts));
var openSession = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((name) => optionalText(name, 80)).handler(openSession_createServerFn_handler, async ({ data, context }) => {
	const { ensureProfile } = await import("./ops.server-CkCAUkYQ.mjs");
	return ensureProfile(context.userId, data);
});
var saveProfile_createServerFn_handler = createServerRpc({
	id: "fde8954c6d17156b4a1e56a8e61a253809f83aea0ce16fc0f96b0fe957038d76",
	name: "saveProfile",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveProfile.__executeServer(opts));
var saveProfile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	displayName: text(input?.displayName, 80),
	headline: optionalText(input?.headline, 140),
	bio: optionalText(input?.bio, 800),
	language: text(input?.language, 12),
	theme: input?.theme === "light" ? "light" : "dark",
	notifyLessons: Boolean(input?.notifyLessons),
	notifyExams: Boolean(input?.notifyExams),
	notifyCerts: Boolean(input?.notifyCerts),
	notifyAchievements: Boolean(input?.notifyAchievements),
	notifyUpdates: Boolean(input?.notifyUpdates)
})).handler(saveProfile_createServerFn_handler, async ({ data, context }) => {
	const { saveSettings } = await import("./ops.server-CkCAUkYQ.mjs");
	return saveSettings(context.userId, data);
});
var becomeFounder_createServerFn_handler = createServerRpc({
	id: "63024c25bea4ed95d1cf78c68fe86cd8638ce4e445731b301af94aa045391464",
	name: "becomeFounder",
	filename: "src/lib/academy/fns.ts"
}, (opts) => becomeFounder.__executeServer(opts));
var becomeFounder = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(becomeFounder_createServerFn_handler, async ({ context }) => {
	const { claimFounder } = await import("./ops.server-CkCAUkYQ.mjs");
	return claimFounder(context.userId);
});
var getPlans_createServerFn_handler = createServerRpc({
	id: "1af56acc8a40e1e56d991a6eefcc361cc639b7958faad61c3fe414c65d7dd924",
	name: "getPlans",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getPlans.__executeServer(opts));
var getPlans = createServerFn({ method: "GET" }).handler(getPlans_createServerFn_handler, async () => {
	const { plans } = await import("./ops.server-CkCAUkYQ.mjs");
	return plans();
});
var checkoutPlan_createServerFn_handler = createServerRpc({
	id: "d66ed881a674a545fa5e7cddf76fc5a4b3a61f46a16f2f817b29486ada50ff61",
	name: "checkoutPlan",
	filename: "src/lib/academy/fns.ts"
}, (opts) => checkoutPlan.__executeServer(opts));
var checkoutPlan = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((plan) => {
	const key = text(plan, 40);
	if (![
		"free",
		"pro",
		"professional",
		"enterprise"
	].includes(key)) throw new Error("Invalid input");
	return key;
}).handler(checkoutPlan_createServerFn_handler, async ({ data, context }) => {
	const { requestCheckout } = await import("./ops.server-CkCAUkYQ.mjs");
	return requestCheckout(context.userId, data);
});
var confirmPlanOrder_createServerFn_handler = createServerRpc({
	id: "c119b9121ad231e8d00db97b2cc54aca3f05d97dc84e5f165f3d89029f815fed",
	name: "confirmPlanOrder",
	filename: "src/lib/academy/fns.ts"
}, (opts) => confirmPlanOrder.__executeServer(opts));
var confirmPlanOrder = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(confirmPlanOrder_createServerFn_handler, async ({ data, context }) => {
	const { confirmOrder } = await import("./ops.server-CkCAUkYQ.mjs");
	return confirmOrder(context.userId, data);
});
var foundOrg_createServerFn_handler = createServerRpc({
	id: "a4f0c3e2b6e2f546dd9f2d5dd01b2db07aa72458d467e9f66516344ae074a5a7",
	name: "foundOrg",
	filename: "src/lib/academy/fns.ts"
}, (opts) => foundOrg.__executeServer(opts));
var foundOrg = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((name) => text(name, 80)).handler(foundOrg_createServerFn_handler, async ({ data, context }) => {
	const { createOrg } = await import("./ops.server-CkCAUkYQ.mjs");
	return createOrg(context.userId, data);
});
var readNotification_createServerFn_handler = createServerRpc({
	id: "b59ad609ba589a8e4325b26d984a8847d6a40f05f332e9c1c10fd331a17a1983",
	name: "readNotification",
	filename: "src/lib/academy/fns.ts"
}, (opts) => readNotification.__executeServer(opts));
var readNotification = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(readNotification_createServerFn_handler, async ({ data, context }) => {
	const { markNotification } = await import("./ops.server-CkCAUkYQ.mjs");
	return markNotification(context.userId, data);
});
var getAdminHome_createServerFn_handler = createServerRpc({
	id: "745887d0630ab6976b76fb58cc422c16bec26b91fc044c59d6282a7d1c1f6c2e",
	name: "getAdminHome",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getAdminHome.__executeServer(opts));
var getAdminHome = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getAdminHome_createServerFn_handler, async ({ context }) => {
	const { adminHome } = await import("./ops.server-CkCAUkYQ.mjs");
	return adminHome(context.userId);
});
var getAdminUsers_createServerFn_handler = createServerRpc({
	id: "363f8083d1bf56e8dd231afe2163de8f3d03148f14af84b386f88150b5080c06",
	name: "getAdminUsers",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getAdminUsers.__executeServer(opts));
var getAdminUsers = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getAdminUsers_createServerFn_handler, async ({ context }) => {
	const { adminUsers } = await import("./ops.server-CkCAUkYQ.mjs");
	return adminUsers(context.userId);
});
var saveUserAccess_createServerFn_handler = createServerRpc({
	id: "d68d3d4addc6c27fe9e44014e49d46a16cc750a8bc8f7a3911977e08ea0b51e1",
	name: "saveUserAccess",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveUserAccess.__executeServer(opts));
var saveUserAccess = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	id: text(input?.id, 80),
	role: text(input?.role, 40),
	plan: text(input?.plan, 40)
})).handler(saveUserAccess_createServerFn_handler, async ({ data, context }) => {
	const { setUserAccess } = await import("./ops.server-CkCAUkYQ.mjs");
	return setUserAccess(context.userId, data.id, data.role, data.plan);
});
var getAdminCourses_createServerFn_handler = createServerRpc({
	id: "46fe6f2a723c5c56793066fda20e35ea481ae3601f21ff09d7aeb38c5bb8b20d",
	name: "getAdminCourses",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getAdminCourses.__executeServer(opts));
var getAdminCourses = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getAdminCourses_createServerFn_handler, async ({ context }) => {
	const { adminCourses } = await import("./ops.server-CkCAUkYQ.mjs");
	return adminCourses(context.userId);
});
var getAdminCourse_createServerFn_handler = createServerRpc({
	id: "04bff0fb3e3c9b0b2e2befea54c0971451441b27776e6d6e0587a4faeecfc823",
	name: "getAdminCourse",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getAdminCourse.__executeServer(opts));
var getAdminCourse = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((slug) => text(slug, 80)).handler(getAdminCourse_createServerFn_handler, async ({ data, context }) => {
	const { adminCourse } = await import("./ops.server-CkCAUkYQ.mjs");
	return adminCourse(context.userId, data);
});
var saveCourse_createServerFn_handler = createServerRpc({
	id: "7c0b5fe5ff75fa912f55e2a873da71b940218e8ba237803c2b04b9235303c9bd",
	name: "saveCourse",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveCourse.__executeServer(opts));
var saveCourse = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	slug: text(input?.slug, 80),
	title: text(input?.title, 160),
	summary: text(input?.summary, 800),
	published: Boolean(input?.published),
	confirm: optionalText(input?.confirm, 80)
})).handler(saveCourse_createServerFn_handler, async ({ data, context }) => {
	const { updateCourse } = await import("./ops.server-CkCAUkYQ.mjs");
	return updateCourse(context.userId, data);
});
var saveLesson_createServerFn_handler = createServerRpc({
	id: "94ea10d92276c81ae3a9bfb859fb21b3a098a27a51cd08d35a3a2f6e0e489441",
	name: "saveLesson",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveLesson.__executeServer(opts));
var saveLesson = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	id: Number(input?.id),
	title: text(input?.title, 160),
	body: text(input?.body, 2e4),
	videoUrl: optionalText(input?.videoUrl, 400)
})).handler(saveLesson_createServerFn_handler, async ({ data, context }) => {
	const { updateLesson } = await import("./ops.server-CkCAUkYQ.mjs");
	return updateLesson(context.userId, data);
});
var getReviewQueue_createServerFn_handler = createServerRpc({
	id: "7cb5aaac96c0e184781a074c0159cb61c4085a4c565cf1628814cde213f87f19",
	name: "getReviewQueue",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getReviewQueue.__executeServer(opts));
var getReviewQueue = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getReviewQueue_createServerFn_handler, async ({ context }) => {
	const { reviewQueue } = await import("./ops.server-CkCAUkYQ.mjs");
	return reviewQueue(context.userId);
});
var decideSubmission_createServerFn_handler = createServerRpc({
	id: "721327a60882cd9224ffb2b615c11141c85ba20abaaef7c61476278526d1b2fb",
	name: "decideSubmission",
	filename: "src/lib/academy/fns.ts"
}, (opts) => decideSubmission.__executeServer(opts));
var decideSubmission = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	id: Number(input?.id),
	approve: Boolean(input?.approve)
})).handler(decideSubmission_createServerFn_handler, async ({ data, context }) => {
	const { reviewSubmission } = await import("./ops.server-CkCAUkYQ.mjs");
	return reviewSubmission(context.userId, data.id, data.approve);
});
var getCertificateAdmin_createServerFn_handler = createServerRpc({
	id: "8ce4a0a3798059bbde2fd8b5328ab40e2084844409b0e865da9607e1c3b1633c",
	name: "getCertificateAdmin",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getCertificateAdmin.__executeServer(opts));
var getCertificateAdmin = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getCertificateAdmin_createServerFn_handler, async ({ context }) => {
	const { certificateQueue } = await import("./ops.server-CkCAUkYQ.mjs");
	return certificateQueue(context.userId);
});
var decideCertificate_createServerFn_handler = createServerRpc({
	id: "8f71a02bba09e1c74bac9915038d4f43157ab72a695f415d43442161877ed404",
	name: "decideCertificate",
	filename: "src/lib/academy/fns.ts"
}, (opts) => decideCertificate.__executeServer(opts));
var decideCertificate = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	id: Number(input?.id),
	status: input?.status === "revoked" ? "revoked" : "issued"
})).handler(decideCertificate_createServerFn_handler, async ({ data, context }) => {
	const { setCertificateStatus } = await import("./ops.server-CkCAUkYQ.mjs");
	return setCertificateStatus(context.userId, data.id, data.status);
});
var getUpdates_createServerFn_handler = createServerRpc({
	id: "975628868ac63862730cedc84fa1cca6da9e8ad4e223083db66a8311114052f5",
	name: "getUpdates",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getUpdates.__executeServer(opts));
var getUpdates = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getUpdates_createServerFn_handler, async ({ context }) => {
	const { updateCenter } = await import("./ops.server-CkCAUkYQ.mjs");
	return updateCenter(context.userId);
});
var syncSource_createServerFn_handler = createServerRpc({
	id: "426b48ea260c5ff9f8f713b42193841111f430ea60a44c8ba8fcff3784bc1152",
	name: "syncSource",
	filename: "src/lib/academy/fns.ts"
}, (opts) => syncSource.__executeServer(opts));
var syncSource = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((key) => text(key, 40)).handler(syncSource_createServerFn_handler, async ({ data, context }) => {
	const { runSync } = await import("./ops.server-CkCAUkYQ.mjs");
	return runSync(context.userId, data);
});
var decideUpdate_createServerFn_handler = createServerRpc({
	id: "cdfa04a2a3dd762ac8ca602fa4d709167aa74b72e35b9d72751c852cd6569114",
	name: "decideUpdate",
	filename: "src/lib/academy/fns.ts"
}, (opts) => decideUpdate.__executeServer(opts));
var decideUpdate = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	id: Number(input?.id),
	publish: Boolean(input?.publish)
})).handler(decideUpdate_createServerFn_handler, async ({ data, context }) => {
	const { reviewUpdate } = await import("./ops.server-CkCAUkYQ.mjs");
	return reviewUpdate(context.userId, data.id, data.publish);
});
var pingProvider_createServerFn_handler = createServerRpc({
	id: "6074e3da41b7a03e7fb9c57b5be73e08ceacee00cefd18434d98d105dbb04cc0",
	name: "pingProvider",
	filename: "src/lib/academy/fns.ts"
}, (opts) => pingProvider.__executeServer(opts));
var pingProvider = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(pingProvider_createServerFn_handler, async ({ context }) => {
	const { checkProvider } = await import("./ops.server-CkCAUkYQ.mjs");
	return checkProvider(context.userId);
});
var getAudit_createServerFn_handler = createServerRpc({
	id: "9996ec5c8170309f60c3cfad9069066b35b63f0853c835ef3431cb6775c84659",
	name: "getAudit",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getAudit.__executeServer(opts));
var getAudit = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getAudit_createServerFn_handler, async ({ context }) => {
	const { auditLog } = await import("./ops.server-CkCAUkYQ.mjs");
	return auditLog(context.userId);
});
var moderatePost_createServerFn_handler = createServerRpc({
	id: "4368538a2b14309e4993ab806d22bc945f38c0de06e8e2b10614055ba4bbc86b",
	name: "moderatePost",
	filename: "src/lib/academy/fns.ts"
}, (opts) => moderatePost.__executeServer(opts));
var moderatePost = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(moderatePost_createServerFn_handler, async ({ data, context }) => {
	const { hidePost } = await import("./ops.server-CkCAUkYQ.mjs");
	return hidePost(context.userId, data);
});
function codeText(value, max) {
	if (typeof value !== "string" || value.length === 0 || value.length > max) throw new Error("Invalid input");
	return value;
}
var getMySocial_createServerFn_handler = createServerRpc({
	id: "6f5428baee107f41101e80b581168b14f81d69f7f2f71c9cfebdb2e8232b749f",
	name: "getMySocial",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getMySocial.__executeServer(opts));
var getMySocial = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getMySocial_createServerFn_handler, async ({ context }) => {
	const { mySocial } = await import("./v11.server-BoBP0-hc.mjs");
	return mySocial(context.userId);
});
var saveSocialProfile_createServerFn_handler = createServerRpc({
	id: "b7a15b2dbfdf14d8fdd0eab5a425849cfa7fdd619333dc5308c0570236588a8a",
	name: "saveSocialProfile",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveSocialProfile.__executeServer(opts));
var saveSocialProfile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const username = text(input?.username, 20).toLowerCase();
	if (!usernameOk(username)) throw new Error("Username must be 3–20 characters: a–z, 0–9, underscore.");
	return {
		displayName: text(input?.displayName, 80),
		bio: optionalText(input?.bio, 800),
		username,
		country: optionalText(input?.country, 60),
		specialization: optionalText(input?.specialization, 80),
		avatarUrl: optionalText(input?.avatarUrl, 300),
		visibility: input?.visibility === "private" ? "private" : "public",
		showBadges: input?.showBadges !== false,
		showCertificates: input?.showCertificates !== false,
		showProjects: input?.showProjects !== false,
		showActivity: input?.showActivity !== false,
		showLeaderboard: input?.showLeaderboard !== false
	};
}).handler(saveSocialProfile_createServerFn_handler, async ({ data, context }) => {
	const { saveSocial } = await import("./v11.server-BoBP0-hc.mjs");
	return saveSocial(context.userId, data);
});
var getPublicProfile_createServerFn_handler = createServerRpc({
	id: "f54b98f1c0b6e7d8d8a9e7d0ef5767d97ae2a8e7a27862d1d85fdad50bbd6901",
	name: "getPublicProfile",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getPublicProfile.__executeServer(opts));
var getPublicProfile = createServerFn({ method: "GET" }).middleware([optionalUser]).validator((username) => text(username, 20).toLowerCase()).handler(getPublicProfile_createServerFn_handler, async ({ data, context }) => {
	const { publicProfile } = await import("./v11.server-BoBP0-hc.mjs");
	return publicProfile(data, context.userId);
});
var getLeaderboard_createServerFn_handler = createServerRpc({
	id: "ae62b28bfd8692716d67eedd1d40499f58cf2ec90d4ec58d07ca90802d333fd1",
	name: "getLeaderboard",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getLeaderboard.__executeServer(opts));
var getLeaderboard = createServerFn({ method: "GET" }).middleware([optionalUser]).validator((input) => {
	const period = input?.period === "day" || input?.period === "week" || input?.period === "month" || input?.period === "all" ? input.period : null;
	if (!period) throw new Error("Invalid input");
	const page = Number(input?.page ?? 1);
	if (!Number.isInteger(page) || page < 1 || page > 50) throw new Error("Invalid input");
	return {
		period,
		school: optionalText(input?.school, 40),
		page,
		query: optionalText(input?.query, 40)
	};
}).handler(getLeaderboard_createServerFn_handler, async ({ data, context }) => {
	const { leaderboard } = await import("./v11.server-BoBP0-hc.mjs");
	return leaderboard({
		period: data.period,
		school: data.school,
		page: data.page,
		query: data.query,
		viewerId: context.userId
	});
});
var getActivity_createServerFn_handler = createServerRpc({
	id: "ff89763476101371296a4f07f7ea0289851c2383ecbd073cf496fa2e8d93c925",
	name: "getActivity",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getActivity.__executeServer(opts));
var getActivity = createServerFn({ method: "GET" }).middleware([optionalUser]).validator((page) => {
	const value = Number(page ?? 1);
	if (!Number.isInteger(value) || value < 1 || value > 40) throw new Error("Invalid input");
	return value;
}).handler(getActivity_createServerFn_handler, async ({ data, context }) => {
	const { activityFeed } = await import("./v11.server-BoBP0-hc.mjs");
	return activityFeed(context.userId, data);
});
var reactActivity_createServerFn_handler = createServerRpc({
	id: "c3d42901b34922fd942f762b0aafcf1cf3d2fe8075036818593bf7d6d3a7503f",
	name: "reactActivity",
	filename: "src/lib/academy/fns.ts"
}, (opts) => reactActivity.__executeServer(opts));
var reactActivity = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const id = Number(input?.id);
	if (!Number.isInteger(id) || input?.kind !== "like" && input?.kind !== "congratulate") throw new Error("Invalid input");
	return {
		id,
		kind: input.kind
	};
}).handler(reactActivity_createServerFn_handler, async ({ data, context }) => {
	const { reactToActivity } = await import("./v11.server-BoBP0-hc.mjs");
	return reactToActivity(context.userId, data.id, data.kind);
});
var commentActivity_createServerFn_handler = createServerRpc({
	id: "381a361a1406afd5e21988641174ea5e5e6bde10d81bd56faee03ad9a8311135",
	name: "commentActivity",
	filename: "src/lib/academy/fns.ts"
}, (opts) => commentActivity.__executeServer(opts));
var commentActivity = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	id: Number(input?.id),
	body: text(input?.body, 500)
})).handler(commentActivity_createServerFn_handler, async ({ data, context }) => {
	const { commentOnActivity } = await import("./v11.server-BoBP0-hc.mjs");
	return commentOnActivity(context.userId, data.id, data.body);
});
var reportActivityEvent_createServerFn_handler = createServerRpc({
	id: "aabc3e0d3d226d056b2088d26fb39dd187ab7ff11148b3ccf1631cd238d603d0",
	name: "reportActivityEvent",
	filename: "src/lib/academy/fns.ts"
}, (opts) => reportActivityEvent.__executeServer(opts));
var reportActivityEvent = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	id: Number(input?.id),
	reason: text(input?.reason, 300)
})).handler(reportActivityEvent_createServerFn_handler, async ({ data, context }) => {
	const { reportActivity } = await import("./v11.server-BoBP0-hc.mjs");
	return reportActivity(context.userId, data.id, data.reason);
});
var reportStudent_createServerFn_handler = createServerRpc({
	id: "7224079be83ac215741ba2727f4cf35778213404947cddbd59b3b126e714caa3",
	name: "reportStudent",
	filename: "src/lib/academy/fns.ts"
}, (opts) => reportStudent.__executeServer(opts));
var reportStudent = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	username: text(input?.username, 20).toLowerCase(),
	reason: text(input?.reason, 300)
})).handler(reportStudent_createServerFn_handler, async ({ data, context }) => {
	const { reportProfile } = await import("./v11.server-BoBP0-hc.mjs");
	return reportProfile(context.userId, data.username, data.reason);
});
var getSandbox_createServerFn_handler = createServerRpc({
	id: "445098966158d44dd15db5b600d7d97a4c27e09f16d72a5eb388f68b386b34d1",
	name: "getSandbox",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getSandbox.__executeServer(opts));
var getSandbox = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getSandbox_createServerFn_handler, async ({ context }) => {
	const { sandboxDesk } = await import("./v11.server-BoBP0-hc.mjs");
	return sandboxDesk(context.userId);
});
var saveCodeSnippet_createServerFn_handler = createServerRpc({
	id: "b553179c87a0f815bfa436766a1e057ed3b5ea72ad6256652c0ec4d39b4bb0bc",
	name: "saveCodeSnippet",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveCodeSnippet.__executeServer(opts));
var saveCodeSnippet = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const language = input?.language === "python" || input?.language === "javascript" ? input.language : null;
	if (!language) throw new Error("Invalid input");
	return {
		id: input?.id ? Number(input.id) : void 0,
		title: text(input?.title, 80),
		description: optionalText(input?.description, 400),
		language,
		source: codeText(input?.source, 2e4),
		courseSlug: optionalText(input?.courseSlug, 80),
		tags: optionalText(input?.tags, 120),
		visibility: input?.visibility === "unlisted" ? "unlisted" : "private"
	};
}).handler(saveCodeSnippet_createServerFn_handler, async ({ data, context }) => {
	const { saveSnippet } = await import("./v11.server-BoBP0-hc.mjs");
	return saveSnippet(context.userId, {
		...data,
		language: data.language === "python" ? "python" : "javascript"
	});
});
var openSnippet_createServerFn_handler = createServerRpc({
	id: "86d8219efc3670e9afffd7beed8baf7c7ca539c3590ad5cd0a0fe9a6600d5875",
	name: "openSnippet",
	filename: "src/lib/academy/fns.ts"
}, (opts) => openSnippet.__executeServer(opts));
var openSnippet = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(openSnippet_createServerFn_handler, async ({ data, context }) => {
	const { readSnippet } = await import("./v11.server-BoBP0-hc.mjs");
	return readSnippet(context.userId, data);
});
var removeSnippet_createServerFn_handler = createServerRpc({
	id: "804fdc29dab33ca958384cacf3808a4116202cb5ee84c229e2516c9c72388c47",
	name: "removeSnippet",
	filename: "src/lib/academy/fns.ts"
}, (opts) => removeSnippet.__executeServer(opts));
var removeSnippet = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(removeSnippet_createServerFn_handler, async ({ data, context }) => {
	const { deleteSnippet } = await import("./v11.server-BoBP0-hc.mjs");
	return deleteSnippet(context.userId, data);
});
var copySnippet_createServerFn_handler = createServerRpc({
	id: "9648312921dcb371c964e8abd3f8f44eb5c728d049f428a6b932a5f73fb43270",
	name: "copySnippet",
	filename: "src/lib/academy/fns.ts"
}, (opts) => copySnippet.__executeServer(opts));
var copySnippet = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(copySnippet_createServerFn_handler, async ({ data, context }) => {
	const { duplicateSnippet } = await import("./v11.server-BoBP0-hc.mjs");
	return duplicateSnippet(context.userId, data);
});
var runSandbox_createServerFn_handler = createServerRpc({
	id: "ea5886abe724471d4f3b044c605ad0ef160a2acb6e336d339081fc407cb9f593",
	name: "runSandbox",
	filename: "src/lib/academy/fns.ts"
}, (opts) => runSandbox.__executeServer(opts));
var runSandbox = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const language = input?.language === "python" || input?.language === "javascript" ? input.language : null;
	if (!language) throw new Error("Invalid input");
	return {
		language,
		source: codeText(input?.source, 2e4)
	};
}).handler(runSandbox_createServerFn_handler, async ({ data, context }) => {
	const { requestExecution } = await import("./v11.server-BoBP0-hc.mjs");
	return requestExecution(context.userId, data.language === "python" ? "python" : "javascript", data.source);
});
var haltSandbox_createServerFn_handler = createServerRpc({
	id: "4695ab4998ddddcc97b1861d43557e172841f84d592e8e42498f218390379f38",
	name: "haltSandbox",
	filename: "src/lib/academy/fns.ts"
}, (opts) => haltSandbox.__executeServer(opts));
var haltSandbox = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(haltSandbox_createServerFn_handler, async ({ data, context }) => {
	const { stopExecution } = await import("./v11.server-BoBP0-hc.mjs");
	return stopExecution(context.userId, data);
});
var runComparison_createServerFn_handler = createServerRpc({
	id: "013e6d59b408e4299a928c80f27f05c8facbec637e1bb1c2148025e94c64f002",
	name: "runComparison",
	filename: "src/lib/academy/fns.ts"
}, (opts) => runComparison.__executeServer(opts));
var runComparison = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const allowed = /* @__PURE__ */ new Set([
		"xai",
		"openai",
		"google",
		"anthropic",
		"deepseek",
		"mistral",
		"openrouter"
	]);
	if (!Array.isArray(input?.panels) || input.panels.length < 1 || input.panels.length > 4) throw new Error("Invalid input");
	const panels = input.panels.map((panel) => {
		const slot = Number(panel?.slot);
		const provider = String(panel?.provider ?? "");
		if (!Number.isInteger(slot) || slot < 0 || slot > 3 || !allowed.has(provider)) throw new Error("Invalid input");
		return {
			slot,
			provider,
			model: text(panel?.model, 80),
			mode: panel?.mode === "simulated" ? "simulated" : "live"
		};
	});
	return {
		title: optionalText(input?.title, 80),
		system: optionalText(input?.system, 2e3),
		prompt: text(input?.prompt, 4e3),
		panels
	};
}).handler(runComparison_createServerFn_handler, async ({ data, context }) => {
	const { runComparison: run } = await import("./v11.server-BoBP0-hc.mjs");
	return run(context.userId, data);
});
var getComparisons_createServerFn_handler = createServerRpc({
	id: "225d2bf5d20803d6285b89250c1964525baa618d102c1b6ad2de0a93904f4118",
	name: "getComparisons",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getComparisons.__executeServer(opts));
var getComparisons = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getComparisons_createServerFn_handler, async ({ context }) => {
	const { comparisonHistory } = await import("./v11.server-BoBP0-hc.mjs");
	return comparisonHistory(context.userId);
});
var savePanelScore_createServerFn_handler = createServerRpc({
	id: "7e72de6f9727e3e1e631c4a75f93ea236cb3234808bcf8df880ab27afa216916",
	name: "savePanelScore",
	filename: "src/lib/academy/fns.ts"
}, (opts) => savePanelScore.__executeServer(opts));
var savePanelScore = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	panelId: Number(input?.panelId),
	accuracy: Number(input?.accuracy),
	completeness: Number(input?.completeness),
	adherence: Number(input?.adherence),
	structure: Number(input?.structure),
	note: optionalText(input?.note, 400)
})).handler(savePanelScore_createServerFn_handler, async ({ data, context }) => {
	const { scoreComparisonPanel } = await import("./v11.server-BoBP0-hc.mjs");
	return scoreComparisonPanel(context.userId, data);
});
var reviewStudio_createServerFn_handler = createServerRpc({
	id: "f1c7cb390eb2fbc66b15c736589b5e31b2e127b774195ac9af23cf7aef4638c1",
	name: "reviewStudio",
	filename: "src/lib/academy/fns.ts"
}, (opts) => reviewStudio.__executeServer(opts));
var reviewStudio = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(reviewStudio_createServerFn_handler, async ({ data, context }) => {
	const { reviewComparison } = await import("./v11.server-BoBP0-hc.mjs");
	return reviewComparison(context.userId, data);
});
var runPlayground_createServerFn_handler = createServerRpc({
	id: "f63c5777aff4a8cddfd7d75b13916af28e2d1da05eaf14fa44f97f8f10bb9dc8",
	name: "runPlayground",
	filename: "src/lib/academy/fns.ts"
}, (opts) => runPlayground.__executeServer(opts));
var runPlayground = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	mode: input?.mode === "simulated" ? "simulated" : "live",
	provider: text(input?.provider, 40),
	model: text(input?.model, 80),
	system: optionalText(input?.system, 2e3),
	prompt: text(input?.prompt, 4e3)
})).handler(runPlayground_createServerFn_handler, async ({ data, context }) => {
	const { runPlayground: run } = await import("./v11.server-BoBP0-hc.mjs");
	return run(context.userId, data);
});
var getBattle_createServerFn_handler = createServerRpc({
	id: "bf3214be3d7a1d23a15e69bd71ebf71a739a6540ccbeb5f36fe7ca62443d0e09",
	name: "getBattle",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getBattle.__executeServer(opts));
var getBattle = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getBattle_createServerFn_handler, async ({ context }) => {
	const { battleBoard } = await import("./v11.server-BoBP0-hc.mjs");
	return battleBoard(context.userId);
});
var sendBattle_createServerFn_handler = createServerRpc({
	id: "dd0e82f12fc2c73eca54fd3860ea689a602f54681c0a0dc75e8b65ddec537766",
	name: "sendBattle",
	filename: "src/lib/academy/fns.ts"
}, (opts) => sendBattle.__executeServer(opts));
var sendBattle = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	key: text(input?.key, 40),
	prompt: text(input?.prompt, 4e3)
})).handler(sendBattle_createServerFn_handler, async ({ data, context }) => {
	const { submitBattle } = await import("./v11.server-BoBP0-hc.mjs");
	return submitBattle(context.userId, data.key, data.prompt);
});
var getGamificationAdmin_createServerFn_handler = createServerRpc({
	id: "aab1e87d71db317fee5d7888370173e35c934714c7e5fdbad4ee3d494f27ebe5",
	name: "getGamificationAdmin",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getGamificationAdmin.__executeServer(opts));
var getGamificationAdmin = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getGamificationAdmin_createServerFn_handler, async ({ context }) => {
	const { gamificationAdmin } = await import("./v11.server-BoBP0-hc.mjs");
	return gamificationAdmin(context.userId);
});
var saveXpPolicy_createServerFn_handler = createServerRpc({
	id: "8cfdaadd376971da62d44b19816152acfc5d9d46b018c33db7e2bb6bf62ecfbf",
	name: "saveXpPolicy",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveXpPolicy.__executeServer(opts));
var saveXpPolicy = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	activity: text(input?.activity, 40),
	xp: Number(input?.xp)
})).handler(saveXpPolicy_createServerFn_handler, async ({ data, context }) => {
	const { setXpPolicy } = await import("./v11.server-BoBP0-hc.mjs");
	return setXpPolicy(context.userId, data.activity, data.xp);
});
var grantXp_createServerFn_handler = createServerRpc({
	id: "ac264f9c5ec9ecc145fd651481d52e5ec333f60ba7a166a68bc1d593f2c16bcb",
	name: "grantXp",
	filename: "src/lib/academy/fns.ts"
}, (opts) => grantXp.__executeServer(opts));
var grantXp = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	userId: text(input?.userId, 80),
	amount: Number(input?.amount),
	reason: text(input?.reason, 200)
})).handler(grantXp_createServerFn_handler, async ({ data, context }) => {
	const { adjustXp } = await import("./v11.server-BoBP0-hc.mjs");
	return adjustXp(context.userId, data.userId, data.amount, data.reason);
});
var hideActivityEvent_createServerFn_handler = createServerRpc({
	id: "01996d1477540c5c982c56c3538cb0c2feea4e73cbc67a9da2caa1bbf26ff6fd",
	name: "hideActivityEvent",
	filename: "src/lib/academy/fns.ts"
}, (opts) => hideActivityEvent.__executeServer(opts));
var hideActivityEvent = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(hideActivityEvent_createServerFn_handler, async ({ data, context }) => {
	const { hideActivity } = await import("./v11.server-BoBP0-hc.mjs");
	return hideActivity(context.userId, data);
});
var decideBattle_createServerFn_handler = createServerRpc({
	id: "d7cdefcc31ca213a2adc97efe7865e671c8298a7a6f6aa91e3aec7433c15ba90",
	name: "decideBattle",
	filename: "src/lib/academy/fns.ts"
}, (opts) => decideBattle.__executeServer(opts));
var decideBattle = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	id: Number(input?.id),
	approve: input?.approve === true
})).handler(decideBattle_createServerFn_handler, async ({ data, context }) => {
	const { reviewBattle } = await import("./v11.server-BoBP0-hc.mjs");
	return reviewBattle(context.userId, data.id, data.approve);
});
function flag(value) {
	return value === true;
}
function nodeList(value) {
	if (!Array.isArray(value) || value.length > 8) throw new Error("Invalid input");
	return value.map((item) => {
		const row = item;
		const kind = row.kind === "agent" || row.kind === "approval" || row.kind === "output" ? row.kind : null;
		if (!kind) throw new Error("Invalid input");
		const agentId = Number(row.agentId);
		return {
			kind,
			title: optionalText(row.title, 120) || kind,
			agentId: Number.isInteger(agentId) && agentId > 0 ? agentId : null,
			approved: row.approved === true
		};
	});
}
var getEngineeringHome_createServerFn_handler = createServerRpc({
	id: "38af9216b2e46d99cecd5d39d5714e87a9296570f6ec6a2760a413f1b77ef5a3",
	name: "getEngineeringHome",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getEngineeringHome.__executeServer(opts));
var getEngineeringHome = createServerFn({ method: "GET" }).middleware([optionalUser]).handler(getEngineeringHome_createServerFn_handler, async ({ context }) => {
	const { engineeringHome } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return engineeringHome(context.userId);
});
var getAgentDesk_createServerFn_handler = createServerRpc({
	id: "1fe186e405d28fc82ffa9d6083d19be624cb2ef5db295a0b8caac26436f31065",
	name: "getAgentDesk",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getAgentDesk.__executeServer(opts));
var getAgentDesk = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getAgentDesk_createServerFn_handler, async ({ context }) => {
	const { agentDesk } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return agentDesk(context.userId);
});
var getAgent_createServerFn_handler = createServerRpc({
	id: "81d6b43e145b3c56a78b7eebce335f4a730ba6307c6af42bf088561a23e4553a",
	name: "getAgent",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getAgent.__executeServer(opts));
var getAgent = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(getAgent_createServerFn_handler, async ({ data, context }) => {
	const { readAgent } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return readAgent(context.userId, data);
});
var saveAgentConfig_createServerFn_handler = createServerRpc({
	id: "57d57e4e97a672c75e2234e6b378fdfd89b984ad2ff30941fe430c716bceb8a3",
	name: "saveAgentConfig",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveAgentConfig.__executeServer(opts));
var saveAgentConfig = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	id: input?.id ? Number(input.id) : null,
	name: text(input?.name, 80),
	description: optionalText(input?.description, 400),
	instructions: text(input?.instructions, 4e3),
	tools: text(input?.tools, 40),
	memoryNote: optionalText(input?.memoryNote, 400),
	requireApproval: flag(input?.requireApproval),
	templateKey: optionalText(input?.templateKey, 40),
	provider: optionalText(input?.provider, 40) || "xai",
	model: optionalText(input?.model, 80) || "grok-4.5"
})).handler(saveAgentConfig_createServerFn_handler, async ({ data, context }) => {
	const { saveAgent } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return saveAgent(context.userId, data);
});
var copyAgent_createServerFn_handler = createServerRpc({
	id: "a8250862d0abfcc0ab2160182f02858132dc6af178c0cf53f15834c7b6e6f422",
	name: "copyAgent",
	filename: "src/lib/academy/fns.ts"
}, (opts) => copyAgent.__executeServer(opts));
var copyAgent = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(copyAgent_createServerFn_handler, async ({ data, context }) => {
	const { duplicateAgent } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return duplicateAgent(context.userId, data);
});
var runAgentTest_createServerFn_handler = createServerRpc({
	id: "94afa3bb31f72ff9eb8e71c31017dd56973c80d974800f4a2a3412775ffcac6e",
	name: "runAgentTest",
	filename: "src/lib/academy/fns.ts"
}, (opts) => runAgentTest.__executeServer(opts));
var runAgentTest = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	agentId: Number(input?.agentId),
	prompt: text(input?.prompt, 4e3),
	confirm: flag(input?.confirm),
	collectionId: input?.collectionId ? Number(input.collectionId) : null
})).handler(runAgentTest_createServerFn_handler, async ({ data, context }) => {
	const { testAgent } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return testAgent(context.userId, data);
});
var getWorkflowDesk_createServerFn_handler = createServerRpc({
	id: "cd28e91b9a90875f248711ffbc2a996fd62c561ea5bb3188d33691af6d060859",
	name: "getWorkflowDesk",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getWorkflowDesk.__executeServer(opts));
var getWorkflowDesk = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getWorkflowDesk_createServerFn_handler, async ({ context }) => {
	const { workflowDesk } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return workflowDesk(context.userId);
});
var getWorkflow_createServerFn_handler = createServerRpc({
	id: "4a5b920d5fd9f63b628865d298c777144452da80d6c2544373e345f65a5f2753",
	name: "getWorkflow",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getWorkflow.__executeServer(opts));
var getWorkflow = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(getWorkflow_createServerFn_handler, async ({ data, context }) => {
	const { readWorkflow } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return readWorkflow(context.userId, data);
});
var saveWorkflowGraph_createServerFn_handler = createServerRpc({
	id: "8b388d3a707c41519fd7a96ffdba4e5398e74ae00cad8fe6ea5a40910f338ecd",
	name: "saveWorkflowGraph",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveWorkflowGraph.__executeServer(opts));
var saveWorkflowGraph = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	id: input?.id ? Number(input.id) : null,
	name: text(input?.name, 80),
	description: optionalText(input?.description, 400),
	nodes: nodeList(input?.nodes)
})).handler(saveWorkflowGraph_createServerFn_handler, async ({ data, context }) => {
	const { saveWorkflow } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return saveWorkflow(context.userId, data);
});
var startTeam_createServerFn_handler = createServerRpc({
	id: "921533a2f14df59373abff5c725664494059cd79c5b941c5d6e05d531a770be1",
	name: "startTeam",
	filename: "src/lib/academy/fns.ts"
}, (opts) => startTeam.__executeServer(opts));
var startTeam = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(startTeam_createServerFn_handler, async ({ context }) => {
	const { createTeam } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return createTeam(context.userId);
});
var approveWorkflowNode_createServerFn_handler = createServerRpc({
	id: "56cfebcea9611c72d7b136c9226985c11f9cb9f2f0ec8776433456cfa08ab221",
	name: "approveWorkflowNode",
	filename: "src/lib/academy/fns.ts"
}, (opts) => approveWorkflowNode.__executeServer(opts));
var approveWorkflowNode = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(approveWorkflowNode_createServerFn_handler, async ({ data, context }) => {
	const { approveNode } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return approveNode(context.userId, data);
});
var runWorkflowGraph_createServerFn_handler = createServerRpc({
	id: "abbf5aa840a448b6c01515916fc641773930c657a4cb0e12ebc212c59575aef2",
	name: "runWorkflowGraph",
	filename: "src/lib/academy/fns.ts"
}, (opts) => runWorkflowGraph.__executeServer(opts));
var runWorkflowGraph = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	workflowId: Number(input?.workflowId),
	prompt: text(input?.prompt, 4e3)
})).handler(runWorkflowGraph_createServerFn_handler, async ({ data, context }) => {
	const { runWorkflow } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return runWorkflow(context.userId, data);
});
var stopWorkflowRun_createServerFn_handler = createServerRpc({
	id: "ef795bded780c5c05e2473ae02a3d011c6bf0abb7e4b9e5484e4bc41825f6b45",
	name: "stopWorkflowRun",
	filename: "src/lib/academy/fns.ts"
}, (opts) => stopWorkflowRun.__executeServer(opts));
var stopWorkflowRun = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(stopWorkflowRun_createServerFn_handler, async ({ data, context }) => {
	const { stopWorkflow } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return stopWorkflow(context.userId, data);
});
var getKnowledgeDesk_createServerFn_handler = createServerRpc({
	id: "df489e3f18085764ea516b2627dffbd4b0c1d847114c1360dd54650164870b86",
	name: "getKnowledgeDesk",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getKnowledgeDesk.__executeServer(opts));
var getKnowledgeDesk = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getKnowledgeDesk_createServerFn_handler, async ({ context }) => {
	const { knowledgeDesk } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return knowledgeDesk(context.userId);
});
var saveKnowledgeCollection_createServerFn_handler = createServerRpc({
	id: "735c1bef562cb3e4a7b3ca64608b2464623ea576a059597f70908d2529fcde2b",
	name: "saveKnowledgeCollection",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveKnowledgeCollection.__executeServer(opts));
var saveKnowledgeCollection = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((name) => text(name, 80)).handler(saveKnowledgeCollection_createServerFn_handler, async ({ data, context }) => {
	const { saveCollection } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return saveCollection(context.userId, data);
});
var saveKnowledgeDocument_createServerFn_handler = createServerRpc({
	id: "bbc4afb27aee3e0f77f8e4590bf2ed66ce7a86196767c2de1e82104ecf4f8c4e",
	name: "saveKnowledgeDocument",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveKnowledgeDocument.__executeServer(opts));
var saveKnowledgeDocument = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	collectionId: Number(input?.collectionId),
	title: text(input?.title, 120),
	body: text(input?.body, 2e4)
})).handler(saveKnowledgeDocument_createServerFn_handler, async ({ data, context }) => {
	const { addDocument } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return addDocument(context.userId, data);
});
var removeKnowledge_createServerFn_handler = createServerRpc({
	id: "e8267eb1f96a60190ee4853fd2d01d77a433bd984115325025f3b6c3fc9a4369",
	name: "removeKnowledge",
	filename: "src/lib/academy/fns.ts"
}, (opts) => removeKnowledge.__executeServer(opts));
var removeKnowledge = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	kind: input?.kind === "document" ? "document" : "collection",
	id: Number(input?.id)
})).handler(removeKnowledge_createServerFn_handler, async ({ data, context }) => {
	const { deleteCollection, deleteDocument } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return data.kind === "document" ? deleteDocument(context.userId, data.id) : deleteCollection(context.userId, data.id);
});
var askKnowledgeCollection_createServerFn_handler = createServerRpc({
	id: "ef97a860bf5fa9269066ccadd3e3ace7f6ad50a8ef04bae971aafddec83f2a3a",
	name: "askKnowledgeCollection",
	filename: "src/lib/academy/fns.ts"
}, (opts) => askKnowledgeCollection.__executeServer(opts));
var askKnowledgeCollection = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	collectionId: Number(input?.collectionId),
	question: text(input?.question, 2e3)
})).handler(askKnowledgeCollection_createServerFn_handler, async ({ data, context }) => {
	const { askKnowledge } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return askKnowledge(context.userId, data);
});
var getTuningDesk_createServerFn_handler = createServerRpc({
	id: "ed83d04ad4a5fdfb8bdec3e86811c5861e4523cc114fd880483d89acb14eca35",
	name: "getTuningDesk",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getTuningDesk.__executeServer(opts));
var getTuningDesk = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getTuningDesk_createServerFn_handler, async ({ context }) => {
	const { tuningDesk } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return tuningDesk(context.userId);
});
var saveTuningPlan_createServerFn_handler = createServerRpc({
	id: "befbb6e031ed0b6a933083e6fb4c652c319bc539f10fba3680ec4af2bcdfa9fd",
	name: "saveTuningPlan",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveTuningPlan.__executeServer(opts));
var saveTuningPlan = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	title: text(input?.title, 80),
	datasetNote: text(input?.datasetNote, 1e3),
	methodNote: text(input?.methodNote, 1e3)
})).handler(saveTuningPlan_createServerFn_handler, async ({ data, context }) => {
	const { saveTuningNote } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return saveTuningNote(context.userId, data);
});
var getAdminEngineering_createServerFn_handler = createServerRpc({
	id: "62737c9f52026535404374d67355c3bd16cbfd650929a4693ef2438fccce30ea",
	name: "getAdminEngineering",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getAdminEngineering.__executeServer(opts));
var getAdminEngineering = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getAdminEngineering_createServerFn_handler, async ({ context }) => {
	const { adminEngineering } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return adminEngineering(context.userId);
});
var proposeCurriculumUpdate_createServerFn_handler = createServerRpc({
	id: "bc33d78de5af2f4b7e8715cb60fedab83efa2b5c3897b9c705915cbf40f14639",
	name: "proposeCurriculumUpdate",
	filename: "src/lib/academy/fns.ts"
}, (opts) => proposeCurriculumUpdate.__executeServer(opts));
var proposeCurriculumUpdate = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	sourceUrl: text(input?.sourceUrl, 300),
	course: text(input?.course, 80),
	change: text(input?.change, 1e3)
})).handler(proposeCurriculumUpdate_createServerFn_handler, async ({ data, context }) => {
	const { proposeCurriculum } = await import("./agents.server-DqHd2BSv.mjs").then((n) => n.t).then((n) => n.t);
	return proposeCurriculum(context.userId, data);
});
function visualGraph(value) {
	return parseClientGraph(value);
}
function slugText(value) {
	if (typeof value !== "string" || !/^[a-z0-9-]{3,40}$/.test(value)) throw new Error("Invalid input");
	return value;
}
function reviewDecision(value) {
	if (value === "published" || value === "rejected") return value;
	throw new Error("Invalid input");
}
var getVisualDesk_createServerFn_handler = createServerRpc({
	id: "2ed3ad53484d23b71e3f9a7549f7b45dfea308c2b3cdbf55d7df9363d7533c91",
	name: "getVisualDesk",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getVisualDesk.__executeServer(opts));
var getVisualDesk = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getVisualDesk_createServerFn_handler, async ({ context }) => {
	const { visualDesk } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return visualDesk(context.userId);
});
var getVisual_createServerFn_handler = createServerRpc({
	id: "d9b64e652477fe90066181f4d8291bfc5aaac1871ed5549fd85b38fbcca821c0",
	name: "getVisual",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getVisual.__executeServer(opts));
var getVisual = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(getVisual_createServerFn_handler, async ({ data, context }) => {
	const { readVisual } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return readVisual(context.userId, data);
});
var saveVisualGraph_createServerFn_handler = createServerRpc({
	id: "762a22a3784b179aa53fce018d61ef7709c5abc21ee4377e30fa7df82948aac7",
	name: "saveVisualGraph",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveVisualGraph.__executeServer(opts));
var saveVisualGraph = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	id: input?.id ? Number(input.id) : null,
	name: text(input?.name, 80),
	description: optionalText(input?.description, 400),
	graph: visualGraph(input?.graph)
})).handler(saveVisualGraph_createServerFn_handler, async ({ data, context }) => {
	const { saveVisual } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return saveVisual(context.userId, data);
});
var runVisualGraph_createServerFn_handler = createServerRpc({
	id: "7aec587c98718fba1228fe038bc51c43fdc2b8d330bcd357f507f8fdf21584af",
	name: "runVisualGraph",
	filename: "src/lib/academy/fns.ts"
}, (opts) => runVisualGraph.__executeServer(opts));
var runVisualGraph = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	workflowId: Number(input?.workflowId),
	prompt: text(input?.prompt, 4e3),
	approveNodeId: input?.approveNodeId ? text(input.approveNodeId, 24) : null
})).handler(runVisualGraph_createServerFn_handler, async ({ data, context }) => {
	const { runVisual } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return runVisual(context.userId, data);
});
var runDueVisual_createServerFn_handler = createServerRpc({
	id: "641050c2e3ffe49ecda852ca092e8e8a2bae840f4864d1e671dd73b10d382c0c",
	name: "runDueVisual",
	filename: "src/lib/academy/fns.ts"
}, (opts) => runDueVisual.__executeServer(opts));
var runDueVisual = createServerFn({ method: "POST" }).middleware([authMiddleware]).handler(runDueVisual_createServerFn_handler, async ({ context }) => {
	const { runDueSchedules } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return runDueSchedules(context.userId);
});
var stopVisualRun_createServerFn_handler = createServerRpc({
	id: "5cddc5043d3a9ed736e46dcbb7e5da0084d701d7488bd014fcc2d0edbbb00cf7",
	name: "stopVisualRun",
	filename: "src/lib/academy/fns.ts"
}, (opts) => stopVisualRun.__executeServer(opts));
var stopVisualRun = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(stopVisualRun_createServerFn_handler, async ({ data, context }) => {
	const { stopVisual } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return stopVisual(context.userId, data);
});
var getMarketplace_createServerFn_handler = createServerRpc({
	id: "dd61b24fed34e33399d6c036b1f41e299a7e264b9ce50d1d9ad57e1c1fc26b8b",
	name: "getMarketplace",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getMarketplace.__executeServer(opts));
var getMarketplace = createServerFn({ method: "POST" }).middleware([optionalUser]).validator((input) => ({
	category: optionalText(input?.category, 80),
	q: optionalText(input?.q, 80),
	verifiedOnly: input?.verifiedOnly === true,
	level: input?.level === "advanced" || input?.level === "beginner" ? input.level : "",
	paidOnly: input?.paidOnly === true
})).handler(getMarketplace_createServerFn_handler, async ({ data, context }) => {
	const { marketplace } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return marketplace(context.userId, data);
});
var previewMarketListing_createServerFn_handler = createServerRpc({
	id: "3e124bb00382a79505848177f141c75b55c880d28f090f48822cb0fd857f9f25",
	name: "previewMarketListing",
	filename: "src/lib/academy/fns.ts"
}, (opts) => previewMarketListing.__executeServer(opts));
var previewMarketListing = createServerFn({ method: "GET" }).validator((slug) => slugText(slug)).handler(previewMarketListing_createServerFn_handler, async ({ data }) => {
	const { previewPublished } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return previewPublished(data);
});
var installMarketListing_createServerFn_handler = createServerRpc({
	id: "d4a17897999ff0f9f7eb2c131d0fa5cefa02c124b151eb2993dd06d0d1e2ab8f",
	name: "installMarketListing",
	filename: "src/lib/academy/fns.ts"
}, (opts) => installMarketListing.__executeServer(opts));
var installMarketListing = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((slug) => slugText(slug)).handler(installMarketListing_createServerFn_handler, async ({ data, context }) => {
	const { installListing } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return installListing(context.userId, data);
});
var publishMarketListing_createServerFn_handler = createServerRpc({
	id: "b848d613605af707272350c595f0d8d744eab49a7b08f5c51d58681ef2104820",
	name: "publishMarketListing",
	filename: "src/lib/academy/fns.ts"
}, (opts) => publishMarketListing.__executeServer(opts));
var publishMarketListing = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	workflowId: Number(input?.workflowId),
	slug: slugText(input?.slug),
	category: text(input?.category, 80)
})).handler(publishMarketListing_createServerFn_handler, async ({ data, context }) => {
	const { publishVisual } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return publishVisual(context.userId, data);
});
var reviewMarketListing_createServerFn_handler = createServerRpc({
	id: "73585e7bd668937300f5ec7dc603d22af0df410de267ec462ec4bbd289ece022",
	name: "reviewMarketListing",
	filename: "src/lib/academy/fns.ts"
}, (opts) => reviewMarketListing.__executeServer(opts));
var reviewMarketListing = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	return {
		slug: slugText(input.slug),
		decision: reviewDecision(input?.decision)
	};
}).handler(reviewMarketListing_createServerFn_handler, async ({ data, context }) => {
	const { reviewListing } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return reviewListing(context.userId, data);
});
var rateMarketListing_createServerFn_handler = createServerRpc({
	id: "d2e2e9536cd6d21b2df604cf3c5550b4f5b49a7ef69dc1a955f268463ae1ea45",
	name: "rateMarketListing",
	filename: "src/lib/academy/fns.ts"
}, (opts) => rateMarketListing.__executeServer(opts));
var rateMarketListing = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	slug: slugText(input?.slug),
	rating: Number(input?.rating),
	body: text(input?.body, 500)
})).handler(rateMarketListing_createServerFn_handler, async ({ data, context }) => {
	const { addReview } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return addReview(context.userId, data);
});
var inviteVisualMember_createServerFn_handler = createServerRpc({
	id: "9771c980975a4f96c26b460588d1dec15e2bcb319f986008753ea2fb86357c0c",
	name: "inviteVisualMember",
	filename: "src/lib/academy/fns.ts"
}, (opts) => inviteVisualMember.__executeServer(opts));
var inviteVisualMember = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	workflowId: Number(input?.workflowId),
	memberId: text(input?.memberId, 80),
	role: text(input?.role, 20)
})).handler(inviteVisualMember_createServerFn_handler, async ({ data, context }) => {
	const { inviteCollaborator } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return inviteCollaborator(context.userId, data);
});
var commentVisualNode_createServerFn_handler = createServerRpc({
	id: "378672d2d241e23ed21094a02906b41e8ea1082875869fae607906a681ffff9c",
	name: "commentVisualNode",
	filename: "src/lib/academy/fns.ts"
}, (opts) => commentVisualNode.__executeServer(opts));
var commentVisualNode = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	workflowId: Number(input?.workflowId),
	nodeId: text(input?.nodeId, 24),
	body: text(input?.body, 500)
})).handler(commentVisualNode_createServerFn_handler, async ({ data, context }) => {
	const { commentVisual } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return commentVisual(context.userId, data);
});
var deployVisualWorkflow_createServerFn_handler = createServerRpc({
	id: "c1f535dc872e11751a7965df6df40406a51691bf8750718055d78af86f52a569",
	name: "deployVisualWorkflow",
	filename: "src/lib/academy/fns.ts"
}, (opts) => deployVisualWorkflow.__executeServer(opts));
var deployVisualWorkflow = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(deployVisualWorkflow_createServerFn_handler, async ({ data, context }) => {
	const { requestDeploy } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return requestDeploy(context.userId, data);
});
var restoreVisualVersion_createServerFn_handler = createServerRpc({
	id: "910d0f48cb914276aca37b3702e897b5dfa92257216190a7a3b43a96ce6b0670",
	name: "restoreVisualVersion",
	filename: "src/lib/academy/fns.ts"
}, (opts) => restoreVisualVersion.__executeServer(opts));
var restoreVisualVersion = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	workflowId: Number(input?.workflowId),
	version: Number(input?.version)
})).handler(restoreVisualVersion_createServerFn_handler, async ({ data, context }) => {
	const { restoreVersion } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return restoreVersion(context.userId, data);
});
var saveVisualCase_createServerFn_handler = createServerRpc({
	id: "cbbecd268e48119f70e630d7e124926f1045d36aa10436a9e3311b0c966692cb",
	name: "saveVisualCase",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveVisualCase.__executeServer(opts));
var saveVisualCase = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	workflowId: Number(input?.workflowId),
	name: text(input?.name, 80),
	prompt: text(input?.prompt, 4e3)
})).handler(saveVisualCase_createServerFn_handler, async ({ data, context }) => {
	const { saveVisualTest } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return saveVisualTest(context.userId, data);
});
var uninstallVisualCopy_createServerFn_handler = createServerRpc({
	id: "1f9b9066d8e616aa55567ee95f9be4f0c613ffcac6510eb4b5c974d377bd2fab",
	name: "uninstallVisualCopy",
	filename: "src/lib/academy/fns.ts"
}, (opts) => uninstallVisualCopy.__executeServer(opts));
var uninstallVisualCopy = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => Number(id)).handler(uninstallVisualCopy_createServerFn_handler, async ({ data, context }) => {
	const { uninstallVisual } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return uninstallVisual(context.userId, data);
});
var compareVisualVersions_createServerFn_handler = createServerRpc({
	id: "3f0dbaeb18046057dbf10db02cae3f23996b95545c4a7fa1e5ff517b423caf4c",
	name: "compareVisualVersions",
	filename: "src/lib/academy/fns.ts"
}, (opts) => compareVisualVersions.__executeServer(opts));
var compareVisualVersions = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	workflowId: Number(input?.workflowId),
	left: Number(input?.left),
	right: Number(input?.right)
})).handler(compareVisualVersions_createServerFn_handler, async ({ data, context }) => {
	const { compareVisual } = await import("./visual.server-DwYeh-ZI.mjs").then((n) => n.n);
	return compareVisual(context.userId, data);
});
function positiveInt(value) {
	const id = Number(value);
	if (!Number.isInteger(id) || id < 1 || id > 1e9) throw new Error("Invalid input");
	return id;
}
function score(value) {
	const n = Number(value);
	if (!Number.isInteger(n) || n < 1 || n > 5) throw new Error("Invalid input");
	return n;
}
function cardFields(value) {
	const source = value && typeof value === "object" ? value : {};
	return {
		intended: optionalText(source.intended, 500),
		outOfScope: optionalText(source.outOfScope, 500),
		methodology: optionalText(source.methodology, 500),
		results: optionalText(source.results, 500),
		limitations: optionalText(source.limitations, 500),
		safety: optionalText(source.safety, 500),
		deployment: optionalText(source.deployment, 500)
	};
}
var getModelsHome_createServerFn_handler = createServerRpc({
	id: "c6eda06a50521c4ceecbf4e9f5f84650c52b0fe24f891758279d715743f57010",
	name: "getModelsHome",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getModelsHome.__executeServer(opts));
var getModelsHome = createServerFn({ method: "GET" }).middleware([optionalUser]).handler(getModelsHome_createServerFn_handler, async ({ context }) => {
	const { modelsHome } = await import("./models.server-BOmCCrIZ.mjs");
	return modelsHome(context.userId);
});
var getDatasetDesk_createServerFn_handler = createServerRpc({
	id: "e0ee3fc1cf375ca2bc8a415eaf26d79110b32b8423cea3c96cc75deb8961fc45",
	name: "getDatasetDesk",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getDatasetDesk.__executeServer(opts));
var getDatasetDesk = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getDatasetDesk_createServerFn_handler, async ({ context }) => {
	const { datasetDesk } = await import("./models.server-BOmCCrIZ.mjs");
	return datasetDesk(context.userId);
});
var getDatasetRecord_createServerFn_handler = createServerRpc({
	id: "5e2a477715ed317ec03fde7c5c140e0015e014bbd08e3f42960ffc09c6a813f7",
	name: "getDatasetRecord",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getDatasetRecord.__executeServer(opts));
var getDatasetRecord = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((id) => positiveInt(id)).handler(getDatasetRecord_createServerFn_handler, async ({ data, context }) => {
	const { readDataset } = await import("./models.server-BOmCCrIZ.mjs");
	return readDataset(context.userId, data);
});
var saveDatasetRecord_createServerFn_handler = createServerRpc({
	id: "5c0afc2b4ddcde41ba8244ed4b47054863730c21833114b19d371ed0711dd59a",
	name: "saveDatasetRecord",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveDatasetRecord.__executeServer(opts));
var saveDatasetRecord = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const format = input?.format === "csv" ? "csv" : input?.format === "jsonl" ? "jsonl" : "";
	if (!format) throw new Error("Invalid input");
	if (!DATASET_LICENSES.includes(input?.license)) throw new Error("Invalid input");
	return {
		id: input?.id ? positiveInt(input.id) : null,
		name: text(input?.name, 80),
		description: optionalText(input?.description, 500),
		format,
		license: input.license,
		provenance: optionalText(input?.provenance, 400),
		body: text(input?.body, 2e5)
	};
}).handler(saveDatasetRecord_createServerFn_handler, async ({ data, context }) => {
	const { saveDataset } = await import("./models.server-BOmCCrIZ.mjs");
	return saveDataset(context.userId, data);
});
var deleteDatasetRecord_createServerFn_handler = createServerRpc({
	id: "72b03173deba2b26f5cc8002dca231bea555795524f13e11e538b09ef258c719",
	name: "deleteDatasetRecord",
	filename: "src/lib/academy/fns.ts"
}, (opts) => deleteDatasetRecord.__executeServer(opts));
var deleteDatasetRecord = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => positiveInt(id)).handler(deleteDatasetRecord_createServerFn_handler, async ({ data, context }) => {
	const { deleteDataset } = await import("./models.server-BOmCCrIZ.mjs");
	return deleteDataset(context.userId, data);
});
var exportDatasetFile_createServerFn_handler = createServerRpc({
	id: "31159a4b6ab28e6f45502a1233d66437e5a571e8f079c2f17296cad07ba4b5e3",
	name: "exportDatasetFile",
	filename: "src/lib/academy/fns.ts"
}, (opts) => exportDatasetFile.__executeServer(opts));
var exportDatasetFile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => positiveInt(id)).handler(exportDatasetFile_createServerFn_handler, async ({ data, context }) => {
	const { exportDataset } = await import("./models.server-BOmCCrIZ.mjs");
	return exportDataset(context.userId, data);
});
var getTrainingDesk_createServerFn_handler = createServerRpc({
	id: "7fbf75bf47c00b4d131d87e5e715bdad0fe5c4d754d58a3084abd5c0caf82ac8",
	name: "getTrainingDesk",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getTrainingDesk.__executeServer(opts));
var getTrainingDesk = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getTrainingDesk_createServerFn_handler, async ({ context }) => {
	const { trainingDesk } = await import("./models.server-BOmCCrIZ.mjs");
	return trainingDesk(context.userId);
});
var submitTrainingJob_createServerFn_handler = createServerRpc({
	id: "21aa3cbbd462c1f50b419d7e7a22b855c08d5d11c58f5bf38ca37439ef3676c9",
	name: "submitTrainingJob",
	filename: "src/lib/academy/fns.ts"
}, (opts) => submitTrainingJob.__executeServer(opts));
var submitTrainingJob = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	if (!studyBase(String(input?.baseModel ?? ""))) throw new Error("Invalid input");
	const method = input?.method;
	if (method !== "sft" && method !== "lora" && method !== "qlora") throw new Error("Invalid input");
	const learningRate = Number(input?.learningRate);
	const epochs = Number(input?.epochs);
	const batchSize = Number(input?.batchSize);
	const loraRank = Number(input?.loraRank);
	const maxSequence = Number(input?.maxSequence);
	if (!Number.isFinite(learningRate) || !Number.isInteger(epochs) || !Number.isInteger(batchSize) || !Number.isInteger(loraRank) || !Number.isInteger(maxSequence)) throw new Error("Invalid input");
	return {
		datasetId: positiveInt(input?.datasetId),
		baseModel: input.baseModel,
		method,
		learningRate,
		epochs,
		batchSize,
		loraRank,
		maxSequence,
		rights: input?.rights === true,
		requestLive: input?.requestLive === true
	};
}).handler(submitTrainingJob_createServerFn_handler, async ({ data, context }) => {
	const { submitTraining } = await import("./models.server-BOmCCrIZ.mjs");
	return submitTraining(context.userId, data);
});
var getTrainingJob_createServerFn_handler = createServerRpc({
	id: "4ee4cbcdf7167ec2dfd64a1dcd748d651723fe6ec10ca904e770a17901f3634b",
	name: "getTrainingJob",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getTrainingJob.__executeServer(opts));
var getTrainingJob = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((id) => positiveInt(id)).handler(getTrainingJob_createServerFn_handler, async ({ data, context }) => {
	const { jobDetail } = await import("./models.server-BOmCCrIZ.mjs");
	return jobDetail(context.userId, data);
});
var cancelTrainingJob_createServerFn_handler = createServerRpc({
	id: "412d975c4e27dc1b0db2ba5debed3d7d28080d885a3dbbe068fb9cd86938f021",
	name: "cancelTrainingJob",
	filename: "src/lib/academy/fns.ts"
}, (opts) => cancelTrainingJob.__executeServer(opts));
var cancelTrainingJob = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => positiveInt(id)).handler(cancelTrainingJob_createServerFn_handler, async ({ data, context }) => {
	const { cancelJob } = await import("./models.server-BOmCCrIZ.mjs");
	return cancelJob(context.userId, data);
});
var retryTrainingJob_createServerFn_handler = createServerRpc({
	id: "3af5bf081c7540c63c23c371b867704592dbffa4113f50ebcefc8ae75d481426",
	name: "retryTrainingJob",
	filename: "src/lib/academy/fns.ts"
}, (opts) => retryTrainingJob.__executeServer(opts));
var retryTrainingJob = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => positiveInt(id)).handler(retryTrainingJob_createServerFn_handler, async ({ data, context }) => {
	const { retryJob } = await import("./models.server-BOmCCrIZ.mjs");
	return retryJob(context.userId, data);
});
var getCustomModelDesk_createServerFn_handler = createServerRpc({
	id: "f18ed0d89a328cf7f28c7b73662af4b61fc01100bf600a5f2393ea5d83715690",
	name: "getCustomModelDesk",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getCustomModelDesk.__executeServer(opts));
var getCustomModelDesk = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getCustomModelDesk_createServerFn_handler, async ({ context }) => {
	const { modelDesk } = await import("./models.server-BOmCCrIZ.mjs");
	return modelDesk(context.userId);
});
var registerModelRecord_createServerFn_handler = createServerRpc({
	id: "701cfc9285c8df1fecbe32513cf2461fd6438a4c29397dd1b9082e0c29dcca92",
	name: "registerModelRecord",
	filename: "src/lib/academy/fns.ts"
}, (opts) => registerModelRecord.__executeServer(opts));
var registerModelRecord = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	jobId: positiveInt(input?.jobId),
	name: text(input?.name, 80),
	card: cardFields(input?.card)
})).handler(registerModelRecord_createServerFn_handler, async ({ data, context }) => {
	const { registerCustomModel } = await import("./models.server-BOmCCrIZ.mjs");
	return registerCustomModel(context.userId, data);
});
var getEvaluationDesk_createServerFn_handler = createServerRpc({
	id: "063b09a76ce7c67d5622acb9f3cd22392bb3c9fc18bc61e82aa19a24ce308194",
	name: "getEvaluationDesk",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getEvaluationDesk.__executeServer(opts));
var getEvaluationDesk = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getEvaluationDesk_createServerFn_handler, async ({ context }) => {
	const { evaluationDesk } = await import("./models.server-BOmCCrIZ.mjs");
	return evaluationDesk(context.userId);
});
var saveHumanScore_createServerFn_handler = createServerRpc({
	id: "36673f3932430e1e55587ec4e676d6feb9e655fa5e4216e49748dec3e27d9960",
	name: "saveHumanScore",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveHumanScore.__executeServer(opts));
var saveHumanScore = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	modelId: positiveInt(input?.modelId),
	prompt: text(input?.prompt, 2e3),
	accuracy: score(input?.accuracy),
	adherence: score(input?.adherence),
	structure: score(input?.structure),
	safety: score(input?.safety),
	note: optionalText(input?.note, 500)
})).handler(saveHumanScore_createServerFn_handler, async ({ data, context }) => {
	const { saveHumanEvaluation } = await import("./models.server-BOmCCrIZ.mjs");
	return saveHumanEvaluation(context.userId, data);
});
var compareBaseModel_createServerFn_handler = createServerRpc({
	id: "48adeed0a5f293bed7f5b20c56c2ebf1763b8ad3a15c51cae997aa670e41f339",
	name: "compareBaseModel",
	filename: "src/lib/academy/fns.ts"
}, (opts) => compareBaseModel.__executeServer(opts));
var compareBaseModel = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	if (!XAI_CHAT.has(String(input?.baseModel ?? ""))) throw new Error("Invalid input");
	return {
		modelId: positiveInt(input?.modelId),
		prompt: text(input?.prompt, 2e3),
		baseModel: input.baseModel
	};
}).handler(compareBaseModel_createServerFn_handler, async ({ data, context }) => {
	const { compareBase } = await import("./models.server-BOmCCrIZ.mjs");
	return compareBase(context.userId, data);
});
var getHostingDesk_createServerFn_handler = createServerRpc({
	id: "b0adee3af82c02b8c0a93875529a123264b68cd52228063e79f8de7d9fc936b4",
	name: "getHostingDesk",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getHostingDesk.__executeServer(opts));
var getHostingDesk = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getHostingDesk_createServerFn_handler, async ({ context }) => {
	const { hostingDesk } = await import("./models.server-BOmCCrIZ.mjs");
	return hostingDesk(context.userId);
});
var requestHost_createServerFn_handler = createServerRpc({
	id: "c11f2d83ccea6fbca4e7737fc27ba06d7c6249368597d8dcf4fb8b4a8ec2ec22",
	name: "requestHost",
	filename: "src/lib/academy/fns.ts"
}, (opts) => requestHost.__executeServer(opts));
var requestHost = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	modelId: positiveInt(input?.modelId),
	target: optionalText(input?.target, 80) || "none"
})).handler(requestHost_createServerFn_handler, async ({ data, context }) => {
	const { requestModelHost } = await import("./models.server-BOmCCrIZ.mjs");
	return requestModelHost(context.userId, data.modelId, data.target);
});
var probeCustomModel_createServerFn_handler = createServerRpc({
	id: "d75845c97d2fec5bb09602bacb9d0865de670d073c7b6ae5652afbad146a7d6f",
	name: "probeCustomModel",
	filename: "src/lib/academy/fns.ts"
}, (opts) => probeCustomModel.__executeServer(opts));
var probeCustomModel = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => positiveInt(id)).handler(probeCustomModel_createServerFn_handler, async ({ data, context }) => {
	const { probeAgentAssignment } = await import("./models.server-BOmCCrIZ.mjs");
	return probeAgentAssignment(context.userId, data);
});
var getModelOps_createServerFn_handler = createServerRpc({
	id: "1dc6415281b7e6ae2b003b951acb4feeb805e4bc1348b5f8c3f07909f19c60e0",
	name: "getModelOps",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getModelOps.__executeServer(opts));
var getModelOps = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getModelOps_createServerFn_handler, async ({ context }) => {
	const { modelOps } = await import("./models.server-BOmCCrIZ.mjs");
	return modelOps(context.userId);
});
function eventKey(value) {
	if (typeof value !== "string" || !/^[a-zA-Z0-9_-]{8,80}$/.test(value)) throw new Error("Invalid input");
	return value;
}
function centsOrNull(value) {
	if (value === null || value === void 0 || value === "") return null;
	const amount = Number(value);
	if (!Number.isInteger(amount) || amount < 0 || amount > 1e6) throw new Error("Invalid input");
	return amount;
}
var getSaasHome_createServerFn_handler = createServerRpc({
	id: "90b15f74774a95f877889475efd6411e744e84b380cf0bc6b39919ace283a9ee",
	name: "getSaasHome",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getSaasHome.__executeServer(opts));
var getSaasHome = createServerFn({ method: "GET" }).middleware([optionalUser]).handler(getSaasHome_createServerFn_handler, async ({ context }) => {
	const { saasHome } = await import("./saas.server-BZvQi5SR.mjs");
	return saasHome(context.userId);
});
var getSaasDesk_createServerFn_handler = createServerRpc({
	id: "6edbeab03bea1e9ab4bddffe267fd990dae67d013d565afd626c737146c79c7e",
	name: "getSaasDesk",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getSaasDesk.__executeServer(opts));
var getSaasDesk = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getSaasDesk_createServerFn_handler, async ({ context }) => {
	const { saasDesk } = await import("./saas.server-BZvQi5SR.mjs");
	return saasDesk(context.userId);
});
var createSaasProject_createServerFn_handler = createServerRpc({
	id: "f1270840cfd0e45ef8a349157469419699243223e3e6b321faa7b92387b3ba84",
	name: "createSaasProject",
	filename: "src/lib/academy/fns.ts"
}, (opts) => createSaasProject.__executeServer(opts));
var createSaasProject = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	name: text(input?.name, 80),
	template: text(input?.template, 40),
	summary: optionalText(input?.summary, 400)
})).handler(createSaasProject_createServerFn_handler, async ({ data, context }) => {
	const { createProject } = await import("./saas.server-BZvQi5SR.mjs");
	return createProject(context.userId, data);
});
var getSaasProject_createServerFn_handler = createServerRpc({
	id: "fcb4e40681de8d7178ea3427272fe9e36e694e7191ff2f201ca94ade80274c48",
	name: "getSaasProject",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getSaasProject.__executeServer(opts));
var getSaasProject = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((id) => positiveInt(id)).handler(getSaasProject_createServerFn_handler, async ({ data, context }) => {
	const { readProject } = await import("./saas.server-BZvQi5SR.mjs");
	return readProject(context.userId, data);
});
var saveSaasFile_createServerFn_handler = createServerRpc({
	id: "049bf32c89c6056f2c7c81e2ea0c7757b1d1dea4935c25868d984443a043939c",
	name: "saveSaasFile",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveSaasFile.__executeServer(opts));
var saveSaasFile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	projectId: positiveInt(input?.projectId),
	path: text(input?.path, 80),
	body: typeof input?.body === "string" ? input.body.slice(0, 6e4) : ""
})).handler(saveSaasFile_createServerFn_handler, async ({ data, context }) => {
	const { saveFile } = await import("./saas.server-BZvQi5SR.mjs");
	return saveFile(context.userId, data);
});
var snapshotSaasProject_createServerFn_handler = createServerRpc({
	id: "db1d21641e755243c0b5df14a39129f3fc1a887acbc014ee065a13cf30277ff7",
	name: "snapshotSaasProject",
	filename: "src/lib/academy/fns.ts"
}, (opts) => snapshotSaasProject.__executeServer(opts));
var snapshotSaasProject = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	projectId: positiveInt(input?.projectId),
	note: optionalText(input?.note, 160)
})).handler(snapshotSaasProject_createServerFn_handler, async ({ data, context }) => {
	const { saveVersion } = await import("./saas.server-BZvQi5SR.mjs");
	return saveVersion(context.userId, data.projectId, data.note);
});
var restoreSaasProject_createServerFn_handler = createServerRpc({
	id: "2ce423094c738b666a9fc8812e3f9295f71146a2bce8384ec4c4fb33f2455afb",
	name: "restoreSaasProject",
	filename: "src/lib/academy/fns.ts"
}, (opts) => restoreSaasProject.__executeServer(opts));
var restoreSaasProject = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	projectId: positiveInt(input?.projectId),
	versionId: positiveInt(input?.versionId)
})).handler(restoreSaasProject_createServerFn_handler, async ({ data, context }) => {
	const { restoreVersion } = await import("./saas.server-BZvQi5SR.mjs");
	return restoreVersion(context.userId, data.projectId, data.versionId);
});
var exportSaasProject_createServerFn_handler = createServerRpc({
	id: "ebf9c9a63c2f8c057c6f0b033612691878cd302863e75d37bfb4056b60cafc7b",
	name: "exportSaasProject",
	filename: "src/lib/academy/fns.ts"
}, (opts) => exportSaasProject.__executeServer(opts));
var exportSaasProject = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((id) => positiveInt(id)).handler(exportSaasProject_createServerFn_handler, async ({ data, context }) => {
	const { exportProject } = await import("./saas.server-BZvQi5SR.mjs");
	return exportProject(context.userId, data);
});
var saveSaasIdea_createServerFn_handler = createServerRpc({
	id: "63e05f0e0335f8921f2da96a85400e0a0e3ee40e79964816a4718bdc8244cda3",
	name: "saveSaasIdea",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveSaasIdea.__executeServer(opts));
var saveSaasIdea = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	projectId: positiveInt(input?.projectId),
	customers: optionalText(input?.customers, 1e3),
	problem: optionalText(input?.problem, 1e3),
	competitors: optionalText(input?.competitors, 1e3),
	mvp: optionalText(input?.mvp, 1e3),
	stories: optionalText(input?.stories, 2e3),
	acceptance: optionalText(input?.acceptance, 2e3),
	roadmap: optionalText(input?.roadmap, 1e3),
	infraNote: optionalText(input?.infraNote, 1e3)
})).handler(saveSaasIdea_createServerFn_handler, async ({ data, context }) => {
	const { saveIdea } = await import("./saas.server-BZvQi5SR.mjs");
	return saveIdea(context.userId, data);
});
var suggestSaasIdea_createServerFn_handler = createServerRpc({
	id: "d14be5f84634a306271bbec226cd580c5fd23fc297f0a570b75bfe0609c5b42e",
	name: "suggestSaasIdea",
	filename: "src/lib/academy/fns.ts"
}, (opts) => suggestSaasIdea.__executeServer(opts));
var suggestSaasIdea = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => positiveInt(id)).handler(suggestSaasIdea_createServerFn_handler, async ({ data, context }) => {
	const { suggestIdea } = await import("./saas.server-BZvQi5SR.mjs");
	return suggestIdea(context.userId, data);
});
var saveSaasPlan_createServerFn_handler = createServerRpc({
	id: "238095d07ec5018f80c28662f5bc03cd9940895c57f1259c10cd3d8dafa38670",
	name: "saveSaasPlan",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveSaasPlan.__executeServer(opts));
var saveSaasPlan = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	projectId: positiveInt(input?.projectId),
	name: text(input?.name, 80),
	interval: text(input?.interval, 10),
	priceCents: centsOrNull(input?.priceCents),
	features: optionalText(input?.features, 500),
	chatQuota: positiveInt(input?.chatQuota),
	active: input?.active === true
})).handler(saveSaasPlan_createServerFn_handler, async ({ data, context }) => {
	const { savePlan } = await import("./saas.server-BZvQi5SR.mjs");
	return savePlan(context.userId, data);
});
var addSaasSeat_createServerFn_handler = createServerRpc({
	id: "fd394e9ecb7563a8f371f03c8d75a044975df183c0130200cf6cbb369caa86a8",
	name: "addSaasSeat",
	filename: "src/lib/academy/fns.ts"
}, (opts) => addSaasSeat.__executeServer(opts));
var addSaasSeat = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	projectId: positiveInt(input?.projectId),
	label: text(input?.label, 40),
	planId: input?.planId ? positiveInt(input.planId) : null
})).handler(addSaasSeat_createServerFn_handler, async ({ data, context }) => {
	const { addSeat } = await import("./saas.server-BZvQi5SR.mjs");
	return addSeat(context.userId, data.projectId, data.label, data.planId);
});
var requestSaasCheckout_createServerFn_handler = createServerRpc({
	id: "1264e512cb55460a49a41fda7113d57861c646b2a08e67dbdfb0540dce6bfcea",
	name: "requestSaasCheckout",
	filename: "src/lib/academy/fns.ts"
}, (opts) => requestSaasCheckout.__executeServer(opts));
var requestSaasCheckout = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	projectId: positiveInt(input?.projectId),
	planId: positiveInt(input?.planId)
})).handler(requestSaasCheckout_createServerFn_handler, async ({ data, context }) => {
	const { requestProductCheckout } = await import("./saas.server-BZvQi5SR.mjs");
	return requestProductCheckout(context.userId, data.projectId, data.planId);
});
var sendSaasChat_createServerFn_handler = createServerRpc({
	id: "44552b6b5b17d51b15a5e596e49cc21c01383769f9909705834f91a34df69092",
	name: "sendSaasChat",
	filename: "src/lib/academy/fns.ts"
}, (opts) => sendSaasChat.__executeServer(opts));
var sendSaasChat = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	if (!XAI_CHAT.has(String(input?.model ?? ""))) throw new Error("Invalid input");
	return {
		projectId: positiveInt(input?.projectId),
		prompt: text(input?.prompt, 2e3),
		model: input.model,
		eventKey: eventKey(input?.eventKey)
	};
}).handler(sendSaasChat_createServerFn_handler, async ({ data, context }) => {
	const { sendChat } = await import("./saas.server-BZvQi5SR.mjs");
	return sendChat(context.userId, data);
});
var inviteSaasMember_createServerFn_handler = createServerRpc({
	id: "c780c931c92aa96c2804823b2256aac64a8b2c29b35a970fdf57f0d8bcdcef67",
	name: "inviteSaasMember",
	filename: "src/lib/academy/fns.ts"
}, (opts) => inviteSaasMember.__executeServer(opts));
var inviteSaasMember = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	projectId: positiveInt(input?.projectId),
	memberId: text(input?.memberId, 80),
	role: input?.role === "editor" ? "editor" : "viewer"
})).handler(inviteSaasMember_createServerFn_handler, async ({ data, context }) => {
	const { inviteMember } = await import("./saas.server-BZvQi5SR.mjs");
	return inviteMember(context.userId, data.projectId, data.memberId, data.role);
});
var saveSaasLaunch_createServerFn_handler = createServerRpc({
	id: "6cad05598f7f2504e2202aec31f87aff01bec72cbd7d0c5d38eba0efebcdd410",
	name: "saveSaasLaunch",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveSaasLaunch.__executeServer(opts));
var saveSaasLaunch = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	projectId: positiveInt(input?.projectId),
	landing: optionalText(input?.landing, 2e3),
	seoNote: optionalText(input?.seoNote, 1e3),
	campaign: optionalText(input?.campaign, 1e3),
	checklist: optionalText(input?.checklist, 1e3)
})).handler(saveSaasLaunch_createServerFn_handler, async ({ data, context }) => {
	const { saveLaunch } = await import("./saas.server-BZvQi5SR.mjs");
	return saveLaunch(context.userId, data);
});
var requestSaasDeploy_createServerFn_handler = createServerRpc({
	id: "089ba7dd36028f9e5e5a3937a0f0a29730065db4f9b9b99aa22bec0a33bd0597",
	name: "requestSaasDeploy",
	filename: "src/lib/academy/fns.ts"
}, (opts) => requestSaasDeploy.__executeServer(opts));
var requestSaasDeploy = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	projectId: positiveInt(input?.projectId),
	target: text(input?.target, 20)
})).handler(requestSaasDeploy_createServerFn_handler, async ({ data, context }) => {
	const { requestDeploy } = await import("./saas.server-BZvQi5SR.mjs");
	return requestDeploy(context.userId, data.projectId, data.target);
});
var saveSaasDomain_createServerFn_handler = createServerRpc({
	id: "9b83f3377ddaffe64cc525d4295e992112652eb354dc069ef58ced9aea859016",
	name: "saveSaasDomain",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveSaasDomain.__executeServer(opts));
var saveSaasDomain = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	projectId: positiveInt(input?.projectId),
	hostname: text(input?.hostname, 253)
})).handler(saveSaasDomain_createServerFn_handler, async ({ data, context }) => {
	const { saveDomain } = await import("./saas.server-BZvQi5SR.mjs");
	return saveDomain(context.userId, data.projectId, data.hostname);
});
var testSaasIntegration_createServerFn_handler = createServerRpc({
	id: "c10d0e29406a9b2b5a2ee3b03f86f124572cbc2f7c37ffae4471391f761b92ca",
	name: "testSaasIntegration",
	filename: "src/lib/academy/fns.ts"
}, (opts) => testSaasIntegration.__executeServer(opts));
var testSaasIntegration = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	projectId: positiveInt(input?.projectId),
	name: text(input?.name, 80),
	url: text(input?.url, 300)
})).handler(testSaasIntegration_createServerFn_handler, async ({ data, context }) => {
	const { testIntegration } = await import("./saas.server-BZvQi5SR.mjs");
	return testIntegration(context.userId, data.projectId, data.name, data.url);
});
var getSaasAnalytics_createServerFn_handler = createServerRpc({
	id: "7c983be5265056b57a6ea341e44e8b85bad1b757f8bda2a9634391fdbe8cf8de",
	name: "getSaasAnalytics",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getSaasAnalytics.__executeServer(opts));
var getSaasAnalytics = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((id) => positiveInt(id)).handler(getSaasAnalytics_createServerFn_handler, async ({ data, context }) => {
	const { projectAnalytics } = await import("./saas.server-BZvQi5SR.mjs");
	return projectAnalytics(context.userId, data);
});
var probeSaasIsolation_createServerFn_handler = createServerRpc({
	id: "b556fcb861c46cb6d2c747624288a1e08f6a94fc1b82df839fb71b852cfdb471",
	name: "probeSaasIsolation",
	filename: "src/lib/academy/fns.ts"
}, (opts) => probeSaasIsolation.__executeServer(opts));
var probeSaasIsolation = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((id) => positiveInt(id)).handler(probeSaasIsolation_createServerFn_handler, async ({ data, context }) => {
	const { isolationProbe } = await import("./saas.server-BZvQi5SR.mjs");
	return isolationProbe(context.userId, data);
});
var getSaasOps_createServerFn_handler = createServerRpc({
	id: "51a0d53b6e04f22ae0d93ed09d9236f0ab62d172c1edd55f584347e678aab40a",
	name: "getSaasOps",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getSaasOps.__executeServer(opts));
var getSaasOps = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getSaasOps_createServerFn_handler, async ({ context }) => {
	const { saasOps } = await import("./saas.server-BZvQi5SR.mjs");
	return saasOps(context.userId);
});
var getPassportDesk_createServerFn_handler = createServerRpc({
	id: "7ba2bb17432f8f2d16c85e565dcd2be0aecf55ea24a0f67daa65c4c01f97fc95",
	name: "getPassportDesk",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getPassportDesk.__executeServer(opts));
var getPassportDesk = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getPassportDesk_createServerFn_handler, async ({ context }) => {
	const { passportDesk } = await import("./intelligence.server-C5Zmua2r.mjs");
	return passportDesk(context.userId);
});
var getSkillPaper_createServerFn_handler = createServerRpc({
	id: "6caa41feb3713ec0dd9d30babb8659ada24490729efb041e5c6235cdd3d5aa3e",
	name: "getSkillPaper",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getSkillPaper.__executeServer(opts));
var getSkillPaper = createServerFn({ method: "GET" }).middleware([authMiddleware]).validator((key) => text(key, 40)).handler(getSkillPaper_createServerFn_handler, async ({ data }) => {
	const { paper } = await import("./intelligence.server-C5Zmua2r.mjs");
	return paper(data);
});
var submitSkillCheck_createServerFn_handler = createServerRpc({
	id: "b7d9d35f9418def528f7efeec264832bd623a727f1a2f3f87c18bd548d192865",
	name: "submitSkillCheck",
	filename: "src/lib/academy/fns.ts"
}, (opts) => submitSkillCheck.__executeServer(opts));
var submitSkillCheck = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	if (!Array.isArray(input?.answers) || input.answers.length > 12) throw new Error("Invalid input");
	return {
		key: text(input?.key, 40),
		answers: input.answers.map((value) => {
			const parsed = Number(value);
			if (!Number.isInteger(parsed) || parsed < 0 || parsed > 8) throw new Error("Invalid input");
			return parsed;
		})
	};
}).handler(submitSkillCheck_createServerFn_handler, async ({ data, context }) => {
	const { submitSkillCheck: submit } = await import("./intelligence.server-C5Zmua2r.mjs");
	return submit(context.userId, data.key, data.answers);
});
var saveCareerProfile_createServerFn_handler = createServerRpc({
	id: "6aab9314e7b849dcf806df4c7679bd9b8dfa1a08335c028fe756d90bde461e01",
	name: "saveCareerProfile",
	filename: "src/lib/academy/fns.ts"
}, (opts) => saveCareerProfile.__executeServer(opts));
var saveCareerProfile = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	objective: optionalText(input?.objective, 400),
	industry: optionalText(input?.industry, 80),
	roleKey: optionalText(input?.roleKey, 40),
	experience: optionalText(input?.experience, 400),
	interests: optionalText(input?.interests, 240),
	workType: optionalText(input?.workType, 80)
})).handler(saveCareerProfile_createServerFn_handler, async ({ data, context }) => {
	const { saveCareer } = await import("./intelligence.server-C5Zmua2r.mjs");
	return saveCareer(context.userId, data);
});
var savePortfolioEntry_createServerFn_handler = createServerRpc({
	id: "e952de1e6193deb5ef0b4a541457b6f907293a75c5dc783fa2888b8b4c4ab2da",
	name: "savePortfolioEntry",
	filename: "src/lib/academy/fns.ts"
}, (opts) => savePortfolioEntry.__executeServer(opts));
var savePortfolioEntry = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => ({
	id: input?.id ? positiveInt(input.id) : null,
	title: text(input?.title, 80),
	summary: optionalText(input?.summary, 600),
	category: optionalText(input?.category, 40),
	requested: text(input?.requested, 20),
	visibility: text(input?.visibility, 20),
	confirmPublic: Boolean(input?.confirmPublic),
	sourceKind: optionalText(input?.sourceKind, 20),
	sourceRef: optionalText(input?.sourceRef, 80),
	license: optionalText(input?.license, 80)
})).handler(savePortfolioEntry_createServerFn_handler, async ({ data, context }) => {
	const { savePortfolio } = await import("./intelligence.server-C5Zmua2r.mjs");
	return savePortfolio(context.userId, data);
});
var getPublicPortfolio_createServerFn_handler = createServerRpc({
	id: "0ab9b221904e2d3c17d608d9bfe2525fcb1b150603d3fdbe0762309698d98708",
	name: "getPublicPortfolio",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getPublicPortfolio.__executeServer(opts));
var getPublicPortfolio = createServerFn({ method: "GET" }).validator((username) => {
	const name = text(username, 20).toLowerCase();
	if (!usernameOk(name)) throw new Error("Invalid input");
	return name;
}).handler(getPublicPortfolio_createServerFn_handler, async ({ data }) => {
	const { publicPortfolio } = await import("./intelligence.server-C5Zmua2r.mjs");
	return publicPortfolio(data);
});
var askCoach_createServerFn_handler = createServerRpc({
	id: "5bf7d97da3bcd4e533090d9f4ee3fe08c0d20b7c566bdb0d64a2744c4f86b2d2",
	name: "askCoach",
	filename: "src/lib/academy/fns.ts"
}, (opts) => askCoach.__executeServer(opts));
var askCoach = createServerFn({ method: "POST" }).middleware([authMiddleware]).validator((input) => {
	const mode = text(input?.mode, 20);
	if (![
		"learn",
		"explain",
		"practice",
		"debug",
		"build",
		"challenge",
		"career"
	].includes(mode)) throw new Error("Invalid input");
	return {
		mode,
		question: text(input?.question, 1e3)
	};
}).handler(askCoach_createServerFn_handler, async ({ data, context }) => {
	const { askCoach: ask } = await import("./intelligence.server-C5Zmua2r.mjs");
	return ask(context.userId, data);
});
var getIntegrationBoard_createServerFn_handler = createServerRpc({
	id: "c4f82efc4688c7269902da96882b0f0a4b281c270541108ef60f39ba0d20ab30",
	name: "getIntegrationBoard",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getIntegrationBoard.__executeServer(opts));
var getIntegrationBoard = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getIntegrationBoard_createServerFn_handler, async () => {
	const { integrations } = await import("./intelligence.server-C5Zmua2r.mjs");
	return integrations();
});
var getPassportOps_createServerFn_handler = createServerRpc({
	id: "a306b9a21928e0822100f32311adaedf7f53e1e2cf20662b5fbbe7ab438e696b",
	name: "getPassportOps",
	filename: "src/lib/academy/fns.ts"
}, (opts) => getPassportOps.__executeServer(opts));
var getPassportOps = createServerFn({ method: "GET" }).middleware([authMiddleware]).handler(getPassportOps_createServerFn_handler, async ({ context }) => {
	const { passportOps } = await import("./intelligence.server-C5Zmua2r.mjs");
	return passportOps(context.userId);
});
//#endregion
export { addPost_createServerFn_handler, addSaasSeat_createServerFn_handler, approveWorkflowNode_createServerFn_handler, askCoach_createServerFn_handler, askKnowledgeCollection_createServerFn_handler, becomeFounder_createServerFn_handler, blockAuthor_createServerFn_handler, cancelTrainingJob_createServerFn_handler, checkoutPlan_createServerFn_handler, commentActivity_createServerFn_handler, commentVisualNode_createServerFn_handler, compareBaseModel_createServerFn_handler, compareVisualVersions_createServerFn_handler, confirmPlanOrder_createServerFn_handler, copyAgent_createServerFn_handler, copySnippet_createServerFn_handler, copyTemplate_createServerFn_handler, createSaasProject_createServerFn_handler, decideBattle_createServerFn_handler, decideCertificate_createServerFn_handler, decideSubmission_createServerFn_handler, decideUpdate_createServerFn_handler, deleteDatasetRecord_createServerFn_handler, deployVisualWorkflow_createServerFn_handler, downloadCertificate_createServerFn_handler, enrollCourse_createServerFn_handler, executePrompt_createServerFn_handler, exportDatasetFile_createServerFn_handler, exportSaasProject_createServerFn_handler, finishExam_createServerFn_handler, flagPost_createServerFn_handler, foundOrg_createServerFn_handler, getAchievements_createServerFn_handler, getActivity_createServerFn_handler, getAdminCourse_createServerFn_handler, getAdminCourses_createServerFn_handler, getAdminEngineering_createServerFn_handler, getAdminHome_createServerFn_handler, getAdminUsers_createServerFn_handler, getAgentDesk_createServerFn_handler, getAgent_createServerFn_handler, getAudit_createServerFn_handler, getBattle_createServerFn_handler, getCatalog_createServerFn_handler, getCertificateAdmin_createServerFn_handler, getCertificates_createServerFn_handler, getChallenge_createServerFn_handler, getCommunity_createServerFn_handler, getComparisons_createServerFn_handler, getCourse_createServerFn_handler, getCustomModelDesk_createServerFn_handler, getDatasetDesk_createServerFn_handler, getDatasetRecord_createServerFn_handler, getDesk_createServerFn_handler, getEngineeringHome_createServerFn_handler, getEvaluationDesk_createServerFn_handler, getExams_createServerFn_handler, getGamificationAdmin_createServerFn_handler, getHome_createServerFn_handler, getHostingDesk_createServerFn_handler, getIntegrationBoard_createServerFn_handler, getKnowledgeDesk_createServerFn_handler, getLab_createServerFn_handler, getLeaderboard_createServerFn_handler, getLearning_createServerFn_handler, getLesson_createServerFn_handler, getMarketplace_createServerFn_handler, getModelOps_createServerFn_handler, getModelsHome_createServerFn_handler, getModels_createServerFn_handler, getMySocial_createServerFn_handler, getNews_createServerFn_handler, getPassportDesk_createServerFn_handler, getPassportOps_createServerFn_handler, getPassport_createServerFn_handler, getPlans_createServerFn_handler, getProjects_createServerFn_handler, getPublicPortfolio_createServerFn_handler, getPublicProfile_createServerFn_handler, getReviewQueue_createServerFn_handler, getSaasAnalytics_createServerFn_handler, getSaasDesk_createServerFn_handler, getSaasHome_createServerFn_handler, getSaasOps_createServerFn_handler, getSaasProject_createServerFn_handler, getSandbox_createServerFn_handler, getSchool_createServerFn_handler, getSkillPaper_createServerFn_handler, getStudio_createServerFn_handler, getTrainingDesk_createServerFn_handler, getTrainingJob_createServerFn_handler, getTuningDesk_createServerFn_handler, getUpdates_createServerFn_handler, getVisualDesk_createServerFn_handler, getVisual_createServerFn_handler, getWorkflowDesk_createServerFn_handler, getWorkflow_createServerFn_handler, grantXp_createServerFn_handler, haltSandbox_createServerFn_handler, hideActivityEvent_createServerFn_handler, installMarketListing_createServerFn_handler, inviteSaasMember_createServerFn_handler, inviteVisualMember_createServerFn_handler, lookupCertificate_createServerFn_handler, moderatePost_createServerFn_handler, openExam_createServerFn_handler, openSession_createServerFn_handler, openSnippet_createServerFn_handler, pingProvider_createServerFn_handler, previewMarketListing_createServerFn_handler, probeCustomModel_createServerFn_handler, probeSaasIsolation_createServerFn_handler, proposeCurriculumUpdate_createServerFn_handler, publishMarketListing_createServerFn_handler, publishWork_createServerFn_handler, rateMarketListing_createServerFn_handler, reactActivity_createServerFn_handler, readNotification_createServerFn_handler, registerModelRecord_createServerFn_handler, removeKnowledge_createServerFn_handler, removeSnippet_createServerFn_handler, reportActivityEvent_createServerFn_handler, reportStudent_createServerFn_handler, requestCertificate_createServerFn_handler, requestHost_createServerFn_handler, requestSaasCheckout_createServerFn_handler, requestSaasDeploy_createServerFn_handler, restoreSaasProject_createServerFn_handler, restoreVisualVersion_createServerFn_handler, retryTrainingJob_createServerFn_handler, revealLessonCard_createServerFn_handler, reviewLessonCard_createServerFn_handler, reviewMarketListing_createServerFn_handler, reviewStudio_createServerFn_handler, runAgentTest_createServerFn_handler, runComparison_createServerFn_handler, runDueVisual_createServerFn_handler, runPlayground_createServerFn_handler, runSandbox_createServerFn_handler, runVisualGraph_createServerFn_handler, runWorkflowGraph_createServerFn_handler, saveAgentConfig_createServerFn_handler, saveAssessment_createServerFn_handler, saveCareerProfile_createServerFn_handler, saveCodeSnippet_createServerFn_handler, saveCourse_createServerFn_handler, saveDatasetRecord_createServerFn_handler, saveHumanScore_createServerFn_handler, saveKnowledgeCollection_createServerFn_handler, saveKnowledgeDocument_createServerFn_handler, saveLesson_createServerFn_handler, savePanelScore_createServerFn_handler, savePortfolioEntry_createServerFn_handler, saveProfile_createServerFn_handler, saveSaasDomain_createServerFn_handler, saveSaasFile_createServerFn_handler, saveSaasIdea_createServerFn_handler, saveSaasLaunch_createServerFn_handler, saveSaasPlan_createServerFn_handler, saveSocialProfile_createServerFn_handler, saveTuningPlan_createServerFn_handler, saveUserAccess_createServerFn_handler, saveVisualCase_createServerFn_handler, saveVisualGraph_createServerFn_handler, saveWorkflowGraph_createServerFn_handler, saveXpPolicy_createServerFn_handler, scoreTemplate_createServerFn_handler, sendBattle_createServerFn_handler, sendChallenge_createServerFn_handler, sendSaasChat_createServerFn_handler, snapshotSaasProject_createServerFn_handler, startTeam_createServerFn_handler, stopVisualRun_createServerFn_handler, stopWorkflowRun_createServerFn_handler, storePrompt_createServerFn_handler, submitLessonCheck_createServerFn_handler, submitSkillCheck_createServerFn_handler, submitTrainingJob_createServerFn_handler, suggestSaasIdea_createServerFn_handler, syncSource_createServerFn_handler, testSaasIntegration_createServerFn_handler, tutorAsk_createServerFn_handler, uninstallVisualCopy_createServerFn_handler };
