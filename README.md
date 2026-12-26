# JS Array Methods Practice Lab

An interactive JavaScript Array Methods Practice Lab built with HTML, Tailwind CSS, and Vanilla JavaScript. Click any method button to run it on a live array and instantly see its plain-English definition, syntax, example, and return value.

## Live Demo

[https://js-array-methods-lab.netlify.app/](https://js-array-methods-lab.netlify.app/)

## How to Use

1. **Load Data First:** Click the **Load Sample Data** button at the top right to populate the array with sample numbers (`[100, 90, 20, 80, 70, 10, 60, 30, 50, 40]`), or add your own items using the `Value / Element` input and `push()`.
2. **Enter Inputs (Optional):** Depending on the method you want to test, fill in one or more input fields:
   - **Value / Element:** Item to add, search, fill, or compare (e.g., `42`, `apple`, or `10, 20, apple` for `Array.of()`).
   - **Start / Index:** Starting position, index, or depth (supports negative indexes like `-1` for `at()`).
   - **End / Delete Count:** Ending index or number of items to remove.
   - **Separator / Multiplier / Query:** Separator for `join()` (e.g., `-`) or multiplier for `map()` and `flatMap()` (defaults to `2`).
3. **Click a Method Button:** Click any method under **Mutating**, **Non-Mutating / Copying**, **Search & Check**, **Iteration & Transform**, or **Static Array Methods**.
4. **Check the Output & Guide:**
   - **Current Array State** shows the live array pills, length, and raw JSON.
   - **Last Method Result / Return Value** displays what the method returned.
   - **Selected Method Guide** updates with a simple English definition, syntax, and example.
   - **Action Log** records every action with a timestamp.
5. **Reset Anytime:** Click **Reset Array** to clear the array back to `[]`, or **Clear Log** to reset the history.

## Categories Covered

- **Mutating Methods:** `push()`, `pop()`, `unshift()`, `shift()`, `splice()`, `sort()`, `reverse()`, `fill()`, `copyWithin()`
- **Non-Mutating / Copying:** `slice()`, `concat()`, `flat()`, `toSorted()`, `toReversed()`, `toSpliced()`, `with()`, `join()`, `toString()`
- **Search & Check:** `at()`, `indexOf()`, `lastIndexOf()`, `includes()`, `find()`, `findIndex()`, `findLast()`, `findLastIndex()`, `some()`, `every()`
- **Iteration & Transform:** `forEach()`, `map()`, `filter()`, `reduce()`, `reduceRight()`, `flatMap()`, `keys()`, `values()`, `entries()`
- **Static Array Methods:** `Array.isArray()`, `Array.from()`, `Array.of()`

## Run Locally

1. Clone this repository:
   ```bash
   git clone [https://github.com/VISHALVARUN011002/js-array-methods-lab.git](https://github.com/VISHALVARUN011002/js-array-methods-lab.git)
   ```
