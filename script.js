function addBox(id) {
  var div = document.getElementById(id);
  var box = document.createElement("div");
  box.className = "box";
  box.innerHTML =
    '<input placeholder="Title" oninput="update()">' +
    '<input placeholder="Details" oninput="update()">' +
    '<button onclick="this.parentElement.remove(); update()">Delete</button>';
  div.appendChild(box);
  update();
}

function copyBoxes(fromId, toId) {
  var boxes = document.querySelectorAll("#" + fromId + " .box");
  var html = "";
  for (var i = 0; i < boxes.length; i++) {
    var t = boxes[i].children[0].value;
    var d = boxes[i].children[1].value;
    html += "<p><b>" + t + "</b> - " + d + "</p>";
  }
  document.getElementById(toId).innerHTML = html;
}

function update() {
  var color = document.getElementById("color").value;
  document.documentElement.style.setProperty("--color", color);

  var tpl = document.getElementById("template").value;
  var font = document.getElementById("font").value;
  document.getElementById("resume").className = "resume " + tpl + " " + font;

  var fields = ["name", "role", "email", "phone", "summary", "skills"];
  for (var i = 0; i < fields.length; i++) {
    var id = fields[i];
    var val = document.getElementById(id).value;
    document.getElementById("r-" + id).innerText = val;
    localStorage.setItem(id, val);
  }

  document.getElementById("r-contact").innerText =
    document.getElementById("email").value + " | " + document.getElementById("phone").value;

  copyBoxes("edu-list", "r-edu");
  copyBoxes("exp-list", "r-exp");
  copyBoxes("proj-list", "r-proj");
}

window.onload = function () {
  var fields = ["name", "role", "email", "phone", "summary", "skills"];
  for (var i = 0; i < fields.length; i++) {
    var id = fields[i];
    var saved = localStorage.getItem(id);
    if (saved) {
      document.getElementById(id).value = saved;
    }
  }
  addBox("edu-list");
  addBox("exp-list");
  addBox("proj-list");
  update();
};