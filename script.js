document.addEventListener("DOMContentLoaded", () => {
    initDiary();
});

function initDiary() {
    const plans = document.querySelectorAll(".plan");

    plans.forEach((plan, planIndex) => {
        plan.addEventListener("click", (e) => {
        const addBtn = e.target.closest(".add-btn");
        const addNewBtn = e.target.closest(".add-btn-new");
        const deleteBtn = e.target.closest(".delete-btn");
        const editBtn = e.target.closest(".edit-btn");
        const checkBtn = e.target.closest(".check-btn");
        const allCheckBtn = e.target.closest(".allcheck-btn");

        //ДОБАВЛЕНИЕ (ПЛАН)
        if (addBtn) {
            const card = addBtn.closest(".plan-card");
            addTask(card);
        }

        //ДОБАВЛЕНИЕ (ПОСТФАКТУМ)
        if (addNewBtn) {
            const card = addNewBtn.closest(".plan-card");
            addNewTask(card);
        }

        //УДАЛЕНИЕ
        if (deleteBtn) {
            const task = deleteBtn.closest(".plan-card-top-content-string");
            const hr = task.nextElementSibling;

            task.remove();

            if (hr && hr.classList.contains("hr")) {
                hr.remove();
            }
        }

        //РЕДАКТИРОВАНИЕ
        if (editBtn) {
            const task = editBtn.closest(".plan-card-top-content-string");
            editTask(task);
        }

        //ВЫПОЛНЕНО
        if (checkBtn && planIndex === 0) {
            const task = checkBtn.closest(".plan-card-top-content-string");
            toggleDone(task);
        }      
        //ВСЕ ВЫПОЛНЕНО
        if (allCheckBtn && planIndex === 0) {
            const card = allCheckBtn.closest(".plan-card");
            const tasks = card.querySelectorAll(".plan-card-top-content-string");

            tasks.forEach(task => {
                if (!task.classList.contains("done")) {
                    toggleDone(task);
                }
            });
        }  
        });
    });
}

// ========= ФУНКЦИИ =========

function addTask(card) {
    const time = prompt("Время задачи (например 15:00 - 16:30):");
    if (!time) return;

    const title = prompt("Название задачи:");
    if (!title) return;

    const content = card.querySelector(".plan-card-top-content");

    const taskHTML = `
        <div class="plan-card-top-content-string">
        <h4 class="task-time">${time}</h4>
        <h4 class="task-title">${title}</h4>
        <div class="plan-card-top-content-string-btns">
            <button class="check-btn">
            <img src="icons/check.png" alt="check" style="width: 21px; height: 21px;">
            </button>
            <button class="edit-btn">
            <img src="icons/pen.png" alt="pen">
            </button>
            <button class="delete-btn">
            <img src="icons/bin.png" alt="bin" style="width: 16px; height:16px;">
            </button>
        </div>
        </div>
        <div class="hr"></div>
    `;

    content.insertAdjacentHTML("beforeend", taskHTML);
}

function addNewTask(card) {
    const time = prompt("Время задачи (например 15:00 - 16:30):");
    if (!time) return;

    const title = prompt("Название задачи:");
    if (!title) return;

    const content = card.querySelector(".plan-card-top-content");

    const taskHTML = `
        <div class="plan-card-top-content-string">
        <h4 class="task-time">${time}</h4>
        <h4 class="task-title">${title}</h4>
        <div class="plan-card-top-content-string-btns">
            <button class="edit-btn">
            <img src="icons/pen.png" alt="pen">
            </button>
            <button class="delete-btn">
            <img src="icons/bin.png" alt="bin" style="width: 16px; height:16px;">
            </button>
        </div>
        </div>
        <div class="hr"></div>
    `;

    content.insertAdjacentHTML("beforeend", taskHTML);
}

function editTask(task) {
    const timeEl = task.querySelector(".task-time");
    const titleEl = task.querySelector(".task-title");

    const newTime = prompt("Новое время:", timeEl.textContent);
    const newTitle = prompt("Новое название:", titleEl.textContent);

    if (newTime) timeEl.textContent = newTime;
    if (newTitle) titleEl.textContent = newTitle;
}

function toggleDone(task) {
    const isDone = task.classList.toggle("done");

    if (isDone) {
        task.style.opacity = "0.4";
    } else {
        task.style.opacity = "1";
    }
}

//СОХРАНЕНИЕ

document.addEventListener("DOMContentLoaded", () => {
    initFavorites();
    markSavedHearts();
    renderSavedPage();
});

function initFavorites() {
    document.body.addEventListener("click", (e) => {
        const favBtn = e.target.closest(".img-btn");
        if (!favBtn) return;

        const card = favBtn.closest(".plan-card");
        const title = card.querySelector(".plan-card-top-title");
        const date = title.dataset.date;
        const img = favBtn.querySelector("img");

        let saved = JSON.parse(localStorage.getItem("savedDays")) || [];
        const index = saved.findIndex(d => d.date === date);

        if (index !== -1) {
            saved.splice(index, 1);
            img.src = "icons/heart.png";

            // если кликнули в saved — удалить карточку из DOM
            if (card.dataset.saved === "true") {
                card.remove();
            }
        } else {
            saved.push({
                date,
                html: card.innerHTML
            });
            img.src = "icons/heart_active.png";
        }

        localStorage.setItem("savedDays", JSON.stringify(saved));
    });
}

function markSavedHearts() {
    const saved = JSON.parse(localStorage.getItem("savedDays")) || [];

    document.querySelectorAll(".plan-card").forEach(card => {
        const title = card.querySelector(".plan-card-top-title");
        const img = card.querySelector(".img-btn img");
        if (!title || !img) return;

        if (saved.some(d => d.date === title.dataset.date)) {
            img.src = "icons/heart_active.png";
        }
    });
}

function renderSavedPage() {
    const container = document.querySelector(".saved-container");
    if (!container) return;

    const saved = JSON.parse(localStorage.getItem("savedDays")) || [];
    container.innerHTML = "";

    if (saved.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>Нет сохранённых дней __(</p>
            </div>
        `;
        return;
    }

    saved.forEach(day => {
        const card = document.createElement("div");
        card.className = "plan-card saved-card";
        card.dataset.saved = "true";
        card.innerHTML = day.html;
        const img = card.querySelector(".img-btn img");
        if (img) {
            img.src = "icons/heart_active.png";
        }
        container.appendChild(card);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const accordion = this.closest('.accordion');
            const content = accordion.querySelector('.accordion-content');
            
            // Закрываем другие открытые аккордеоны (опционально)
            document.querySelectorAll('.accordion-content.open').forEach(openContent => {
                if (openContent !== content) {
                    openContent.classList.remove('open');
                    openContent.previousElementSibling.classList.remove('active');
                }
            });
            
            this.classList.toggle('active');
            content.classList.toggle('open');
            
            if (!content.classList.contains('open')) {
                content.style.maxHeight = null;
            } else {
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

});

document.addEventListener("DOMContentLoaded", () => {
    const genderSelect = document.querySelector(".gender-select");
    if (!genderSelect) return;

    const input = genderSelect.querySelector(".gender-input");
    const arrow = genderSelect.querySelector(".gender-arrow");
    const dropdown = genderSelect.querySelector(".gender-dropdown");
    const options = genderSelect.querySelectorAll(".gender-option");

    arrow.addEventListener("click", () => {
        dropdown.classList.toggle("open");
    });

    options.forEach(option => {
        option.addEventListener("click", () => {
            input.value = option.textContent;
            dropdown.classList.remove("open");
        });
    });

    document.addEventListener("click", (e) => {
        if (!genderSelect.contains(e.target)) {
            dropdown.classList.remove("open");
        }
    });
});

function isValidDate(day, month, year) {
    day = Number(day);
    month = Number(month);
    year = Number(year);

    if (!day || !month || !year) return false;
    if (month < 1 || month > 12) return false;

    const daysInMonth = new Date(year, month, 0).getDate();
    return day >= 1 && day <= daysInMonth;
}

const dayInput = document.querySelector(".day");
const monthInput = document.querySelector(".month");
const yearInput = document.querySelector(".year");

[dayInput, monthInput, yearInput].forEach(input => {
    input.addEventListener("blur", validateBirthDate);
});

function validateBirthDate() {
    const day = dayInput.value;
    const month = monthInput.value;
    const year = yearInput.value;

    if (!day || !month || !year) return;

    if (!isValidDate(day, month, year)) {
        dayInput.style.border = "1px solid #b00020";
        monthInput.style.border = "1px solid #b00020";
        yearInput.style.border = "1px solid #b00020";
    } else {
        dayInput.style.border = "1px solid #CCCCCC";
        monthInput.style.border = "1px solid #CCCCCC";
        yearInput.style.border = "1px solid #CCCCCC";
    }
}
monthInput.addEventListener("input", updateDayLimit);
yearInput.addEventListener("input", updateDayLimit);

function updateDayLimit() {
    const month = Number(monthInput.value);
    const year = Number(yearInput.value || 2000);

    if (!month) return;

    const daysInMonth = new Date(year, month, 0).getDate();
    dayInput.max = daysInMonth;
}
function isNotFutureDate(day, month, year) {
    const inputDate = new Date(year, month - 1, day);
    const today = new Date();
    return inputDate <= today;
}

