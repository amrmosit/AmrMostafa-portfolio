
// ==========================================
// IMAGE FOLDERS
// ==========================================

const imageFolder = "html_finalprojimages/";

const certificateFolder =
    imageFolder + "Certificates/";


// ==========================================
// SKILL ICONS
// ==========================================

const skillIcons = {

    "Python": "python.png",
    "C#": "csharp.png",
    "Java": "java.png",
    "JavaScript": "js.jpeg",
    "HTML": "html5.png",
    "CSS": "CSS3.png",
    "SQL": "sql.png",
    "XML": "xml.png",

    "React.js": "react.png",
    "Node.js": "node.png",
    "Express": "express.png",
    "Flask": "flask.png",
    "Django": "django.png",
    ".NET": "dotnet.png",
    "ASP.NET Core": "aspnetcore.png",

    "Wix": "wix.png",
    "WordPress": "wordpress.png",
    "Figma": "figma.png",
    "Balsamiq": "balsamiq.png",

    "MySQL": "mysql.png",
    "SQLite": "sqlite.png",
    "PostgreSQL": "postgresql.png",
    "MongoDB": "mongodb.png",
    "SQLAlchemy": "sqlalchemy.png",

    "Git": "git.png",
    "GitHub": "github.png",

    "REST APIs": "restful.png",
    "Postman": "postman.png",
    "OpenAPI": "openapi.png",

    "Docker": "docker.png",
    "Kubernetes": "kubernetes.png",
    "OpenShift": "openshift.png",
    "Microservices": "microservices.png",

    "Power BI": "powerbi.png",
    "Microsoft Fabric": "fabric.png",
    "Advanced Excel": "excel.png",
    "PySpark": "spark.png",
    "Redux": "redux.png",

    "Pandas": "pandas.png",
    "NumPy": "numpy.png",
    "R": "r.png",
    "Tableau": "tableau.png",
    "Jupyter Notebook": "jupyter.png",
    "Google BigQuery": "bigquery.png",
    "Spreadsheets": "spreadsheets.png",
    "Kaggle": "kaggle.png"

};


// ==========================================
// SOFTWARE DEVELOPMENT SKILLS
// ==========================================

const softwareSkills = [

    {
        category: "Programming Languages",

        skills: [
            "Python",
            "C#",
            "Java",
            "JavaScript",
            "HTML",
            "CSS",
            "SQL",
            "XML"
        ]
    },

    {
        category: "Frontend Development",

        skills: [
            "React.js",
            "Redux",
            "HTML",
            "CSS",
            "JavaScript"
        ]
    },

    {
        category: "Backend Development",

        skills: [
            "Node.js",
            "Express",
            "Django",
            "Flask",
            ".NET",
            "ASP.NET Core"
        ]
    },

    {
        category: "Databases & ORM",

        skills: [
            "MySQL",
            "SQLite",
            "PostgreSQL",
            "MongoDB",
            "SQLAlchemy"
        ]
    },

    {
        category: "APIs & Integration",

        skills: [
            "REST APIs",
            "JWT",
            "Postman",
            "OpenAPI"
        ]
    },

    {
        category: "Cloud & DevOps",

        skills: [
            "Docker",
            "Kubernetes",
            "OpenShift",
            "Microservices",
            "CI/CD",
            "IBM Cloud"
        ]
    },

    {
        category: "Version Control",

        skills: [
            "Git",
            "GitHub"
        ]
    },

    {
        category: "UI/UX & CMS",

        skills: [
            "Figma",
            "Balsamiq",
            "Wix",
            "WordPress"
        ]
    }

];


// ==========================================
// DATA ANALYTICS SKILLS
// ==========================================

const analyticsSkills = [

    {
        category: "Business Intelligence",

        skills: [
            "Power BI",
            "DAX",
            "Power Query",
            "Tableau",
            "Semantic Models"
        ]
    },

    {
        category: "Programming & Analysis",

        skills: [
            "Python",
            "SQL",
            "R",
            "Pandas",
            "NumPy",
            "Jupyter Notebook"
        ]
    },

    {
        category: "SQL & Databases",

        skills: [
            "PostgreSQL",
            "MySQL",
            "SQLite",
            "Google BigQuery",
            "T-SQL"
        ]
    },

    {
        category: "Data Visualisation",

        skills: [
            "Power BI",
            "Tableau",
            "Dashboards",
            "KPI Reporting",
            "Data Storytelling"
        ]
    },

    {
        category: "Data Engineering",

        skills: [
            "Microsoft Fabric",
            "Lakehouse",
            "Warehouse",
            "Data Factory",
            "Delta Lake",
            "ETL / ELT",
            "Medallion Architecture",
            "PySpark"
        ]
    },

    {
        category: "Spreadsheets",

        skills: [
            "Advanced Excel",
            "PivotTables",
            "Power Query",
            "Spreadsheets"
        ]
    },

    {
        category: "Data Quality & Governance",

        skills: [
            "Data Validation",
            "Data Quality",
            "Data Lineage",
            "Data Integrity",
            "Row-Level Security"
        ]
    },

    {
        category: "Analytical Methods",

        skills: [
            "Trend Analysis",
            "Exploratory Data Analysis",
            "Anomaly Identification",
            "Root Cause Analysis",
            "Performance Monitoring"
        ]
    }

];


// ==========================================
// PROFESSIONAL CERTIFICATES
// ==========================================

const certificates = {

    ibmFullStack: {

        title: "IBM Full Stack Software Developer",

        issuer: "IBM · Professional Certificate",

        date: "May 2025",

        image: "IBM IBM Full Stack Software Developer.png",

        verify:
            "https://coursera.org/verify/professional-cert/JZNWYR6S5JB8"

    },

    microsoftFabric: {

        title: "Microsoft Fabric Analytics Engineer DP-600",

        issuer: "Microsoft · Coursera Professional Certificate",

        date: "December 2026",

        image: "Microsoft Fabric Analytics Engineer DP-600.png",

        verify:
            "https://coursera.org/verify/professional-cert/UNUI9E8J7N3Z"

    },

    microsoftDataAnalysis: {

        title: "Microsoft Data Analysis with SQL, Excel & Power BI",

        issuer: "Microsoft · Specialisation",

        date: "December 2026",

        image: "Microsoft Data Analysis with SQL, Excel & Power BI.png",

        verify:
            "https://coursera.org/verify/specialization/HGDXXHNTJB96"

    },

    googleDataAnalytics: {

        title: "Google Data Analytics",

        issuer: "Google · Professional Certificate",

        date: "January 2025",

        image: "Google Data Analytics Professional Certificate.png",

        verify:
            "https://coursera.org/verify/professional-cert/XIL7X6O3RG8O"

    },

    awsCloud: {

        title: "AWS Academy Cloud Foundations",

        issuer: "AWS Academy",

        date: "",

        image:
            "AWS_Academy_Graduate___AWS_Academy_Cloud_foundation.png",

        verify: null

    }

};


// ==========================================
// CERTIFICATE DISPLAY ORDER
// ==========================================

const softwareCertificateOrder = [

    "ibmFullStack",
    "microsoftFabric",
    "microsoftDataAnalysis",
    "googleDataAnalytics",
    "awsCloud"

];


const analyticsCertificateOrder = [

    "microsoftFabric",
    "microsoftDataAnalysis",
    "googleDataAnalytics",
    "ibmFullStack",
    "awsCloud"

];


// ==========================================
// INDIVIDUAL COURSES
// ==========================================

const courseGroups = {

    ibmFullStack: {

        title: "IBM Full Stack Software Developer",

        courses: [

            {
                name: "Introduction to Software Engineering",
                image: "IBM Introduction to Software Engineering.png"
            },

            {
                name: "Introduction to Cloud Computing",
                image: "IBM Introduction to Cloud Computing.png"
            },

            {
                name: "Introduction to HTML, CSS, & JavaScript",
                image: "IBM Introduction to HTML, CSS, & JavaScript.png"
            },

            {
                name: "Getting Started with Git and GitHub",
                image: "IBM Getting Started with Git and GitHub.png"
            },

            {
                name: "Developing Front-End Apps with React",
                image: "IBM Developing Front-End Apps with React.png"
            },

            {
                name: "Developing Back-End Apps with Node.js and Express",
                image: "IBM Developing BackEnd Apps with Node.js&Express.png"
            },

            {
                name: "Python for Data Science, AI & Development",
                image: "IBM Python for Data Science, AI & Development.png"
            },

            {
                name: "Developing AI Applications with Python and Flask",
                image: "IBM Developing AI Applications with Python and Flask.png"
            },

            {
                name: "Django Application Development with SQL and Databases",
                image: "IBM Django App Dev with SQL&Databases.png"
            },

            {
                name: "Introduction to Containers w/ Docker, Kubernetes & OpenShift",
                image: "IBM Introduction to Containers with Docker, Kubernetes.png"
            },

            {
                name: "Application Development using Microservices and Serverless",
                image: "IBM Application Development using Microservices and Serverless.png"
            },

            {
                name: "Full Stack Application Development Capstone Project",
                image: "IBM Full Stack Application Development Capstone Project.png"
            },

            {
                name: "Full Stack Software Developer Assessment",
                image: "IBM Full Stack Software Developer Assessment.png"
            },

            {
                name: "Generative AI: Elevate your Software Development Career",
                image: "IBM Generative AI- Elevate your Software Development Career.png"
            },

            {
                name: "Software Developer Career Guide and Interview Preparation",
                image: "IBM Software Developer Career Guide and Interview Prep.png"
            }

        ]

    },


    // Microsoft Fabric Courses

    microsoftFabric: {

        title: "Microsoft Fabric Analytics Engineer DP-600",

        courses: [

            {
                name: "Fabric Foundations",
                image: "Microsoft Fabric Foundations.png"
            },

            {
                name: "Data Storage & Processing",
                image: "Microsoft Data Storage and Processing.png"
            },

            {
                name: "Data Factory & Orchestration",
                image: "Microsoft Data Factory and Orchestration.png"
            },

            {
                name: "Real-Time Intelligence & Semantic Modeling",
                image: "Microsoft Real-Time Intelligence and Semantic Modeling.png"
            },

            {
                name: "Security, Governance & DevOps",
                image: "Microsoft Security Governance and DevOps.png"
            },

            {
                name: "Launching Your Fabric Analytics Career",
                image: null
            }

        ]

    },


    // Microsoft Data Analysis Courses
    // Add the exact course titles and filenames here later.

    microsoftDataAnalysis: {

        title: "Microsoft Data Analysis with SQL, Excel & Power BI",

        courses: [

            {
                name: "SQL Foundations",
                image: "Microsoft SQL Foundations.png"
            },

            {
                name: "Data Manipulation and Transactions in SQL Server",
                image: "Microsoft Data Manipulation and Transactions in SQL Server.png"
            },

            {
                name: "Data Cleaning & Processing with Copilot in Excel",
                image: "Microsoft Data Cleaning and Processing with Copilot in Excel.png"
            },

            {
                name: "Advanced Data Analysis & Visualization with Copilot in Excel",
                image: "Microsoft Advanced Data Analysis and Visualization with Copilot in Excel.png"
            },

            {
                name: "Data Analysis and Visualization with Power BI",
                image: "Microsoft Data Analysis and Visualization with Power BI.png"
            }

        ]

    },


    // Google Data Analytics Courses

    googleDataAnalytics: {

        title: "Google Data Analytics",

        courses: [

            {
                name: "Foundations: Data, Data, Everywhere",
                image: "Google Foundations Data Data Everywhere.png"
            },

            {
                name: "Ask Questions to Make Data-Driven Decisions",
                image: "Google Ask Questions to Make Data-Driven Decisions.png"
            },

            {
                name: "Prepare Data for Exploration",
                image: "Google Prepare Data for Exploration.png"
            },

            {
                name: "Process Data from Dirty to Clean",
                image: "Google Process Data from Dirty to Clean.png"
            },

            {
                name: "Analyze Data to Answer Questions",
                image: "Google Analyze Data to Answer Questions.png"
            },

            {
                name: "Share Data Through the Art of Visualization",
                image: "Google Share Data Through the Art of Visualization.png"
            },

            {
                name: "Data Analysis with R Programming",
                image: "Google Data Analysis with R Programming.png"
            },

            {
                name: "Google Data Analytics Capstone: Complete a Case Study",
                image: "Google Data Analytics Capstone.png"
            }

        ]

    },


    // Additional Individual Courses

    additionalCourses: {

        title: "Additional Individual Courses",

        courses: [

            {
                name: "Introduction to Programming with C#",
                image: "Microsoft Introduction to Programming With Csharp.png"
            },

            {
                name: "Getting Started with Front-End and Web Development",
                image: "IBM Getting Started with Front-End and Web Development.png"
            },

            {
                name: "Designing User Interfaces and Experiences (UI/UX)",
                image: "IBM Designing User Interfaces and Experiences UIUX.png"
            }

        ]

    }

};


// ==========================================
// INDIVIDUAL COURSE DISPLAY ORDER
// ==========================================

const softwareCourseOrder = [

    "ibmFullStack",
    "additionalCourses",
    "microsoftFabric",
    "microsoftDataAnalysis",
    "googleDataAnalytics"

];


const analyticsCourseOrder = [

    "microsoftFabric",
    "microsoftDataAnalysis",
    "googleDataAnalytics",
    "ibmFullStack",
    "additionalCourses"

];


// ==========================================
// HELPER FUNCTIONS
// ==========================================

function createElement(tag, className, text) {

    const element = document.createElement(tag);

    if (className) {
        element.className = className;
    }

    if (text !== undefined) {
        element.textContent = text;
    }

    return element;

}


function createExternalLink(text, url) {

    const link = document.createElement("a");

    link.textContent = text;
    link.href = url;

    link.target = "_blank";
    link.rel = "noopener noreferrer";

    return link;

}


function getCertificatePath(filename) {

    return certificateFolder + encodeURIComponent(filename);

}


// ==========================================
// DISPLAY TECHNICAL SKILLS
// ==========================================

function renderSkills(career) {

    const container =
        document.getElementById("skills-container");

    if (!container) {
        return;
    }

    const selectedSkills =
        career === "analytics"
            ? analyticsSkills
            : softwareSkills;

    selectedSkills.forEach(function (group) {

        const details =
            createElement("details", "skill-circle");

        const summary =
            createElement("summary");

        const title =
            createElement("span", "", group.category);

        const expandIcon =
            createElement("span", "skill-expand", "+");

        expandIcon.setAttribute("aria-hidden", "true");

        summary.appendChild(title);
        summary.appendChild(expandIcon);

        details.appendChild(summary);

        const list =
            createElement("ul", "skill-popup");

        group.skills.forEach(function (skill) {

            const item =
                createElement("li");

            if (skillIcons[skill]) {

                const image =
                    createElement("img", "skill-icon");

                image.src =
                    imageFolder + skillIcons[skill];

                image.alt = "";

                // Hide the image if the file does not exist.
                image.addEventListener("error", function () {
                    image.hidden = true;
                });

                item.appendChild(image);

            }

            item.appendChild(
                createElement("span", "", skill)
            );

            list.appendChild(item);

        });

        details.appendChild(list);

        container.appendChild(details);

    });

    // Only one skill category remains open at a time.

    const categories =
        container.querySelectorAll(".skill-circle");

    categories.forEach(function (category) {

        category.addEventListener("toggle", function () {

            if (category.open) {

                categories.forEach(function (other) {

                    if (other !== category) {
                        other.open = false;
                    }

                });

            }

        });

    });

}


// ==========================================
// DISPLAY PROFESSIONAL CERTIFICATES
// ==========================================

function renderCertificates(career) {

    const container =
        document.getElementById("certificates-container");

    if (!container) {
        return;
    }

    const order =
        career === "analytics"
            ? analyticsCertificateOrder
            : softwareCertificateOrder;

    order.forEach(function (key) {

        const certificate =
            certificates[key];

        const card =
            createElement("article", "certificate-card");

        const info =
            createElement("div", "certificate-info");

        const links =
            createElement("div", "card-links");


        // Certificate Image

        if (certificate.image) {

            const imagePath =
                getCertificatePath(certificate.image);

            const preview =
                createExternalLink("", imagePath);

            preview.className = "certificate-preview";

            const image =
                createElement("img");

            image.src = imagePath;
            image.alt = certificate.title;
            image.loading = "lazy";

            preview.appendChild(image);
            card.appendChild(preview);

            const viewLink =
                createExternalLink(
                    "View Certificate",
                    imagePath
                );

            links.appendChild(viewLink);

            image.addEventListener("error", function () {

                preview.hidden = true;
                viewLink.hidden = true;

            });

        }


        // Certificate Information

        info.appendChild(
            createElement(
                "p",
                "meta",
                certificate.issuer
            )
        );

        info.appendChild(
            createElement(
                "h3",
                "",
                certificate.title
            )
        );

        if (certificate.date) {

            info.appendChild(
                createElement(
                    "p",
                    "meta",
                    certificate.date
                )
            );

        }


        // Verify Certificate Link

        if (certificate.verify) {

            links.appendChild(
                createExternalLink(
                    "Verify Credential",
                    certificate.verify
                )
            );

        }

        info.appendChild(links);
        card.appendChild(info);
        container.appendChild(card);

    });

}


// ==========================================
// DISPLAY INDIVIDUAL COURSES
// ==========================================

function renderCourses(career) {

    const container =
        document.getElementById("courses-container");

    if (!container) {
        return;
    }

    const order =
        career === "analytics"
            ? analyticsCourseOrder
            : softwareCourseOrder;

    order.forEach(function (key) {

        const group =
            courseGroups[key];

        // Skip programmes with no course details yet.

        if (!group || group.courses.length === 0) {
            return;
        }

        const details =
            createElement("details", "course-group");

        const summary =
            createElement("summary");

        summary.appendChild(
            createElement("span", "", group.title)
        );

        summary.appendChild(
            createElement(
                "span",
                "course-count",
                group.courses.length + " courses"
            )
        );

        details.appendChild(summary);

        const list =
            createElement("ul", "course-list");

        group.courses.forEach(function (course) {

            const item =
                createElement("li");

            item.appendChild(
                createElement("span", "", course.name)
            );

            if (course.image) {

                item.appendChild(
                    createExternalLink(
                        "View Certificate",
                        getCertificatePath(course.image)
                    )
                );

            }

            list.appendChild(item);

        });

        details.appendChild(list);
        container.appendChild(details);

    });

}


// ==========================================
// INITIALISE PORTFOLIO PAGE
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

    const career =
        document.body.dataset.career;

    if (career !== "software" &&
        career !== "analytics") {

        return;

    }

    renderSkills(career);

    renderCertificates(career);

    renderCourses(career);

});
