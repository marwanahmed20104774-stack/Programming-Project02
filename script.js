const editBtn = document.getElementById("editBtn");
const saveBtn = document.getElementById("saveBtn");
const titleEl = document.getElementById("projectTitle");
const questionEl = document.getElementById("researchQuestion");
const namesEl = document.querySelectorAll(".student-name");

// تفعيل وضع التعديل
editBtn.addEventListener("click", () => {
  titleEl.contentEditable = "true";
  questionEl.contentEditable = "true";
  namesEl.forEach(el => el.contentEditable = "true");
  editBtn.classList.add("hidden");
  saveBtn.classList.remove("hidden");
});

// حفظ التعديلات في المتصفح
saveBtn.addEventListener("click", () => {
  titleEl.contentEditable = "false";
  questionEl.contentEditable = "false";
  namesEl.forEach(el => el.contentEditable = "false");
  saveBtn.classList.add("hidden");
  editBtn.classList.remove("hidden");

  const data = {
    title: titleEl.innerText,
    question: questionEl.innerText,
    names: Array.from(namesEl).map(el => el.innerText)
  };
  localStorage.setItem("aiProjectData", JSON.stringify(data));
  alert("تم حفظ التعديلات بنجاح!");
});

// استرجاع البيانات المحفوظة عند فتح الصفحة
window.addEventListener("DOMContentLoaded", () => {
  const saved = JSON.parse(localStorage.getItem("aiProjectData"));
  if (saved) {
    titleEl.innerText = saved.title;
    questionEl.innerText = saved.question;
    saved.names.forEach((name, index) => {
      if (namesEl[index]) namesEl[index].innerText = name;
    });
  }
});

// حساب نسبة إنجاز الجلسات الإشرافية
const checkboxes = document.querySelectorAll(".session-cb");
const progressFill = document.getElementById("progressFill");

checkboxes.forEach(cb => {
  cb.addEventListener("change", () => {
    const checked = document.querySelectorAll(".session-cb:checked").length;
    const percent = Math.round((checked / checkboxes.length) * 100);
    progressFill.style.width = percent + "%";
    progressFill.innerText = percent + "%";
  });
});

// منطق الاستبيان التفاعلي
const votes = { yes: 0, neutral: 0, no: 0 };
const optionBtns = document.querySelectorAll(".option-btn");
const pollResults = document.getElementById("pollResults");

optionBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    const choice = btn.dataset.choice;
    votes[choice]++;
    const total = votes.yes + votes.neutral + votes.no;
    pollResults.innerText = `إجمالي الأصوات (${total}): نعم (${votes.yes}) | بشروط (${votes.neutral}) | لا أوافق (${votes.no})`;
  });
});