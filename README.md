# Simple Todo List App

A simple command-line Todo List application built with TypeScript.

## Features

- Add new todo items
- Remove todo items by ID
- List all todo items

## Prerequisites

- Node.js installed
- TypeScript installed (globally or locally via `npx`)

## How to Run

1.  **Compile the TypeScript file:**

    ```bash
    npx tsc todo.ts
    ```

    This will generate a `todo.js` file.

2.  **Run the JavaScript file:**

    ```bash
    node todo.js
    ```

## Example Output

```text
--- Todo App Started ---
Added: "Learn TypeScript"
Added: "Build a Todo App"

Todo List:
1. [ ] Learn TypeScript
2. [ ] Build a Todo App
-----------------------
Removed: "Learn TypeScript"

Todo List:
2. [ ] Build a Todo App
-----------------------
--- Todo App Finished ---
```
