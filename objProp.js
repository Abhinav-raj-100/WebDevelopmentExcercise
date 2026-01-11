const SampleObject = {
  name: "XYZ PQ",
  age: 34,
  phone: 65765434,
  gender: "Male",
  Address: "Somewhere in Earth",
  profession: "Web Developer",
};

const objectHead = document.querySelector("#objBody thead");
const objectBody = document.querySelector("#objBody tbody");
const headerTr = document.createElement("tr");
const bodyTr = document.createElement("tr");

function prop() {
  for (const key in SampleObject) {
    // header
    const th = document.createElement("th");
    th.scope = "col";
    th.textContent = key;
    headerTr.appendChild(th);

    //body
    const td = document.createElement("td");
    td.textContent = SampleObject[key];
    bodyTr.appendChild(td);
  }

  objectHead.appendChild(headerTr);
  objectBody.appendChild(bodyTr);
}

prop();
