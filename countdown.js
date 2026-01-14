var count_date = new Date("Mar 4, 2026").getTime();

function update_timer(){
    var countdown_display = document.getElementById("countdown_display")
    var today = new Date().getTime();
    var days_left = Math.ceil((count_date-today)/86400000);
    countdown_display.textContent = days_left;
}

setInterval(update_timer(), 10000);