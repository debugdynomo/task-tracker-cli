//? TASK TRACKER PROJECT ROADMAP

//! LEVEL 1: THE FOUNDATION
//* [ ] Setup: Create project folder and main script file.
//* [ ] Argument Handling: Capture and print command-line arguments.
//* [ ] File Initialization: Create tasks.json with "[]" if it doesn't exist.

//! LEVEL 2: CREATE & READ
//* [ ] Add Task: Logic to create a task object with ID, Description, Status, and Timestamps.
//* [ ] Save Task: Write the task object into the JSON file.
//* [ ] List All: Read JSON and display all tasks in a readable format.
//* [ ] List by Status: Filter tasks by 'todo', 'in-progress', or 'done'.

//! LEVEL 3: UPDATE & DELETE
//* [ ] Update Description: Find a task by ID and change its description + updatedAt.
//* [ ] Mark Status: Commands to change status to 'in-progress' or 'done'.
//* [ ] Delete Task: Remove a task from the list by ID and save the file.

//! LEVEL 4: POLISH & EDGE CASES
//* [ ] Validation: Handle missing descriptions or non-existent IDs.
//* [ ] Help Menu: Show valid commands if the user enters something wrong.
//* [ ] Formatting: Ensure the output is clean (e.g., using tables or clear spacing).

// console.log("Welcome !!");

//? 1 - to take input from the user

/*

add <task name>
update <task id>
delete <task id>

mark-in-progress <task id>
mark-done <task id>

list -> list all the task with id,name,status.
list-done -> list all tasks that are done.
list-not-done -> list all tasks which are not done.
list-in-progress -> list all the tasks which are in progress.

! {
!     Id 
!     Task 
!     Status
! }

*/
import path from "path";
import fs from "fs";

const welcomeMsg = "Welcome to task manager";
const operation = process.argv[2] ?? "Default";
const params = process.argv[3] ?? "Default";
const PATH_JSON = "./Tasks.json";

if (!fs.existsSync(PATH_JSON)) {
  // automatically creates a file if doesn't exist
  fs.writeFileSync(PATH_JSON, "[]"); // fills empty array
}

const intialRun = () => {
  fs.writeFileSync(PATH_JSON, "[]");
};
intialRun(); // this make sure the file contains [] before any operations.

function readTasks() {
  try {
    const tasks = fs.readFileSync(PATH_JSON, "utf-8");
    return JSON.parse(tasks);
  } catch (err) {
    console.log(err.message);
    return [];
  }
}

function writeTask(task) {
  const tasks = readTasks();
  tasks.push(task);
}

function printList() {
  const tasks = readTasks();

  if (tasks === "error") {
    console.log("ERROR occurred");
    return "error";
  } else {
    console.log("\n----- Current Tasks ------\n");

    tasks.forEach((task) => {
      console.log(`[ID : ${task.Id}] - ${task.Task} - Status : ${t.Status}`);
    });
  }
}

if (operation === "Default") {
  // default case - 1. show list of tasks.
  printList();
} else if (operation === "add") {
  const task = {};

  const Name = process.argv[4];
  const status = process.argv[5];

  task.Id = params;
  task.Task = Name;
  task.Status = status ?? "not-done";

  writeTask(task);
} else if (operation === "update") {
  const name = process.argv[4]; // task name
  //TODO search for task with same id.
  const tasks = readTasks();

  if (tasks == "error") {
    console.error(`Error: Task ID ${targetId} not found.`);
  } else {
    const tindex = tasks.findIndex((task) => task.Id === params);

    if (tindex !== -1) {
      tasks[tindex].Name = name;
    } else {
      console.error(`Error: Task ID ${targetId} not found.`);
    }
  }
} else if (operation === "delete") {
  const tasks = readTasks();

  if (tasks == "error") {
    console.error(`Error: Task ID ${targetId} not found.`);
  } else {
    const tindex = tasks.findIndex((task) => task.Id === params);

    if (tindex !== -1) {
      tasks.splice(tindex, 1);
    } else {
      console.error(`Error: Task ID ${targetId} not found.`);
    }
  }
}
