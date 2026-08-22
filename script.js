/* =========================================================
   AI RESUME BUILDER PRO
   COMPLETE JAVASCRIPT
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================================
       ELEMENTS
       ===================================================== */

    const navItems = document.querySelectorAll(".nav-item");
    const formSections = document.querySelectorAll(".form-section");

    const resumePreview =
        document.getElementById("resumePreview");

    const progressFill =
        document.getElementById("progressFill");

    const progressPercent =
        document.getElementById("progressPercent");

    const profileImage =
        document.getElementById("profileImage");

    const photoPreview =
        document.getElementById("photoPreview");

    const templateSelect =
        document.getElementById("templateSelect");

    const themeBtn =
        document.getElementById("themeBtn");

    const resetBtn =
        document.getElementById("resetBtn");

    const downloadBtn =
        document.getElementById("downloadBtn");

    const generateBtn =
        document.getElementById("generateBtn");

    const addExperienceBtn =
        document.getElementById("addExperienceBtn");

    const addEducationBtn =
        document.getElementById("addEducationBtn");

    const addProjectBtn =
        document.getElementById("addProjectBtn");

    const experienceContainer =
        document.getElementById("experienceContainer");

    const educationContainer =
        document.getElementById("educationContainer");

    const projectsContainer =
        document.getElementById("projectsContainer");

    const summary =
        document.getElementById("summary");

    const summaryCount =
        document.getElementById("summaryCount");

    const skills =
        document.getElementById("skills");

    const skillsCount =
        document.getElementById("skillsCount");

    const aiSummaryBtn =
        document.getElementById("aiSummaryBtn");

    const aiSkillsBtn =
        document.getElementById("aiSkillsBtn");

    const skillSuggestions =
        document.getElementById("skillSuggestions");

    const toast =
        document.getElementById("toast");

    const toastMessage =
        document.getElementById("toastMessage");

    const zoomIn =
        document.getElementById("zoomIn");

    const zoomOut =
        document.getElementById("zoomOut");

    const zoomLevel =
        document.getElementById("zoomLevel");


    /* =====================================================
       STATE
       ===================================================== */

    let currentPhoto = "";

    let currentZoom = 1;

    let experienceCounter = 1;

    let educationCounter = 1;

    let projectCounter = 1;


    /* =====================================================
       FLASK BACKEND URL
       ===================================================== */

    const API_URL =
        "http://127.0.0.1:5000";


    /* =====================================================
       TOAST
       ===================================================== */

    function showToast(message) {

        if (!toast || !toastMessage) {
            return;
        }

        toastMessage.textContent = message;

        toast.classList.add("show");

        setTimeout(() => {

            toast.classList.remove("show");

        }, 2500);

    }


    /* =====================================================
       ESCAPE HTML
       ===================================================== */

    function escapeHTML(value) {

        if (!value) {
            return "";
        }

        return value
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

    }


    /* =====================================================
       TEXT TO HTML
       ===================================================== */

    function textToHTML(value) {

        return escapeHTML(value)
            .replace(/\n/g, "<br>");

    }


    /* =====================================================
       NAVIGATION
       ===================================================== */

    function showSection(sectionName) {

        formSections.forEach(section => {

            section.classList.remove("active");

        });


        navItems.forEach(item => {

            item.classList.remove("active");

        });


        const selectedSection =
            document.getElementById(
                `section-${sectionName}`
            );


        const selectedNav =
            document.querySelector(
                `.nav-item[data-section="${sectionName}"]`
            );


        if (selectedSection) {

            selectedSection.classList.add("active");

        }


        if (selectedNav) {

            selectedNav.classList.add("active");

        }


        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }


    navItems.forEach(item => {

        item.addEventListener("click", () => {

            const section =
                item.dataset.section;

            showSection(section);

        });

    });


    /* =====================================================
       NEXT BUTTONS
       ===================================================== */

    document.querySelectorAll(".next-btn")
        .forEach(button => {

            button.addEventListener(
                "click",
                () => {

                    const nextSection =
                        button.dataset.next;

                    showSection(nextSection);

                }
            );

        });


    /* =====================================================
       PROFILE IMAGE
       ===================================================== */

    if (profileImage) {

        profileImage.addEventListener(
            "change",
            event => {

                const file =
                    event.target.files[0];

                if (!file) {
                    return;
                }


                if (!file.type.startsWith("image/")) {

                    showToast(
                        "Please select an image."
                    );

                    return;

                }


                const reader =
                    new FileReader();


                reader.onload = function(event) {

                    currentPhoto =
                        event.target.result;


                    if (photoPreview) {

                        photoPreview.innerHTML = `

                            <img
                                src="${currentPhoto}"
                                alt="Profile Photo"
                            >

                        `;

                    }


                    updateResumePreview();

                    updateProgress();

                    showToast(
                        "Profile photo added."
                    );

                };


                reader.readAsDataURL(file);

            }
        );

    }


    /* =====================================================
       EXPERIENCE DATA
       ===================================================== */

    function getExperienceData() {

        const cards =
            document.querySelectorAll(
                ".experience-card"
            );


        return Array.from(cards)

            .map(card => {

                return {

                    job:
                        card.querySelector(
                            ".experience-job"
                        )?.value.trim() || "",

                    company:
                        card.querySelector(
                            ".experience-company"
                        )?.value.trim() || "",

                    start:
                        card.querySelector(
                            ".experience-start"
                        )?.value.trim() || "",

                    end:
                        card.querySelector(
                            ".experience-end"
                        )?.value.trim() || "",

                    description:
                        card.querySelector(
                            ".experience-description"
                        )?.value.trim() || ""

                };

            })

            .filter(item =>

                item.job ||
                item.company ||
                item.description

            );

    }


    /* =====================================================
       EDUCATION DATA
       ===================================================== */

    function getEducationData() {

        const cards =
            document.querySelectorAll(
                ".education-card"
            );


        return Array.from(cards)

            .map(card => {

                return {

                    degree:
                        card.querySelector(
                            ".education-degree"
                        )?.value.trim() || "",

                    institution:
                        card.querySelector(
                            ".education-institution"
                        )?.value.trim() || "",

                    start:
                        card.querySelector(
                            ".education-start"
                        )?.value.trim() || "",

                    end:
                        card.querySelector(
                            ".education-end"
                        )?.value.trim() || "",

                    grade:
                        card.querySelector(
                            ".education-grade"
                        )?.value.trim() || ""

                };

            })

            .filter(item =>

                item.degree ||
                item.institution

            );

    }


    /* =====================================================
       PROJECT DATA
       ===================================================== */

    function getProjectData() {

        const cards =
            document.querySelectorAll(
                ".project-card"
            );


        return Array.from(cards)

            .map(card => {

                return {

                    name:
                        card.querySelector(
                            ".project-name"
                        )?.value.trim() || "",

                    tech:
                        card.querySelector(
                            ".project-tech"
                        )?.value.trim() || "",

                    description:
                        card.querySelector(
                            ".project-description"
                        )?.value.trim() || "",

                    link:
                        card.querySelector(
                            ".project-link"
                        )?.value.trim() || ""

                };

            })

            .filter(item =>

                item.name ||
                item.description

            );

    }


    /* =====================================================
       GET RESUME DATA
       ===================================================== */

    function getResumeData() {

        return {

            name:
                document.getElementById("name")
                    ?.value.trim() || "",

            jobTitle:
                document.getElementById("jobTitle")
                    ?.value.trim() || "",

            email:
                document.getElementById("email")
                    ?.value.trim() || "",

            phone:
                document.getElementById("phone")
                    ?.value.trim() || "",

            address:
                document.getElementById("address")
                    ?.value.trim() || "",

            linkedin:
                document.getElementById("linkedin")
                    ?.value.trim() || "",

            github:
                document.getElementById("github")
                    ?.value.trim() || "",

            summary:
                summary?.value.trim() || "",

            skills:
                skills?.value.trim() || "",

            languages:
                document.getElementById("languages")
                    ?.value.trim() || "",

            certifications:
                document.getElementById("certifications")
                    ?.value.trim() || "",

            achievements:
                document.getElementById("achievements")
                    ?.value.trim() || "",

            experience:
                getExperienceData(),

            education:
                getEducationData(),

            projects:
                getProjectData()

        };

    }


    /* =====================================================
       BUILD SKILLS
       ===================================================== */

    function buildSkillsHTML(skillsText) {

        const skillList =
            skillsText
                .split("\n")
                .map(skill => skill.trim())
                .filter(Boolean);


        if (!skillList.length) {
            return "";
        }


        return `

            <div class="resume-block">

                <div class="resume-block-title">
                    Skills
                </div>

                <ul class="resume-list">

                    ${skillList
                        .map(skill => `
                            <li>
                                ${escapeHTML(skill)}
                            </li>
                        `)
                        .join("")}

                </ul>

            </div>

        `;

    }


    /* =====================================================
       BUILD EXPERIENCE
       ===================================================== */

    function buildExperienceHTML(experience) {

        if (!experience.length) {
            return "";
        }


        return `

            <div class="resume-block">

                <div class="resume-block-title">
                    Experience
                </div>

                ${experience.map(item => `

                    <div class="resume-item">

                        <div class="resume-item-title">
                            ${escapeHTML(item.job)}
                        </div>

                        <div class="resume-item-subtitle">
                            ${escapeHTML(item.company)}
                        </div>

                        <div class="resume-item-date">

                            ${escapeHTML(item.start)}

                            ${
                                item.start || item.end
                                    ? " — "
                                    : ""
                            }

                            ${escapeHTML(item.end)}

                        </div>

                        <div class="resume-item-description">

                            ${textToHTML(
                                item.description
                            )}

                        </div>

                    </div>

                `).join("")}

            </div>

        `;

    }


    /* =====================================================
       BUILD EDUCATION
       ===================================================== */

    function buildEducationHTML(education) {

        if (!education.length) {
            return "";
        }


        return `

            <div class="resume-block">

                <div class="resume-block-title">
                    Education
                </div>

                ${education.map(item => `

                    <div class="resume-item">

                        <div class="resume-item-title">
                            ${escapeHTML(item.degree)}
                        </div>

                        <div class="resume-item-subtitle">
                            ${escapeHTML(item.institution)}
                        </div>

                        <div class="resume-item-date">

                            ${escapeHTML(item.start)}

                            ${
                                item.start || item.end
                                    ? " — "
                                    : ""
                            }

                            ${escapeHTML(item.end)}

                        </div>

                        ${
                            item.grade
                                ? `
                                    <div class="resume-item-description">

                                        ${escapeHTML(
                                            item.grade
                                        )}

                                    </div>
                                `
                                : ""
                        }

                    </div>

                `).join("")}

            </div>

        `;

    }


    /* =====================================================
       BUILD PROJECTS
       ===================================================== */

    function buildProjectsHTML(projects) {

        if (!projects.length) {
            return "";
        }


        return `

            <div class="resume-block">

                <div class="resume-block-title">
                    Projects
                </div>

                ${projects.map(item => `

                    <div class="resume-item">

                        <div class="resume-item-title">
                            ${escapeHTML(item.name)}
                        </div>

                        ${
                            item.tech
                                ? `
                                    <div class="resume-item-subtitle">

                                        ${escapeHTML(
                                            item.tech
                                        )}

                                    </div>
                                `
                                : ""
                        }

                        <div class="resume-item-description">

                            ${textToHTML(
                                item.description
                            )}

                        </div>

                        ${
                            item.link
                                ? `
                                    <div class="resume-item-date">

                                        ${escapeHTML(
                                            item.link
                                        )}

                                    </div>
                                `
                                : ""
                        }

                    </div>

                `).join("")}

            </div>

        `;

    }


    /* =====================================================
       LIST SECTION
       ===================================================== */

    function buildListSection(title, text) {

        if (!text) {
            return "";
        }


        const items =
            text
                .split("\n")
                .map(item => item.trim())
                .filter(Boolean);


        if (!items.length) {
            return "";
        }


        return `

            <div class="resume-block">

                <div class="resume-block-title">
                    ${title}
                </div>

                <ul class="resume-list">

                    ${items
                        .map(item => `
                            <li>
                                ${escapeHTML(item)}
                            </li>
                        `)
                        .join("")}

                </ul>

            </div>

        `;

    }


    /* =====================================================
       UPDATE RESUME PREVIEW
       ===================================================== */

    function updateResumePreview() {

        if (!resumePreview) {
            return;
        }


        const data =
            getResumeData();


        const template =
            templateSelect?.value || "modern";


        const name =
            data.name || "Your Name";


        const jobTitle =
            data.jobTitle ||
            "Professional Title";


        const contactItems = [];


        if (data.email) {

            contactItems.push(
                escapeHTML(data.email)
            );

        }


        if (data.phone) {

            contactItems.push(
                escapeHTML(data.phone)
            );

        }


        if (data.address) {

            contactItems.push(
                escapeHTML(data.address)
            );

        }


        if (data.linkedin) {

            contactItems.push(
                escapeHTML(data.linkedin)
            );

        }


        if (data.github) {

            contactItems.push(
                escapeHTML(data.github)
            );

        }


        const contactHTML =
            contactItems.length

                ? `

                    <div class="resume-contact">

                        ${contactItems
                            .map(item => `
                                <span>
                                    ${item}
                                </span>
                            `)
                            .join("")}

                    </div>

                `

                : "";


        const summaryHTML =
            data.summary

                ? `

                    <div class="resume-block">

                        <div class="resume-block-title">
                            Professional Summary
                        </div>

                        <p>
                            ${textToHTML(
                                data.summary
                            )}
                        </p>

                    </div>

                `

                : "";


        const certificationsHTML =
            buildListSection(
                "Certifications",
                data.certifications
            );


        const languagesHTML =
            buildListSection(
                "Languages",
                data.languages
            );


        const achievementsHTML =
            buildListSection(
                "Achievements",
                data.achievements
            );


        const photoHTML =
            currentPhoto

                ? `

                    <img
                        src="${currentPhoto}"
                        class="resume-photo"
                        alt="Profile Photo"
                    >

                `

                : "";


        resumePreview.className =
            `resume-paper template-${template}`;


        resumePreview.innerHTML = `

            ${photoHTML}

            <h1 class="resume-name">
                ${escapeHTML(name)}
            </h1>

            <div class="resume-job">
                ${escapeHTML(jobTitle)}
            </div>

            ${contactHTML}

            <div class="resume-divider"></div>

            ${summaryHTML}

            ${buildExperienceHTML(
                data.experience
            )}

            ${buildEducationHTML(
                data.education
            )}

            ${buildSkillsHTML(
                data.skills
            )}

            ${buildProjectsHTML(
                data.projects
            )}

            ${certificationsHTML}

            ${languagesHTML}

            ${achievementsHTML}

        `;

    }


    /* =====================================================
       LIVE PREVIEW
       ===================================================== */

    document.addEventListener(
        "input",
        event => {

            if (
                event.target.matches(
                    "input, textarea"
                )
            ) {

                updateResumePreview();

                updateProgress();

            }

        }
    );


    /* =====================================================
       SUMMARY COUNT
       ===================================================== */

    function updateSummaryCount() {

        if (!summaryCount || !summary) {
            return;
        }


        const length =
            summary.value.length;


        summaryCount.textContent =
            `${length} / 500`;


        if (length > 500) {

            summaryCount.style.color =
                "#dc2626";

        } else {

            summaryCount.style.color =
                "";

        }

    }


    if (summary) {

        summary.addEventListener(
            "input",
            updateSummaryCount
        );

    }


    /* =====================================================
       SKILLS COUNT
       ===================================================== */

    function updateSkillsCount() {

        if (!skillsCount || !skills) {
            return;
        }


        const skillList =
            skills.value
                .split("\n")
                .map(skill => skill.trim())
                .filter(Boolean);


        skillsCount.textContent =
            `${skillList.length} skills`;

    }


    if (skills) {

        skills.addEventListener(
            "input",
            updateSkillsCount
        );

    }


    /* =====================================================
       ADD EXPERIENCE
       ===================================================== */

    if (addExperienceBtn) {

        addExperienceBtn.addEventListener(
            "click",
            () => {

                experienceCounter++;


                const card =
                    document.createElement(
                        "div"
                    );


                card.className =
                    "dynamic-card experience-card";


                card.innerHTML = `

                    <div class="card-header">

                        <h3>
                            Experience #${experienceCounter}
                        </h3>

                        <button
                            class="remove-btn"
                            type="button"
                        >
                            Remove
                        </button>

                    </div>

                    <div class="form-grid">

                        <div class="input-group">

                            <label>
                                Job Title
                            </label>

                            <input
                                type="text"
                                class="experience-job"
                                placeholder="Software Developer"
                            >

                        </div>

                        <div class="input-group">

                            <label>
                                Company
                            </label>

                            <input
                                type="text"
                                class="experience-company"
                                placeholder="ABC Technologies"
                            >

                        </div>

                        <div class="input-group">

                            <label>
                                Start Date
                            </label>

                            <input
                                type="text"
                                class="experience-start"
                                placeholder="Jan 2025"
                            >

                        </div>

                        <div class="input-group">

                            <label>
                                End Date
                            </label>

                            <input
                                type="text"
                                class="experience-end"
                                placeholder="Present"
                            >

                        </div>

                        <div class="input-group full-width">

                            <label>
                                Description
                            </label>

                            <textarea
                                class="experience-description"
                                rows="5"
                                placeholder="Describe your responsibilities and achievements..."
                            ></textarea>

                        </div>

                    </div>

                    <button
                        class="ai-small-btn improve-experience"
                        type="button"
                    >
                        ✨ Improve with AI
                    </button>

                `;


                experienceContainer.appendChild(
                    card
                );


                updateResumePreview();

                updateProgress();


                showToast(
                    "Experience added."
                );

            }
        );

    }


    /* =====================================================
       ADD EDUCATION
       ===================================================== */

    if (addEducationBtn) {

        addEducationBtn.addEventListener(
            "click",
            () => {

                educationCounter++;


                const card =
                    document.createElement(
                        "div"
                    );


                card.className =
                    "dynamic-card education-card";


                card.innerHTML = `

                    <div class="card-header">

                        <h3>
                            Education #${educationCounter}
                        </h3>

                        <button
                            class="remove-btn"
                            type="button"
                        >
                            Remove
                        </button>

                    </div>

                    <div class="form-grid">

                        <div class="input-group">

                            <label>
                                Degree / Course
                            </label>

                            <input
                                type="text"
                                class="education-degree"
                                placeholder="Bachelor of Technology"
                            >

                        </div>

                        <div class="input-group">

                            <label>
                                Institution
                            </label>

                            <input
                                type="text"
                                class="education-institution"
                                placeholder="ABC University"
                            >

                        </div>

                        <div class="input-group">

                            <label>
                                Start Year
                            </label>

                            <input
                                type="text"
                                class="education-start"
                                placeholder="2022"
                            >

                        </div>

                        <div class="input-group">

                            <label>
                                End Year
                            </label>

                            <input
                                type="text"
                                class="education-end"
                                placeholder="2026"
                            >

                        </div>

                        <div class="input-group">

                            <label>
                                Grade / CGPA
                            </label>

                            <input
                                type="text"
                                class="education-grade"
                                placeholder="8.5 CGPA"
                            >

                        </div>

                    </div>

                `;


                educationContainer.appendChild(
                    card
                );


                updateResumePreview();

                updateProgress();


                showToast(
                    "Education added."
                );

            }
        );

    }


    /* =====================================================
       ADD PROJECT
       ===================================================== */

    if (addProjectBtn) {

        addProjectBtn.addEventListener(
            "click",
            () => {

                projectCounter++;


                const card =
                    document.createElement(
                        "div"
                    );


                card.className =
                    "dynamic-card project-card";


                card.innerHTML = `

                    <div class="card-header">

                        <h3>
                            Project #${projectCounter}
                        </h3>

                        <button
                            class="remove-btn"
                            type="button"
                        >
                            Remove
                        </button>

                    </div>

                    <div class="form-grid">

                        <div class="input-group">

                            <label>
                                Project Name
                            </label>

                            <input
                                type="text"
                                class="project-name"
                                placeholder="AI Resume Builder"
                            >

                        </div>

                        <div class="input-group">

                            <label>
                                Technologies
                            </label>

                            <input
                                type="text"
                                class="project-tech"
                                placeholder="Python, Flask, JavaScript, SQL"
                            >

                        </div>

                        <div class="input-group full-width">

                            <label>
                                Project Description
                            </label>

                            <textarea
                                class="project-description"
                                rows="5"
                                placeholder="Describe your project..."
                            ></textarea>

                        </div>

                        <div class="input-group">

                            <label>
                                Project Link
                            </label>

                            <input
                                type="text"
                                class="project-link"
                                placeholder="github.com/johndoe/project"
                            >

                        </div>

                    </div>

                    <button
                        class="ai-small-btn improve-project"
                        type="button"
                    >
                        ✨ Improve with AI
                    </button>

                `;


                projectsContainer.appendChild(
                    card
                );


                updateResumePreview();

                updateProgress();


                showToast(
                    "Project added."
                );

            }
        );

    }


    /* =====================================================
       REMOVE DYNAMIC SECTIONS
       ===================================================== */

    document.addEventListener(
        "click",
        event => {

            if (
                !event.target.classList.contains(
                    "remove-btn"
                )
            ) {

                return;

            }


            const card =
                event.target.closest(
                    ".dynamic-card"
                );


            if (!card) {
                return;
            }


            const container =
                card.parentElement;


            const cards =
                container.querySelectorAll(
                    ".dynamic-card"
                );


            if (cards.length <= 1) {

                showToast(
                    "At least one section is required."
                );

                return;

            }


            card.remove();


            updateResumePreview();

            updateProgress();


            showToast(
                "Section removed."
            );

        }
    );


    /* =====================================================
       TEMPLATE
       ===================================================== */

    if (templateSelect) {

        templateSelect.addEventListener(
            "change",
            () => {

                updateResumePreview();

                showToast(
                    "Template changed."
                );

            }
        );

    }


    /* =====================================================
       DARK MODE
       ===================================================== */

    if (themeBtn) {

        themeBtn.addEventListener(
            "click",
            () => {

                document.body.classList.toggle(
                    "dark"
                );


                const dark =
                    document.body.classList.contains(
                        "dark"
                    );


                localStorage.setItem(
                    "resumeTheme",
                    dark
                        ? "dark"
                        : "light"
                );


                showToast(
                    dark
                        ? "Dark mode enabled."
                        : "Light mode enabled."
                );

            }
        );

    }


    /* =====================================================
       LOAD DARK MODE
       ===================================================== */

    if (
        localStorage.getItem(
            "resumeTheme"
        ) === "dark"
    ) {

        document.body.classList.add(
            "dark"
        );

    }


    /* =====================================================
       REAL FLASK AI SUMMARY
       ===================================================== */

    if (aiSummaryBtn) {

        aiSummaryBtn.addEventListener(
            "click",
            async () => {

                const summaryText =
                    summary.value.trim();


                if (!summaryText) {

                    showToast(
                        "Write a summary first."
                    );

                    return;

                }


                aiSummaryBtn.disabled =
                    true;

                aiSummaryBtn.textContent =
                    "✨ Improving...";


                try {

                    const response =
                        await fetch(
                            `${API_URL}/api/improve-summary`,
                            {

                                method: "POST",

                                headers: {
                                    "Content-Type":
                                        "application/json"
                                },

                                body:
                                    JSON.stringify({
                                        summary:
                                            summaryText
                                    })

                            }
                        );


                    const data =
                        await response.json();


                    if (!response.ok) {

                        throw new Error(
                            data.error ||
                            "Server error"
                        );

                    }


                    summary.value =
                        data.result;


                    updateSummaryCount();

                    updateResumePreview();

                    updateProgress();


                    showToast(
                        "AI improved your summary."
                    );

                }

                catch (error) {

                    console.error(
                        "AI Summary Error:",
                        error
                    );


                    showToast(
                        "Could not connect to Flask."
                    );

                }

                finally {

                    aiSummaryBtn.disabled =
                        false;

                    aiSummaryBtn.textContent =
                        "✨ Improve with AI";

                }

            }
        );

    }


    /* =====================================================
       AI SKILLS
       ===================================================== */

    if (aiSkillsBtn) {

        aiSkillsBtn.addEventListener(
            "click",
            () => {

                const currentSkills =
                    skills.value
                        .split("\n")
                        .map(
                            skill =>
                                skill.trim()
                        )
                        .filter(Boolean);


                const suggestions = [

                    "Python",

                    "JavaScript",

                    "HTML",

                    "CSS",

                    "SQL",

                    "Git",

                    "GitHub",

                    "REST APIs",

                    "Problem Solving",

                    "Communication",

                    "Teamwork",

                    "Data Analysis"

                ];


                skillSuggestions.innerHTML =
                    "";


                suggestions.forEach(
                    skill => {

                        if (
                            currentSkills.includes(
                                skill
                            )
                        ) {

                            return;

                        }


                        const chip =
                            document.createElement(
                                "button"
                            );


                        chip.type =
                            "button";


                        chip.className =
                            "skill-chip";


                        chip.textContent =
                            `+ ${skill}`;


                        chip.addEventListener(
                            "click",
                            () => {

                                const existing =
                                    skills.value
                                        .trim();


                                skills.value =
                                    existing
                                        ? `${existing}\n${skill}`
                                        : skill;


                                updateSkillsCount();

                                updateResumePreview();

                                updateProgress();


                                chip.remove();


                                showToast(
                                    `${skill} added.`
                                );

                            }
                        );


                        skillSuggestions.appendChild(
                            chip
                        );

                    }
                );


                if (
                    !skillSuggestions.children.length
                ) {

                    showToast(
                        "All suggested skills are already added."
                    );

                    return;

                }


                showToast(
                    "Skill suggestions generated."
                );

            }
        );

    }


    /* =====================================================
       IMPROVE EXPERIENCE / PROJECT WITH FLASK
       ===================================================== */

    document.addEventListener(
        "click",
        async event => {


            /* =========================
               EXPERIENCE
               ========================= */

            if (
                event.target.classList.contains(
                    "improve-experience"
                )
            ) {

                const button =
                    event.target;


                const card =
                    button.closest(
                        ".experience-card"
                    );


                const textarea =
                    card.querySelector(
                        ".experience-description"
                    );


                const text =
                    textarea.value.trim();


                if (!text) {

                    showToast(
                        "Write your experience first."
                    );

                    return;

                }


                button.disabled =
                    true;

                button.textContent =
                    "✨ Improving...";


                try {

                    const response =
                        await fetch(
                            `${API_URL}/api/improve-experience`,
                            {

                                method: "POST",

                                headers: {
                                    "Content-Type":
                                        "application/json"
                                },

                                body:
                                    JSON.stringify({
                                        experience:
                                            text
                                    })

                            }
                        );


                    const data =
                        await response.json();


                    if (!response.ok) {

                        throw new Error(
                            data.error ||
                            "Server error"
                        );

                    }


                    textarea.value =
                        data.result;


                    updateResumePreview();


                    showToast(
                        "Experience improved."
                    );

                }

                catch (error) {

                    console.error(
                        "Experience AI Error:",
                        error
                    );


                    showToast(
                        "Could not connect to Flask."
                    );

                }

                finally {

                    button.disabled =
                        false;

                    button.textContent =
                        "✨ Improve with AI";

                }

            }


            /* =========================
               PROJECT
               ========================= */

            if (
                event.target.classList.contains(
                    "improve-project"
                )
            ) {

                const button =
                    event.target;


                const card =
                    button.closest(
                        ".project-card"
                    );


                const textarea =
                    card.querySelector(
                        ".project-description"
                    );


                const text =
                    textarea.value.trim();


                if (!text) {

                    showToast(
                        "Write your project description first."
                    );

                    return;

                }


                button.disabled =
                    true;

                button.textContent =
                    "✨ Improving...";


                try {

                    const response =
                        await fetch(
                            `${API_URL}/api/improve-project`,
                            {

                                method: "POST",

                                headers: {
                                    "Content-Type":
                                        "application/json"
                                },

                                body:
                                    JSON.stringify({
                                        project:
                                            text
                                    })

                            }
                        );


                    const data =
                        await response.json();


                    if (!response.ok) {

                        throw new Error(
                            data.error ||
                            "Server error"
                        );

                    }


                    textarea.value =
                        data.result;


                    updateResumePreview();


                    showToast(
                        "Project improved."
                    );

                }

                catch (error) {

                    console.error(
                        "Project AI Error:",
                        error
                    );


                    showToast(
                        "Could not connect to Flask."
                    );

                }

                finally {

                    button.disabled =
                        false;

                    button.textContent =
                        "✨ Improve with AI";

                }

            }

        }
    );


    /* =====================================================
       PROGRESS BAR
       ===================================================== */

    function updateProgress() {

        const ids = [

            "name",

            "jobTitle",

            "email",

            "phone",

            "address",

            "summary",

            "skills",

            "languages",

            "certifications",

            "achievements"

        ];


        let completed = 0;


        ids.forEach(id => {

            const field =
                document.getElementById(id);


            if (
                field &&
                field.value.trim()
            ) {

                completed++;

            }

        });


        const total =
            ids.length + 3;


        if (
            getExperienceData().length
        ) {

            completed++;

        }


        if (
            getEducationData().length
        ) {

            completed++;

        }


        if (
            getProjectData().length
        ) {

            completed++;

        }


        const percentage =
            Math.min(
                100,
                Math.round(
                    (completed / total) * 100
                )
            );


        if (progressFill) {

            progressFill.style.width =
                `${percentage}%`;

        }


        if (progressPercent) {

            progressPercent.textContent =
                `${percentage}%`;

        }

    }


    /* =====================================================
       ZOOM
       ===================================================== */

    function applyZoom() {

        if (!resumePreview) {
            return;
        }


        if (
            window.innerWidth <= 650
        ) {

            return;

        }


        resumePreview.style.transform =
            `scale(${currentZoom})`;


        if (zoomLevel) {

            zoomLevel.textContent =
                `${Math.round(
                    currentZoom * 100
                )}%`;

        }

    }


    if (zoomIn) {

        zoomIn.addEventListener(
            "click",
            () => {

                if (
                    currentZoom < 1.5
                ) {

                    currentZoom += 0.1;

                    applyZoom();

                }

            }
        );

    }


    if (zoomOut) {

        zoomOut.addEventListener(
            "click",
            () => {

                if (
                    currentZoom > 0.6
                ) {

                    currentZoom -= 0.1;

                    applyZoom();

                }

            }
        );

    }


    /* =====================================================
       GENERATE RESUME
       ===================================================== */

    if (generateBtn) {

        generateBtn.addEventListener(
            "click",
            () => {

                const data =
                    getResumeData();


                if (!data.name) {

                    showToast(
                        "Please enter your full name."
                    );

                    showSection(
                        "personal"
                    );

                    document
                        .getElementById("name")
                        ?.focus();

                    return;

                }


                if (!data.email) {

                    showToast(
                        "Please enter your email."
                    );

                    showSection(
                        "personal"
                    );

                    document
                        .getElementById("email")
                        ?.focus();

                    return;

                }


                if (!data.phone) {

                    showToast(
                        "Please enter your phone number."
                    );

                    showSection(
                        "personal"
                    );

                    document
                        .getElementById("phone")
                        ?.focus();

                    return;

                }


                updateResumePreview();


                showToast(
                    "Resume generated successfully!"
                );


                document
                    .querySelector(
                        ".preview-panel"
                    )
                    ?.scrollIntoView({
                        behavior: "smooth"
                    });

            }
        );

    }


    /* =====================================================
       RESET
       ===================================================== */

    if (resetBtn) {

        resetBtn.addEventListener(
            "click",
            () => {

                const confirmed =
                    confirm(
                        "Are you sure you want to start a new resume? All current information will be cleared."
                    );


                if (!confirmed) {
                    return;
                }


                document
                    .querySelectorAll(
                        "input, textarea"
                    )
                    .forEach(field => {

                        if (
                            field.type !==
                            "file"
                        ) {

                            field.value =
                                "";

                        }

                    });


                if (profileImage) {

                    profileImage.value =
                        "";

                }


                currentPhoto =
                    "";


                if (photoPreview) {

                    photoPreview.innerHTML =
                        "<span>👤</span>";

                }


                experienceCounter =
                    1;

                educationCounter =
                    1;

                projectCounter =
                    1;


                currentZoom =
                    1;


                updateSummaryCount();

                updateSkillsCount();

                updateProgress();

                updateResumePreview();

                applyZoom();

                showSection(
                    "personal"
                );


                showToast(
                    "New resume started."
                );

            }
        );

    }


    /* =====================================================
       PDF DOWNLOAD
       ===================================================== */

    if (downloadBtn) {

        downloadBtn.addEventListener(
            "click",
            async () => {

                const data =
                    getResumeData();


                if (!data.name) {

                    showToast(
                        "Please enter your name first."
                    );

                    showSection(
                        "personal"
                    );

                    return;

                }


                if (
                    typeof window.jspdf ===
                    "undefined"
                ) {

                    showToast(
                        "PDF library is not loaded."
                    );

                    return;

                }


                showToast(
                    "Preparing your PDF..."
                );


                try {

                    const {
                        jsPDF
                    } = window.jspdf;


                    const pdf =
                        new jsPDF({

                            orientation:
                                "portrait",

                            unit:
                                "mm",

                            format:
                                "a4"

                        });


                    const pageWidth =
                        pdf.internal.pageSize
                            .getWidth();


                    const pageHeight =
                        pdf.internal.pageSize
                            .getHeight();


                    const margin =
                        18;


                    let y = 20;


                    /* NAME */

                    pdf.setFont(
                        "helvetica",
                        "bold"
                    );


                    pdf.setFontSize(
                        22
                    );


                    pdf.setTextColor(
                        15,
                        23,
                        42
                    );


                    pdf.text(
                        data.name,
                        margin,
                        y
                    );


                    y += 8;


                    /* JOB TITLE */

                    if (
                        data.jobTitle
                    ) {

                        pdf.setFont(
                            "helvetica",
                            "normal"
                        );


                        pdf.setFontSize(
                            11
                        );


                        pdf.setTextColor(
                            37,
                            99,
                            235
                        );


                        pdf.text(
                            data.jobTitle,
                            margin,
                            y
                        );


                        y += 7;

                    }


                    /* CONTACT */

                    const contact =
                        [

                            data.email,

                            data.phone,

                            data.address

                        ]
                        .filter(Boolean)
                        .join("  |  ");


                    if (contact) {

                        pdf.setFontSize(
                            8
                        );


                        pdf.setTextColor(
                            100,
                            116,
                            139
                        );


                        const contactLines =
                            pdf.splitTextToSize(
                                contact,
                                pageWidth -
                                margin * 2
                            );


                        pdf.text(
                            contactLines,
                            margin,
                            y
                        );


                        y +=
                            contactLines.length *
                            4;

                    }


                    y += 3;


                    /* DIVIDER */

                    pdf.setDrawColor(
                        37,
                        99,
                        235
                    );


                    pdf.line(
                        margin,
                        y,
                        pageWidth -
                        margin,
                        y
                    );


                    y += 9;


                    /* SECTION HELPER */

                    function addSection(
                        title,
                        content
                    ) {

                        if (!content) {
                            return;
                        }


                        if (
                            y >
                            pageHeight - 35
                        ) {

                            pdf.addPage();

                            y = 20;

                        }


                        pdf.setFont(
                            "helvetica",
                            "bold"
                        );


                        pdf.setFontSize(
                            10
                        );


                        pdf.setTextColor(
                            37,
                            99,
                            235
                        );


                        pdf.text(
                            title.toUpperCase(),
                            margin,
                            y
                        );


                        y += 6;


                        pdf.setFont(
                            "helvetica",
                            "normal"
                        );


                        pdf.setFontSize(
                            9
                        );


                        pdf.setTextColor(
                            71,
                            85,
                            105
                        );


                        const lines =
                            pdf.splitTextToSize(
                                content,
                                pageWidth -
                                margin * 2
                            );


                        lines.forEach(
                            line => {

                                if (
                                    y >
                                    pageHeight - 20
                                ) {

                                    pdf.addPage();

                                    y = 20;

                                }


                                pdf.text(
                                    line,
                                    margin,
                                    y
                                );


                                y += 4.5;

                            }
                        );


                        y += 5;

                    }


                    /* SUMMARY */

                    addSection(
                        "Professional Summary",
                        data.summary
                    );


                    /* EXPERIENCE */

                    if (
                        data.experience.length
                    ) {

                        let content =
                            "";


                        data.experience
                            .forEach(item => {

                                content +=
                                    `${item.job || ""}\n`;

                                content +=
                                    `${item.company || ""}`;


                                if (
                                    item.start ||
                                    item.end
                                ) {

                                    content +=
                                        ` | ${item.start || ""} - ${item.end || ""}`;

                                }


                                content +=
                                    "\n";


                                content +=
                                    `${item.description || ""}\n\n`;

                            });


                        addSection(
                            "Experience",
                            content
                        );

                    }


                    /* EDUCATION */

                    if (
                        data.education.length
                    ) {

                        let content =
                            "";


                        data.education
                            .forEach(item => {

                                content +=
                                    `${item.degree || ""}\n`;

                                content +=
                                    `${item.institution || ""}`;


                                if (
                                    item.start ||
                                    item.end
                                ) {

                                    content +=
                                        ` | ${item.start || ""} - ${item.end || ""}`;

                                }


                                if (
                                    item.grade
                                ) {

                                    content +=
                                        ` | ${item.grade}`;

                                }


                                content +=
                                    "\n\n";

                            });


                        addSection(
                            "Education",
                            content
                        );

                    }


                    /* SKILLS */

                    addSection(
                        "Skills",
                        data.skills
                    );


                    /* PROJECTS */

                    if (
                        data.projects.length
                    ) {

                        let content =
                            "";


                        data.projects
                            .forEach(item => {

                                content +=
                                    `${item.name || ""}\n`;


                                if (
                                    item.tech
                                ) {

                                    content +=
                                        `Technologies: ${item.tech}\n`;

                                }


                                content +=
                                    `${item.description || ""}\n\n`;

                            });


                        addSection(
                            "Projects",
                            content
                        );

                    }


                    /* CERTIFICATIONS */

                    addSection(
                        "Certifications",
                        data.certifications
                    );


                    /* LANGUAGES */

                    addSection(
                        "Languages",
                        data.languages
                    );


                    /* ACHIEVEMENTS */

                    addSection(
                        "Achievements",
                        data.achievements
                    );


                    /* SAVE */

                    const safeName =
                        data.name
                            .replace(
                                /[^a-z0-9]/gi,
                                "_"
                            );


                    pdf.save(
                        `${safeName}_Resume.pdf`
                    );


                    showToast(
                        "PDF downloaded successfully!"
                    );

                }

                catch (error) {

                    console.error(
                        "PDF Error:",
                        error
                    );


                    showToast(
                        "Could not create PDF."
                    );

                }

            }
        );

    }


    /* =====================================================
       INITIALIZE
       ===================================================== */

    updateSummaryCount();

    updateSkillsCount();

    updateProgress();

    updateResumePreview();

    applyZoom();

});