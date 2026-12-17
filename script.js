const button = document.getElementById("changeBtn");
const message = document.getElementById("message");

button.addEventListener("click", function() {
    message.textContent = "JavaScript ทำงานสำเร็จแล้ว! 🎉";
    message.style.color = "#16a34a";
});
