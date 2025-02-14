const $ = document;

const ulListItems = $.getElementById("listItems");
const inputNewItem = $.getElementById("inputNewItem");
const btnAddNewItem = $.getElementById("btnAddNewItem");
const dropBox = $.getElementById("dropBox");

function createItems() {
  let ulChilds = ulListItems.childNodes.length + 1;

  const newLi = $.createElement("li");
  if (inputNewItem.value !== "") {
    newLi.innerHTML = inputNewItem.value;
    newLi.setAttribute("id", `item${ulChilds}`);
    newLi.setAttribute("draggable", "true");
    newLi.setAttribute("ondragstart", "dragStartHandler(event)");

    ulListItems.append(newLi);
  }

  inputNewItem.value = "";
}

// for dragging
function dragStartHandler(e) {
  //   console.log(e);
  e.dataTransfer.setData("liElem", e.target.id);
}

// get the item id for drop
function dropHandler(e) {
  //   console.log("drop : ", e);
  let targetID = e.dataTransfer.getData("liElem");
  let elementID = $.getElementById(targetID);

  e.target.append(elementID);
  //   console.log("elementID : ", elementID);

  dropBox.style.border = "1px solid #716897";
}
function dragEnterHandler() {
  dropBox.style.border = "3px dotted #716897";
}
function dragLeaveHandler() {
  dropBox.style.border = "1px solid #716897";
}
function dragOverHandler(e) {
  e.preventDefault();
}

btnAddNewItem.addEventListener("click", createItems);
