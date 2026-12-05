
const API = "http://localhost:8080/api/hostel-rooms";

let rooms = [];

async function getRooms() {
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Failed to fetch rooms");
        }

        rooms = await response.json();

        displayRooms();
        updateStats();

    } catch (error) {
        console.error(error);

        document.getElementById("roomTable").innerHTML =
            `<tr><td colspan="9">Unable to connect. Check your Spring Boot server and API.</td></tr>`;
    }
}

function displayRooms() {
    const search = document.getElementById("searchInput").value.toLowerCase();
    const type = document.getElementById("typeFilter").value;
    const status = document.getElementById("statusFilter").value;

    const filtered = rooms.filter(room =>
        (
            String(room.roomNumber).toLowerCase().includes(search) ||
            String(room.blockName).toLowerCase().includes(search)
        ) &&
        (!type || room.roomType === type) &&
        (!status || room.roomStatus === status)
    );

    const table = document.getElementById("roomTable");

    if (filtered.length === 0) {
        table.innerHTML = `<tr><td colspan="9">No rooms found.</td></tr>`;
        return;
    }

    table.innerHTML = filtered.map(room => `
        <tr>
            <td>${room.roomId}</td>
            <td><b>${escapeHTML(room.roomNumber)}</b></td>
            <td>${escapeHTML(room.blockName)}</td>
            <td>${room.floorNumber}</td>
            <td>${escapeHTML(room.roomType)}</td>
            <td>${room.capacity}</td>
            <td>
                <span class="status ${escapeHTML(room.roomStatus)}">
                    ${escapeHTML(room.roomStatus)}
                </span>
            </td>
            <td>₹${Number(room.monthlyRent).toLocaleString("en-IN")}</td>
            <td>
                <button class="edit-btn" onclick="editRoom(${room.roomId})">Edit</button>
                <button class="delete-btn" onclick="deleteRoom(${room.roomId})">Delete</button>
            </td>
        </tr>
    `).join("");
}

function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function updateStats() {
    document.getElementById("totalRooms").textContent = rooms.length;

    document.getElementById("availableRooms").textContent =
        rooms.filter(r => r.roomStatus === "Available").length;

    document.getElementById("occupiedRooms").textContent =
        rooms.filter(r => r.roomStatus === "Occupied").length;

    document.getElementById("maintenanceRooms").textContent =
        rooms.filter(r => r.roomStatus === "Maintenance").length;
}

document.getElementById("roomForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const id = document.getElementById("roomId").value;

    const room = {
        roomNumber: document.getElementById("roomNumber").value.trim(),
        blockName: document.getElementById("blockName").value.trim(),
        floorNumber: Number(document.getElementById("floorNumber").value),
        roomType: document.getElementById("roomType").value,
        capacity: Number(document.getElementById("capacity").value),
        roomStatus: document.getElementById("roomStatus").value,
        monthlyRent: Number(document.getElementById("monthlyRent").value)
    };

    try {
        const response = await fetch(id ? `${API}/${id}` : API, {
            method: id ? "PUT" : "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(room)
        });

        if (!response.ok) {
            throw new Error("Unable to save room. Check your backend.");
        }

        alert(id ? "Room updated successfully!" : "Room added successfully!");

        resetForm();
        await getRooms();

    } catch (error) {
        alert(error.message);
    }
});

function editRoom(id) {
    const room = rooms.find(r => r.roomId === id);

    if (!room) return;

    document.getElementById("roomId").value = room.roomId;
    document.getElementById("roomNumber").value = room.roomNumber;
    document.getElementById("blockName").value = room.blockName;
    document.getElementById("floorNumber").value = room.floorNumber;
    document.getElementById("roomType").value = room.roomType;
    document.getElementById("capacity").value = room.capacity;
    document.getElementById("roomStatus").value = room.roomStatus;
    document.getElementById("monthlyRent").value = room.monthlyRent;

    document.getElementById("formTitle").textContent = "✏️ Update Room";
    document.getElementById("submitBtn").textContent = "Update Room";

    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function deleteRoom(id) {
    if (!confirm("Are you sure you want to delete this room?")) return;

    try {
        const response = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete room");
        }

        alert("Room deleted successfully!");

        await getRooms();

    } catch (error) {
        alert(error.message);
    }
}

function resetForm() {
    document.getElementById("roomForm").reset();
    document.getElementById("roomId").value = "";

    document.getElementById("formTitle").textContent = "➕ Add New Room";
    document.getElementById("submitBtn").textContent = "Add Room";
}

getRooms();
