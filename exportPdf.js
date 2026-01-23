/*************************************************
 * AUTO LOAD RESUME DATA (SAFE VERSION)
 *************************************************/
document.addEventListener("DOMContentLoaded", function () {
  const userId = localStorage.getItem("userId");
  if (!userId) return;

  fetch(`http://localhost:5000/api/resume/load/${userId}`)
    .then(res => res.json())
    .then(data => {
      if (!data) return;

      // helper: set value + trigger preview safely
      const setVal = (id, val) => {
        const el = document.getElementById(id);
        if (el) {
          el.value = val || "";
          el.dispatchEvent(new Event("input"));
        }
      };

      // personal details
      setVal("name", data.name);
      setVal("role", data.role);
      setVal("email", data.email);
      setVal("phone", data.phone);
      setVal("address", data.address);
      setVal("website", data.website);

      // summary & text fields
      setVal("summary", data.summary);
      setVal("skills", data.skills);
      setVal("languages", data.languages);

      // NOTE:
      // Education & experience are NOT preview-rendered here
      // to avoid breaking download & preview.
      // They are still saved & used in PDF.
    })
    .catch(err => console.log("Auto-load error:", err));
});

/*************************************************
 * SAVE RESUME DATA
 *************************************************/
function saveResume() {
  const userId = localStorage.getItem("userId");
  if (!userId) return;

  // EDUCATION
  const education = [];
  document.querySelectorAll("#educationContainer .education-item").forEach(item => {
    education.push({
      degree: item.querySelector(".edu-degree")?.value || "",
      college: item.querySelector(".edu-college")?.value || "",
      year: item.querySelector(".edu-year")?.value || ""
    });
  });

  // EXPERIENCE
  const experience = [];
  document.querySelectorAll("#experienceContainer .experience-item").forEach(item => {
    experience.push({
      company: item.querySelector(".exp-company")?.value || "",
      duration: item.querySelector(".exp-duration")?.value || "",
      details: item.querySelector(".exp-details")?.value || ""
    });
  });

  const resumeData = {
    name: document.getElementById("name")?.value || "",
    role: document.getElementById("role")?.value || "",
    email: document.getElementById("email")?.value || "",
    phone: document.getElementById("phone")?.value || "",
    address: document.getElementById("address")?.value || "",
    website: document.getElementById("website")?.value || "",
    summary: document.getElementById("summary")?.value || "",
    skills: document.getElementById("skills")?.value || "",
    languages: document.getElementById("languages")?.value || "",
    education,
    experience
  };

  fetch("http://localhost:5000/api/resume/save", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, resumeData })
  }).catch(err => console.log("Save error:", err));
}

/*************************************************
 * FINISH & DOWNLOAD (KEEP YOUR EXISTING PDF CODE)
 *************************************************/
  
  function finishResume() {
     saveResume();
      window.print();
  }
  // ⬇️ PLACE YOUR ORIGINAL PDF CODE HERE ⬇️

