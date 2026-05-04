function savetoDb(data, success, failure) {
    let internetspeed = Math.floor(Math.random() * 100 + 1);

    if (internetspeed > 50) {
        success();
    } else {
        failure();
    }
}

savetoDb("Devansh", function () {
    console.log("Success: Data saved to database");

    savetoDb("Devansh Dev", function () {
        console.log("Success: Data2 saved to database");
        savetoDb("Devansh Dev sahu", function () {
            console.log("Success: Data3 saved to database");
        }, function () {
            console.log("Failure: Failed to save data3 to database");
        });
    }, function () {
        console.log("Failure: Failed to save data2 to database");
    });
}, function () {
    console.log("Failure: Failed to save data to database");
});