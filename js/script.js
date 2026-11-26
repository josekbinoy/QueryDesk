var categories = [
    "Examination and Results",
    "Fees and Payments",
    "Attendance and Timetable",
    "Hostel and Facilities",
    "IT and Portal Access",
    "Other"
];

var departments = [
    "Examination Cell",
    "Accounts Office",
    "Academic Affairs Office",
    "Hostel Office",
    "IT Support Department",
    "Student Help Desk"
];
function showDepartment() {
    var category = document.getElementById("category");
    var departmentText = document.getElementById("department-result");
    var departmentInput = document.getElementById("department-value");

    if (category == null || departmentText == null) {
        return;
    }

    var selectedCategory = category.value;
    var department = "";

    for (var i = 0; i < categories.length; i++) {
        if (selectedCategory == categories[i]) {
            department = departments[i];
        }
    }

    if (department == "") {
        departmentText.innerHTML = "Department: Select a category first.";
    } else {
        departmentText.innerHTML = "Assigned department: " + department;
    }

    if (departmentInput != null) {
        departmentInput.value = department;
    }
}
function checkTicketForm() {
    var title = document.getElementById("title").value;
    var category = document.getElementById("category").value;
    var description = document.getElementById("description").value;
    var message = document.getElementById("form-message");

    if (title == "" || category == "" || description == "") {
        message.innerHTML = "Please complete all required fields.";
        return false;
    }

    if (description.length < 10) {
        message.innerHTML = "Description must contain at least 10 characters.";
        return false;
    }

    message.innerHTML = "Form checked successfully. Continuing...";
    return true;
}
function countDescription() {
    var description = document.getElementById("description");
    var count = document.getElementById("description-count");

    if (description != null && count != null) {
        count.innerHTML = "Characters: " + description.value.length;
    }
}
function filterMyTickets() {
    var selectedStatus = document.getElementById("status").value;
    var ticketRows = ["my-row-1", "my-row-2"];
    var ticketStatuses = ["my-status-1", "my-status-2"];

    for (var i = 0; i < ticketRows.length; i++) {
        var rowStatus = document.getElementById(ticketStatuses[i]).innerHTML;

        if (selectedStatus == "All statuses" || rowStatus == selectedStatus) {
            document.getElementById(ticketRows[i]).style.display = "";
        } else {
            document.getElementById(ticketRows[i]).style.display = "none";
        }
    }
}
function filterAdminTickets() {
    var selectedStatus = document.getElementById("admin-status").value;
    var selectedDepartment = document.getElementById("admin-department").value;
    var searchText = document.getElementById("admin-search").value;

    var ticketRows = ["admin-row-1", "admin-row-2", "admin-row-3", "admin-row-4"];
    var ticketIds = ["admin-id-1", "admin-id-2", "admin-id-3", "admin-id-4"];
    var ticketTitles = ["admin-title-1", "admin-title-2", "admin-title-3", "admin-title-4"];
    var ticketStudents = ["admin-student-1", "admin-student-2", "admin-student-3", "admin-student-4"];
    var ticketDepartments = ["admin-dept-1", "admin-dept-2", "admin-dept-3", "admin-dept-4"];
    var ticketStatuses = ["admin-status-1", "admin-status-2", "admin-status-3", "admin-status-4"];

    for (var i = 0; i < ticketRows.length; i++) {
        var ticketId = document.getElementById(ticketIds[i]).innerHTML;
        var title = document.getElementById(ticketTitles[i]).innerHTML;
        var student = document.getElementById(ticketStudents[i]).innerHTML;
        var department = document.getElementById(ticketDepartments[i]).innerHTML;
        var status = document.getElementById(ticketStatuses[i]).innerHTML;

        var statusMatch = selectedStatus == "All statuses" || status == selectedStatus;
        var departmentMatch = selectedDepartment == "All departments" || department == selectedDepartment;
        var searchMatch = searchText == "" || searchText == ticketId || searchText == title || searchText == student;

        if (statusMatch && departmentMatch && searchMatch) {
            document.getElementById(ticketRows[i]).style.display = "";
        } else {
            document.getElementById(ticketRows[i]).style.display = "none";
        }
    }
}
function updateDashboardNumbers() {
    if (document.getElementById("total-count") == null) {
        return;
    }

    var ticketStatuses = ["admin-status-1", "admin-status-2", "admin-status-3", "admin-status-4"];
    var total = ticketStatuses.length;
    var open = 0;
    var inProgress = 0;
    var escalated = 0;
    var resolved = 0;

    for (var i = 0; i < ticketStatuses.length; i++) {
        var status = document.getElementById(ticketStatuses[i]).innerHTML;

        if (status == "Open") {
            open++;
        } else if (status == "In Progress") {
            inProgress++;
        } else if (status == "Escalated") {
            escalated++;
        } else if (status == "Resolved") {
            resolved++;
        }
    }

    if (document.getElementById("total-count") != null) {
        document.getElementById("total-count").innerHTML = total;
        document.getElementById("open-count").innerHTML = open;
        document.getElementById("progress-count").innerHTML = inProgress;
        document.getElementById("escalated-count").innerHTML = escalated;
        document.getElementById("resolved-count").innerHTML = resolved;
    }
}
showDepartment();
countDescription();
updateDashboardNumbers();
