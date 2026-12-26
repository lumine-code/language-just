const { describe, beforeEach, afterEach, it } = require("node:test");
const assert = require("node:assert/strict");
describe("just conservative indentation", () => {
  let editor;
  beforeEach(async () => {
    await lumine.packages.activatePackage("language-just");
    editor = await lumine.workspace.open("justfile");
    editor.update({ autoIndent: true, tabLength: 2, softTabs: true });
  });
  afterEach(() => editor.destroy());
  async function newline(source) {
    editor.setText(source);
    await editor.whenGrammarSettled();
    editor.setCursorBufferPosition([0, Infinity]);
    await editor.insertNewline();
    return editor.lineTextForBufferRow(1);
  }
  it("does not guess indentation from an unfinished construct", async () => {
    assert.equal(await newline("build:"), "");
  });
  it("inherits manual indentation when continuing a line", async () => {
    assert.equal(await newline("  echo value"), "  ");
  });
  it("ignores structural-looking punctuation in comments", async () => {
    assert.equal(await newline("# if ( {"), "");
  });
});
