const books = {
  grade1: [
    ["كتاب 1 - الفصل الأول", "books/first-secondary-term1.pdf"],
    ["كتاب 2 - الفصل الثاني", "books/first-secondary-term2.pdf"]
  ],
  grade2: [
    ["كتاب 1 - الفصل الأول", "books/second-secondary-term1.pdf"],
    ["كتاب 2 - الفصل الثاني", "books/second-secondary-term2.pdf"]
  ],
  grade3: [
    ["كتاب 1 - الفصل الأول", "books/third-secondary-term1.pdf"],
    ["كتاب 2 - الفصل الثاني", "books/third-secondary-term2.pdf"]
  ]
};

const materials = {
  summaries: [
    ["سيتم إضافة الملخصات بعد تزويدنا بملفات المعلمين", "#"]
  ],
  worksheets: [
    ["سيتم إضافة أوراق العمل بعد تزويدنا بالملفات", "#"]
  ]
};

function openLogin(){
  document.getElementById("loginSection").scrollIntoView({behavior:"smooth"});
  document.getElementById("accessCode").focus();
}
function login(){
  const code=document.getElementById("accessCode").value.trim().toUpperCase();
  const msg=document.getElementById("loginMessage");
  document.getElementById("studentPortal").classList.add("hidden");
  document.getElementById("teacherPortal").classList.add("hidden");

  if(code==="TALB"){
    document.getElementById("studentPortal").classList.remove("hidden");
    msg.textContent="تم الدخول كطالب.";
    renderBooks();
  }else if(code==="DARQLM"){
    document.getElementById("teacherPortal").classList.remove("hidden");
    msg.textContent="تم الدخول إلى قسم المعلمين.";
    renderMaterials();
  }else{
    msg.textContent="رمز الدخول غير صحيح.";
    return;
  }
  localStorage.setItem("daralqalamRole",code);
}
function logout(){
  localStorage.removeItem("daralqalamRole");
  document.getElementById("studentPortal").classList.add("hidden");
  document.getElementById("teacherPortal").classList.add("hidden");
  document.getElementById("accessCode").value="";
  document.getElementById("loginMessage").textContent="";
  openLogin();
}
function renderBooks(){
  Object.entries(books).forEach(([id,items])=>{
    const el=document.getElementById(id);
    el.innerHTML=items.map(([name,url])=>`<div class="book"><span>${name}</span><a href="${url}" target="_blank">فتح PDF</a></div>`).join("");
  });
}
function renderMaterials(){
  for(const [id,items] of Object.entries(materials)){
    document.getElementById(id).innerHTML=items.map(([name,url])=>`<div class="material"><span>${name}</span><a href="${url}" target="_blank">فتح</a></div>`).join("");
  }
}
document.getElementById("accessCode").addEventListener("keydown",e=>{if(e.key==="Enter")login()});
