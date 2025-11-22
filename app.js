// Storing data in localStorage (acts as database)
let animals = JSON.parse(localStorage.getItem("animals")) || [];
let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

function saveData() {
    localStorage.setItem("animals", JSON.stringify(animals));
    localStorage.setItem("tickets", JSON.stringify(tickets));
}

// Add Animal
function addAnimal() {
    const name = document.getElementById("animalName").value;
    const species = document.getElementById("species").value;
    const feeding = document.getElementById("feedingTime").value;

    if (!name || !species || !feeding) {
        alert("Please fill all fields!");
        return;
    }

    animals.push({ name, species, feeding });
    saveData();
    displayAnimals();
}

// Display Animals
function displayAnimals() {
    const table = document.getElementById("animalTable");
    table.innerHTML = `
    <tr>
        <th>Name</th>
        <th>Species</th>
        <th>Feeding Time</th>
    </tr>`;

    animals.forEach(a => {
        table.innerHTML += `
        <tr>
            <td>${a.name}</td>
            <td>${a.species}</td>
            <td>${a.feeding}</td>
        </tr>`;
    });
}

// Ticket Booking
function bookTicket() {
    const visitor = document.getElementById("visitorName").value;
    const count = document.getElementById("ticketCount").value;

    if (!visitor || !count) {
        alert("Fill all fields!");
        return;
    }

    tickets.push({ visitor, count });
    saveData();
    displayTickets();
}

// Display Tickets
function displayTickets() {
    const table = document.getElementById("ticketTable");
    table.innerHTML = `
    <tr>
        <th>Visitor</th>
        <th>No. of Tickets</th>
    </tr>`;

    tickets.forEach(t => {
        table.innerHTML += `
        <tr>
            <td>${t.visitor}</td>
            <td>${t.count}</td>
        </tr>`;
    });
}

displayAnimals();
displayTickets();
