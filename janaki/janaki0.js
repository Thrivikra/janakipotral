// ===== Global DB =====
let studentsDB = [];
let collegesDB = [];

// ===== Page Navigation =====
function openPage(pageId){
  document.querySelectorAll('.page').forEach(p => p.classList.remove('activePage'));
  document.getElementById(pageId).classList.add('activePage');
}

// ===== Student ID Generation =====
function generateStudentID(name){
  return name.trim().substring(0,3).toUpperCase() + Math.floor(1000 + Math.random()*9000);
}

// ===== Generate Student =====
function generateStudent(){
  const college = document.getElementById('collegeNameGen').value;
  const student = document.getElementById('studentNameGen').value;
  const cls = document.getElementById('classGen').value;

  if(!college || !student || !cls){
    alert("Enter all fields!");
    return;
  }

  let studentID = generateStudentID(student);
  let password = "1234"; // default
  studentsDB.push({id:studentID, password, name:student, class:cls, college});

  // Update College DB
  let collegeObj = collegesDB.find(c=>c.name===college);
  if(!collegeObj){ collegeObj = {name:college, password:"1234", students:[]}; collegesDB.push(collegeObj); }
  collegeObj.students.push({name:student, id:studentID, class:cls});

  document.getElementById('generatedOutput').innerHTML = `Student ID: <b>${studentID}</b> Password: <b>${password}</b>`;
}

// ===== Student Login =====
function loginStudent(){
  const id = document.getElementById('studentID').value;
  const pw = document.getElementById('studentPassword').value;
  const student = studentsDB.find(s=>s.id===id && s.password===pw);
  if(student){
    populateMainCards();
    window.currentStudent = student;
    openPage('mainPage');
  } else alert("Invalid ID or Password");
}

// ===== Populate 8 Cards =====
function populateMainCards(){
  const container = document.getElementById('mainCards');
  container.innerHTML = '';
  const cards = [
    {title:"Ethics", text:"Building moral values and empowering every girl through guidance.", icon:"⚖️"},
    {title:"How Girls Stand", text:"Understanding challenges and opportunities for girl education.", icon:"👧"},
    {title:"Safety", text:"Ensuring safety, awareness and protection for every girl child.", icon:"🛡️"},
    {title:"Education", text:"Providing equal access to education and opportunities for success.", icon:"🎓"},
    {title:"Health", text:"Supporting wellness, nutrition and mental health for girls.", icon:"💖"},
    {title:"Career", text:"Guiding future career paths and professional growth opportunities.", icon:"💼"},
    {title:"Community", text:"Creating strong networks and support systems for empowerment.", icon:"👥"},
    {title:"Awareness", text:"Spreading knowledge and awareness to transform society’s outlook.", icon:"💡"}
  ];
  cards.forEach(c=>{
    let div = document.createElement('section');
    div.className = 'card';
    div.innerHTML = `<h3>${c.title}</h3><p>${c.text}</p><div class="card-icon">${c.icon}</div>`;
    container.appendChild(div);
  });
}

// ===== My Page =====
function openMyPage(){
  if(window.currentStudent){
    document.getElementById('studentInfo').innerText = `${window.currentStudent.name} (${window.currentStudent.id})`;
    openPage('myPage');
  } else alert("No student logged in");
}
function showContent(section){
  document.getElementById('myContent').innerHTML = `<h2>${window.currentStudent.name} (${window.currentStudent.id})</h2><p>Selected Section: ${section}</p>`;
}

// ===== College Login =====
function loginCollege(){
  const name = document.getElementById('collegeNameLogin').value;
  const pw = document.getElementById('collegePasswordLogin').value;
  const college = collegesDB.find(c=>c.name===name && c.password===pw);
  if(college) alert("College login successful"); else alert("Invalid College");
}

// ===== College Register =====
function registerCollege(){
  const name = document.getElementById('collegeNameReg').value;
  const pw = document.getElementById('collegePasswordReg').value;
  if(!name || !pw) { alert("Enter all fields"); return; }
  collegesDB.push({name:name, password:pw, students:[]});
  alert("College Registered!");
  openPage('mainLogin');
}

// ===== Banner Slideshow =====
let currentBanner = 0;
const slides = document.querySelectorAll("#mainPage .banner img");
function showBanner(index){
  slides.forEach((s,i)=>s.classList.toggle("active", i===index));
  currentBanner = index;
}
function nextBanner(){ showBanner((currentBanner+1)%slides.length); }
setInterval(nextBanner,4000);
