# DSA

JavaScript solutions to classic data structures and algorithms problems, grouped by topic.

## Layout

| Folder | Topic |
| --- | --- |
| `Array/` | Arrays and prefix/suffix techniques |
| `String/` | String manipulation and hashing |
| `SlidingWindow/` | Fixed and variable-size windows |
| `BinarySearch/` | Binary search on arrays and on the answer |
| `Stack/` | Stack-based problems |
| `LinkedList/` | Singly linked list problems |

Each file holds one problem. The doc comment at the top gives the problem statement and the expected output. Files with an empty function body are not solved yet.

## Usage

Requires Node.js 18 or newer. There are no dependencies to install.

```bash
# Run one solution with its sample inputs
node "Array/Maximum Subarray.js"

# Run the test suite
npm test

# See which problems are solved and which are still open
npm run progress
```

## Adding a solution

1. Fill in the function body in the problem file.
2. Export the function with `module.exports = fnName;` and keep sample calls inside `if (require.main === module) { ... }` so tests stay quiet.
3. Add test cases to `tests/<topic>.test.js` using `node:test`.
