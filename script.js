function changeText() {
    const para = document.getElementById("myParagraph");
    para.textContent = "Now I'm learning new songs and improving my guitar skills!";
}

function addListItem() {
    const list = document.getElementById("myList");
    const newItem = document.createElement("li");
    newItem.textContent = "Bass guitar";
    list.appendChild(newItem);
}

function removeElement() {
    const para = document.getElementById("myParagraph");
    if (para) {
        para.remove();
    }
}
