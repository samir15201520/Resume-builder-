// ===============================
// BASIC LIVE PREVIEW (MULTI-TEMPLATE SAFE)
// ===============================
function safeBind(inputId, previewId) {
    const input = document.getElementById(inputId);
    const previews = document.querySelectorAll(`#${previewId}`);

    if (input && previews.length > 0) {
        input.addEventListener("input", () => {
            previews.forEach(preview => {
                preview.textContent = input.value;
            });
        });
    }
}

function bindLivePreview() {
    safeBind("name", "previewName");
    safeBind("role", "previewRole");
    safeBind("email", "previewEmail");
    safeBind("phone", "previewPhone");
    safeBind("address", "previewAddress");
    safeBind("website", "previewWebsite");
    safeBind("summary", "previewSummary");
     safeBind("skills", "previewSkills");
    safeBind("languages", "previewLanguages");
}

/* 🔑 SAFE FOR TEMPLATE 1 & 2 */
document.addEventListener("DOMContentLoaded", bindLivePreview);


// ===============================
// ADD MORE EDUCATION
// ===============================
function addEducation() {
    const container = document.getElementById("educationContainer");
    if (!container) return;

    const div = document.createElement("div");
    div.className = "education-item";
    div.innerHTML = `
        <input class="edu-degree" placeholder="Degree">
        <input class="edu-college" placeholder="College / University">
        <input class="edu-year" placeholder="Year">
    `;
    container.appendChild(div);
}

// ===============================
// ADD MORE EXPERIENCE
// ===============================
function addExperience() {
    const container = document.getElementById("experienceContainer");
    if (!container) return;

    const div = document.createElement("div");
    div.className = "experience-item";
    div.innerHTML = `
        <input class="exp-company" placeholder="Company Name">
        <input class="exp-duration" placeholder="Duration">
        <textarea class="exp-details" placeholder="One point per line"></textarea>
    `;
    container.appendChild(div);
}

// ===============================
// ONE INPUT LISTENER (EDU + EXP)
// ===============================
document.addEventListener("input", () => {

    // ----- EDUCATION -----
    const eduPreviews = document.querySelectorAll("#previewEducation");
    eduPreviews.forEach(eduPreview => {
        eduPreview.innerHTML = "";
        document.querySelectorAll(".education-item").forEach(item => {
            const d = item.querySelector(".edu-degree")?.value || "";
            const c = item.querySelector(".edu-college")?.value || "";
            const y = item.querySelector(".edu-year")?.value || "";

            if (d || c || y) {
                eduPreview.innerHTML += `
                    <p><strong>${d}</strong></p>
                    <p>${c}</p>
                    <p>${y}</p><br>
                `;
            }
        });
    });

    // ----- EXPERIENCE -----
    const expPreviews = document.querySelectorAll("#previewExperience");
    expPreviews.forEach(expPreview => {
        expPreview.innerHTML = "";
        document.querySelectorAll(".experience-item").forEach(item => {
            const comp = item.querySelector(".exp-company")?.value || "";
            const dur = item.querySelector(".exp-duration")?.value || "";
            const det = item.querySelector(".exp-details")?.value || "";

            if (comp || dur || det) {
                expPreview.innerHTML += `
                    <h4>${comp}</h4>
                    <span>${dur}</span>
                    <ul>
                        ${det.split("\n").filter(x => x.trim()).map(x => `<li>${x}</li>`).join("")}
                    </ul><br>
                `;
            }
        });
    });
});

// ===============================
// SKILLS & LANGUAGES PREVIEW
// ===============================
document.addEventListener("input", function () {

    // ----- SKILLS -----
    const skillsInput = document.getElementById("skills");
    const skillsPreviews = document.querySelectorAll("#previewSkills");

    if (skillsInput && skillsPreviews.length > 0) {
        skillsPreviews.forEach(preview => {
            preview.innerHTML = "";
            skillsInput.value
                .split(",")
                .map(skill => skill.trim())
                .filter(skill => skill !== "")
                .forEach(skill => {
                    const li = document.createElement("li");
                    li.textContent = skill;
                    preview.appendChild(li);
                });
        });
    }

    // ----- LANGUAGES -----
    const langInput = document.getElementById("languages");
    const langPreviews = document.querySelectorAll("#previewLanguages");

    if (langInput && langPreviews.length > 0) {
        langPreviews.forEach(preview => {
            preview.innerHTML = "";
            langInput.value
                .split(",")
                .map(lang => lang.trim())
                .filter(lang => lang !== "")
                .forEach(lang => {
                    const li = document.createElement("li");
                    li.textContent = lang;
                    preview.appendChild(li);
                });
        });
    }
});
// ===============================
// PROFILE IMAGE (TEMPLATE 2 ONLY)
// ===============================
const imageInput = document.getElementById("profileImage");

if (imageInput) {
    imageInput.addEventListener("change", function () {
        const file = this.files[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = function () {

            // ONLY Template 2 image
            const template2Image = document.querySelector(
                ".resume.template-two .profile-photo"
            );

            if (template2Image) {
                template2Image.style.backgroundImage = `url(${reader.result})`;
            }
        };
        reader.readAsDataURL(file);
    });
}
function renderEducationPreview(education = []) {
    const container = document.getElementById("previewEducation");
    if (!container) return;

    container.innerHTML = "";

    education.forEach(ed => {
        const div = document.createElement("div");
        div.className = "edu-preview-item";
        div.innerHTML = `
            <strong>${ed.degree || ""}</strong><br>
            ${ed.college || ""}${ed.year ? " | " + ed.year : ""}
        `;
        container.appendChild(div);
    });
}

function renderExperiencePreview(experience = []) {
    const container = document.getElementById("previewExperience");
    if (!container) return;

    container.innerHTML = "";

    experience.forEach(exp => {
        const div = document.createElement("div");
        div.className = "exp-preview-item";
        div.innerHTML = `
            <strong>${exp.company || ""}</strong>
            ${exp.duration ? " (" + exp.duration + ")" : ""}<br>
            ${exp.details || ""}
        `;
        container.appendChild(div);
    });
}
