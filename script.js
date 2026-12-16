// Manufacturing Management System

// Dashboard Data
const manufacturingData = {
    totalProduction: 1250,
    inventory: 850,
    employees: 45,
    quality: 98
};

// Display Dashboard Information
function displayDashboard() {
    console.log("Manufacturing Dashboard");

    console.log("Total Production:",
        manufacturingData.totalProduction);

    console.log("Available Inventory:",
        manufacturingData.inventory);

    console.log("Total Employees:",
        manufacturingData.employees);

    console.log("Quality Rate:",
        manufacturingData.quality + "%");
}

// Production Management
function manageProduction(quantity) {
    if (quantity > 0) {
        manufacturingData.totalProduction += quantity;

        alert("Production updated successfully!");

        displayDashboard();
    } else {
        alert("Please enter a valid production quantity.");
    }
}

// Inventory Management
function updateInventory(quantity) {
    if (quantity >= 0) {
        manufacturingData.inventory = quantity;

        alert("Inventory updated successfully!");

        displayDashboard();
    } else {
        alert("Invalid inventory quantity.");
    }
}

// Quality Management
function updateQuality(rate) {
    if (rate >= 0 && rate <= 100) {
        manufacturingData.quality = rate;

        alert("Quality rate updated successfully!");

        displayDashboard();
    } else {
        alert("Enter a quality rate between 0 and 100.");
    }
}

// Initialize Dashboard
displayDashboard();
