export function findDuplicateJsonKeys(source) {
  const duplicates = [];
  const stack = [];
  let index = 0;
  let line = 1;

  function advance() {
    if (source[index] === "\n") line++;
    index++;
  }

  function finishValue() {
    const parent = stack.at(-1);
    if (parent?.type === "object" && parent.state === "value") {
      parent.state = "commaOrEnd";
    } else if (parent?.type === "array" && parent.state === "valueOrEnd") {
      parent.state = "commaOrEnd";
    }
  }

  while (index < source.length) {
    const character = source[index];
    if (/\s/.test(character)) {
      advance();
      continue;
    }

    if (character === '"') {
      const start = index;
      const keyLine = line;
      advance();
      while (index < source.length) {
        if (source[index] === "\\") {
          advance();
          if (index < source.length) advance();
          continue;
        }
        if (source[index] === '"') {
          advance();
          break;
        }
        advance();
      }

      const value = JSON.parse(source.slice(start, index));
      const context = stack.at(-1);
      if (context?.type === "object" && context.state === "keyOrEnd") {
        if (context.keys.has(value)) {
          duplicates.push({ key: value, line: keyLine });
        } else {
          context.keys.add(value);
        }
        context.state = "colon";
      } else {
        finishValue();
      }
      continue;
    }

    if (character === "{" || character === "[") {
      finishValue();
      stack.push(
        character === "{"
          ? { type: "object", state: "keyOrEnd", keys: new Set() }
          : { type: "array", state: "valueOrEnd" },
      );
      advance();
      continue;
    }

    if (character === "}" || character === "]") {
      stack.pop();
      advance();
      finishValue();
      continue;
    }

    const context = stack.at(-1);
    if (character === ":" && context?.type === "object" && context.state === "colon") {
      context.state = "value";
      advance();
      continue;
    }

    if (character === ",") {
      if (context?.type === "object") context.state = "keyOrEnd";
      else if (context?.type === "array") context.state = "valueOrEnd";
      advance();
      continue;
    }

    while (index < source.length && !/[\s,}\]]/.test(source[index])) advance();
    finishValue();
  }

  return duplicates;
}

