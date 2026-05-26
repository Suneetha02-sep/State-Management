// Update User Preference (Immutable)
const updateUserPreference = (state, theme) => {

    return {
        ...state,

        user: {
            ...state.user,

            preferences: {
                ...state.user.preferences,
                theme: theme
            }
        }
    };
};


// Toggle Todo Status (Immutable)
const toggleTodo = (state, todoId) => {

    return {
        ...state,

        todos: state.todos.map(todo =>

            todo.id === todoId
                ? { ...todo, done: !todo.done }
                : todo
        )
    };
};


// Add New Todo (Immutable)
const addTodo = (state, todo) => {

    return {
        ...state,

        todos: [...state.todos, todo]
    };
};

module.exports = {
    updateUserPreference,
    toggleTodo,
    addTodo
};