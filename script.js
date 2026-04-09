// Select button
const button = document.querySelector("button");

// Format skills
function formatSkill(skill) {
  return skill.charAt(0).toUpperCase() + skill.slice(1);
}

// Common tech keywords (our mini "AI brain")
const commonSkills = [
  "javascript", "html", "css", "react", "node", "express",
  "mongodb", "sql", "python", "java", "git", "github",
  "api", "typescript", "bootstrap", "tailwind"
];

button.addEventListener("click", function() {

  const jobDescription = document.getElementById("jobDesc").value.toLowerCase();
  const skillsInput = document.getElementById("skills").value.toLowerCase();

  const skillsArray = skillsInput.split(",");
  const cleanSkills = skillsArray.map(skill => skill.trim()).filter(skill => skill !== "");

  let matched = [];
  let missing = [];

  // Compare user skills
  cleanSkills.forEach(skill => {
    if (jobDescription.includes(skill)) {
      matched.push(skill);
    } else {
      missing.push(skill);
    }
  });

  // 🔥 NEW: Find suggested skills from JD
  let suggested = [];

  commonSkills.forEach(skill => {
    if (jobDescription.includes(skill) && !cleanSkills.includes(skill)) {
      suggested.push(skill);
    }
  });

  // Score
  const totalSkills = cleanSkills.length;
  const matchCount = matched.length;
  const score = totalSkills === 0 ? 0 : Math.round((matchCount / totalSkills) * 100);

  let scoreColor = "#ef4444";
  if (score > 70) scoreColor = "#22c55e";
  else if (score > 40) scoreColor = "#facc15";

  const resultDiv = document.getElementById("result");

  resultDiv.innerHTML = `
    <h3 style="color:${scoreColor}">Match Score: ${score}%</h3>
    <p>Matched Skills: ${matched.map(formatSkill).join(", ") || "None"}</p>
    <p>Missing Skills: ${missing.map(formatSkill).join(", ") || "None"}</p>
    <p>Suggested Skills: ${suggested.map(formatSkill).join(", ") || "None"}</p>
  `;
});