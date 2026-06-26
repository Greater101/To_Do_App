// 1. Select the elements from your HTML
const inputField = document.querySelector('input'); // Selects your input field
const addButton = document.querySelector('button'); // Selects your Add button
const todoList = document.querySelector('ul');      // Selects your list

// 2. Add an event listener to the button
addButton.addEventListener('click', function() {
    const taskText = inputField.value; // Get the text from the input field

    // Check if the input is not empty
    if (taskText !== "") {
        // Create a new <li> element
        const newItem = document.createElement('li');
        newItem.textContent = taskText; // Set the text of the <li>

        // Add the new <li> to the <ul>
        todoList.appendChild(newItem);

        // Clear the input field for the next task
        inputField.value = "";
    } else {
        alert("Please enter a task!");
    }
});