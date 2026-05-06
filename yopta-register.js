const fs = require("fs");
const Module = require("module");

function escapeRegExp(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function replaceToken(code, from, to) {
  const pattern = new RegExp(
    `(?<![\\p{L}\\p{N}_$])${escapeRegExp(from)}(?![\\p{L}\\p{N}_$])`,
    "gu"
  );

  return code.replace(pattern, to);
}

function transpileYopta(source) {
  let code = source.replace(/^#!.*$/gm, "");
  code = code.replace(/^\s*#.*$/gm, "");

  const tokenReplacements = [
    ["гыы", "let"],
    ["вилкойвглаз", "if"],
    ["иличо", "||"],
    ["иначе", "else"],
    ["новый", "new"],
    ["функция", "function"],
    ["верни", "return"],
    ["для", "for"],
    ["пока", "while"],
    ["истина", "true"],
    ["ложь", "false"],
    ["пусто", "null"],
    ["нах", ";"],
    ["жы", "{"],
    ["есть", "}"],
  ];

  for (const [from, to] of tokenReplacements) {
    code = replaceToken(code, from, to);
  }

  const directReplacements = [
    [".длина", ".length"],
    ["ксива.малява", "console.log"],
    ["ксива.ошибка", "console.error"],
  ];

  for (const [from, to] of directReplacements) {
    code = code.split(from).join(to);
  }

  return code;
}

Module._extensions[".yopta"] = function compileYopta(module, filename) {
  const source = fs.readFileSync(filename, "utf8");
  const compiled = transpileYopta(source);
  module._compile(compiled, filename);
};
