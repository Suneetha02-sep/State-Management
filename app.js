const state = require("./models/stateModel");

const {
    updateUserPreference,
    toggleTodo,
    addTodo

} = require("./controllers/stateController");

const displayState = require("./views/stateView");


// Original State
displayState("Original State:", state);


// Update Theme
const updatedThemeState =
    updateUserPreference(state, "light");

displayState("After Updating Theme:", updatedThemeState);


// Toggle Todo
const toggledTodoState =
    toggleTodo(state, 1);

displayState("After Toggling Todo:", toggledTodoState);


// Add New Todo
const newTodo = {
    id: 3,
    title: "Complete Assignment 4",
    done: false
};

const addedTodoState =
    addTodo(state, newTodo);

displayState("After Adding Todo:", addedTodoState);


// Check Original State
displayState("Original State Remains Unchanged:", state);