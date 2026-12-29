import assert from "node:assert/strict";
import { test } from "node:test";
import { findAction, SHORTCUT_GROUPS } from "./keyboardShortcuts.ts";

const press = (key: string, extra = {}) => ({
  key,
  ctrlKey: false,
  metaKey: false,
  altKey: false,
  repeat: false,
  ...extra,
});

test("keys do what the brief asked for", () => {
  assert.deepEqual(findAction(press("q"), "other"), { type: "play", deck: "a" });
  assert.deepEqual(findAction(press("P"), "other"), { type: "play", deck: "b" });
  assert.deepEqual(findAction(press("f"), "other"), { type: "pad", deck: "a", pad: 3 });
  assert.deepEqual(findAction(press(";"), "other"), { type: "pad", deck: "b", pad: 3 });
  assert.deepEqual(findAction(press("m"), "other"), { type: "mute" });
});

test("no key is used twice", () => {
  const keys = SHORTCUT_GROUPS.flatMap(({ shortcuts }) => shortcuts.map(({ key }) => key));
  assert.equal(new Set(keys).size, keys.length);
});

test("browser shortcuts, typing and sliders are left alone", () => {
  for (const modifier of ["ctrlKey", "metaKey", "altKey"]) {
    assert.equal(findAction(press("p", { [modifier]: true }), "other"), null);
  }
  assert.equal(findAction(press("a"), "text"), null);
  assert.equal(findAction(press("ArrowLeft"), "slider"), null);
  for (const key of ["Tab", " ", "Enter", "ArrowUp", "ArrowDown", "PageDown", "Home"]) {
    assert.equal(findAction(press(key), "other"), null);
  }
});

test("holding a key repeats the crossfader but not pads", () => {
  assert.equal(findAction(press("a", { repeat: true }), "other"), null);
  assert.ok(findAction(press("ArrowRight", { repeat: true }), "other"));
});
