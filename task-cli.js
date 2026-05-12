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

add <task name> ✅
update <task id> ✅
delete <task id> ✅

mark-in-progress <task id> ✅
mark-done <task id> ✅

list -> list all the task with id,name,status. ✅
list-done -> list all tasks that are done. ✅
list-not-done -> list all tasks which are not done. ✅
list-in-progress -> list all the tasks which are in progress. ✅

! {
!     Id 
!     Task 
!     Status
! }

*/
import fs from "fs";

const welcomeMsg = "Welcome to task manager";
const operation = process.argv[2] ?? "";
const param = process.argv[3] ?? "";
const PATH_JSON = "./Tasks.json";

if (!fs.existsSync(PATH_JSON)) {
  // automatically creates a file if doesn't exist
  fs.writeFileSync(PATH_JSON, "[]"); // fills empty array
}

const intialRun = () => {
  const tasks = readTasks();
  if (tasks.length === "") {
    fs.writeFileSync(PATH_JSON, "[]");
  }
};
intialRun(); // this make sure the file contains [] before any operation.

function readTasks() {
  try {
    const tasks = fs.readFileSync(PATH_JSON, "utf-8");
    return JSON.parse(tasks);
  } catch (err) {
    console.log(err.message);
    return [];
  }
}

function writeTasks(tasks) {
  try {
    fs.writeFileSync(PATH_JSON, JSON.stringify(tasks, null, 2));
  } catch (err) {
    console.log(err.message);
  }
}

function printList(flag) {
  const tasks = readTasks();

  if (tasks.length === 0) {
    console.error("No Tasks!");
    return "error";
  } else {
    if (flag === "all") {
      console.log("\n----- Current Tasks ------\n");

      tasks.forEach((task) => {
        console.log(
          `[ID : ${task.Id}] - ${task.Task} - Status : ${task.Status}`,
        );
      });
    } else if (flag === "done") {
      console.log("\n----- Completed Tasks ------\n");

      tasks.forEach((task) => {
        if (task.Status === "done") {
          console.log(
            `[ID : ${task.Id}] - ${task.Task} - Status : ${task.Status}`,
          );
        }
      });
    } else if (flag === "not-done") {
      console.log("\n----- Tasks not-done ------\n");

      tasks.forEach((task) => {
        if (task.Status === "not-done") {
          console.log(
            `[ID : ${task.Id}] - ${task.Task} - Status : ${task.Status}`,
          );
        }
      });
    } else if (flag === "progress") {
      console.log("\n----- Tasks in-progress ------\n");

      tasks.forEach((task) => {
        if (task.Status === "progress") {
          console.log(
            `[ID : ${task.Id}] - ${task.Task} - Status : ${task.Status}`,
          );
        }
      });
    }
  }
}

function updateStatus(status) {
  const tasks = readTasks();

  if (tasks.length === 0) {
    console.error(`Error: Task ID ${param} not found.`);
  } else {
    const tindex = tasks.findIndex((task) => task.Id === param);

    if (tindex !== -1) {
      tasks[tindex].Status = status;
    } else {
      console.error(`Error: Task ID ${param} not found.`);
    }
  }

  writeTasks(tasks);
}

if (operation === "") {
  //  case - 1. show list of tasks.
  printList("all");
} else if (operation === "add") {
  const tasks = readTasks();
  const task = {};

  const Name = process.argv[4];
  const status = process.argv[5];

  task.Id = param;
  task.Task = Name;
  task.Status = status ?? "not-done";

  tasks.push(task);

  writeTasks(tasks);
} else if (operation === "update") {
  const name = process.argv[4]; // task name
  const tasks = readTasks();

  if (tasks.length === 0) {
    console.error(`Error: Task ID ${param} not found.`);
  } else {
    const tindex = tasks.findIndex((task) => task.Id === param);

    if (tindex !== -1) {
      tasks[tindex].Task = name;
    } else {
      console.error(`Error: Task ID ${param} not found.`);
    }
  }

  writeTasks(tasks);
} else if (operation === "delete") {
  const tasks = readTasks();

  if (tasks.length === 0) {
    console.error(`Error: Task ID ${param} not found.`);
  } else {
    const tindex = tasks.findIndex((task) => task.Id === param);

    if (tindex !== -1) {
      tasks.splice(tindex, 1);
    } else {
      console.error(`Error: Task ID ${param} not found.`);
    }
  }

  writeTasks(tasks);
} else if (operation === "mark-in-progress") {
  updateStatus("progress");
} else if (operation === "mark-done") {
  updateStatus("done");
} else if (operation === "list") {
  printList("all");
} else if (operation === "list-done") {
  printList("done");
} else if (operation === "list-not-done") {
  printList("not-done");
} else if (operation === "list-in-progress") {
  printList("progress");
}
