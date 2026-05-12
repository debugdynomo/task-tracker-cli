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

*/
