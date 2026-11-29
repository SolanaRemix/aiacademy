import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { cardAwardKey, lessonMedia, reviewSchedule } from "./learning.ts";

describe("learning journey rules", () => {
  it("accepts an https lesson video and refuses everything else", () => {
    assert.equal(lessonMedia("").state, "not_attached");
    assert.equal(lessonMedia("https://example.com/lesson.mp4").state, "ready");
    assert.equal(lessonMedia("http://example.com/lesson.mp4").state, "rejected");
    assert.equal(lessonMedia("https://user:pass@example.com/a").state, "rejected");
    assert.equal(lessonMedia("javascript:alert(1)").state, "rejected");
  });

  it("spaces a known card out and brings a missed card back tomorrow", () => {
    const now = new Date("2026-11-29T00:00:00.000Z");
    assert.equal(reviewSchedule(0, "know", now).intervalDays, 2);
    assert.equal(reviewSchedule(8, "know", now).intervalDays, 16);
    assert.equal(reviewSchedule(20, "know", now).intervalDays, 21);
    assert.equal(reviewSchedule(8, "again", now).intervalDays, 1);
    assert.equal(reviewSchedule(8, "again", now).nextReviewAt, "2026-11-30T00:00:00.000Z");
  });

  it("uses one award key per student and card", () => {
    assert.equal(cardAwardKey("student-a", 4), "card-know:student-a:4");
    assert.notEqual(cardAwardKey("student-a", 4), cardAwardKey("student-b", 4));
  });
});
