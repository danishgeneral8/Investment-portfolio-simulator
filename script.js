// Button click event
document.getElementById("simulateBtn").addEventListener("click", function () {
    calculatePortfolio();
});

let growthChart; // chart reference

function calculatePortfolio() {

    // Getting values from inputs
    let initialAmount = parseFloat(document.getElementById("initial").value);
    let monthlySIP = parseFloat(document.getElementById("sip").value);
    let totalYears = parseInt(document.getElementById("years").value);
    let annualReturn = parseFloat(document.getElementById("allocation").value);

    if (isNaN(initialAmount) || isNaN(monthlySIP) || isNaN(totalYears)) {
        alert("Please enter valid numbers in all fields.");
        return;
    }

    let monthlyRate = (annualReturn / 100) / 12;
    let totalMonths = totalYears * 12;

    let sipAmount = 0;
    let lumpAmount = initialAmount;
    let totalInvested = 0;

    let table = document.getElementById("tableBody");
    table.innerHTML = "";

    let labels = [];
    let sipData = [];
    let lumpData = [];

    // Month by month calculation
    for (let month = 1; month <= totalMonths; month++) {

        // SIP growth
        sipAmount = sipAmount + monthlySIP;
        sipAmount = sipAmount + (sipAmount * monthlyRate);

        // Lump sum growth
        lumpAmount = lumpAmount + (lumpAmount * monthlyRate);

        totalInvested += monthlySIP;

        // Every 12 months = 1 year
        if (month % 12 === 0) {

            let currentYear = month / 12;

            labels.push("Year " + currentYear);
            sipData.push(Math.round(sipAmount));
            lumpData.push(Math.round(lumpAmount));

            table.innerHTML += `
                <tr>
                    <td>${currentYear}</td>
                    <td>&#8377; ${totalInvested.toLocaleString()}</td>
                    <td>&#8377; ${Math.round(sipAmount).toLocaleString()}</td>
                </tr>
            `;
        }
    }

    // Display results
    document.getElementById("sipInvested").innerHTML =
        "&#8377; " + totalInvested.toLocaleString();

    document.getElementById("sipValue").innerHTML =
        "&#8377; " + Math.round(sipAmount).toLocaleString();

    document.getElementById("lumpValue").innerHTML =
        "&#8377; " + Math.round(lumpAmount).toLocaleString();

    if (sipAmount > lumpAmount) {
        document.getElementById("winner").innerText = "SIP Strategy Wins";
    } else {
        document.getElementById("winner").innerText = "Lump Sum Strategy Wins";
    }

    // Destroy old chart if exists
    if (growthChart) {
        growthChart.destroy();
    }

    // Create chart
    let ctx = document.getElementById("growthChart").getContext("2d");

    growthChart = new Chart(ctx, {
        type: "line",
        data: {
            labels: labels,
            datasets: [
                {
                    label: "SIP Growth",
                    data: sipData,
                    borderColor: "green",
                    fill: false
                },
                {
                    label: "Lump Sum Growth",
                    data: lumpData,
                    borderColor: "blue",
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: "top"
                }
            }
        }
    });

}
