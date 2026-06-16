$(function () {
    // getDay() returns 0 for Sunday, 1 for Monday, ... 6 for Saturday.
    const isSunday = new Date().getDay() === 0;

    if (isSunday) {
        $("#message").text("It is Sunday!").css("color", "green");
    } else {
        $("#message").text("It is not Sunday.").css("color", "blue");
    }
});
