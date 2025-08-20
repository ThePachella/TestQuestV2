function loadDB() {
  const data = localStorage.getItem("crmDB");
  if (data) {
    return JSON.parse(data);
  }
  return {
    deals: [
      { id: 15, name: "Хотят люстру", sum: 3000, contacts: [35, 25] },
      { id: 14, name: "Хотят светильник", sum: 2000, contacts: [15, 35] },
      { id: 1, name: "Пока думают", sum: 4000, contacts: [15, 25] },
    ],
    contacts: [
      { id: 15, firstName: "Иван", lastName: "Петров", deals: [1, 14] },
      { id: 25, firstName: "Наталья", lastName: "Сидорова", deals: [1] },
      { id: 35, firstName: "Василий", lastName: "Иванов", deals: [1, 15] }
    ]
  };
}

function saveDB() {
  localStorage.setItem("crmDB", JSON.stringify(db));
}

let db = loadDB();
let currentMenu = "deals"; 
let selectedId = "null";

function render() {
  const tbody = document.getElementById("tableBody");
  const list = currentMenu === "deals" ? db.deals : db.contacts;
  tbody.innerHTML = "";
  const rowCount = Math.max(list.length, 5);

  for (let i = 0; i < rowCount; i++) {
    const tr = document.createElement("tr");


    if (i === 0) {
      tr.innerHTML += `<td class="menu-cell">
        <span class="menu-item ${currentMenu === 'deals' ? 'active-text' : ''}"
              onclick="switchMenu('deals')">Сделки</span>
      </td>`;
    } else if (i === 1) {
      tr.innerHTML += `<td class="menu-cell">
        <span class="menu-item ${currentMenu === 'contacts' ? 'active-text' : ''}"
              onclick="switchMenu('contacts')">Контакты</span>
      </td>`;
    } else {
      tr.innerHTML += `<td class="menu-cell">&nbsp;</td>`;
    }


    const item = list[i];
    if (item) {
      const label = currentMenu === "deals"
        ? item.name
        : `${item.firstName} ${item.lastName}`;
      const isActive = selectedId === item.id ? "active-text" : "";

      tr.innerHTML += `<td class="list-cell">
        <span class="list-item ${isActive}" onclick="selectItem(${item.id})">${label}</span>
      </td>`;
    } else {
      tr.innerHTML += `<td class="list-cell">&nbsp;</td>`;
    }


    if (i === 0) {
      const td = document.createElement("td");
      td.id = "contentCell";
      td.className = "content-cell";
      td.setAttribute("rowspan", rowCount);
      tr.appendChild(td);
    }

    tbody.appendChild(tr);
  }

  renderContent();
  renderContent();
  updateButtons();
}

function renderMenuColumn() {

  document.getElementById('menuR1').innerHTML =
    `<span class="menu-item ${currentMenu === 'deals' ? 'active-text' : ''}"
            onclick="switchMenu('deals')">Сделки</span>`;


  document.getElementById('menuR2').innerHTML =
    `<span class="menu-item ${currentMenu === 'contacts' ? 'active-text' : ''}"
            onclick="switchMenu('contacts')">Контакты</span>`;


  document.getElementById('menuR3').innerHTML = '&nbsp;';

}

function renderListColumn() {
  const rows = ['listR1', 'listR2', 'listR3'];
  const list = currentMenu === 'deals' ? deals : contacts;

  rows.forEach((rowId, i) => {
    const cell = document.getElementById(rowId);
    const item = list[i];
    if (!item) { cell.innerHTML = '&nbsp;'; return; }

    const label = currentMenu === 'deals' ? item.title : item.name;
    const isActive = currentItemId === item.id;

    cell.innerHTML = `
      <span class="list-item ${isActive ? 'active-text' : ''}"
            onclick="selectItem(${item.id})">${label}</span>
    `;
  });
}  

function switchMenu(menu) {
  currentMenu = menu;
  selectedId = null;
  render();
}

function renderListColumn() {
  const rows = ['listR1', 'listR2', 'listR3'];
  const list = currentMenu === 'deals' ? db.deals : db.contacts;

  rows.forEach((rowId, i) => {
    const cell = document.getElementById(rowId);
    const item = list[i];
    if (!item) { cell.innerHTML = '&nbsp;'; return; }

    const label = currentMenu === 'deals'
      ? item.name
      : item.firstName + " " + item.lastName;
    const isActive = selectedId === item.id;

    cell.innerHTML = `
      <span class="list-item ${isActive ? 'active-text' : ''}"
            onclick="selectItem(${item.id})">${label}</span>
    `;
  });
}

function renderContent() {
  const cell = document.getElementById("contentCell");
  cell.innerHTML = "";
  if (!selectedId) return;

  if (currentMenu === "contacts") {
    const c = db.contacts.find(x => x.id === selectedId);

    cell.innerHTML = `
      <table class="content-table">
        <tr><td>id контакта:</td><td>${c.id}</td></tr>
        <tr><td>Имя:</td><td>${c.firstName}</td></tr>
        <tr><td>Фамилия:</td><td>${c.lastName}</td></tr>
        ${c.deals.map(did => {
          const deal = db.deals.find(d => d.id === did);
          return `<tr><td>id сделки: ${deal.id}</td><td>${deal.name}</td></tr>`;
        }).join("")}
      </table>
    `;
  } else {
    const d = db.deals.find(x => x.id === selectedId);

    cell.innerHTML = `
      <table class="content-table">
        <tr><td>id сделки:</td><td>${d.id}</td></tr>
        <tr><td>Наименование:</td><td>${d.name}</td></tr>
        <tr><td>Сумма:</td><td>${d.sum} ₽</td></tr>
        ${d.contacts.map(cid => {
          const c = db.contacts.find(c => c.id === cid);
          return `<tr><td>id контакта: ${c.id}</td><td>${c.firstName} ${c.lastName}</td></tr>`;
        }).join("")}
      </table>
    `;
  }
}

function selectItem(id) {
  selectedId = id;
  render();
  renderContent();
  updateButtons();
}

function openForm(mode, id=null) {
  const modal = document.getElementById("formContainer");
  const form = document.getElementById("editForm");
  const title = document.getElementById("formTitle");

  form.innerHTML = "";
  modal.classList.remove("hidden");

  if (currentMenu === "contacts") {
    if (mode === "edit") {
      const c = db.contacts.find(x => x.id === id);
      title.textContent = "Редактирование контакта";
      form.innerHTML = `
        <input type="hidden" id="itemId" value="${c.id}">
        Имя: <input id="firstName" value="${c.firstName}"><br>
        Фамилия: <input id="lastName" value="${c.lastName}"><br>
        Сделки:<br> ${db.deals.map(d => `
          <label><input type="checkbox" value="${d.id}" ${c.deals.includes(d.id)?"checked":""}> ${d.name}</label>
        `).join("<br>")}
      `;
    } else {
      title.textContent = "Новый контакт";
      form.innerHTML = `
        Имя: <input id="firstName"><br>
        Фамилия: <input id="lastName"><br>
        Сделки:<br> ${db.deals.map(d => `
          <label><input type="checkbox" value="${d.id}"> ${d.name}</label>
        `).join("<br>")}
      `;
    }
  } else {
    if (mode === "edit") {
      const d = db.deals.find(x => x.id === id);
      title.textContent = "Редактирование сделки";
      form.innerHTML = `
        <input type="hidden" id="itemId" value="${d.id}">
        Наименование: <input id="name" value="${d.name}"><br>
        Сумма: <input id="sum" value="${d.sum}"><br>
        Контакты:<br> ${db.contacts.map(c => `
          <label><input type="checkbox" value="${c.id}" ${d.contacts.includes(c.id)?"checked":""}> ${c.firstName} ${c.lastName}</label>
        `).join("<br>")}
      `;
    } else {
      title.textContent = "Новая сделка";
      form.innerHTML = `
        Наименование: <input id="name"><br>
        Сумма: <input id="sum"><br>
        Контакты:<br> ${db.contacts.map(c => `
          <label><input type="checkbox" value="${c.id}"> ${c.firstName} ${c.lastName}</label>
        `).join("<br>")}
      `;
    }
  }
  form.setAttribute("data-mode", mode);
}

function closeForm() {
  document.getElementById("formContainer").classList.add("hidden");
}

function saveForm() {
  const mode = document.getElementById("editForm").getAttribute("data-mode");

  if (currentMenu === "contacts") {
    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const deals = [...document.querySelectorAll("#editForm input[type=checkbox]:checked")].map(x=>+x.value);

    if (!firstName) {
      alert("Поле 'Имя' обязательно для заполнения");
      return;
    }

    let c;
    if (mode === "edit") {
      const id = +document.getElementById("itemId").value;
      c = db.contacts.find(x => x.id === id);
      c.firstName = firstName;
      c.lastName = lastName;
      c.deals = deals;
    } else {
      const newId = Math.max(0, ...db.contacts.map(c=>c.id)) + 1;
      c = { id:newId, firstName, lastName, deals };
      db.contacts.push(c);
    }


    db.deals.forEach(d => {
      if (c.deals.includes(d.id)) {
        if (!d.contacts.includes(c.id)) d.contacts.push(c.id);
      } else {
        d.contacts = d.contacts.filter(cid => cid !== c.id);
      }
    });

  } else {
    const name = document.getElementById("name").value.trim();
    const sum = +document.getElementById("sum").value;
    const contacts = [...document.querySelectorAll("#editForm input[type=checkbox]:checked")].map(x=>+x.value);

    if (!name) {
      alert("Поле 'Наименование' обязательно для заполнения");
      return;
    }

    let d;
    if (mode === "edit") {
      const id = +document.getElementById("itemId").value;
      d = db.deals.find(x => x.id === id);
      d.name = name;
      d.sum = sum;
      d.contacts = contacts;
    } else {
      const newId = Math.max(0, ...db.deals.map(d=>d.id)) + 1;
      d = { id:newId, name, sum, contacts };
      db.deals.push(d);
    }

    db.contacts.forEach(c => {
      if (d.contacts.includes(c.id)) {
        if (!c.deals.includes(d.id)) c.deals.push(d.id);
      } else {
        c.deals = c.deals.filter(did => did !== d.id);
      }
    });
  }

  saveDB(); 
  closeForm();
  render();
}

function deleteItem() {
  if (!selectedId) return;

  if (currentMenu === "contacts") {
    db.contacts = db.contacts.filter(c => c.id !== selectedId);
    db.deals.forEach(d => d.contacts = d.contacts.filter(cid => cid !== selectedId));
  } else {
    db.deals = db.deals.filter(d => d.id !== selectedId);
    db.contacts.forEach(c => c.deals = c.deals.filter(did => did !== selectedId));
  }
  selectedId = null;

  saveDB(); 
  render();
}



function updateButtons() {
  document.getElementById("editBtn").disabled = !selectedId;
  document.getElementById("deleteBtn").disabled = !selectedId;
}

render();
