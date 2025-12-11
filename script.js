
const courses = {"Information Technology": ["Software Development / Programming (Python, JavaScript, Java, C#)",
    "Data Science & Data Analysis (SQL, Python, R, Power BI)",
    "Cybersecurity Fundamentals & Ethical Hacking",
    "Cloud Computing & Platforms (AWS, Azure, Huawei Cloud)"],
    "Health Sciences & Allied Health": [
    "Nursing (General, ICU, Community Healthcare)",
    "Medical Radiography & Sonography",
    "Physiotherapy & Rehabilitation Sciences",
    "Medical Laboratory Science / Clinical Technology"],
    "Engineering & Technical Trades": [
    "Civil, Electrical & Mechanical Engineering",
    "Mining & Industrial Engineering",
    "Artisan & Technical Trades (Electrician, Plumber, Welder)",
    "Renewable Energy & Green Engineering"],
    "Business & Management": [
    "Project Management (PMP, Agile, SCRUM)",
    "Digital Marketing & E-Commerce",
    "Finance, Accounting & Auditing",
    "Human Resources & Leadership Development"]};

const mentorship = [
    "Lungile Kunene - Junior Data Analysist",
    "Thandiwe Moyo - Digital Marketing Specialist.",
    "Sipho Dlamini - Electrical Engineer.",
    "Dr. Lindiwe Mthethwa – Professional Nurse (ICU & Community Health)"];

const gigs = {
    "Information Technology & Communication": [
        {title: "Build a simple business website",
        pay: "R800 – R2000",
        type: "Freelance"
        },
        {title: "Create a personal CV/Portfolio website",
        pay: "R300 – R900",
        type: "Part-Time"
        },
        {title: "Router & WiFi Setup",
        pay: "R150 – R300",
        type: "Service"},
        {title: "Laptop/Computer Troubleshooting",
        pay: "R100 – R350",
        type: "Quick Task"}],
        "Health Sciences & Allied Health" : [
        {title: "Home Care Assistance (Non-medical)",
        pay: "R150 – R350",
        type: "Service"
        },
        {title: "First Aid Event Assistant",
        pay: "R250 – R600",
        type: "Event"
        },
        {title: "Health Awareness Content Creator",
        pay: "R100 – R300",
        type: "Creative"
        }],
        "Engineering & Technical Trades": [
        {title: "Basic Home Electrical Repairs",
        pay: "R200 – R500"},
        {title: "Plumbing Maintenance Tasks",
        pay: "R150 – R400"},
        {title: "Furniture Assembly",
        pay: "R100 – R300"}],
        "Business & Management": [
        {title: "Social Media Management for Small Businesses",
        pay: "R300 – R800"},
        {title: "Data Entry & Administrative Support",
        pay: "R150 – R400"},
        {title: "Market Research & Surveys",
        pay: "R100 – R250"}]
};

function populateContainer(containerId, data){
    const container = document.getElementById(containerId);
    container.innerHTML = ""; // Clear existing content

    if(typeof data === "object" && !Array.isArray(data)){
        //Categorize list(courses)
        for(const category in data){
            const div = document.createElement("div");
            div.className = "course-category";
           
            const h2 = document.createElement("h2");
            h2.textContent = category;
            div.appendChild(h2);

            const ul = document.createElement("ul");
            data[category].forEach(item => {
                const li = document.createElement("li");
                li.textContent = item;
                ul.appendChild(li);
            });
            div.appendChild(ul);
            container.appendChild(div);
        }
    } else{
            data.forEach(item => {
                const p = document.createElement("p");
                p.className = "card";
                p.textContent = item;
                container.appendChild(p);
            });
        }
    }
function populateGigs(containerId, data){
    const container = document.getElementById(containerId);
    container.innerHTML = ""; // Clear existing content
    for(const category in data){
        const div = document.createElement("div");
        div.className = "gig-category";
        const h2 = document.createElement("h2");
        h2.textContent = category;
        div.appendChild(h2);
        data[category].forEach(gig => {
            const gigDiv = document.createElement("div");
            gigDiv.className = "gig-card";
            const title = document.createElement("h3");
            title.textContent = gig.title;
            const pay = document.createElement("p");
            pay.textContent = `Pay: ${gig.pay}`;
            gigDiv.appendChild(title);
            gigDiv.appendChild(pay);
            if(gig.type){
                const type = document.createElement("p");
                type.textContent = `Type: ${gig.type}`;
                gigDiv.appendChild(type);
            }
            div.appendChild(gigDiv);
        });
        container.appendChild(div);
    }
}


    //show page
function showPage(pageId){
    const pages = document.querySelectorAll(".page");
    pages.forEach(page => page.classList.add("hidden"));
    document.getElementById(pageId).classList.remove("hidden");
}

//Initialize on load
window.onload = function(){
    populateContainer("courseList", courses);
    populateContainer("mentorshipList", mentorship);
    populateGigs("gigsList", gigs);
    showPage("courses"); //Show courses by default
};


      
               
        