import { createServerFn } from "@tanstack/react-start";
import { createMiddleware } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import { usernameOk } from "./rules";
import { parseClientGraph, XAI_CHAT } from "./visual";
import { DATASET_LICENSES, studyBase } from "./models";

const optionalUser = createMiddleware({ type: "function" })
  .client(async ({ next }) => {
    const { getBearerToken } = await import("@/lib/auth/client");
    return next({ sendContext: { bearerToken: getBearerToken() ?? undefined } });
  })
  .server(async ({ next, context }) => {
    const { assertSameSiteRequest } = await import("@/lib/auth/isolation.server");
    const { getSessionUser } = await import("@/lib/auth/verify.server");
    assertSameSiteRequest();
    const user = await getSessionUser(context.bearerToken);
    return next({ context: { userId: user?.id ?? null } });
  });

function text(value: unknown, max: number): string {
  if (typeof value !== "string") throw new Error("Invalid input");
  const trimmed = value.trim();
  if (!trimmed || trimmed.length > max) throw new Error("Invalid input");
  return trimmed;
}

function optionalText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

export const getHome = createServerFn({ method: "GET" }).handler(async () => {
  const { publicHome } = await import("./ops.server");
  return publicHome();
});

export const getDesk = createServerFn({ method: "GET" })
  .middleware([optionalUser])
  .handler(async ({ context }) => {
    const { academyDesk } = await import("./ops.server");
    return academyDesk(context.userId);
  });

export const saveAssessment = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { usedChat: boolean; knowsLimits: boolean; calledApi: boolean; wantsBusiness: boolean }) => ({
    usedChat: input?.usedChat === true,
    knowsLimits: input?.knowsLimits === true,
    calledApi: input?.calledApi === true,
    wantsBusiness: input?.wantsBusiness === true,
  }))
  .handler(async ({ data, context }) => {
    const { saveAssessment: save } = await import("./ops.server");
    return save(context.userId, data);
  });

export const getPassport = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { careerPassport } = await import("./ops.server");
    return careerPassport(context.userId);
  });

export const getLearning = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { myLearning } = await import("./ops.server");
    return myLearning(context.userId);
  });

export const getCatalog = createServerFn({ method: "GET" }).handler(async () => {
  const { catalog } = await import("./ops.server");
  return catalog();
});

export const getSchool = createServerFn({ method: "GET" })
  .validator((slug: string) => text(slug, 80))
  .handler(async ({ data }) => {
    const { schoolDetail } = await import("./ops.server");
    return schoolDetail(data);
  });

export const getCourse = createServerFn({ method: "GET" })
  .middleware([optionalUser])
  .validator((slug: string) => text(slug, 80))
  .handler(async ({ data, context }) => {
    const { courseDetail } = await import("./ops.server");
    return courseDetail(data, context.userId);
  });

export const getLesson = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((input: { course: string; lesson: string }) => ({
    course: text(input?.course, 80),
    lesson: text(input?.lesson, 80),
  }))
  .handler(async ({ data, context }) => {
    const { lessonDetail } = await import("./ops.server");
    return lessonDetail(data.course, data.lesson, context.userId);
  });

export const enrollCourse = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((slug: string) => text(slug, 80))
  .handler(async ({ data, context }) => {
    const { enroll } = await import("./ops.server");
    return enroll(context.userId, data);
  });

export const submitLessonCheck = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { lessonId: number; choice: number }) => {
    const lessonId = Number(input?.lessonId);
    const choice = Number(input?.choice);
    if (!Number.isInteger(lessonId) || !Number.isInteger(choice) || choice < 0 || choice > 6) {
      throw new Error("Invalid input");
    }
    return { lessonId, choice };
  })
  .handler(async ({ data, context }) => {
    const { submitCheck } = await import("./ops.server");
    return submitCheck(context.userId, data.lessonId, data.choice);
  });

export const revealLessonCard = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => {
    const questionId = Number(id);
    if (!Number.isInteger(questionId) || questionId < 1) throw new Error("Invalid input");
    return questionId;
  })
  .handler(async ({ data, context }) => {
    const { revealCard } = await import("./ops.server");
    return revealCard(context.userId, data);
  });

export const reviewLessonCard = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { questionId: number; rating: string }) => {
    const questionId = Number(input?.questionId);
    if (!Number.isInteger(questionId) || questionId < 1) throw new Error("Invalid input");
    if (input?.rating !== "know" && input?.rating !== "again") throw new Error("Invalid input");
    return { questionId, rating: input.rating as "know" | "again" };
  })
  .handler(async ({ data, context }) => {
    const { reviewCard } = await import("./ops.server");
    return reviewCard(context.userId, data.questionId, data.rating);
  });

export const getExams = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { examBoard } = await import("./ops.server");
    return examBoard(context.userId);
  });

export const openExam = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((slug: string) => text(slug, 80))
  .handler(async ({ data, context }) => {
    const { startExam } = await import("./ops.server");
    return startExam(context.userId, data);
  });

export const finishExam = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { attemptId: number; answers: number[] }) => {
    const attemptId = Number(input?.attemptId);
    if (!Number.isInteger(attemptId) || !Array.isArray(input?.answers) || input.answers.length > 30) {
      throw new Error("Invalid input");
    }
    const answers = input.answers.map((value) => {
      const choice = Number(value);
      if (!Number.isInteger(choice) || choice < 0 || choice > 8) throw new Error("Invalid input");
      return choice;
    });
    return { attemptId, answers };
  })
  .handler(async ({ data, context }) => {
    const { submitExam } = await import("./ops.server");
    return submitExam(context.userId, data.attemptId, data.answers);
  });

export const getModels = createServerFn({ method: "GET" }).handler(async () => {
  const { models } = await import("./ops.server");
  return models();
});

export const getLab = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { labLibrary } = await import("./ops.server");
    return labLibrary(context.userId);
  });

export const storePrompt = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id?: number; title: string; body: string; mode: string }) => ({
    id: input?.id ? Number(input.id) : undefined,
    title: text(input?.title, 120),
    body: text(input?.body, 8000),
    mode: text(input?.mode, 40),
  }))
  .handler(async ({ data, context }) => {
    const { savePrompt } = await import("./ops.server");
    return savePrompt(context.userId, data);
  });

export const scoreTemplate = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: number; stars: number }) => ({ id: Number(input?.id), stars: Number(input?.stars) }))
  .handler(async ({ data, context }) => {
    const { rateTemplate } = await import("./ops.server");
    return rateTemplate(context.userId, data.id, data.stars);
  });

export const copyTemplate = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { duplicateTemplate } = await import("./ops.server");
    return duplicateTemplate(context.userId, data);
  });

export const executePrompt = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((prompt: string) => text(prompt, 4000))
  .handler(async ({ data, context }) => {
    const { runLab } = await import("./ops.server");
    return runLab(context.userId, data);
  });

export const tutorAsk = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { courseSlug: string; lessonSlug: string; question: string }) => ({
    courseSlug: text(input?.courseSlug, 80),
    lessonSlug: text(input?.lessonSlug, 80),
    question: text(input?.question, 1000),
  }))
  .handler(async ({ data, context }) => {
    const { askTutor } = await import("./ops.server");
    return askTutor(context.userId, data);
  });

export const getStudio = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { studioList } = await import("./ops.server");
    return studioList(context.userId);
  });

export const getChallenge = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((slug: string) => text(slug, 80))
  .handler(async ({ data, context }) => {
    const { studioOne } = await import("./ops.server");
    return studioOne(context.userId, data);
  });

export const sendChallenge = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { slug: string; body: string }) => ({ slug: text(input?.slug, 80), body: text(input?.body, 8000) }))
  .handler(async ({ data, context }) => {
    const { submitChallenge } = await import("./ops.server");
    return submitChallenge(context.userId, data.slug, data.body);
  });

export const publishWork = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: number; published: boolean }) => ({ id: Number(input?.id), published: Boolean(input?.published) }))
  .handler(async ({ data, context }) => {
    const { setPublished } = await import("./ops.server");
    return setPublished(context.userId, data.id, data.published);
  });

export const getProjects = createServerFn({ method: "GET" })
  .middleware([optionalUser])
  .handler(async ({ context }) => {
    const { projects } = await import("./ops.server");
    return projects(context.userId);
  });

export const getAchievements = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { achievementBoard } = await import("./ops.server");
    return achievementBoard(context.userId);
  });

export const getCertificates = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { certificateDesk } = await import("./ops.server");
    return certificateDesk(context.userId);
  });

export const requestCertificate = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((key: string) => text(key, 40))
  .handler(async ({ data, context }) => {
    const { issueCertificate } = await import("./ops.server");
    return issueCertificate(context.userId, data);
  });

export const lookupCertificate = createServerFn({ method: "GET" })
  .validator((number: string) => text(number, 40))
  .handler(async ({ data }) => {
    const { verifyCertificate } = await import("./ops.server");
    return verifyCertificate(data);
  });

export const downloadCertificate = createServerFn({ method: "GET" })
  .validator((number: string) => text(number, 40))
  .handler(async ({ data }) => {
    const { certificateFile } = await import("./ops.server");
    return certificateFile(data);
  });

export const getCommunity = createServerFn({ method: "GET" })
  .middleware([optionalUser])
  .handler(async ({ context }) => {
    const { communityFeed } = await import("./ops.server");
    return communityFeed(context.userId);
  });

export const addPost = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { title: string; body: string; courseSlug?: string }) => ({
    title: text(input?.title, 140),
    body: text(input?.body, 4000),
    courseSlug: input?.courseSlug ? text(input.courseSlug, 80) : null,
  }))
  .handler(async ({ data, context }) => {
    const { createPost } = await import("./ops.server");
    return createPost(context.userId, data);
  });

export const flagPost = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: number; reason: string }) => ({ id: Number(input?.id), reason: text(input?.reason, 300) }))
  .handler(async ({ data, context }) => {
    const { reportPost } = await import("./ops.server");
    return reportPost(context.userId, data.id, data.reason);
  });

export const blockAuthor = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: string) => text(id, 80))
  .handler(async ({ data, context }) => {
    const { blockUser } = await import("./ops.server");
    return blockUser(context.userId, data);
  });

export const getNews = createServerFn({ method: "GET" }).handler(async () => {
  const { newsRoom } = await import("./ops.server");
  return newsRoom();
});

export const openSession = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((name: string) => optionalText(name, 80))
  .handler(async ({ data, context }) => {
    const { ensureProfile } = await import("./ops.server");
    return ensureProfile(context.userId, data);
  });

export const saveProfile = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: {
    displayName: string;
    headline: string;
    bio: string;
    language: string;
    theme: string;
    notifyLessons: boolean;
    notifyExams: boolean;
    notifyCerts: boolean;
    notifyAchievements: boolean;
    notifyUpdates: boolean;
  }) => ({
    displayName: text(input?.displayName, 80),
    headline: optionalText(input?.headline, 140),
    bio: optionalText(input?.bio, 800),
    language: text(input?.language, 12),
    theme: input?.theme === "light" ? "light" : "dark",
    notifyLessons: Boolean(input?.notifyLessons),
    notifyExams: Boolean(input?.notifyExams),
    notifyCerts: Boolean(input?.notifyCerts),
    notifyAchievements: Boolean(input?.notifyAchievements),
    notifyUpdates: Boolean(input?.notifyUpdates),
  }))
  .handler(async ({ data, context }) => {
    const { saveSettings } = await import("./ops.server");
    return saveSettings(context.userId, data);
  });

export const becomeFounder = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { claimFounder } = await import("./ops.server");
    return claimFounder(context.userId);
  });

export const getPlans = createServerFn({ method: "GET" }).handler(async () => {
  const { plans } = await import("./ops.server");
  return plans();
});

export const checkoutPlan = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((plan: string) => {
    const key = text(plan, 40);
    if (!["free", "pro", "professional", "enterprise"].includes(key)) throw new Error("Invalid input");
    return key;
  })
  .handler(async ({ data, context }) => {
    const { requestCheckout } = await import("./ops.server");
    return requestCheckout(context.userId, data);
  });

export const confirmPlanOrder = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { confirmOrder } = await import("./ops.server");
    return confirmOrder(context.userId, data);
  });

export const foundOrg = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((name: string) => text(name, 80))
  .handler(async ({ data, context }) => {
    const { createOrg } = await import("./ops.server");
    return createOrg(context.userId, data);
  });

export const readNotification = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { markNotification } = await import("./ops.server");
    return markNotification(context.userId, data);
  });

export const getAdminHome = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { adminHome } = await import("./ops.server");
    return adminHome(context.userId);
  });

export const getAdminUsers = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { adminUsers } = await import("./ops.server");
    return adminUsers(context.userId);
  });

export const saveUserAccess = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: string; role: string; plan: string }) => ({
    id: text(input?.id, 80),
    role: text(input?.role, 40),
    plan: text(input?.plan, 40),
  }))
  .handler(async ({ data, context }) => {
    const { setUserAccess } = await import("./ops.server");
    return setUserAccess(context.userId, data.id, data.role, data.plan);
  });

export const getAdminCourses = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { adminCourses } = await import("./ops.server");
    return adminCourses(context.userId);
  });

export const getAdminCourse = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((slug: string) => text(slug, 80))
  .handler(async ({ data, context }) => {
    const { adminCourse } = await import("./ops.server");
    return adminCourse(context.userId, data);
  });

export const saveCourse = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { slug: string; title: string; summary: string; published: boolean; confirm: string }) => ({
    slug: text(input?.slug, 80),
    title: text(input?.title, 160),
    summary: text(input?.summary, 800),
    published: Boolean(input?.published),
    confirm: optionalText(input?.confirm, 80),
  }))
  .handler(async ({ data, context }) => {
    const { updateCourse } = await import("./ops.server");
    return updateCourse(context.userId, data);
  });

export const saveLesson = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: number; title: string; body: string; videoUrl?: string }) => ({
    id: Number(input?.id),
    title: text(input?.title, 160),
    body: text(input?.body, 20000),
    videoUrl: optionalText(input?.videoUrl, 400),
  }))
  .handler(async ({ data, context }) => {
    const { updateLesson } = await import("./ops.server");
    return updateLesson(context.userId, data);
  });

export const getReviewQueue = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { reviewQueue } = await import("./ops.server");
    return reviewQueue(context.userId);
  });

export const decideSubmission = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: number; approve: boolean }) => ({ id: Number(input?.id), approve: Boolean(input?.approve) }))
  .handler(async ({ data, context }) => {
    const { reviewSubmission } = await import("./ops.server");
    return reviewSubmission(context.userId, data.id, data.approve);
  });

export const getCertificateAdmin = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { certificateQueue } = await import("./ops.server");
    return certificateQueue(context.userId);
  });

export const decideCertificate = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: number; status: "issued" | "revoked" }) => ({
    id: Number(input?.id),
    status: input?.status === "revoked" ? "revoked" as const : "issued" as const,
  }))
  .handler(async ({ data, context }) => {
    const { setCertificateStatus } = await import("./ops.server");
    return setCertificateStatus(context.userId, data.id, data.status);
  });

export const getUpdates = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { updateCenter } = await import("./ops.server");
    return updateCenter(context.userId);
  });

export const syncSource = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((key: string) => text(key, 40))
  .handler(async ({ data, context }) => {
    const { runSync } = await import("./ops.server");
    return runSync(context.userId, data);
  });

export const decideUpdate = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: number; publish: boolean }) => ({ id: Number(input?.id), publish: Boolean(input?.publish) }))
  .handler(async ({ data, context }) => {
    const { reviewUpdate } = await import("./ops.server");
    return reviewUpdate(context.userId, data.id, data.publish);
  });

export const pingProvider = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { checkProvider } = await import("./ops.server");
    return checkProvider(context.userId);
  });

export const getAudit = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { auditLog } = await import("./ops.server");
    return auditLog(context.userId);
  });

export const moderatePost = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { hidePost } = await import("./ops.server");
    return hidePost(context.userId, data);
  });

function codeText(value: unknown, max: number): string {
  if (typeof value !== "string" || value.length === 0 || value.length > max) throw new Error("Invalid input");
  return value;
}

export const getMySocial = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { mySocial } = await import("./v11.server");
    return mySocial(context.userId);
  });

export const saveSocialProfile = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: {
    displayName: string;
    bio: string;
    username: string;
    country: string;
    specialization: string;
    avatarUrl: string;
    visibility: string;
    showBadges: boolean;
    showCertificates: boolean;
    showProjects: boolean;
    showActivity: boolean;
    showLeaderboard: boolean;
  }) => {
    const username = text(input?.username, 20).toLowerCase();
    if (!usernameOk(username)) throw new Error("Username must be 3–20 characters: a–z, 0–9, underscore.");
    return {
      displayName: text(input?.displayName, 80),
      bio: optionalText(input?.bio, 800),
      username,
      country: optionalText(input?.country, 60),
      specialization: optionalText(input?.specialization, 80),
      avatarUrl: optionalText(input?.avatarUrl, 300),
      visibility: input?.visibility === "private" ? "private" as const : "public" as const,
      showBadges: input?.showBadges !== false,
      showCertificates: input?.showCertificates !== false,
      showProjects: input?.showProjects !== false,
      showActivity: input?.showActivity !== false,
      showLeaderboard: input?.showLeaderboard !== false,
    };
  })
  .handler(async ({ data, context }) => {
    const { saveSocial } = await import("./v11.server");
    return saveSocial(context.userId, data);
  });

export const getPublicProfile = createServerFn({ method: "GET" })
  .middleware([optionalUser])
  .validator((username: string) => text(username, 20).toLowerCase())
  .handler(async ({ data, context }) => {
    const { publicProfile } = await import("./v11.server");
    return publicProfile(data, context.userId);
  });

export const getLeaderboard = createServerFn({ method: "GET" })
  .middleware([optionalUser])
  .validator((input: { period?: string; school?: string; page?: number; query?: string }) => {
    const period = input?.period === "day" || input?.period === "week" || input?.period === "month" || input?.period === "all" ? input.period : null;
    if (!period) throw new Error("Invalid input");
    const page = Number(input?.page ?? 1);
    if (!Number.isInteger(page) || page < 1 || page > 50) throw new Error("Invalid input");
    return { period, school: optionalText(input?.school, 40), page, query: optionalText(input?.query, 40) };
  })
  .handler(async ({ data, context }) => {
    const { leaderboard } = await import("./v11.server");
    return leaderboard({
      period: data.period as "day" | "week" | "month" | "all",
      school: data.school,
      page: data.page,
      query: data.query,
      viewerId: context.userId,
    });
  });

export const getActivity = createServerFn({ method: "GET" })
  .middleware([optionalUser])
  .validator((page: number) => {
    const value = Number(page ?? 1);
    if (!Number.isInteger(value) || value < 1 || value > 40) throw new Error("Invalid input");
    return value;
  })
  .handler(async ({ data, context }) => {
    const { activityFeed } = await import("./v11.server");
    return activityFeed(context.userId, data);
  });

export const reactActivity = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: number; kind: string }) => {
    const id = Number(input?.id);
    if (!Number.isInteger(id) || (input?.kind !== "like" && input?.kind !== "congratulate")) throw new Error("Invalid input");
    return { id, kind: input.kind as "like" | "congratulate" };
  })
  .handler(async ({ data, context }) => {
    const { reactToActivity } = await import("./v11.server");
    return reactToActivity(context.userId, data.id, data.kind);
  });

export const commentActivity = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: number; body: string }) => ({ id: Number(input?.id), body: text(input?.body, 500) }))
  .handler(async ({ data, context }) => {
    const { commentOnActivity } = await import("./v11.server");
    return commentOnActivity(context.userId, data.id, data.body);
  });

export const reportActivityEvent = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: number; reason: string }) => ({ id: Number(input?.id), reason: text(input?.reason, 300) }))
  .handler(async ({ data, context }) => {
    const { reportActivity } = await import("./v11.server");
    return reportActivity(context.userId, data.id, data.reason);
  });

export const reportStudent = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { username: string; reason: string }) => ({ username: text(input?.username, 20).toLowerCase(), reason: text(input?.reason, 300) }))
  .handler(async ({ data, context }) => {
    const { reportProfile } = await import("./v11.server");
    return reportProfile(context.userId, data.username, data.reason);
  });

export const getSandbox = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { sandboxDesk } = await import("./v11.server");
    return sandboxDesk(context.userId);
  });

export const saveCodeSnippet = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id?: number; title: string; description?: string; language: string; source: string; courseSlug?: string; tags?: string; visibility?: string }) => {
    const language = input?.language === "python" || input?.language === "javascript" ? input.language : null;
    if (!language) throw new Error("Invalid input");
    return {
      id: input?.id ? Number(input.id) : undefined,
      title: text(input?.title, 80),
      description: optionalText(input?.description, 400),
      language,
      source: codeText(input?.source, 20000),
      courseSlug: optionalText(input?.courseSlug, 80),
      tags: optionalText(input?.tags, 120),
      visibility: input?.visibility === "unlisted" ? "unlisted" as const : "private" as const,
    };
  })
  .handler(async ({ data, context }) => {
    const { saveSnippet } = await import("./v11.server");
    return saveSnippet(context.userId, { ...data, language: data.language === "python" ? "python" : "javascript" });
  });

export const openSnippet = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { readSnippet } = await import("./v11.server");
    return readSnippet(context.userId, data);
  });

export const removeSnippet = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { deleteSnippet } = await import("./v11.server");
    return deleteSnippet(context.userId, data);
  });

export const copySnippet = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { duplicateSnippet } = await import("./v11.server");
    return duplicateSnippet(context.userId, data);
  });

export const runSandbox = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { language: string; source: string }) => {
    const language = input?.language === "python" || input?.language === "javascript" ? input.language : null;
    if (!language) throw new Error("Invalid input");
    return { language, source: codeText(input?.source, 20000) };
  })
  .handler(async ({ data, context }) => {
    const { requestExecution } = await import("./v11.server");
    return requestExecution(context.userId, data.language === "python" ? "python" : "javascript", data.source);
  });

export const haltSandbox = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { stopExecution } = await import("./v11.server");
    return stopExecution(context.userId, data);
  });

export const runComparison = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { title?: string; system?: string; prompt: string; panels: { slot: number; provider: string; model: string; mode: string }[] }) => {
    const allowed = new Set(["xai", "openai", "google", "anthropic", "deepseek", "mistral", "openrouter"]);
    if (!Array.isArray(input?.panels) || input.panels.length < 1 || input.panels.length > 4) throw new Error("Invalid input");
    const panels = input.panels.map((panel) => {
      const slot = Number(panel?.slot);
      const provider = String(panel?.provider ?? "");
      if (!Number.isInteger(slot) || slot < 0 || slot > 3 || !allowed.has(provider)) throw new Error("Invalid input");
      return {
        slot,
        provider,
        model: text(panel?.model, 80),
        mode: panel?.mode === "simulated" ? "simulated" as const : "live" as const,
      };
    });
    return { title: optionalText(input?.title, 80), system: optionalText(input?.system, 2000), prompt: text(input?.prompt, 4000), panels };
  })
  .handler(async ({ data, context }) => {
    const { runComparison: run } = await import("./v11.server");
    return run(context.userId, data);
  });

export const getComparisons = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { comparisonHistory } = await import("./v11.server");
    return comparisonHistory(context.userId);
  });

export const savePanelScore = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { panelId: number; accuracy: number; completeness: number; adherence: number; structure: number; note?: string }) => ({
    panelId: Number(input?.panelId),
    accuracy: Number(input?.accuracy),
    completeness: Number(input?.completeness),
    adherence: Number(input?.adherence),
    structure: Number(input?.structure),
    note: optionalText(input?.note, 400),
  }))
  .handler(async ({ data, context }) => {
    const { scoreComparisonPanel } = await import("./v11.server");
    return scoreComparisonPanel(context.userId, data);
  });

export const reviewStudio = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { reviewComparison } = await import("./v11.server");
    return reviewComparison(context.userId, data);
  });

export const runPlayground = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { mode: string; provider: string; model: string; system?: string; prompt: string }) => ({
    mode: input?.mode === "simulated" ? "simulated" as const : "live" as const,
    provider: text(input?.provider, 40),
    model: text(input?.model, 80),
    system: optionalText(input?.system, 2000),
    prompt: text(input?.prompt, 4000),
  }))
  .handler(async ({ data, context }) => {
    const { runPlayground: run } = await import("./v11.server");
    return run(context.userId, data);
  });

export const getBattle = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { battleBoard } = await import("./v11.server");
    return battleBoard(context.userId);
  });

export const sendBattle = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { key: string; prompt: string }) => ({ key: text(input?.key, 40), prompt: text(input?.prompt, 4000) }))
  .handler(async ({ data, context }) => {
    const { submitBattle } = await import("./v11.server");
    return submitBattle(context.userId, data.key, data.prompt);
  });

export const getGamificationAdmin = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { gamificationAdmin } = await import("./v11.server");
    return gamificationAdmin(context.userId);
  });

export const saveXpPolicy = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { activity: string; xp: number }) => ({ activity: text(input?.activity, 40), xp: Number(input?.xp) }))
  .handler(async ({ data, context }) => {
    const { setXpPolicy } = await import("./v11.server");
    return setXpPolicy(context.userId, data.activity, data.xp);
  });

export const grantXp = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { userId: string; amount: number; reason: string }) => ({
    userId: text(input?.userId, 80),
    amount: Number(input?.amount),
    reason: text(input?.reason, 200),
  }))
  .handler(async ({ data, context }) => {
    const { adjustXp } = await import("./v11.server");
    return adjustXp(context.userId, data.userId, data.amount, data.reason);
  });

export const hideActivityEvent = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { hideActivity } = await import("./v11.server");
    return hideActivity(context.userId, data);
  });

export const decideBattle = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id: number; approve: boolean }) => ({ id: Number(input?.id), approve: input?.approve === true }))
  .handler(async ({ data, context }) => {
    const { reviewBattle } = await import("./v11.server");
    return reviewBattle(context.userId, data.id, data.approve);
  });

function flag(value: unknown): boolean {
  return value === true;
}

function nodeList(value: unknown): { kind: "agent" | "approval" | "output"; title: string; agentId: number | null; approved: boolean }[] {
  if (!Array.isArray(value) || value.length > 8) throw new Error("Invalid input");
  return value.map((item) => {
    const row = item as { kind?: unknown; title?: unknown; agentId?: unknown; approved?: unknown };
    const kind = row.kind === "agent" || row.kind === "approval" || row.kind === "output" ? row.kind : null;
    if (!kind) throw new Error("Invalid input");
    const agentId = Number(row.agentId);
    return { kind, title: optionalText(row.title, 120) || kind, agentId: Number.isInteger(agentId) && agentId > 0 ? agentId : null, approved: row.approved === true };
  });
}

export const getEngineeringHome = createServerFn({ method: "GET" })
  .middleware([optionalUser])
  .handler(async ({ context }) => {
    const { engineeringHome } = await import("./agents.server");
    return engineeringHome(context.userId);
  });

export const getAgentDesk = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { agentDesk } = await import("./agents.server");
    return agentDesk(context.userId);
  });

export const getAgent = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { readAgent } = await import("./agents.server");
    return readAgent(context.userId, data);
  });

export const saveAgentConfig = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id?: number | null; name: string; description?: string; instructions: string; tools: string; memoryNote?: string; requireApproval?: boolean; templateKey?: string; provider?: string; model?: string }) => ({
    id: input?.id ? Number(input.id) : null,
    name: text(input?.name, 80),
    description: optionalText(input?.description, 400),
    instructions: text(input?.instructions, 4000),
    tools: text(input?.tools, 40),
    memoryNote: optionalText(input?.memoryNote, 400),
    requireApproval: flag(input?.requireApproval),
    templateKey: optionalText(input?.templateKey, 40),
    provider: optionalText(input?.provider, 40) || "xai",
    model: optionalText(input?.model, 80) || "grok-4.5",
  }))
  .handler(async ({ data, context }) => {
    const { saveAgent } = await import("./agents.server");
    return saveAgent(context.userId, data);
  });

export const copyAgent = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { duplicateAgent } = await import("./agents.server");
    return duplicateAgent(context.userId, data);
  });

export const runAgentTest = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { agentId: number; prompt: string; confirm?: boolean; collectionId?: number | null }) => ({
    agentId: Number(input?.agentId),
    prompt: text(input?.prompt, 4000),
    confirm: flag(input?.confirm),
    collectionId: input?.collectionId ? Number(input.collectionId) : null,
  }))
  .handler(async ({ data, context }) => {
    const { testAgent } = await import("./agents.server");
    return testAgent(context.userId, data);
  });

export const getWorkflowDesk = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { workflowDesk } = await import("./agents.server");
    return workflowDesk(context.userId);
  });

export const getWorkflow = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { readWorkflow } = await import("./agents.server");
    return readWorkflow(context.userId, data);
  });

export const saveWorkflowGraph = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id?: number | null; name: string; description?: string; nodes: unknown }) => ({
    id: input?.id ? Number(input.id) : null,
    name: text(input?.name, 80),
    description: optionalText(input?.description, 400),
    nodes: nodeList(input?.nodes),
  }))
  .handler(async ({ data, context }) => {
    const { saveWorkflow } = await import("./agents.server");
    return saveWorkflow(context.userId, data);
  });

export const startTeam = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { createTeam } = await import("./agents.server");
    return createTeam(context.userId);
  });

export const approveWorkflowNode = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { approveNode } = await import("./agents.server");
    return approveNode(context.userId, data);
  });

export const runWorkflowGraph = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { workflowId: number; prompt: string }) => ({ workflowId: Number(input?.workflowId), prompt: text(input?.prompt, 4000) }))
  .handler(async ({ data, context }) => {
    const { runWorkflow } = await import("./agents.server");
    return runWorkflow(context.userId, data);
  });

export const stopWorkflowRun = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { stopWorkflow } = await import("./agents.server");
    return stopWorkflow(context.userId, data);
  });

export const getKnowledgeDesk = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { knowledgeDesk } = await import("./agents.server");
    return knowledgeDesk(context.userId);
  });

export const saveKnowledgeCollection = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((name: string) => text(name, 80))
  .handler(async ({ data, context }) => {
    const { saveCollection } = await import("./agents.server");
    return saveCollection(context.userId, data);
  });

export const saveKnowledgeDocument = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { collectionId: number; title: string; body: string }) => ({
    collectionId: Number(input?.collectionId),
    title: text(input?.title, 120),
    body: text(input?.body, 20000),
  }))
  .handler(async ({ data, context }) => {
    const { addDocument } = await import("./agents.server");
    return addDocument(context.userId, data);
  });

export const removeKnowledge = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { kind: string; id: number }) => ({ kind: input?.kind === "document" ? "document" as const : "collection" as const, id: Number(input?.id) }))
  .handler(async ({ data, context }) => {
    const { deleteCollection, deleteDocument } = await import("./agents.server");
    return data.kind === "document" ? deleteDocument(context.userId, data.id) : deleteCollection(context.userId, data.id);
  });

export const askKnowledgeCollection = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { collectionId: number; question: string }) => ({ collectionId: Number(input?.collectionId), question: text(input?.question, 2000) }))
  .handler(async ({ data, context }) => {
    const { askKnowledge } = await import("./agents.server");
    return askKnowledge(context.userId, data);
  });

export const getTuningDesk = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { tuningDesk } = await import("./agents.server");
    return tuningDesk(context.userId);
  });

export const saveTuningPlan = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { title: string; datasetNote: string; methodNote: string }) => ({
    title: text(input?.title, 80),
    datasetNote: text(input?.datasetNote, 1000),
    methodNote: text(input?.methodNote, 1000),
  }))
  .handler(async ({ data, context }) => {
    const { saveTuningNote } = await import("./agents.server");
    return saveTuningNote(context.userId, data);
  });

export const getAdminEngineering = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { adminEngineering } = await import("./agents.server");
    return adminEngineering(context.userId);
  });

export const proposeCurriculumUpdate = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { sourceUrl: string; course: string; change: string }) => ({
    sourceUrl: text(input?.sourceUrl, 300),
    course: text(input?.course, 80),
    change: text(input?.change, 1000),
  }))
  .handler(async ({ data, context }) => {
    const { proposeCurriculum } = await import("./agents.server");
    return proposeCurriculum(context.userId, data);
  });

function visualGraph(value: unknown) {
  return parseClientGraph(value);
}

function slugText(value: unknown) {
  if (typeof value !== "string" || !/^[a-z0-9-]{3,40}$/.test(value)) throw new Error("Invalid input");
  return value;
}

function reviewDecision(value: unknown): "published" | "rejected" {
  if (value === "published" || value === "rejected") return value;
  throw new Error("Invalid input");
}

export const getVisualDesk = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { visualDesk } = await import("./visual.server");
    return visualDesk(context.userId);
  });

export const getVisual = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { readVisual } = await import("./visual.server");
    return readVisual(context.userId, data);
  });

export const saveVisualGraph = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id?: number | null; name: string; description?: string; graph: unknown }) => ({
    id: input?.id ? Number(input.id) : null,
    name: text(input?.name, 80),
    description: optionalText(input?.description, 400),
    graph: visualGraph(input?.graph),
  }))
  .handler(async ({ data, context }) => {
    const { saveVisual } = await import("./visual.server");
    return saveVisual(context.userId, data);
  });

export const runVisualGraph = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { workflowId: number; prompt: string; approveNodeId?: string | null }) => ({
    workflowId: Number(input?.workflowId),
    prompt: text(input?.prompt, 4000),
    approveNodeId: input?.approveNodeId ? text(input.approveNodeId, 24) : null,
  }))
  .handler(async ({ data, context }) => {
    const { runVisual } = await import("./visual.server");
    return runVisual(context.userId, data);
  });

export const runDueVisual = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { runDueSchedules } = await import("./visual.server");
    return runDueSchedules(context.userId);
  });

export const stopVisualRun = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { stopVisual } = await import("./visual.server");
    return stopVisual(context.userId, data);
  });

export const getMarketplace = createServerFn({ method: "POST" })
  .middleware([optionalUser])
  .validator((input: { category?: string; q?: string; verifiedOnly?: boolean; level?: string; paidOnly?: boolean } | undefined) => ({
    category: optionalText(input?.category, 80),
    q: optionalText(input?.q, 80),
    verifiedOnly: input?.verifiedOnly === true,
    level: input?.level === "advanced" || input?.level === "beginner" ? input.level : "",
    paidOnly: input?.paidOnly === true,
  }))
  .handler(async ({ data, context }) => {
    const { marketplace } = await import("./visual.server");
    return marketplace(context.userId, data);
  });

export const previewMarketListing = createServerFn({ method: "GET" })
  .validator((slug: string) => slugText(slug))
  .handler(async ({ data }) => {
    const { previewPublished } = await import("./visual.server");
    return previewPublished(data);
  });

export const installMarketListing = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((slug: string) => slugText(slug))
  .handler(async ({ data, context }) => {
    const { installListing } = await import("./visual.server");
    return installListing(context.userId, data);
  });

export const publishMarketListing = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { workflowId: number; slug: string; category: string }) => ({
    workflowId: Number(input?.workflowId),
    slug: slugText(input?.slug),
    category: text(input?.category, 80),
  }))
  .handler(async ({ data, context }) => {
    const { publishVisual } = await import("./visual.server");
    return publishVisual(context.userId, data);
  });

export const reviewMarketListing = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { slug: string; decision: string }) => {
    return { slug: slugText(input.slug), decision: reviewDecision(input?.decision) };
  })
  .handler(async ({ data, context }) => {
    const { reviewListing } = await import("./visual.server");
    return reviewListing(context.userId, data);
  });

export const rateMarketListing = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { slug: string; rating: number; body: string }) => ({
    slug: slugText(input?.slug),
    rating: Number(input?.rating),
    body: text(input?.body, 500),
  }))
  .handler(async ({ data, context }) => {
    const { addReview } = await import("./visual.server");
    return addReview(context.userId, data);
  });

export const inviteVisualMember = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { workflowId: number; memberId: string; role: string }) => ({
    workflowId: Number(input?.workflowId),
    memberId: text(input?.memberId, 80),
    role: text(input?.role, 20),
  }))
  .handler(async ({ data, context }) => {
    const { inviteCollaborator } = await import("./visual.server");
    return inviteCollaborator(context.userId, data);
  });

export const commentVisualNode = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { workflowId: number; nodeId: string; body: string }) => ({
    workflowId: Number(input?.workflowId),
    nodeId: text(input?.nodeId, 24),
    body: text(input?.body, 500),
  }))
  .handler(async ({ data, context }) => {
    const { commentVisual } = await import("./visual.server");
    return commentVisual(context.userId, data);
  });

export const deployVisualWorkflow = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { requestDeploy } = await import("./visual.server");
    return requestDeploy(context.userId, data);
  });

export const restoreVisualVersion = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { workflowId: number; version: number }) => ({
    workflowId: Number(input?.workflowId),
    version: Number(input?.version),
  }))
  .handler(async ({ data, context }) => {
    const { restoreVersion } = await import("./visual.server");
    return restoreVersion(context.userId, data);
  });

export const saveVisualCase = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { workflowId: number; name: string; prompt: string }) => ({
    workflowId: Number(input?.workflowId),
    name: text(input?.name, 80),
    prompt: text(input?.prompt, 4000),
  }))
  .handler(async ({ data, context }) => {
    const { saveVisualTest } = await import("./visual.server");
    return saveVisualTest(context.userId, data);
  });

export const uninstallVisualCopy = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => Number(id))
  .handler(async ({ data, context }) => {
    const { uninstallVisual } = await import("./visual.server");
    return uninstallVisual(context.userId, data);
  });

export const compareVisualVersions = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { workflowId: number; left: number; right: number }) => ({
    workflowId: Number(input?.workflowId),
    left: Number(input?.left),
    right: Number(input?.right),
  }))
  .handler(async ({ data, context }) => {
    const { compareVisual } = await import("./visual.server");
    return compareVisual(context.userId, data);
  });

function positiveInt(value: unknown): number {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1 || id > 1_000_000_000) throw new Error("Invalid input");
  return id;
}

function score(value: unknown): number {
  const n = Number(value);
  if (!Number.isInteger(n) || n < 1 || n > 5) throw new Error("Invalid input");
  return n;
}

function cardFields(value: unknown) {
  const source = value && typeof value === "object" ? (value as Record<string, unknown>) : {};
  return {
    intended: optionalText(source.intended, 500),
    outOfScope: optionalText(source.outOfScope, 500),
    methodology: optionalText(source.methodology, 500),
    results: optionalText(source.results, 500),
    limitations: optionalText(source.limitations, 500),
    safety: optionalText(source.safety, 500),
    deployment: optionalText(source.deployment, 500),
  };
}

export const getModelsHome = createServerFn({ method: "GET" })
  .middleware([optionalUser])
  .handler(async ({ context }) => {
    const { modelsHome } = await import("./models.server");
    return modelsHome(context.userId);
  });

export const getDatasetDesk = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { datasetDesk } = await import("./models.server");
    return datasetDesk(context.userId);
  });

export const getDatasetRecord = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((id: number) => positiveInt(id))
  .handler(async ({ data, context }) => {
    const { readDataset } = await import("./models.server");
    return readDataset(context.userId, data);
  });

export const saveDatasetRecord = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id?: number | null; name: string; description?: string; format: string; license: string; provenance?: string; body: string }) => {
    const format = input?.format === "csv" ? "csv" : input?.format === "jsonl" ? "jsonl" : "";
    if (!format) throw new Error("Invalid input");
    if (!DATASET_LICENSES.includes(input?.license as (typeof DATASET_LICENSES)[number])) throw new Error("Invalid input");
    return {
      id: input?.id ? positiveInt(input.id) : null,
      name: text(input?.name, 80),
      description: optionalText(input?.description, 500),
      format,
      license: input.license,
      provenance: optionalText(input?.provenance, 400),
      body: text(input?.body, 200_000),
    };
  })
  .handler(async ({ data, context }) => {
    const { saveDataset } = await import("./models.server");
    return saveDataset(context.userId, data);
  });

export const deleteDatasetRecord = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => positiveInt(id))
  .handler(async ({ data, context }) => {
    const { deleteDataset } = await import("./models.server");
    return deleteDataset(context.userId, data);
  });

export const exportDatasetFile = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => positiveInt(id))
  .handler(async ({ data, context }) => {
    const { exportDataset } = await import("./models.server");
    return exportDataset(context.userId, data);
  });

export const getTrainingDesk = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { trainingDesk } = await import("./models.server");
    return trainingDesk(context.userId);
  });

export const submitTrainingJob = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { datasetId: number; baseModel: string; method: string; learningRate: number; epochs: number; batchSize: number; loraRank: number; maxSequence: number; rights?: boolean; requestLive?: boolean }) => {
    if (!studyBase(String(input?.baseModel ?? ""))) throw new Error("Invalid input");
    const method = input?.method;
    if (method !== "sft" && method !== "lora" && method !== "qlora") throw new Error("Invalid input");
    const learningRate = Number(input?.learningRate);
    const epochs = Number(input?.epochs);
    const batchSize = Number(input?.batchSize);
    const loraRank = Number(input?.loraRank);
    const maxSequence = Number(input?.maxSequence);
    if (!Number.isFinite(learningRate) || !Number.isInteger(epochs) || !Number.isInteger(batchSize) || !Number.isInteger(loraRank) || !Number.isInteger(maxSequence)) {
      throw new Error("Invalid input");
    }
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
      requestLive: input?.requestLive === true,
    };
  })
  .handler(async ({ data, context }) => {
    const { submitTraining } = await import("./models.server");
    return submitTraining(context.userId, data);
  });

export const getTrainingJob = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((id: number) => positiveInt(id))
  .handler(async ({ data, context }) => {
    const { jobDetail } = await import("./models.server");
    return jobDetail(context.userId, data);
  });

export const cancelTrainingJob = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => positiveInt(id))
  .handler(async ({ data, context }) => {
    const { cancelJob } = await import("./models.server");
    return cancelJob(context.userId, data);
  });

export const retryTrainingJob = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => positiveInt(id))
  .handler(async ({ data, context }) => {
    const { retryJob } = await import("./models.server");
    return retryJob(context.userId, data);
  });

export const getCustomModelDesk = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { modelDesk } = await import("./models.server");
    return modelDesk(context.userId);
  });

export const registerModelRecord = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { jobId: number; name: string; card?: unknown }) => ({
    jobId: positiveInt(input?.jobId),
    name: text(input?.name, 80),
    card: cardFields(input?.card),
  }))
  .handler(async ({ data, context }) => {
    const { registerCustomModel } = await import("./models.server");
    return registerCustomModel(context.userId, data);
  });

export const getEvaluationDesk = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { evaluationDesk } = await import("./models.server");
    return evaluationDesk(context.userId);
  });

export const saveHumanScore = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { modelId: number; prompt: string; accuracy: number; adherence: number; structure: number; safety: number; note?: string }) => ({
    modelId: positiveInt(input?.modelId),
    prompt: text(input?.prompt, 2000),
    accuracy: score(input?.accuracy),
    adherence: score(input?.adherence),
    structure: score(input?.structure),
    safety: score(input?.safety),
    note: optionalText(input?.note, 500),
  }))
  .handler(async ({ data, context }) => {
    const { saveHumanEvaluation } = await import("./models.server");
    return saveHumanEvaluation(context.userId, data);
  });

export const compareBaseModel = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { modelId: number; prompt: string; baseModel: string }) => {
    if (!XAI_CHAT.has(String(input?.baseModel ?? ""))) throw new Error("Invalid input");
    return { modelId: positiveInt(input?.modelId), prompt: text(input?.prompt, 2000), baseModel: input.baseModel };
  })
  .handler(async ({ data, context }) => {
    const { compareBase } = await import("./models.server");
    return compareBase(context.userId, data);
  });

export const getHostingDesk = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { hostingDesk } = await import("./models.server");
    return hostingDesk(context.userId);
  });

export const requestHost = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { modelId: number; target?: string }) => ({
    modelId: positiveInt(input?.modelId),
    target: optionalText(input?.target, 80) || "none",
  }))
  .handler(async ({ data, context }) => {
    const { requestModelHost } = await import("./models.server");
    return requestModelHost(context.userId, data.modelId, data.target);
  });

export const probeCustomModel = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => positiveInt(id))
  .handler(async ({ data, context }) => {
    const { probeAgentAssignment } = await import("./models.server");
    return probeAgentAssignment(context.userId, data);
  });

export const getModelOps = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { modelOps } = await import("./models.server");
    return modelOps(context.userId);
  });

function eventKey(value: unknown): string {
  if (typeof value !== "string" || !/^[a-zA-Z0-9_-]{8,80}$/.test(value)) throw new Error("Invalid input");
  return value;
}

function centsOrNull(value: unknown): number | null {
  if (value === null || value === undefined || value === "") return null;
  const amount = Number(value);
  if (!Number.isInteger(amount) || amount < 0 || amount > 1_000_000) throw new Error("Invalid input");
  return amount;
}

export const getSaasHome = createServerFn({ method: "GET" })
  .middleware([optionalUser])
  .handler(async ({ context }) => {
    const { saasHome } = await import("./saas.server");
    return saasHome(context.userId);
  });

export const getSaasDesk = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { saasDesk } = await import("./saas.server");
    return saasDesk(context.userId);
  });

export const createSaasProject = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { name: string; template: string; summary?: string }) => ({
    name: text(input?.name, 80),
    template: text(input?.template, 40),
    summary: optionalText(input?.summary, 400),
  }))
  .handler(async ({ data, context }) => {
    const { createProject } = await import("./saas.server");
    return createProject(context.userId, data);
  });

export const getSaasProject = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((id: number) => positiveInt(id))
  .handler(async ({ data, context }) => {
    const { readProject } = await import("./saas.server");
    return readProject(context.userId, data);
  });

export const saveSaasFile = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { projectId: number; path: string; body: string }) => ({
    projectId: positiveInt(input?.projectId),
    path: text(input?.path, 80),
    body: typeof input?.body === "string" ? input.body.slice(0, 60_000) : "",
  }))
  .handler(async ({ data, context }) => {
    const { saveFile } = await import("./saas.server");
    return saveFile(context.userId, data);
  });

export const snapshotSaasProject = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { projectId: number; note?: string }) => ({
    projectId: positiveInt(input?.projectId),
    note: optionalText(input?.note, 160),
  }))
  .handler(async ({ data, context }) => {
    const { saveVersion } = await import("./saas.server");
    return saveVersion(context.userId, data.projectId, data.note);
  });

export const restoreSaasProject = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { projectId: number; versionId: number }) => ({
    projectId: positiveInt(input?.projectId),
    versionId: positiveInt(input?.versionId),
  }))
  .handler(async ({ data, context }) => {
    const { restoreVersion } = await import("./saas.server");
    return restoreVersion(context.userId, data.projectId, data.versionId);
  });

export const exportSaasProject = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((id: number) => positiveInt(id))
  .handler(async ({ data, context }) => {
    const { exportProject } = await import("./saas.server");
    return exportProject(context.userId, data);
  });

export const saveSaasIdea = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { projectId: number; customers?: string; problem?: string; competitors?: string; mvp?: string; stories?: string; acceptance?: string; roadmap?: string; infraNote?: string }) => ({
    projectId: positiveInt(input?.projectId),
    customers: optionalText(input?.customers, 1000),
    problem: optionalText(input?.problem, 1000),
    competitors: optionalText(input?.competitors, 1000),
    mvp: optionalText(input?.mvp, 1000),
    stories: optionalText(input?.stories, 2000),
    acceptance: optionalText(input?.acceptance, 2000),
    roadmap: optionalText(input?.roadmap, 1000),
    infraNote: optionalText(input?.infraNote, 1000),
  }))
  .handler(async ({ data, context }) => {
    const { saveIdea } = await import("./saas.server");
    return saveIdea(context.userId, data);
  });

export const suggestSaasIdea = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => positiveInt(id))
  .handler(async ({ data, context }) => {
    const { suggestIdea } = await import("./saas.server");
    return suggestIdea(context.userId, data);
  });

export const saveSaasPlan = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { projectId: number; name: string; interval: string; priceCents?: number | null; features?: string; chatQuota: number; active?: boolean }) => ({
    projectId: positiveInt(input?.projectId),
    name: text(input?.name, 80),
    interval: text(input?.interval, 10),
    priceCents: centsOrNull(input?.priceCents),
    features: optionalText(input?.features, 500),
    chatQuota: positiveInt(input?.chatQuota),
    active: input?.active === true,
  }))
  .handler(async ({ data, context }) => {
    const { savePlan } = await import("./saas.server");
    return savePlan(context.userId, data);
  });

export const addSaasSeat = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { projectId: number; label: string; planId?: number | null }) => ({
    projectId: positiveInt(input?.projectId),
    label: text(input?.label, 40),
    planId: input?.planId ? positiveInt(input.planId) : null,
  }))
  .handler(async ({ data, context }) => {
    const { addSeat } = await import("./saas.server");
    return addSeat(context.userId, data.projectId, data.label, data.planId);
  });

export const requestSaasCheckout = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { projectId: number; planId: number }) => ({
    projectId: positiveInt(input?.projectId),
    planId: positiveInt(input?.planId),
  }))
  .handler(async ({ data, context }) => {
    const { requestProductCheckout } = await import("./saas.server");
    return requestProductCheckout(context.userId, data.projectId, data.planId);
  });

export const sendSaasChat = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { projectId: number; prompt: string; model: string; eventKey: string }) => {
    if (!XAI_CHAT.has(String(input?.model ?? ""))) throw new Error("Invalid input");
    return {
      projectId: positiveInt(input?.projectId),
      prompt: text(input?.prompt, 2000),
      model: input.model,
      eventKey: eventKey(input?.eventKey),
    };
  })
  .handler(async ({ data, context }) => {
    const { sendChat } = await import("./saas.server");
    return sendChat(context.userId, data);
  });

export const inviteSaasMember = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { projectId: number; memberId: string; role: string }) => ({
    projectId: positiveInt(input?.projectId),
    memberId: text(input?.memberId, 80),
    role: input?.role === "editor" ? "editor" as const : "viewer" as const,
  }))
  .handler(async ({ data, context }) => {
    const { inviteMember } = await import("./saas.server");
    return inviteMember(context.userId, data.projectId, data.memberId, data.role);
  });

export const saveSaasLaunch = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { projectId: number; landing?: string; seoNote?: string; campaign?: string; checklist?: string }) => ({
    projectId: positiveInt(input?.projectId),
    landing: optionalText(input?.landing, 2000),
    seoNote: optionalText(input?.seoNote, 1000),
    campaign: optionalText(input?.campaign, 1000),
    checklist: optionalText(input?.checklist, 1000),
  }))
  .handler(async ({ data, context }) => {
    const { saveLaunch } = await import("./saas.server");
    return saveLaunch(context.userId, data);
  });

export const requestSaasDeploy = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { projectId: number; target: string }) => ({
    projectId: positiveInt(input?.projectId),
    target: text(input?.target, 20),
  }))
  .handler(async ({ data, context }) => {
    const { requestDeploy } = await import("./saas.server");
    return requestDeploy(context.userId, data.projectId, data.target);
  });

export const saveSaasDomain = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { projectId: number; hostname: string }) => ({
    projectId: positiveInt(input?.projectId),
    hostname: text(input?.hostname, 253),
  }))
  .handler(async ({ data, context }) => {
    const { saveDomain } = await import("./saas.server");
    return saveDomain(context.userId, data.projectId, data.hostname);
  });

export const testSaasIntegration = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { projectId: number; name: string; url: string }) => ({
    projectId: positiveInt(input?.projectId),
    name: text(input?.name, 80),
    url: text(input?.url, 300),
  }))
  .handler(async ({ data, context }) => {
    const { testIntegration } = await import("./saas.server");
    return testIntegration(context.userId, data.projectId, data.name, data.url);
  });

export const getSaasAnalytics = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((id: number) => positiveInt(id))
  .handler(async ({ data, context }) => {
    const { projectAnalytics } = await import("./saas.server");
    return projectAnalytics(context.userId, data);
  });

export const probeSaasIsolation = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((id: number) => positiveInt(id))
  .handler(async ({ data, context }) => {
    const { isolationProbe } = await import("./saas.server");
    return isolationProbe(context.userId, data);
  });

export const getSaasOps = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { saasOps } = await import("./saas.server");
    return saasOps(context.userId);
  });

export const getPassportDesk = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { passportDesk } = await import("./intelligence.server");
    return passportDesk(context.userId);
  });

export const getSkillPaper = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .validator((key: string) => text(key, 40))
  .handler(async ({ data }) => {
    const { paper } = await import("./intelligence.server");
    return paper(data);
  });

export const submitSkillCheck = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { key: string; answers: number[] }) => {
    if (!Array.isArray(input?.answers) || input.answers.length > 12) throw new Error("Invalid input");
    return {
      key: text(input?.key, 40),
      answers: input.answers.map((value) => {
        const parsed = Number(value);
        if (!Number.isInteger(parsed) || parsed < 0 || parsed > 8) throw new Error("Invalid input");
        return parsed;
      }),
    };
  })
  .handler(async ({ data, context }) => {
    const { submitSkillCheck: submit } = await import("./intelligence.server");
    return submit(context.userId, data.key, data.answers);
  });

export const saveCareerProfile = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { objective: string; industry: string; roleKey: string; experience: string; interests: string; workType: string }) => ({
    objective: optionalText(input?.objective, 400),
    industry: optionalText(input?.industry, 80),
    roleKey: optionalText(input?.roleKey, 40),
    experience: optionalText(input?.experience, 400),
    interests: optionalText(input?.interests, 240),
    workType: optionalText(input?.workType, 80),
  }))
  .handler(async ({ data, context }) => {
    const { saveCareer } = await import("./intelligence.server");
    return saveCareer(context.userId, data);
  });

export const savePortfolioEntry = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { id?: number | null; title: string; summary?: string; category?: string; requested: string; visibility: string; confirmPublic?: boolean; sourceKind?: string; sourceRef?: string; license?: string }) => ({
    id: input?.id ? positiveInt(input.id) : null,
    title: text(input?.title, 80),
    summary: optionalText(input?.summary, 600),
    category: optionalText(input?.category, 40),
    requested: text(input?.requested, 20),
    visibility: text(input?.visibility, 20),
    confirmPublic: Boolean(input?.confirmPublic),
    sourceKind: optionalText(input?.sourceKind, 20),
    sourceRef: optionalText(input?.sourceRef, 80),
    license: optionalText(input?.license, 80),
  }))
  .handler(async ({ data, context }) => {
    const { savePortfolio } = await import("./intelligence.server");
    return savePortfolio(context.userId, data);
  });

export const getPublicPortfolio = createServerFn({ method: "GET" })
  .validator((username: string) => {
    const name = text(username, 20).toLowerCase();
    if (!usernameOk(name)) throw new Error("Invalid input");
    return name;
  })
  .handler(async ({ data }) => {
    const { publicPortfolio } = await import("./intelligence.server");
    return publicPortfolio(data);
  });

export const askCoach = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((input: { mode: string; question: string }) => {
    const mode = text(input?.mode, 20);
    if (!["learn", "explain", "practice", "debug", "build", "challenge", "career"].includes(mode)) throw new Error("Invalid input");
    return { mode, question: text(input?.question, 1000) };
  })
  .handler(async ({ data, context }) => {
    const { askCoach: ask } = await import("./intelligence.server");
    return ask(context.userId, data);
  });

export const getIntegrationBoard = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async () => {
    const { integrations } = await import("./intelligence.server");
    return integrations();
  });

export const getPassportOps = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { passportOps } = await import("./intelligence.server");
    return passportOps(context.userId);
  });






