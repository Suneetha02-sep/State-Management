const state = {
    user: {
        id: 1,
        name: "John",
        preferences: {
            theme: "dark"
        }
    },

    todos: [
        {
            id: 1,
            title: "Learn ES6",
            done: false
        },

        {
            id: 2,
            title: "Practice MVC",
            done: false
        }
    ]
};

module.exports = state;