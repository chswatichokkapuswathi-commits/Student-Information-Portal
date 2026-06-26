// Toast function
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.innerText = message;
  toast.className = "toast show";

  setTimeout(() => {
    toast.className = "toast";
  }, 2500);
}


// Load Students
async function loadStudents() {
  const res = await fetch("/api/students");
  const data = await res.json();

  let html = "";

  data.forEach((s) => {
    html += `
      <div class="card">
        <p><b>Name:</b> ${s.name}</p>
        <p><b>Roll No:</b> ${s.rollNo}</p>
        <p><b>Department:</b> ${s.department}</p>
        <p><b>Email:</b> ${s.email}</p>
        <p><b>Phone:</b> ${s.phone}</p>

        <button onclick="deleteStudent('${s._id}')">Delete</button>
      </div>
    `;
  });

  document.getElementById("list").innerHTML = html;
}


// Add Student
async function addStudent() {
  const student = {
    name: document.getElementById("name").value,
    rollNo: document.getElementById("rollNo").value,
    department: document.getElementById("department").value,
    email: document.getElementById("email").value,
    phone: document.getElementById("phone").value,
    address: document.getElementById("address").value
  };

  await fetch("/api/students/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(student)
  });

  showToast("Student Added Successfully 🎉");

  loadStudents();

  // clear inputs
  document.getElementById("name").value = "";
  document.getElementById("rollNo").value = "";
  document.getElementById("department").value = "";
  document.getElementById("email").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("address").value = "";
}


// Delete Student
async function deleteStudent(id) {
  await fetch(`/api/students/${id}`, {
    method: "DELETE"
  });

  showToast("Student Deleted ❌");

  loadStudents();
}


// initial load
loadStudents();