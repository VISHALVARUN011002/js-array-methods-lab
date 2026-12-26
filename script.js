let arr = [];

// Display DOM
const arrayLength = document.getElementById("array-length");
const arrayVisual = document.getElementById("array-visual");
const rawOutput = document.getElementById("raw-output");
const resultOutput = document.getElementById("result-output");
const actionLog = document.getElementById("action-log");

// Guide Card DOM
const guideTitle = document.getElementById("guide-title");
const guideBadge = document.getElementById("guide-badge");
const guideDefinition = document.getElementById("guide-definition");
const guideSyntax = document.getElementById("guide-syntax");
const guideExample = document.getElementById("guide-example");
const guideInputs = document.getElementById("guide-inputs");

// Header & Log Buttons
const btnSeed = document.getElementById("btn-seed");
const btnReset = document.getElementById("btn-reset");
const btnClearLog = document.getElementById("btn-clear-log");

// Inputs
const inputValue = document.getElementById("input-value");
const inputIndex = document.getElementById("input-index");
const inputEnd = document.getElementById("input-end");
const inputExtra = document.getElementById("input-extra");

// 1. Mutating Buttons
const btnPush = document.getElementById("btn-push");
const btnPop = document.getElementById("btn-pop");
const btnUnshift = document.getElementById("btn-unshift");
const btnShift = document.getElementById("btn-shift");
const btnSplice = document.getElementById("btn-splice");
const btnSort = document.getElementById("btn-sort");
const btnReverse = document.getElementById("btn-reverse");
const btnFill = document.getElementById("btn-fill");
const btnCopyWithin = document.getElementById("btn-copyWithin");

// 2. Non-Mutating Buttons
const btnSlice = document.getElementById("btn-slice");
const btnConcat = document.getElementById("btn-concat");
const btnFlat = document.getElementById("btn-flat");
const btnToSorted = document.getElementById("btn-toSorted");
const btnToReversed = document.getElementById("btn-toReversed");
const btnToSpliced = document.getElementById("btn-toSpliced");
const btnWith = document.getElementById("btn-with");
const btnJoin = document.getElementById("btn-join");
const btnToString = document.getElementById("btn-toString");

// 3. Search & Check Buttons
const btnAt = document.getElementById("btn-at");
const btnIndexOf = document.getElementById("btn-indexOf");
const btnLastIndexOf = document.getElementById("btn-lastIndexOf");
const btnIncludes = document.getElementById("btn-includes");
const btnFind = document.getElementById("btn-find");
const btnFindIndex = document.getElementById("btn-findIndex");
const btnFindLast = document.getElementById("btn-findLast");
const btnFindLastIndex = document.getElementById("btn-findLastIndex");
const btnSome = document.getElementById("btn-some");
const btnEvery = document.getElementById("btn-every");

// 4. Iteration & Transform Buttons
const btnForEach = document.getElementById("btn-forEach");
const btnMap = document.getElementById("btn-map");
const btnFilter = document.getElementById("btn-filter");
const btnReduce = document.getElementById("btn-reduce");
const btnReduceRight = document.getElementById("btn-reduceRight");
const btnFlatMap = document.getElementById("btn-flatMap");
const btnKeys = document.getElementById("btn-keys");
const btnValues = document.getElementById("btn-values");
const btnEntries = document.getElementById("btn-entries");

// 5. Static Method Buttons
const btnIsArray = document.getElementById("btn-isArray");
const btnFrom = document.getElementById("btn-from");
const btnOf = document.getElementById("btn-of");

// Plain-English Method Guides
const METHOD_GUIDES = {
    push: {
        title: "push()",
        badge: "Mutates",
        badgeClass: "bg-rose-500/10 text-rose-400 border-rose-500/20",
        definition: "Adds a new item to the end of the array and returns the new length.",
        syntax: "arr.push(value)",
        example: "let a = [1, 2];\na.push(3); // a is [1, 2, 3], returns 3",
        inputs: "Value / Element"
    },
    pop: {
        title: "pop()",
        badge: "Mutates",
        badgeClass: "bg-rose-500/10 text-rose-400 border-rose-500/20",
        definition: "Removes the last item from the array and returns the removed item.",
        syntax: "arr.pop()",
        example: "let a = [1, 2, 3];\na.pop(); // a is [1, 2], returns 3",
        inputs: "None"
    },
    unshift: {
        title: "unshift()",
        badge: "Mutates",
        badgeClass: "bg-rose-500/10 text-rose-400 border-rose-500/20",
        definition: "Adds a new item to the start (index 0) of the array and returns the new length.",
        syntax: "arr.unshift(value)",
        example: "let a = [2, 3];\na.unshift(1); // a is [1, 2, 3], returns 3",
        inputs: "Value / Element"
    },
    shift: {
        title: "shift()",
        badge: "Mutates",
        badgeClass: "bg-rose-500/10 text-rose-400 border-rose-500/20",
        definition: "Removes the first item from the array and returns the removed item.",
        syntax: "arr.shift()",
        example: "let a = [1, 2, 3];\na.shift(); // a is [2, 3], returns 1",
        inputs: "None"
    },
    splice: {
        title: "splice()",
        badge: "Mutates",
        badgeClass: "bg-rose-500/10 text-rose-400 border-rose-500/20",
        definition: "Removes, replaces, or adds items at a specific index and returns the removed items.",
        syntax: "arr.splice(start, deleteCount, item)",
        example: "let a = [1, 2, 3];\na.splice(1, 1, 9); // a is [1, 9, 3], returns [2]",
        inputs: "Start / Index, End / Delete Count, Value (optional)"
    },
    sort: {
        title: "sort()",
        badge: "Mutates",
        badgeClass: "bg-rose-500/10 text-rose-400 border-rose-500/20",
        definition: "Sorts the array in place (numbers smallest to largest, strings alphabetically).",
        syntax: "arr.sort((a, b) => a - b)",
        example: "let a = [30, 5, 100];\na.sort((x, y) => x - y); // [5, 30, 100]",
        inputs: "None"
    },
    reverse: {
        title: "reverse()",
        badge: "Mutates",
        badgeClass: "bg-rose-500/10 text-rose-400 border-rose-500/20",
        definition: "Reverses the order of items directly inside the original array.",
        syntax: "arr.reverse()",
        example: "let a = [1, 2, 3];\na.reverse(); // a is [3, 2, 1]",
        inputs: "None"
    },
    fill: {
        title: "fill()",
        badge: "Mutates",
        badgeClass: "bg-rose-500/10 text-rose-400 border-rose-500/20",
        definition: "Fills part or all of the array with a single static value.",
        syntax: "arr.fill(value, start, end)",
        example: "let a = [1, 2, 3, 4];\na.fill(0, 1, 3); // [1, 0, 0, 4]",
        inputs: "Value / Element, Start (optional), End (optional)"
    },
    copyWithin: {
        title: "copyWithin()",
        badge: "Mutates",
        badgeClass: "bg-rose-500/10 text-rose-400 border-rose-500/20",
        definition: "Copies a section of the array to another position inside the same array without changing its length.",
        syntax: "arr.copyWithin(target, start, end)",
        example: "let a = [1, 2, 3, 4, 5];\na.copyWithin(0, 3); // [4, 5, 3, 4, 5]",
        inputs: "Value (as target index), Start, End"
    },
    slice: {
        title: "slice()",
        badge: "New Copy",
        badgeClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        definition: "Copies a portion of the array into a new array without changing the original.",
        syntax: "arr.slice(start, end)",
        example: "[10, 20, 30, 40].slice(1, 3); // [20, 30]",
        inputs: "Start / Index, End (not included)"
    },
    concat: {
        title: "concat()",
        badge: "New Copy",
        badgeClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        definition: "Joins the current array with another value or array and returns a new array.",
        syntax: "arr.concat(value)",
        example: "[1, 2].concat(3); // [1, 2, 3]",
        inputs: "Value / Element"
    },
    flat: {
        title: "flat()",
        badge: "New Copy",
        badgeClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        definition: "Flattens nested arrays into a single-level array up to the given depth.",
        syntax: "arr.flat(depth)",
        example: "[1, [2, [3]]].flat(1); // [1, 2, [3]]",
        inputs: "Start / Index (as depth, default 1)"
    },
    toSorted: {
        title: "toSorted()",
        badge: "New Copy",
        badgeClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        definition: "Returns a new sorted array while keeping the original array unchanged.",
        syntax: "arr.toSorted((a, b) => a - b)",
        example: "const a = [3, 1, 2];\na.toSorted((x, y) => x - y); // [1, 2, 3]",
        inputs: "None"
    },
    toReversed: {
        title: "toReversed()",
        badge: "New Copy",
        badgeClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        definition: "Returns a new reversed copy without modifying the original array.",
        syntax: "arr.toReversed()",
        example: "const a = [1, 2, 3];\na.toReversed(); // [3, 2, 1]",
        inputs: "None"
    },
    toSpliced: {
        title: "toSpliced()",
        badge: "New Copy",
        badgeClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        definition: "Like splice(), but safely returns a new array without changing the original.",
        syntax: "arr.toSpliced(start, deleteCount, item)",
        example: "[1, 2, 3].toSpliced(1, 1, 9); // [1, 9, 3]",
        inputs: "Start / Index, End / Delete Count, Value (optional)"
    },
    with: {
        title: "with()",
        badge: "New Copy",
        badgeClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        definition: "Returns a new array with one item replaced at the given index.",
        syntax: "arr.with(index, value)",
        example: "[10, 20, 30].with(1, 99); // [10, 99, 30]",
        inputs: "Start / Index, Value / Element"
    },
    join: {
        title: "join()",
        badge: "New String",
        badgeClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        definition: "Combines all array items into a single string separated by your chosen separator.",
        syntax: "arr.join(separator)",
        example: "['a', 'b', 'c'].join(' - '); // 'a - b - c'",
        inputs: "Separator / Multiplier / Query"
    },
    toString: {
        title: "toString()",
        badge: "New String",
        badgeClass: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        definition: "Converts the entire array into a comma-separated string.",
        syntax: "arr.toString()",
        example: "[1, 2, 3].toString(); // '1,2,3'",
        inputs: "None"
    },
    at: {
        title: "at()",
        badge: "Lookup",
        badgeClass: "bg-sky-500/10 text-sky-400 border-sky-500/20",
        definition: "Gets the item at a given index. Negative numbers count from the end (-1 is last).",
        syntax: "arr.at(index)",
        example: "[10, 20, 30].at(-1); // 30",
        inputs: "Start / Index (supports negative like -1)"
    },
    indexOf: {
        title: "indexOf()",
        badge: "Lookup",
        badgeClass: "bg-sky-500/10 text-sky-400 border-sky-500/20",
        definition: "Finds the first index of an exact value, searching from the start. Returns -1 if not found.",
        syntax: "arr.indexOf(value, fromIndex)",
        example: "[10, 20, 10].indexOf(10); // 0",
        inputs: "Value / Element, Start (optional)"
    },
    lastIndexOf: {
        title: "lastIndexOf()",
        badge: "Lookup",
        badgeClass: "bg-sky-500/10 text-sky-400 border-sky-500/20",
        definition: "Finds the last index of an exact value, searching backwards from the end. Returns -1 if not found.",
        syntax: "arr.lastIndexOf(value, fromIndex)",
        example: "[10, 20, 10].lastIndexOf(10); // 2",
        inputs: "Value / Element, Start (optional)"
    },
    includes: {
        title: "includes()",
        badge: "Lookup",
        badgeClass: "bg-sky-500/10 text-sky-400 border-sky-500/20",
        definition: "Checks whether the array contains a specific value. Returns true or false.",
        syntax: "arr.includes(value, fromIndex)",
        example: "[10, 20, 30].includes(20); // true",
        inputs: "Value / Element, Start (optional)"
    },
    find: {
        title: "find()",
        badge: "Lookup",
        badgeClass: "bg-sky-500/10 text-sky-400 border-sky-500/20",
        definition: "Returns the first item that passes your test condition (here: greater than your number).",
        syntax: "arr.find(item => item > val)",
        example: "[10, 20, 30].find(n => n > 15); // 20",
        inputs: "Value / Element"
    },
    findIndex: {
        title: "findIndex()",
        badge: "Lookup",
        badgeClass: "bg-sky-500/10 text-sky-400 border-sky-500/20",
        definition: "Returns the index of the first item that passes your test condition, or -1 if none match.",
        syntax: "arr.findIndex(item => item > val)",
        example: "[10, 20, 30].findIndex(n => n > 15); // 1",
        inputs: "Value / Element"
    },
    findLast: {
        title: "findLast()",
        badge: "Lookup",
        badgeClass: "bg-sky-500/10 text-sky-400 border-sky-500/20",
        definition: "Searches from the end and returns the last item that passes your test condition.",
        syntax: "arr.findLast(item => item > val)",
        example: "[10, 20, 30].findLast(n => n > 15); // 30",
        inputs: "Value / Element"
    },
    findLastIndex: {
        title: "findLastIndex()",
        badge: "Lookup",
        badgeClass: "bg-sky-500/10 text-sky-400 border-sky-500/20",
        definition: "Searches from the end and returns the index of the last item that passes your test condition.",
        syntax: "arr.findLastIndex(item => item > val)",
        example: "[10, 20, 30].findLastIndex(n => n > 15); // 2",
        inputs: "Value / Element"
    },
    some: {
        title: "some()",
        badge: "Check",
        badgeClass: "bg-sky-500/10 text-sky-400 border-sky-500/20",
        definition: "Returns true if at least ONE item in the array passes the condition.",
        syntax: "arr.some(item => item > val)",
        example: "[10, 20, 30].some(n => n > 25); // true",
        inputs: "Value / Element"
    },
    every: {
        title: "every()",
        badge: "Check",
        badgeClass: "bg-sky-500/10 text-sky-400 border-sky-500/20",
        definition: "Returns true only if ALL items in the array pass the condition.",
        syntax: "arr.every(item => item > val)",
        example: "[10, 20, 30].every(n => n > 5); // true",
        inputs: "Value / Element"
    },
    forEach: {
        title: "forEach()",
        badge: "Iteration",
        badgeClass: "bg-violet-500/10 text-violet-400 border-violet-500/20",
        definition: "Runs a function once for every item in the array. Always returns undefined.",
        syntax: "arr.forEach((item, index) => { ... })",
        example: "[10, 20].forEach((n, i) => console.log(i, n));",
        inputs: "None"
    },
    map: {
        title: "map()",
        badge: "Transform",
        badgeClass: "bg-violet-500/10 text-violet-400 border-violet-500/20",
        definition: "Creates a new array by transforming every item with your callback function.",
        syntax: "arr.map(item => item * 2)",
        example: "[1, 2, 3].map(n => n * 2); // [2, 4, 6]",
        inputs: "Separator / Multiplier / Query (default 2)"
    },
    filter: {
        title: "filter()",
        badge: "Transform",
        badgeClass: "bg-violet-500/10 text-violet-400 border-violet-500/20",
        definition: "Creates a new array containing only items that pass your condition.",
        syntax: "arr.filter(item => item > val)",
        example: "[10, 20, 30].filter(n => n > 15); // [20, 30]",
        inputs: "Value / Element"
    },
    reduce: {
        title: "reduce()",
        badge: "Aggregate",
        badgeClass: "bg-violet-500/10 text-violet-400 border-violet-500/20",
        definition: "Combines all items from left to right into a single value (here: sum of all numbers).",
        syntax: "arr.reduce((acc, curr) => acc + curr, 0)",
        example: "[10, 20, 30].reduce((a, b) => a + b, 0); // 60",
        inputs: "None"
    },
    reduceRight: {
        title: "reduceRight()",
        badge: "Aggregate",
        badgeClass: "bg-violet-500/10 text-violet-400 border-violet-500/20",
        definition: "Works just like reduce(), but processes items from right (end) to left (start).",
        syntax: "arr.reduceRight((acc, curr) => ...)",
        example: "['a', 'b', 'c'].reduceRight((a, b) => a + b); // 'cba'",
        inputs: "None"
    },
    flatMap: {
        title: "flatMap()",
        badge: "Transform",
        badgeClass: "bg-violet-500/10 text-violet-400 border-violet-500/20",
        definition: "Maps each item to a new array, then flattens the result by one level.",
        syntax: "arr.flatMap(n => [n, n * 2])",
        example: "[1, 2].flatMap(n => [n, n * 10]); // [1, 10, 2, 20]",
        inputs: "Separator / Multiplier / Query (default 2)"
    },
    keys: {
        title: "keys()",
        badge: "Iterator",
        badgeClass: "bg-violet-500/10 text-violet-400 border-violet-500/20",
        definition: "Returns an iterator of all index numbers in the array.",
        syntax: "Array.from(arr.keys())",
        example: "Array.from(['a', 'b'].keys()); // [0, 1]",
        inputs: "None"
    },
    values: {
        title: "values()",
        badge: "Iterator",
        badgeClass: "bg-violet-500/10 text-violet-400 border-violet-500/20",
        definition: "Returns an iterator containing the value of each item in the array.",
        syntax: "Array.from(arr.values())",
        example: "Array.from(['a', 'b'].values()); // ['a', 'b']",
        inputs: "None"
    },
    entries: {
        title: "entries()",
        badge: "Iterator",
        badgeClass: "bg-violet-500/10 text-violet-400 border-violet-500/20",
        definition: "Returns an iterator of [index, value] pairs for every item.",
        syntax: "Array.from(arr.entries())",
        example: "Array.from(['a', 'b'].entries()); // [[0, 'a'], [1, 'b']]",
        inputs: "None"
    },
    isArray: {
        title: "Array.isArray()",
        badge: "Static",
        badgeClass: "bg-amber-500/10 text-amber-400 border-amber-500/20",
        definition: "Checks whether a given value is actually an Array. Returns true or false.",
        syntax: "Array.isArray(value)",
        example: "Array.isArray([1, 2]); // true\nArray.isArray('hi'); // false",
        inputs: "Value (optional; blank checks current array)"
    },
    from: {
        title: "Array.from()",
        badge: "Static",
        badgeClass: "bg-amber-500/10 text-amber-400 border-amber-500/20",
        definition: "Creates a new array from any iterable value such as a string.",
        syntax: "Array.from('123')",
        example: "Array.from('abc'); // ['a', 'b', 'c']",
        inputs: "Value / Element (e.g. hello or 12345)"
    },
    of: {
        title: "Array.of()",
        badge: "Static",
        badgeClass: "bg-amber-500/10 text-amber-400 border-amber-500/20",
        definition: "Creates a new array from the arguments you pass (comma-separated in the Value box).",
        syntax: "Array.of(10, 20, 'apple')",
        example: "Array.of(1, 2, 3); // [1, 2, 3]",
        inputs: "Value / Element (comma-separated, e.g. 10, 20, apple)"
    }
};

// Helpers
const parseInput = (raw) => {
    const val = raw.trim();
    if (val === "") return "";
    if (!isNaN(val)) return Number(val);
    return val;
};

const showGuide = (key) => {
    const guide = METHOD_GUIDES[key];
    if (!guide) return;

    guideTitle.textContent = guide.title;
    guideBadge.textContent = guide.badge;
    guideBadge.className = `text-[11px] font-medium px-2 py-0.5 rounded-full border ${guide.badgeClass}`;
    guideDefinition.textContent = guide.definition;
    guideSyntax.textContent = guide.syntax;
    guideExample.textContent = guide.example;
    guideInputs.innerHTML = `<span class="font-semibold text-slate-300">Inputs used:</span> ${guide.inputs}`;
};

const addLog = (message) => {
    if (actionLog.querySelector("li.italic")) {
        actionLog.innerHTML = "";
    }
    const li = document.createElement("li");
    li.className = "flex items-start justify-between gap-3 border-b border-slate-800/60 pb-1.5 text-slate-300";
    const time = new Date().toLocaleTimeString();
    li.innerHTML = `<span>${message}</span><span class="text-slate-500 shrink-0">${time}</span>`;
    actionLog.prepend(li);
};

const render = (message = "undefined") => {
    arrayLength.textContent = arr.length;
    rawOutput.textContent = JSON.stringify(arr);
    resultOutput.textContent = message;

    arrayVisual.innerHTML = "";
    if (arr.length === 0) {
        arrayVisual.innerHTML = '<span class="text-slate-600 text-sm italic">Array is empty...</span>';
        return;
    }

    arr.forEach((item, index) => {
        const pill = document.createElement("span");
        pill.className = "bg-emerald-900/60 border border-emerald-700/50 text-emerald-200 px-3 py-1 rounded-lg text-sm font-mono";
        pill.textContent = `${index}: ${item}`;
        arrayVisual.appendChild(pill);
    });
};

// Header & Log Actions
btnSeed.addEventListener("click", () => {
    arr = [100, 90, 20, 80, 70, 10, 60, 30, 50, 40];
    render("Loaded sample data");
    addLog("Seeded sample array [100, 90, ..., 40]");
});

btnReset.addEventListener("click", () => {
    arr = [];
    render("Array reset");
    addLog("Reset array to []");
});

btnClearLog.addEventListener("click", () => {
    actionLog.innerHTML = '<li class="text-slate-600 italic">No actions run yet...</li>';
});

// ==================== 1. Mutating Methods ====================

btnPush.addEventListener("click", () => {
    showGuide("push");
    const val = parseInput(inputValue.value);
    if (val === "") {
        render("Please enter a value in 'Value / Element'.");
        return;
    }
    const newLength = arr.push(val);
    inputValue.value = "";
    render("New length: " + newLength);
    addLog(`push(${JSON.stringify(val)}) -> length ${newLength}`);
});

btnPop.addEventListener("click", () => {
    showGuide("pop");
    const removed = arr.pop();
    render("Removed: " + removed);
    addLog(`pop() -> removed ${JSON.stringify(removed)}`);
});

btnUnshift.addEventListener("click", () => {
    showGuide("unshift");
    const val = parseInput(inputValue.value);
    if (val === "") {
        render("Please enter a value in 'Value / Element'.");
        return;
    }
    const newLength = arr.unshift(val);
    inputValue.value = "";
    render("New length: " + newLength);
    addLog(`unshift(${JSON.stringify(val)}) -> length ${newLength}`);
});

btnShift.addEventListener("click", () => {
    showGuide("shift");
    const removed = arr.shift();
    render("Removed from start: " + removed);
    addLog(`shift() -> removed ${JSON.stringify(removed)}`);
});

btnSplice.addEventListener("click", () => {
    showGuide("splice");
    let start = parseInput(inputIndex.value);
    let deleteCount = parseInput(inputEnd.value);
    const val = parseInput(inputValue.value);

    if (start === "") start = 0;
    if (deleteCount === "") deleteCount = 0;

    const removed = val !== ""
        ? arr.splice(start, deleteCount, val)
        : arr.splice(start, deleteCount);

    inputIndex.value = "";
    inputEnd.value = "";
    inputValue.value = "";
    render("Removed items: " + JSON.stringify(removed));
    addLog(`splice(${start}, ${deleteCount}${val !== "" ? `, ${JSON.stringify(val)}` : ""}) -> removed ${JSON.stringify(removed)}`);
});

btnSort.addEventListener("click", () => {
    showGuide("sort");
    arr.sort((a, b) => {
        if (typeof a === "number" && typeof b === "number") return a - b;
        return String(a).localeCompare(String(b));
    });
    render("Sorted array: " + JSON.stringify(arr));
    addLog(`sort() -> ${JSON.stringify(arr)}`);
});

btnReverse.addEventListener("click", () => {
    showGuide("reverse");
    arr.reverse();
    render("Reversed array: " + JSON.stringify(arr));
    addLog(`reverse() -> ${JSON.stringify(arr)}`);
});

btnFill.addEventListener("click", () => {
    showGuide("fill");
    const val = parseInput(inputValue.value);
    if (val === "") {
        render("Please enter a value in 'Value / Element'.");
        return;
    }
    let start = parseInput(inputIndex.value);
    let end = parseInput(inputEnd.value);
    if (start === "") start = 0;
    if (end === "") end = arr.length;

    arr.fill(val, start, end);
    inputValue.value = "";
    inputIndex.value = "";
    inputEnd.value = "";
    render("Filled array: " + JSON.stringify(arr));
    addLog(`fill(${JSON.stringify(val)}, ${start}, ${end})`);
});

btnCopyWithin.addEventListener("click", () => {
    showGuide("copyWithin");
    let target = parseInput(inputValue.value);
    let start = parseInput(inputIndex.value);
    let end = parseInput(inputEnd.value);
    if (target === "") target = 0;
    if (start === "") start = 0;
    if (end === "") end = arr.length;

    arr.copyWithin(target, start, end);
    inputValue.value = "";
    inputIndex.value = "";
    inputEnd.value = "";
    render("After copyWithin: " + JSON.stringify(arr));
    addLog(`copyWithin(${target}, ${start}, ${end})`);
});

// ==================== 2. Non-Mutating / Copying Methods ====================

btnSlice.addEventListener("click", () => {
    showGuide("slice");
    let start = parseInput(inputIndex.value);
    let end = parseInput(inputEnd.value);
    if (start === "") start = 0;
    if (end === "") end = arr.length;

    const sliced = arr.slice(start, end);
    inputIndex.value = "";
    inputEnd.value = "";
    render("slice result: " + JSON.stringify(sliced));
    addLog(`slice(${start}, ${end}) -> ${JSON.stringify(sliced)}`);
});

btnConcat.addEventListener("click", () => {
    showGuide("concat");
    const val = parseInput(inputValue.value);
    if (val === "") {
        render("Please enter a value in 'Value / Element'.");
        return;
    }
    const newArr = arr.concat(val);
    inputValue.value = "";
    render("concat result: " + JSON.stringify(newArr));
    addLog(`concat(${JSON.stringify(val)}) -> ${JSON.stringify(newArr)}`);
});

btnFlat.addEventListener("click", () => {
    showGuide("flat");
    let depth = parseInput(inputIndex.value);
    if (depth === "") depth = 1;
    const flatArr = arr.flat(depth);
    inputIndex.value = "";
    render("flat result: " + JSON.stringify(flatArr));
    addLog(`flat(${depth}) -> ${JSON.stringify(flatArr)}`);
});

btnToSorted.addEventListener("click", () => {
    showGuide("toSorted");
    const sorted = arr.toSorted((a, b) => {
        if (typeof a === "number" && typeof b === "number") return a - b;
        return String(a).localeCompare(String(b));
    });
    render("toSorted result: " + JSON.stringify(sorted));
    addLog(`toSorted() -> ${JSON.stringify(sorted)}`);
});

btnToReversed.addEventListener("click", () => {
    showGuide("toReversed");
    const reversed = arr.toReversed();
    render("toReversed result: " + JSON.stringify(reversed));
    addLog(`toReversed() -> ${JSON.stringify(reversed)}`);
});

btnToSpliced.addEventListener("click", () => {
    showGuide("toSpliced");
    let start = parseInput(inputIndex.value);
    let deleteCount = parseInput(inputEnd.value);
    const val = parseInput(inputValue.value);
    if (start === "") start = 0;
    if (deleteCount === "") deleteCount = 0;

    const newArr = val !== ""
        ? arr.toSpliced(start, deleteCount, val)
        : arr.toSpliced(start, deleteCount);

    inputIndex.value = "";
    inputEnd.value = "";
    inputValue.value = "";
    render("toSpliced result: " + JSON.stringify(newArr));
    addLog(`toSpliced(${start}, ${deleteCount}) -> ${JSON.stringify(newArr)}`);
});

btnWith.addEventListener("click", () => {
    showGuide("with");
    const index = parseInput(inputIndex.value);
    const val = parseInput(inputValue.value);
    if (index === "" || val === "") {
        render("Enter both 'Start / Index' and 'Value / Element'.");
        return;
    }
    try {
        const updated = arr.with(index, val);
        inputIndex.value = "";
        inputValue.value = "";
        render("with result: " + JSON.stringify(updated));
        addLog(`with(${index}, ${JSON.stringify(val)}) -> ${JSON.stringify(updated)}`);
    } catch (err) {
        render("RangeError: " + err.message);
    }
});

btnJoin.addEventListener("click", () => {
    showGuide("join");
    let sep = inputExtra.value;
    if (sep === "") sep = ", ";
    const joined = arr.join(sep);
    inputExtra.value = "";
    render("join result: " + joined);
    addLog(`join(${JSON.stringify(sep)}) -> ${JSON.stringify(joined)}`);
});

btnToString.addEventListener("click", () => {
    showGuide("toString");
    const str = arr.toString();
    render("toString result: " + str);
    addLog(`toString() -> ${JSON.stringify(str)}`);
});

// ==================== 3. Search & Check Methods ====================

btnAt.addEventListener("click", () => {
    showGuide("at");
    const index = parseInput(inputIndex.value);
    if (index === "") {
        render("Enter an index in 'Start / Index' (e.g. 0 or -1).");
        return;
    }
    const item = arr.at(index);
    inputIndex.value = "";
    render(`at(${index}) result: ${item}`);
    addLog(`at(${index}) -> ${JSON.stringify(item)}`);
});

btnIndexOf.addEventListener("click", () => {
    showGuide("indexOf");
    const val = parseInput(inputValue.value);
    let start = parseInput(inputIndex.value);
    if (val === "") {
        render("Enter a value in 'Value / Element'.");
        return;
    }
    if (start === "") start = 0;
    const found = arr.indexOf(val, start);
    inputValue.value = "";
    inputIndex.value = "";
    render("indexOf result: " + found);
    addLog(`indexOf(${JSON.stringify(val)}, ${start}) -> ${found}`);
});

btnLastIndexOf.addEventListener("click", () => {
    showGuide("lastIndexOf");
    const val = parseInput(inputValue.value);
    let from = parseInput(inputIndex.value);
    if (val === "") {
        render("Enter a value in 'Value / Element'.");
        return;
    }
    if (from === "") from = arr.length - 1;
    const found = arr.lastIndexOf(val, from);
    inputValue.value = "";
    inputIndex.value = "";
    render("lastIndexOf result: " + found);
    addLog(`lastIndexOf(${JSON.stringify(val)}, ${from}) -> ${found}`);
});

btnIncludes.addEventListener("click", () => {
    showGuide("includes");
    const val = parseInput(inputValue.value);
    let start = parseInput(inputIndex.value);
    if (val === "") {
        render("Enter a value in 'Value / Element'.");
        return;
    }
    if (start === "") start = 0;
    const hasIt = arr.includes(val, start);
    inputValue.value = "";
    inputIndex.value = "";
    render("includes result: " + hasIt);
    addLog(`includes(${JSON.stringify(val)}, ${start}) -> ${hasIt}`);
});

btnFind.addEventListener("click", () => {
    showGuide("find");
    const val = parseInput(inputValue.value);
    if (val === "") {
        render("Enter a value in 'Value / Element'.");
        return;
    }
    const found = arr.find(item => (typeof item === "number" && typeof val === "number" ? item > val : item === val));
    inputValue.value = "";
    render("find result: " + found);
    addLog(`find(item > ${val}) -> ${JSON.stringify(found)}`);
});

btnFindIndex.addEventListener("click", () => {
    showGuide("findIndex");
    const val = parseInput(inputValue.value);
    if (val === "") {
        render("Enter a value in 'Value / Element'.");
        return;
    }
    const foundIdx = arr.findIndex(item => (typeof item === "number" && typeof val === "number" ? item > val : item === val));
    inputValue.value = "";
    render("findIndex result: " + foundIdx);
    addLog(`findIndex(item > ${val}) -> ${foundIdx}`);
});

btnFindLast.addEventListener("click", () => {
    showGuide("findLast");
    const val = parseInput(inputValue.value);
    if (val === "") {
        render("Enter a value in 'Value / Element'.");
        return;
    }
    const lastItem = arr.findLast(item => (typeof item === "number" && typeof val === "number" ? item > val : item === val));
    inputValue.value = "";
    render("findLast result: " + lastItem);
    addLog(`findLast(item > ${val}) -> ${JSON.stringify(lastItem)}`);
});

btnFindLastIndex.addEventListener("click", () => {
    showGuide("findLastIndex");
    const val = parseInput(inputValue.value);
    if (val === "") {
        render("Enter a value in 'Value / Element'.");
        return;
    }
    const lastIdx = arr.findLastIndex(item => (typeof item === "number" && typeof val === "number" ? item > val : item === val));
    inputValue.value = "";
    render("findLastIndex result: " + lastIdx);
    addLog(`findLastIndex(item > ${val}) -> ${lastIdx}`);
});

btnSome.addEventListener("click", () => {
    showGuide("some");
    const val = parseInput(inputValue.value);
    if (val === "") {
        render("Enter a number in 'Value / Element'.");
        return;
    }
    const result = arr.some(item => item > val);
    inputValue.value = "";
    render("some result: " + result);
    addLog(`some(item > ${val}) -> ${result}`);
});

btnEvery.addEventListener("click", () => {
    showGuide("every");
    const val = parseInput(inputValue.value);
    if (val === "") {
        render("Enter a number in 'Value / Element'.");
        return;
    }
    const result = arr.every(item => item > val);
    inputValue.value = "";
    render("every result: " + result);
    addLog(`every(item > ${val}) -> ${result}`);
});

// ==================== 4. Iteration & Transformation Methods ====================

btnForEach.addEventListener("click", () => {
    showGuide("forEach");
    const logs = [];
    arr.forEach((item, index) => logs.push(`${index}: ${item}`));
    const output = logs.length ? logs.join(" | ") : "(empty array)";
    render("forEach output: " + output);
    addLog(`forEach() -> ${output}`);
});

btnMap.addEventListener("click", () => {
    showGuide("map");
    let multiplier = parseInput(inputExtra.value);
    if (multiplier === "" || isNaN(multiplier)) multiplier = 2;

    const mapped = arr.map(item => (typeof item === "number" ? item * multiplier : item));
    inputExtra.value = "";
    render(`map (* ${multiplier}): ${JSON.stringify(mapped)}`);
    addLog(`map(x => x * ${multiplier}) -> ${JSON.stringify(mapped)}`);
});

btnFilter.addEventListener("click", () => {
    showGuide("filter");
    const val = parseInput(inputValue.value);
    if (val === "") {
        render("Enter a number or text in 'Value / Element'.");
        return;
    }
    const filtered = arr.filter(item => {
        if (typeof item === "number" && typeof val === "number") return item > val;
        return String(item).toLowerCase().includes(String(val).toLowerCase());
    });
    inputValue.value = "";
    render("filter result: " + JSON.stringify(filtered));
    addLog(`filter(${JSON.stringify(val)}) -> ${JSON.stringify(filtered)}`);
});

btnReduce.addEventListener("click", () => {
    showGuide("reduce");
    if (arr.length === 0) {
        render("reduce result: undefined (array is empty)");
        return;
    }
    const total = arr.reduce((acc, curr) => (typeof curr === "number" ? acc + curr : acc), 0);
    render("reduce sum: " + total);
    addLog(`reduce() sum -> ${total}`);
});

btnReduceRight.addEventListener("click", () => {
    showGuide("reduceRight");
    if (arr.length === 0) {
        render("reduceRight result: undefined (array is empty)");
        return;
    }
    const result = arr.reduceRight((acc, curr) => (acc === "" ? String(curr) : `${acc} -> ${curr}`), "");
    render("reduceRight: " + result);
    addLog(`reduceRight() -> ${result}`);
});

btnFlatMap.addEventListener("click", () => {
    showGuide("flatMap");
    let multiplier = parseInput(inputExtra.value);
    if (multiplier === "" || isNaN(multiplier)) multiplier = 2;

    const result = arr.flatMap(item => (typeof item === "number" ? [item, item * multiplier] : [item]));
    inputExtra.value = "";
    render("flatMap result: " + JSON.stringify(result));
    addLog(`flatMap() -> ${JSON.stringify(result)}`);
});

btnKeys.addEventListener("click", () => {
    showGuide("keys");
    const keysArr = Array.from(arr.keys());
    render("keys (indexes): " + JSON.stringify(keysArr));
    addLog(`keys() -> ${JSON.stringify(keysArr)}`);
});

btnValues.addEventListener("click", () => {
    showGuide("values");
    const valuesArr = Array.from(arr.values());
    render("values: " + JSON.stringify(valuesArr));
    addLog(`values() -> ${JSON.stringify(valuesArr)}`);
});

btnEntries.addEventListener("click", () => {
    showGuide("entries");
    const entriesArr = Array.from(arr.entries());
    render("entries: " + JSON.stringify(entriesArr));
    addLog(`entries() -> ${JSON.stringify(entriesArr)}`);
});

// ==================== 5. Static Array Methods ====================

btnIsArray.addEventListener("click", () => {
    showGuide("isArray");
    const raw = inputValue.value.trim();
    if (raw === "") {
        const res = Array.isArray(arr);
        render(`Array.isArray(arr): ${res}`);
        addLog(`Array.isArray(arr) -> ${res}`);
        return;
    }

    let testVal = parseInput(raw);
    try {
        testVal = JSON.parse(raw);
    } catch (e) {
        // Keep parsed string or number
    }

    const res = Array.isArray(testVal);
    inputValue.value = "";
    render(`Array.isArray(${raw}): ${res}`);
    addLog(`Array.isArray(${raw}) -> ${res}`);
});

btnFrom.addEventListener("click", () => {
    showGuide("from");
    const raw = inputValue.value.trim();
    if (raw === "") {
        render("Enter text or numbers (e.g. hello or 12345) in 'Value / Element'.");
        return;
    }
    const newArr = Array.from(raw, char => {
        const num = Number(char);
        return !isNaN(num) && char.trim() !== "" ? num : char;
    });
    inputValue.value = "";
    render("Array.from result: " + JSON.stringify(newArr));
    addLog(`Array.from(${JSON.stringify(raw)}) -> ${JSON.stringify(newArr)}`);
});

btnOf.addEventListener("click", () => {
    showGuide("of");
    const raw = inputValue.value.trim();
    if (raw === "") {
        render("Enter comma-separated values (e.g. 10, 20, apple) in 'Value / Element'.");
        return;
    }
    const items = raw.split(",").map(item => parseInput(item));
    const newArr = Array.of(...items);
    inputValue.value = "";
    render("Array.of result: " + JSON.stringify(newArr));
    addLog(`Array.of(${raw}) -> ${JSON.stringify(newArr)}`);
});