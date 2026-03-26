const form = document.getElementById("ticketForm"); 
const title = document.getElementById("title");
const description = document.getElementById("desc");
const list = document.getElementById("ticketList");
const error = document.getElementById("error");
const priority = document.getElementById("priority");

// 🔹 Active Tab Highlight
document.querySelectorAll('.navbar a').forEach(link => {
    link.addEventListener('click', function() {
        document.querySelectorAll('.navbar a').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// 🔹 Success message setup
let successMsg = document.createElement("p");
successMsg.style.color = "green";
successMsg.style.display = "none";
successMsg.textContent = "Ticket created successfully!";
form.parentElement.insertBefore(successMsg, form);

// 🔹 Clear button setup
let clearBtn = document.createElement("button");
clearBtn.textContent = "Clear";
clearBtn.type = "button";
clearBtn.classList.add("btn");
form.appendChild(clearBtn);

// 🔹 Default old tickets
const oldTickets = [
    { title: "Login issue", priority: "Medium" },
    { title: "Page not loading", priority: "High" },
    { title: "Password reset", priority: "Low" },
    { title: "Bug in system", priority: "High" },
    { title: "Slow performance", priority: "Medium" }
];

// 🔹 Load tickets from localStorage or initialize old tickets
function loadTickets() {
    list.innerHTML = "";
    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];

    // Agar localStorage empty ho, old tickets add karo
    if (tickets.length === 0) {
        tickets = [...oldTickets];
        localStorage.setItem("tickets", JSON.stringify(tickets));
    }

    tickets.forEach((ticket, index) => {
        createTicketElement(ticket, index);
    });
}

// 🔹 Create ticket UI with delete + numbering + priority color
function createTicketElement(ticket, index) {
    let li = document.createElement("li");

    let color = "green";
    if (ticket.priority === "Medium") color = "orange";
    if (ticket.priority === "High") color = "red";

    li.innerHTML = `Ticket #${index + 1}: ${ticket.title} (<span style="color:${color}; font-weight:bold;">${ticket.priority}</span>)`;

    let btn = document.createElement("button");
    btn.textContent = "Delete";
    btn.classList.add("deleteBtn");

    btn.addEventListener('click', () => {
        if (confirm("Are you sure you want to delete this ticket?")) {
            let tickets = JSON.parse(localStorage.getItem("tickets")) || [];
            tickets.splice(index, 1);
            localStorage.setItem("tickets", JSON.stringify(tickets));
            loadTickets(); // re-index
        }
    });

    li.appendChild(btn);
    list.appendChild(li);
}

// 🔹 Add ticket
form.addEventListener("submit", function(e) {
    e.preventDefault();

    if (title.value === "" || description.value === "") {
        error.textContent = "Please fill all fields!";
        return;
    }

    error.textContent = "";

    let ticket = {
        title: title.value,
        description: description.value,
        priority: priority.value
    };

    let tickets = JSON.parse(localStorage.getItem("tickets")) || [];
    tickets.push(ticket);
    localStorage.setItem("tickets", JSON.stringify(tickets));

    loadTickets();

    // Show success message
    successMsg.style.display = "block";
    setTimeout(() => {
        successMsg.style.display = "none";
    }, 3000);

    form.reset();
});

// 🔹 Clear button click
clearBtn.addEventListener("click", () => {
    form.reset();
    error.textContent = "";
});

// 🔹 Initial load
loadTickets();