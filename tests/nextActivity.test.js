import test from "node:test";
import assert from "node:assert/strict";
import { getNextActivity } from "../src/platform/nextActivity.js";

const slides = Array.from({ length: 4 }, (_, index) => ({
  id: `slide-${index + 1}`,
  slide_number: index + 1,
  title: `Título real ${index + 1}`,
}));
const completed = (slideNumber) => ({
  slide_id: `slide-${slideNumber}`,
  study_gate_completed: true,
});

test("uses the first slide when the student has no progress", () => {
  assert.equal(getNextActivity(slides, [], slides.length), slides[0]);
});

test("continues after the first completed slide", () => {
  assert.equal(
    getNextActivity(slides, [completed(1)], slides.length),
    slides[1],
  );
});

test("continues after multiple completed slides", () => {
  assert.equal(
    getNextActivity(slides, [completed(1), completed(2)], slides.length),
    slides[2],
  );
});

test("selects an incomplete slide between completed slides", () => {
  assert.equal(
    getNextActivity(
      slides,
      [completed(1), completed(3), completed(4)],
      slides.length,
    ),
    slides[1],
  );
});

test("returns no next activity when all slides are complete", () => {
  assert.equal(
    getNextActivity(slides, slides.map((slide) => completed(slide.slide_number)), slides.length),
    null,
  );
});

test("does not invent an activity when slide metadata is incomplete", () => {
  assert.equal(getNextActivity(slides.slice(0, 3), [], slides.length), null);
});
