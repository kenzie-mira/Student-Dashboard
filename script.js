const students = [
    {
        id: 1,
        name: "Miracle Ekene",
        age: 22,
        score: 92,
        grade: "A",
        initials: "M",
        avatarClass: "avatar-purple"
    },


    {
        id: 2,
        name: "Sophia Chioma",
        age: 19,
        score: 65,
        grade: "B",
        initials: "S",
        avatarClass: "avatar-blue"
    },

    {
        id: 3,
        name: "James Emeka",
        age: 20,
        score: 55,
        grade: "C",
        initials: "J",
        avatarClass: "avatar-orange"
    },

    {
        id: 4,
        name: "David Ebuka",
        age: 21,
        score: 47,
        grade: "D",
        initials: "D",
        avatarClass: "avatar-pink"
    },

    {
        id: 5,
        name: "Zoe Ebube",
        age: 20,
        score: 39,
        grade: "F",
        initials: "Z",
        avatarClass: "avatar-green"
    },

     {
        id: 6,
        name: "Ekene Okpala",
        age: 21,
        score: 99,
        grade: "A",
        initials: "E",
        avatarClass: "avatar-pink"
    },

     {
        id: 7,
        name: "Emmanuel Chibuike",
        age: 18,
        score: 22,
        grade: "F",
        initials: "E",
        avatarClass: "avatar-purple"
    },
]


const tableData = document.getElementById("student-table-body");

students.forEach((student, index) => {
    const row = document.createElement("tr")

    const lowerGrade = student.grade.toLowerCase();

    row.innerHTML = `
                            <td id="numbers">${index + 1}</td>
                        <td id="student-name-cell">
                            <div class="student-avatar ${student.avatarClass}">${student.initials}</div>${student.name}
                        </td>
                        <td id="age">${student.age}</td>
                        <td id="progress-text">${student.score}%</td>
                        <td class="grade-${lowerGrade}" id="grade-badge">${student.grade}</td>
                        <td>
                            <div class="progress-container">
                                <div class="progress-track">
                                    <div class="progress-fill  fill-${lowerGrade}" style="width: ${student.score}%"></div>
                                </div>
                            </div>
                        </td>
                        <td id="action-cell"><i class="fa-solid fa-ellipsis-vertical"></i></td>
    `;
    tableData.appendChild(row);
})


const totalStudents = document.getElementById("total-students-count")
const averageScore = document.getElementById("average-score-value")
const highestScore = document.getElementById("highest-score-value")
const lowestScore = document.getElementById("lowest-score-value")

totalStudents.innerHTML = students.length

const totalSum = students.reduce((total, student) => {
    return total + student.score;
}, 0);

const calculatedAverage = totalSum / students.length;
averageScore.innerHTML = `${calculatedAverage.toFixed(1)}%`;

const allScores = students.map(student => student.score);
const maxScore = Math.max(...allScores);
highestScore.innerHTML = `${maxScore}%`;

const minScore = Math.min(...allScores);
lowestScore.innerHTML = `${minScore}%`;

function renderTable(data) {
    const tableBody = document.getElementById("student-table-body");

    tableBody.innerHTML = "";
    if (data.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="7" style="text-align: center; padding: 24px; color: #667085;">No students found matching that criteria.</td></tr>`;
        return;
    }
    data.forEach((student, index) => {
        const row = document.createElement("tr");
        const lowerGrade = student.grade.toLowerCase();

        row.innerHTML = `
            <td>${index + 1}</td>
            <td id="student-name-cell">
                    <div class="student-avatar ${student.avatarClass}">${student.initials}</div>
                    ${student.name}
            </td>
            <td>${student.age}</td>
            <td>${student.score}%</td>
            <td>
                <span class="grade-badge grade-${lowerGrade}">${student.grade}</span>
            </td>
            <td>
                <div class="progress-container">
                    <div class="progress-track">
                        <div class="progress-fill fill-${lowerGrade}" style="width: ${student.score}%"></div>
                    </div>
                </div>
            </td>
            <td class="action-cell">
                <i class="fa-solid fa-ellipsis-vertical"></i>
            </td>
        `;

        tableBody.appendChild(row);
    });
}
renderTable(students);

function updateKPIBoxes() {
    totalStudents.innerHTML = students.length;

    const totalSum = students.reduce((total, student) => total + student.score, 0);
    averageScore.innerHTML = `${(totalSum / students.length).toFixed(1)}%`;

    const allScores = students.map(s => s.score);
    highestScore.innerHTML = `${Math.max(...allScores)}%`;
    lowestScore.innerHTML = `${Math.min(...allScores)}%`;
}

updateKPIBoxes();

const searchInput = document.getElementById("search-students");
searchInput.addEventListener("input", (event) => {
    const searchWord = event.target.value.toLowerCase().trim();
    const filteredStudents = students.filter((student) => {
        return student.name.toLowerCase().includes(searchWord);
    });
    renderTable(filteredStudents);
});


const modal = document.getElementById("student-modal");
const openBtn = document.getElementById("open-modal-btn");
const closeBtn = document.querySelector(".close-btn");

openBtn.onclick = () => modal.style.display = "block";
closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (event) => {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

const studentForm = document.getElementById("add-student-form");

studentForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const nameInput = document.getElementById("new-student-name").value.trim();
    const ageInput = parseInt(document.getElementById("new-student-age").value);
    const scoreInput = parseInt(document.getElementById("new-student-score").value);

    if (!nameInput || isNaN(ageInput) || isNaN(scoreInput)) {
        alert("Please fill out all fields correctly.");
        return;
    }

    let calculatedGrade = "F";
    if (scoreInput >= 70) calculatedGrade = "A";
    else if (scoreInput >= 60) calculatedGrade = "B";
    else if (scoreInput >= 50) calculatedGrade = "C";
    else if (scoreInput >= 40) calculatedGrade = "D";

    const nameParts = nameInput.split(" ");
    const generatedInitials = nameParts.length < 1
        ? (nameParts[0][0] + nameParts[1][0]).toUpperCase()
        : nameParts[0][0].toUpperCase();

    const colors = ["avatar-purple", "avatar-blue", "avatar-orange", "avatar-pink", "avatar-green"];
    const randomColorClass = colors[Math.floor(Math.random() * colors.length)];

    const newStudent = {
        id: students.length + 1,
        name: nameInput,
        age: ageInput,
        score: scoreInput,
        grade: calculatedGrade,
        initials: generatedInitials,
        avatarClass: randomColorClass
    };

    students.push(newStudent);

    renderTable(students);
    updateKPIBoxes();
    updateDonutChart();
    updatePerformanceOverview();
    updateTopPerformerSpotlight();
    studentForm.reset();
});

const filterSelect = document.getElementById("grade-selection");

filterSelect.addEventListener("change", (e) => {
    const selectedGrade = e.target.value;
    if (selectedGrade === "All") {
        renderTable(students);
    } else {
        const filtered = students.filter(s => s.grade === selectedGrade);
        renderTable(filtered);
    }
});

const sortSelect = document.getElementById("option-selection");

sortSelect.addEventListener("change", (e) => {
    const sortType = e.target.value;
    let sortedList = [...students];

    if (sortType === "highest") {
        sortedList.sort((a, b) => b.score - a.score);
    } else if (sortType === "lowest") {
        sortedList.sort((a, b) => a.score - b.score);
    }

    renderTable(sortedList);
});

function updateDonutChart() {
    const totalStudents = students.length;
    document.getElementById("donut-total-text").innerText = totalStudents;
    const counts = { A: 0, B: 0, C: 0, D: 0, F: 0 };
    students.forEach(student => {
        if (counts[student.grade] !== undefined) {
            counts[student.grade]++;
        }
    });

    document.getElementById("count-A").innerText = counts.A;
    document.getElementById("count-B").innerText = counts.B;
    document.getElementById("count-C").innerText = counts.C;
    document.getElementById("count-D").innerText = counts.D;
    document.getElementById("count-F").innerText = counts.F;

    if (totalStudents === 0) return;
    const colors = {
        A: "#6ec59b",
        B: "#74acfa",
        C: "#fabf4f",
        D: "#f37c40",
        F: "#ee5584"
    };
    let currentAngle = 0;
    let gradientSlices = [];

    for (let grade in counts) {
        const count = counts[grade];
        if (count > 0) {
            const sliceAngle = (count / totalStudents) * 360;
            const nextAngle = currentAngle + sliceAngle;
            gradientSlices.push(`${colors[grade]} ${currentAngle}deg ${nextAngle}deg`);
            currentAngle = nextAngle;
        }
    }
    const chartRing = document.getElementById("gradeDonutChart");
    chartRing.style.background = `conic-gradient(${gradientSlices.join(", ")})`;
}
updateDonutChart();

function updatePerformanceOverview() {
    const tiers = {
        exemplary: 0,
        proficient: 0,
        developing: 0,
        critical: 0
    };

    students.forEach(student => {
        if (student.score >= 85) tiers.exemplary++;
        else if (student.score >= 70) tiers.proficient++;
        else if (student.score >= 50) tiers.developing++;
        else tiers.critical++;
    });

    document.getElementById("text-exemplary").innerText = `${tiers.exemplary} student${tiers.exemplary !== 1 ? 's' : ''}`;
    document.getElementById("text-proficient").innerText = `${tiers.proficient} student${tiers.proficient !== 1 ? 's' : ''}`;
    document.getElementById("text-developing").innerText = `${tiers.developing} student${tiers.developing !== 1 ? 's' : ''}`;
    document.getElementById("text-critical").innerText = `${tiers.critical} student${tiers.critical !== 1 ? 's' : ''}`;

    const maxBucketValue = Math.max(tiers.exemplary, tiers.proficient, tiers.developing, tiers.critical);
    if (maxBucketValue === 0) {
        document.querySelectorAll(".overview-fill").forEach(bar => bar.style.width = "0%");
        return;
    }

    document.getElementById("bar-exemplary").style.width = `${(tiers.exemplary / maxBucketValue) * 100}%`;
    document.getElementById("bar-proficient").style.width = `${(tiers.proficient / maxBucketValue) * 100}%`;
    document.getElementById("bar-developing").style.width = `${(tiers.developing / maxBucketValue) * 100}%`;
    document.getElementById("bar-critical").style.width = `${(tiers.critical / maxBucketValue) * 100}%`;
}
updatePerformanceOverview();

function updateTopPerformerSpotlight() {
    const topNameEl = document.getElementById("top-student-name");
    const topScoreEl = document.getElementById("top-student-score");
    const topBadgeEl = document.querySelector(".spotlight-content .badge");
    if (students.length === 0) {
        topNameEl.innerText = "No Data";
        topScoreEl.innerText = "0%";
        topBadgeEl.style.display = "none";
        return;
    }

    const topStudent = students.reduce((highest, current) => {
        return (current.score > highest.score) ? current : highest;
    }, students[0]);
    topNameEl.innerText = topStudent.name;
    topScoreEl.innerText = `${topStudent.score}%`;
    topBadgeEl.innerText = `Grade ${topStudent.grade}`;
    topBadgeEl.style.display = "inline-block";
}
updateTopPerformerSpotlight();