const MANAGER_PASSWORD = "Hasan13655";

let projects = JSON.parse(
    localStorage.getItem("namakaranProjects") || "[]"
);

function showPage(id) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.add("hidden");
    });

    const page = document.getElementById(id);

    if (page) {
        page.classList.remove("hidden");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    if (id === "guestPage") {
        renderProjects();
    }
}

function scrollToProjects() {
    document.getElementById("projectsSection")
        ?.scrollIntoView({
            behavior: "smooth"
        });
}

function loginManager() {

    const password =
        document.getElementById("managerPassword").value;

    const message =
        document.getElementById("loginMessage");

    if (password !== MANAGER_PASSWORD) {
        message.textContent = "رمز عبور نادرست است.";
        return;
    }

    message.textContent = "";

    document.getElementById("managerPassword").value = "";

    showPage("adminPage");

    renderAdminProjects();
}

function logoutManager() {
    showPage("guestPage");
}

function saveProjects() {
    localStorage.setItem(
        "namakaranProjects",
        JSON.stringify(projects)
    );
}

function fileToDataURL(file) {

    return new Promise((resolve, reject) => {

        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);

        reader.onerror = () => reject(reader.error);

        reader.readAsDataURL(file);

    });
}

async function saveProject() {

    const name =
        document.getElementById("projectName").value.trim();

    const subject =
        document.getElementById("projectSubject").value.trim();

    const description =
        document.getElementById("projectDescription").value.trim();

    const location =
        document.getElementById("projectLocation").value.trim();

    const imageInput =
        document.getElementById("projectImages");

    const videoInput =
        document.getElementById("projectVideos");

    const message =
        document.getElementById("saveMessage");


    if (!name || !subject || !description || !location) {
        message.textContent =
            "همه اطلاعات پروژه را کامل کنید.";
        return;
    }

    if (
        imageInput.files.length === 0 &&
        videoInput.files.length === 0
    ) {
        message.textContent =
            "حداقل یک تصویر یا ویدیو انتخاب کنید.";
        return;
    }


    const images = [];

    for (const file of imageInput.files) {

        images.push({
            name: file.name,
            data: await fileToDataURL(file)
        });

    }


    const videos = [];

    for (const file of videoInput.files) {

        videos.push({
            name: file.name,
            data: await fileToDataURL(file)
        });

    }


    projects.unshift({

        id: Date.now(),

        name,

        subject,

        description,

        location,

        images,

        videos,

        createdAt:
            new Date().toLocaleString("fa-IR")

    });


    saveProjects();

    document.getElementById("projectName").value = "";
    document.getElementById("projectSubject").value = "";
    document.getElementById("projectDescription").value = "";
    document.getElementById("projectLocation").value = "";
    imageInput.value = "";
    videoInput.value = "";

    message.textContent =
        "پروژه با موفقیت ثبت شد.";

    renderAdminProjects();
}

function renderProjects() {

    const grid =
        document.getElementById("projectsGrid");

    if (!grid) return;

    grid.innerHTML = "";

    if (projects.length === 0) {

        grid.innerHTML = `
            <div class="empty-projects">
                هنوز پروژه‌ای ثبت نشده است.
            </div>
        `;

        return;
    }


    projects.forEach(project => {

        const firstImage =
            project.images?.[0]?.data || "";

        const card =
            document.createElement("article");

        card.className = "project-card";


        let media = "";

        project.images.forEach(image => {

            media += `
                <img
                    src="${image.data}"
                    alt="${escapeHTML(image.name)}"
                >
            `;

        });


        project.videos.forEach(video => {

            media += `
                <video
                    controls
                    preload="metadata"
                >
                    <source src="${video.data}">
                </video>
            `;

        });


        card.innerHTML = `

            ${
                firstImage
                ?
                `<img
                    class="project-cover"
                    src="${firstImage}"
                    alt="${escapeHTML(project.name)}"
                >`
                :
                ""
            }

            <div class="project-body">

                <h3>
                    ${escapeHTML(project.name)}
                </h3>

                <div class="project-subject">
                    ${escapeHTML(project.subject)}
                </div>

                <p class="project-description">
                    ${escapeHTML(project.description)}
                </p>

                <p class="project-location">
                    مکان:
                    ${escapeHTML(project.location)}
                </p>

                <div class="project-media">
                    ${media}
                </div>

            </div>
        `;


        grid.appendChild(card);

    });
}

function renderAdminProjects() {

    const list =
        document.getElementById(
            "adminProjectsList"
        );

    if (!list) return;

    list.innerHTML = "";

    if (projects.length === 0) {

        list.innerHTML = `
            <div class="empty-projects">
                هنوز پروژه‌ای ثبت نشده است.
            </div>
        `;

        return;
    }


    projects.forEach(project => {

        const item =
            document.createElement("div");

        item.className =
            "admin-project";


        item.innerHTML = `

            <h3>
                ${escapeHTML(project.name)}
            </h3>

            <p>
                موضوع:
                ${escapeHTML(project.subject)}
            </p>

            <p>
                مکان:
                ${escapeHTML(project.location)}
            </p>

            <button
                class="delete-btn"
                onclick="deleteProject(${project.id})"
            >
                حذف پروژه
            </button>

        `;


        list.appendChild(item);

    });
}

function deleteProject(id) {

    if (!confirm("این پروژه حذف شود؟")) {
        return;
    }

    projects = projects.filter(
        project => project.id !== id
    );

    saveProjects();

    renderAdminProjects();
}

function escapeHTML(value) {

    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}


document.addEventListener("DOMContentLoaded", () => {
    renderProjects();
});
document.addEventListener("DOMContentLoaded", function () {

    const contactCircle = document.getElementById("contactCircle");
    const contactModal = document.getElementById("contactModal");
    const contactClose = document.getElementById("contactClose");
    const copyNumber = document.getElementById("copyNumber");
    const copyMessage = document.getElementById("copyMessage");

    if (!contactCircle || !contactModal) {
        return;
    }

    contactCircle.onclick = function () {
        contactModal.classList.add("show");
    };

    if (contactClose) {
        contactClose.onclick = function () {
            contactModal.classList.remove("show");
        };
    }

    contactModal.onclick = function (event) {
        if (event.target === contactModal) {
            contactModal.classList.remove("show");
        }
    };

    if (copyNumber) {
        copyNumber.onclick = function () {

            const number = "09123411805";

            if (navigator.clipboard) {

                navigator.clipboard.writeText(number)
                    .then(function () {
                        copyMessage.textContent =
                            "شماره با موفقیت کپی شد.";
                    })
                    .catch(function () {
                        copyMessage.textContent =
                            "شماره: " + number;
                    });

            } else {

                copyMessage.textContent =
                    "شماره: " + number;
            }
        };
    }

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            contactModal.classList.remove("show");
        }

    });

});