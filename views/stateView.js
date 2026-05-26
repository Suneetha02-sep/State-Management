const displayState = (message, data) => {

    console.log("\n" + message);
    console.log(JSON.stringify(data, null, 2));
};

module.exports = displayState;