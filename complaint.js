// Shared script for the complaint flow
const CATEGORIES = {
    electricity: {
        title: "Electricity Issues", prefix: "EL",
        about: "Report power cuts, faulty connections, damaged meters and other electricity related problems in your area.",
        issues: ["Power cut / no electricity", "Frequent voltage fluctuation", "Faulty or damaged meter", "Wrong electricity bill", "Fallen or damaged electric pole / wire", "Other electricity problem"]
    },
    water: {
        title: "Water Supply Issues", prefix: "WA",
        about: "Report water shortage, pipe leakage, dirty water and other water supply problems in your area.",
        issues: ["No water supply", "Low water pressure", "Pipe leakage / burst pipe", "Dirty or contaminated water", "Wrong water bill", "Other water problem"]
    },
    road: {
        title: "Road & Street Issues", prefix: "RD",
        about: "Report potholes, damaged roads, blocked drains and other street related problems.",
        issues: ["Pothole", "Damaged or broken road", "Blocked drain / waterlogging", "Broken footpath", "Missing manhole cover", "Other road problem"]
    },
    garbage: {
        title: "Garbage & Cleanliness", prefix: "GC",
        about: "Report uncollected garbage, dirty public places and other sanitation problems.",
        issues: ["Garbage not collected", "Overflowing dustbin", "Dirty public toilet", "Illegal dumping", "Dead animal on road", "Other cleanliness problem"]
    },
    streetlight: {
        title: "Street Light Issues", prefix: "SL",
        about: "Report broken, damaged or non-working street lights in your area.",
        issues: ["Street light not working", "Light stays on during day", "Damaged light pole", "Flickering light", "Dark area needs new light", "Other street light problem"]
    },
    transport: {
        title: "Public Transport", prefix: "PT",
        about: "Report bus delays, route problems, damaged bus stops and other public transport issues.",
        issues: ["Bus delay / not on time", "Bus not running on route", "Damaged bus stop", "Overcrowding", "Rude behaviour by staff", "Other transport problem"]
    }
};

function getCategoryKey() {
    const q = new URLSearchParams(window.location.search).get("category");
    if (q && CATEGORIES[q]) { localStorage.setItem("complaintCategory", q); }
    return localStorage.getItem("complaintCategory") || "electricity";
}

function getData() {
    try { return JSON.parse(localStorage.getItem("complaintData")) || {}; }
    catch (e) { return {}; }
}

function saveForm(formId) {
    const data = getData();
    new FormData(document.getElementById(formId)).forEach(function (v, k) {
        if (k !== "photo") { data[k] = v; }
    });
    localStorage.setItem("complaintData", JSON.stringify(data));
}

// Same validation style as the service forms
function checkForms(form1, form2, nextPage) {
    const a = document.getElementById(form1);
    const b = document.getElementById(form2);
    if (!a.checkValidity()) { a.reportValidity(); return; }
    if (!b.checkValidity()) { b.reportValidity(); return; }
    saveForm(form1);
    saveForm(form2);
    window.location.href = nextPage;
}

window.addEventListener("DOMContentLoaded", function () {
    const key = getCategoryKey();
    const cat = CATEGORIES[key];
    const page = window.location.pathname.split("/").pop();

    if (page === "complaint-required.html") {
        localStorage.removeItem("complaintData");
        document.getElementById("catTitle").textContent = cat.title;
        document.getElementById("catAbout").textContent = cat.about;
        const list = document.getElementById("issueList");
        cat.issues.forEach(function (t) {
            const li = document.createElement("li");
            li.textContent = t;
            list.appendChild(li);
        });
    }

    if (page === "complaint-form.html") {
        document.getElementById("categoryName").value = cat.title;
        const sel = document.getElementById("issueType");
        cat.issues.forEach(function (t) {
            const o = document.createElement("option");
            o.value = t; o.textContent = t;
            sel.appendChild(o);
        });
        const d = getData();
        ["name", "mobile", "email", "title", "description"].forEach(function (id) {
            const el = document.querySelector('[name="' + id + '"]');
            if (el && d[id]) { el.value = d[id]; }
        });
        if (d.issueType) { sel.value = d.issueType; }
    }

    if (page === "complaint-step4.html") {
        const d = getData();
        let id = localStorage.getItem("complaintId");
        if (!id) {
            id = "JS-" + cat.prefix + "-" + new Date().getFullYear() + "-" + Math.floor(10000 + Math.random() * 90000);
            localStorage.setItem("complaintId", id);
        }
        document.getElementById("complaintId").textContent = id;
        document.getElementById("doneCategory").textContent = cat.title;
        document.getElementById("doneIssue").textContent = d.issueType || "-";
        document.getElementById("doneLocation").textContent =
            [d.area, d.street, d.city, d.pin].filter(Boolean).join(", ") || "-";
        // finished: clear so the next complaint starts fresh
        localStorage.removeItem("complaintData");
        localStorage.removeItem("complaintId");
    }
});
