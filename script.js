const jobs = [
    { 
        id: 1, 
        company: "React Native Developer" , 
        position: "Mobile First Corp", 
        location: "Remote" , 
        type: "Full-time", 
        salary: "$130,000 - $175,000" , 
        description: "Build cross-platform mobile applications using React Native. Work on products used by millions of users worldwide.", 
        status: null 
    },
    { 
        id: 2, 
        company: "Web Designer & Developer" , 
        position: "WebFlow Agency", 
        location: "Los Angeles, CA", 
        type: "Part-time", 
        salary: "$80,000 - $120,000" , 
        description: "Create stunning web experiences for high-profile clients. Must have portfolio and experience with modern web design trends.", 
        status: null 
    },
    { 
        id: 3, 
        company: "Data Visualization Specialist" , 
        position: "DataViz Solutions", 
        location: "Boston, MA", 
        type: "Full-time", 
        salary: "$125,000 - $165,000", 
        description: "Transform complex data into compelling visualizations. Required skills: D3.js, React, and strong analytical thinking.", 
        status: null 
    },
    { 
        id: 4, 
        company: "Backend Developer" , 
        position: "CloudFirst Inc", 
        location: "Seattle, WA", 
        type: "Full-time" , 
        salary: "$140,000 - $190,000", 
        description: "Design and maintain scalable backend systems using Python and AWS. Work with modern DevOps practices and cloud infrastructure.", 
        status: null 
    },
    { 
        id: 5, 
        company: "UI/UX Engineer" , 
        position: "Innovation Labs", 
        location: "Austin, TX", 
        type: "Full-time", 
        salary: "$110,000 - $150,000" , 
        description: "Create beautiful and functional user interfaces for our suite of products. Strong design skills and frontend development expertise required.", 
        status: null 
    },
    { 
        id: 6, 
        company: "JavaScript Developer", 
        position: "MegaCorp Solutions", 
        location: "New York, NY", 
        type: "Full-time", 
        salary: "$130,000 - $170,000" , 
        description: "Build enterprise applications with JavaScript and modern frameworks. We offer competitive compensation, health insurance, and professional development opportunities.", 
        status: null 
    },
    { 
        id: 7, 
        company: "Full Stack Engineer", 
        position: "StartupXYZ", 
        location: "Remote", 
        type: "Full-time", 
        salary: "$120,000 - $160,000", 
        description: "Join our fast-growing startup and work on our core platform. Experience with Node.js and React required. Great benefits and equity package included.", 
        status: null 
    },
    { 
        id: 8, 
        company: "Senior Frontend Developer", 
        position: "TechCorp Industries",
        location: "San Francisco, CA", 
        type: "Full-time", 
        salary: "$130,000 - $175,000", 
        description: "We are looking for an experienced Frontend Developer to build scalable web applications using React and TypeScript. You will work with a talented team on cutting-edge projects.", 
        status: null 
    }
];

let currentTab = "all";

function renderJobs() {
    const container = document.getElementById("jobContainer");
    container.innerHTML = "";

    const filtered = currentTab === "all"
        ? jobs
        : jobs.filter(job => job.status === currentTab);

    document.getElementById("tabCount").innerText = `${filtered.length} Jobs`;

    if (filtered.length === 0) {
        document.getElementById("emptyMessage").classList.remove("hidden");
    } else {
        document.getElementById("emptyMessage").classList.add("hidden");
    }

    filtered.forEach(job => {
        const card = document.createElement("div");
        card.className = "bg-white p-4 rounded-xl shadow-md";

        card.innerHTML = `
<div class="flex justify-between items-start gap-4">

    <!-- Left Content -->
    <div class="flex-1">
        <h3 class="text-lg font-bold">${job.position}</h3>
        <p class="text-gray-600">${job.company}</p>
        <p class="text-sm">${job.location} • ${job.type}</p>

        <!-- Salary -->
        <p class="font-semibold mt-1">${job.salary}</p>

        <!-- Status below Salary -->
        <button class="mt-2 px-3 py-1 rounded-lg border text-sm
            ${
                job.status === "interview"
                    ? "border-green-500 text-green-500 bg-green-50 hover:bg-green-100"
                    : job.status === "rejected"
                    ? "border-red-500 text-red-500 bg-red-50 hover:bg-red-100"
                    : "border-gray-400 text-gray-500 bg-gray-50 hover:bg-gray-100"
            } transition">
            ${
                job.status === "interview"
                    ? "Interview Scheduled"
                    : job.status === "rejected"
                    ? "Application Rejected"
                    : "Not Applied"
            }
        </button>

        <!-- Description -->
        <p class="text-sm mt-2">${job.description}</p>
    </div>

    <!-- Delete Icon Right Side -->
    <img onclick="deleteJob(${job.id})"
         class="w-5 h-5 cursor-pointer hover:scale-110 transition"
         src="./assets/delete.png"
         alt="delete">
</div>

<!-- Action Buttons -->
<div class="flex flex-wrap gap-2 mt-4">
    <button onclick="updateStatus(${job.id}, 'interview')"
        class="px-3 py-1 rounded-lg border border-green-500
        ${job.status === "interview" ? "bg-green-500 text-white" : "text-green-500"}">
        Interview
    </button>

    <button onclick="updateStatus(${job.id}, 'rejected')"
        class="px-3 py-1 rounded-lg border border-red-500
        ${job.status === "rejected" ? "bg-red-500 text-white" : "text-red-500"}">
        Rejected
    </button>
</div>
`;

        container.appendChild(card);
    });

    updateDashboard();
}

function updateStatus(id, status) {
    const job = jobs.find(j => j.id === id);

    if (job.status === status) {
        job.status = null;
    } else {
        job.status = status;
    }

    renderJobs();
}

function deleteJob(id) {
    const index = jobs.findIndex(j => j.id === id);
    jobs.splice(index, 1);
    renderJobs();
}

function updateDashboard() {
    document.getElementById("totalCount").innerText = jobs.length;
    document.getElementById("interviewCount").innerText =
        jobs.filter(j => j.status === "interview").length;
    document.getElementById("rejectedCount").innerText =
        jobs.filter(j => j.status === "rejected").length;
}

function showTab(tab, element) {
    currentTab = tab;

    document.querySelectorAll(".tab-btn").forEach(btn => {
        btn.classList.remove("bg-blue-500", "text-white");
        btn.classList.add("bg-gray-200");
    });

    if (element) {
        element.classList.remove("bg-gray-200");
        element.classList.add("bg-blue-500", "text-white");
    }

    renderJobs();
}

renderJobs();