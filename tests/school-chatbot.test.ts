import { test } from "node:test";
import assert from "node:assert/strict";
import knowledge from "../src/data/school-chatbot.json";
import { matchSchoolQuestion } from "../src/lib/school-chatbot";

test("every stored question resolves to its own stored answer", () => {
  for (const faq of knowledge.faqs) {
    const match = matchSchoolQuestion(faq.question);
    assert.equal(match?.id, faq.id, faq.question);
    assert.equal(match?.answer, faq.answer);
  }
});

test("partial phrases, punctuation, plurals and common spellings match", () => {
  for (const [question, id] of [
    ["FEES??", "fees"],
    ["admission fee", "fees"],
    ["Please tell me about your admission process", "admissions"],
    ["bus routes", "transport"],
    ["acdomic", "academics"],
    ["class 3", "primary"],
    ["CLASS 11", "senior"],
    ["What are the fees for Class 5?", "fees"],
    ["subjects for class 11", "subjects"],
    ["LKG fees", "fees"],
    ["grade 3", "primary"],
    ["Which board?", "board"],
    ["Bangalore location", "location"],
    ["Please tell me about your school timings", "timings"],
  ])
    assert.equal(matchSchoolQuestion(question)?.id, id, question);
});

test("blank, generic, unrelated and ambiguous questions do not invent answers", () => {
  for (const question of [
    "",
    "   ",
    "???",
    "school",
    "tell me details",
    "write a python program",
    "write python code about school fees",
    "What is the weather tomorrow?",
    "fees and transport",
    "who won the cricket match",
  ])
    assert.equal(matchSchoolQuestion(question), null, question);
});

test("stored answer links are internal and FAQ ids are unique", () => {
  assert.equal(
    new Set(knowledge.faqs.map((faq) => faq.id)).size,
    knowledge.faqs.length,
  );
  for (const faq of knowledge.faqs) {
    assert.ok(faq.answer.trim());
    assert.match(faq.link.href, /^\/(?!\/)/);
  }
});
