//? TASK TRACKER PROJECT ROADMAP

//! LEVEL 1: THE FOUNDATION
//* [x] Setup: Create project folder and main script file.
//* [x] Argument Handling: Capture and print command-line arguments.
//* [x] File Initialization: Create tasks.json with "[]" if it doesn't exist.

//! LEVEL 2: CREATE & READ
//* [x] Add Task: Logic to create a task object with ID, Description, Status, and Timestamps.
//* [x] Save Task: Write the task object into the JSON file.
//* [x] List All: Read JSON and display all tasks in a readable format.
//* [x] List by Status: Filter tasks by 'todo', 'in-progress', or 'done'.

//! LEVEL 3: UPDATE & DELETE
//* [x] Update Description: Find a task by ID and change description + updatedAt.
//* [x] Mark Status: Commands to change status to 'in-progress' or 'done'.
//* [x] Delete Task: Remove a task from the list by ID and save the file.

//! LEVEL 4: POLISH & EDGE CASES
//* [x] Validation: Handle missing descriptions or non-existent IDs.
//* [x] Help Menu: Show valid commands if the user enters something wrong.
//* [x] Formatting: Ensure the output is clean and readable.
//* [x] Timestamp Support: Add createdAt and updatedAt fields.
//* [x] Auto ID Generation: Automatically generate unique task IDs.
//* [x] JSON Validation: Reset file if JSON becomes corrupted.

//! BONUS FEATURES
//* [ ] Clear all tasks command.
//* [ ] Search tasks by keyword.
//* [ ] Sort tasks by date/status.
//* [ ] Add colored terminal output.
//* [ ] Split project into modules/files.

// console.log("Welcome to Task Tracker CLI 🚀");

//? SUPPORTED COMMANDS

/*

add "task description"
update <task id> "new description"
delete <task id>

mark-in-progress <task id>
mark-done <task id>

list
list done
list todo
list in-progress

! TASK OBJECT STRUCTURE

! {
!   id,
!   description,
!   status,
!   createdAt,
!   updatedAt
! }

*/

import fs from "fs";

const pathJson = "./tasks.json";

const operation = process.argv[2];
const arg1 = process.argv[3];
const arg2 = process.argv.slice(4).join(" "); // taking description

const STATUS = {
  TODO: "todo",
  IN_PROGRESS: "in-progress",
  DONE: "done",
};

// =========================
// File Initialization
// =========================

if (!fs.existsSync(pathJson)) {
  fs.writeFileSync(pathJson, "[]");
}

function initializeFile() {
  try {
    // create file if missing
    if (!fs.existsSync(pathJson)) {
      fs.writeFileSync(pathJson, "[]");
      return;
    }

    // read existing content
    const data = fs.readFileSync(pathJson, "utf-8");

    // empty or whitespace file
    if (!data.trim()) {
      fs.writeFileSync(pathJson, "[]");
      return;
    }

    // validate JSON
    JSON.parse(data);
  } catch (err) {
    console.log("Invalid JSON. Resetting file...");
    fs.writeFileSync(pathJson, "[]");
  }
}

initializeFile();

// =========================
// Helper Functions
// =========================

function readTasks() {
  try {
    const data = fs.readFileSync(pathJson, "utf-8");

    if (!data.trim()) {
      return [];
    }

    return JSON.parse(data);
  } catch (err) {
    console.error("Error reading tasks:", err.message);
    return [];
  }
}

function writeTasks(tasks) {
  try {
    fs.writeFileSync(pathJson, JSON.stringify(tasks, null, 2));
  } catch (err) {
    console.error("Error writing tasks:", err.message);
  }
}

function generateId(tasks) {
  if (tasks.length === 0) {
    return 1;
  }

  return tasks[tasks.length - 1].id + 1;
}

function findTaskIndex(tasks, id) {
  return tasks.findIndex((task) => task.id === id);
}

function printTask(task) {
  console.log("----------------------------------------");
  console.log(`ID: ${task.id}`);
  console.log(`Task: ${task.description}`);
  console.log(`Status: ${task.status}`);
  console.log(`Created: ${task.createdAt}`);
  console.log(`Updated: ${task.updatedAt}`);
  console.log("----------------------------------------");
}

function showHelp() {
  console.log(`
Usage:

node index.js add "Task description"
node index.js update <id> "New description"
node index.js delete <id>

node index.js mark-in-progress <id>
node index.js mark-done <id>

node index.js list
node index.js list done
node index.js list todo
node index.js list in-progress
`);
}

// =========================
// ADD TASK
// =========================

function addTask(description) {
  if (!description) {
    console.log("Please provide a task description.");
    return;
  }

  const tasks = readTasks();

  const now = new Date().toISOString();

  const task = {
    id: generateId(tasks),
    description,
    status: STATUS.TODO,
    createdAt: now,
    updatedAt: now,
  };

  tasks.push(task);

  writeTasks(tasks);

  console.log(`Task added successfully (ID: ${task.id})`);
}

// =========================
// UPDATE TASK
// =========================

function updateTask(id, description) {
  if (!description) {
    console.log("Please provide updated description.");
    return;
  }

  const tasks = readTasks();

  const index = findTaskIndex(tasks, id);

  if (index === -1) {
    console.log(`Task with ID ${id} not found.`);
    return;
  }

  tasks[index].description = description;
  tasks[index].updatedAt = new Date().toISOString();

  writeTasks(tasks);

  console.log("Task updated successfully.");
}

// =========================
// DELETE TASK
// =========================

function deleteTask(id) {
  const tasks = readTasks();

  const index = findTaskIndex(tasks, id);

  if (index === -1) {
    console.log(`Task with ID ${id} not found.`);
    return;
  }

  tasks.splice(index, 1);

  writeTasks(tasks);

  console.log("Task deleted successfully.");
}

// =========================
// UPDATE STATUS
// =========================

function updateStatus(id, status) {
  const tasks = readTasks();

  const index = findTaskIndex(tasks, id);

  if (index === -1) {
    console.log(`Task with ID ${id} not found.`);
    return;
  }

  tasks[index].status = status;
  tasks[index].updatedAt = new Date().toISOString();

  writeTasks(tasks);

  console.log(`Task marked as ${status}.`);
}

// =========================
// LIST TASKS
// =========================

function listTasks(filter = "all") {
  const tasks = readTasks();

  if (tasks.length === 0) {
    console.log("No tasks found.");
    return;
  }

  let filteredTasks = tasks;

  if (filter !== "all") {
    filteredTasks = tasks.filter((task) => task.status === filter);
  }

  if (filteredTasks.length === 0) {
    console.log("No matching tasks found.");
    return;
  }

  filteredTasks.forEach((task) => {
    printTask(task);
  });
}

// =========================
// COMMAND HANDLER
// =========================

switch (operation) {
  case "add":
    addTask(arg1);
    break;

  case "update":
    updateTask(Number(arg1), arg2);
    break;

  case "delete":
    deleteTask(Number(arg1));
    break;

  case "mark-in-progress":
    updateStatus(Number(arg1), STATUS.IN_PROGRESS);
    break;

  case "mark-done":
    updateStatus(Number(arg1), STATUS.DONE);
    break;

  case "list":
    listTasks(arg1 || "all");
    break;

  default:
    showHelp();
}
