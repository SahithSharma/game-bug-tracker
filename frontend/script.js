
// Store all bugs received from the backend
let allBugs = [];


// STEP 1: Load bugs from the backend
async function loadBugs() {

    try {
        const response = await fetch("/api/bugs");

        if (!response.ok) {
            throw new Error("Unable to load bugs");
        }

        allBugs = await response.json();

        // Calculate dashboard statistics
        document.getElementById("totalBugs").textContent = allBugs.length;

        document.getElementById("openBugs").textContent =
            allBugs.filter(bug => bug.status === "Open").length;

        document.getElementById("progressBugs").textContent =
            allBugs.filter(bug => bug.status === "In Progress").length;

        document.getElementById("fixedBugs").textContent =
            allBugs.filter(bug => bug.status === "Fixed").length;

        applyFilters();

    } catch (error) {
        console.error("Error loading bugs:", error);
        alert("Could not load bugs. Please check your server.");
    }
}


// STEP 2: Display bugs in the table
function displayBugs(bugs) {

    const tableBody = document.getElementById("bugTableBody");

    tableBody.innerHTML = "";

    bugs.forEach((bug) => {

        const row = document.createElement("tr");

        // Bug title
        const titleCell = document.createElement("td");
        titleCell.textContent = bug.title;
        row.appendChild(titleCell);


        // Priority badge
        const priorityCell = document.createElement("td");

        const priorityBadge = document.createElement("span");

        priorityBadge.textContent = bug.priority;
        priorityBadge.classList.add(
            "priority-badge",
            `priority-${bug.priority.toLowerCase()}`
        );

        priorityCell.appendChild(priorityBadge);
        row.appendChild(priorityCell);


        // Status dropdown
        const statusCell = document.createElement("td");

        const statusSelect = document.createElement("select");

        statusSelect.classList.add(
            "status-select",
            `status-${bug.status.toLowerCase().replaceAll(" ", "-")}`
        );

        ["Open", "In Progress", "Fixed"].forEach((status) => {

            const option = document.createElement("option");

            option.value = status;
            option.textContent = status;

            if (bug.status === status) {
                option.selected = true;
            }

            statusSelect.appendChild(option);

        });

        statusSelect.addEventListener("change", () => {
            updateBugStatus(bug.id, statusSelect.value);
        });

        statusCell.appendChild(statusSelect);
        row.appendChild(statusCell);


        // Delete button
        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteBug(bug.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);


        // Add completed row to table
        tableBody.appendChild(row);

    });

}


// STEP 3: Submit a new bug
const bugForm = document.getElementById("bugForm");

bugForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const title = document.getElementById("bugTitle").value;

    const priority = document.getElementById("bugPriority").value;

    try {

        const response = await fetch("/api/bugs", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                title: title,
                priority: priority
            })

        });

        const data = await response.json();

        if (!response.ok) {
            alert(data.message || "Failed to submit bug");
            return;
        }

        alert(data.message || "Bug submitted successfully!");

        await loadBugs();

        bugForm.reset();

    } catch (error) {

        console.error("Error submitting bug:", error);
        alert("Something went wrong while submitting the bug.");

    }

});


// STEP 4: Update bug status
async function updateBugStatus(id, status) {

    try {

        const response = await fetch(`/api/bugs/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                status: status
            })

        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.message || "Failed to update status");
            await loadBugs();
            return;
        }

        await loadBugs();

    } catch (error) {

        console.error("Error updating bug:", error);
        alert("Could not update bug status.");

    }

}


// STEP 5: Delete a bug
async function deleteBug(id) {

    const confirmed = confirm("Are you sure you want to delete this bug?");

    if (!confirmed) {
        return;
    }

    try {

        const response = await fetch(`/api/bugs/${id}`, {

            method: "DELETE"

        });

        const result = await response.json();

        if (!response.ok) {
            alert(result.message || "Failed to delete bug");
            return;
        }

        await loadBugs();

    } catch (error) {

        console.error("Error deleting bug:", error);
        alert("Could not delete bug.");

    }

}


// STEP 6: Search bugs by title
const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", applyFilters);


// STEP 7: Filter bugs by priority
const priorityFilter = document.getElementById("priorityFilter");

priorityFilter.addEventListener("change", applyFilters);


// STEP 8: Apply search and priority filters together
function applyFilters() {

    const searchText = searchInput.value.toLowerCase();

    const selectedPriority = priorityFilter.value;

    const filteredBugs = allBugs.filter(bug => {

        const matchesSearch =
            bug.title.toLowerCase().includes(searchText);

        const matchesPriority =
            selectedPriority === "All" ||
            bug.priority === selectedPriority;

        return matchesSearch && matchesPriority;

    });

    displayBugs(filteredBugs);

}


// STEP 9: Load bugs when the page opens
loadBugs();
