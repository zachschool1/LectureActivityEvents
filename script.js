let button = document.querySelector("button");

// button.addEventListener("click", () => {
//     alert("clicked!");
// }); click every time

function oneClick() {
    alert("Clicked once");

    button.removeEventListener("click", oneClick);
}
button.addEventListener("click", oneClick);
//explanation to self - create a function that gets called when you first click, first you click button, it calls function that does the alert, and function immediately removes the listener so it does nothing when clicked

let link = document.querySelector("a");

link.addEventListener("click", event => {
    alert("No distractions! I’m coding!");
    event.preventDefault();
})