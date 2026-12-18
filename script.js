
/* ====== DATA (edit di sini) ====== */



const certificates = [
    {
        title: "Minecraft code blok",
        from: "Code.org",
        img: "image/sertifikat 3.jpg"
    },
    {
        title: "Minecraft code blok",
        from: "Code.org",
        img: "image/sertifikat.jpg"
    },
    {
        title: "Minecraft code blok",
        from: "Code.org",
        img: "image/sertifikat4.jpg"
    },
    {
        title: "Belajar dasar managemen proyek",
        from: "Dicoding",
        img: "image/sertifikat dicoding.jpg"
    },
    {
        title: "Kegiatan LDKM",
        from: "Sekolah",
        img: "image/sertifikat osis.jpg"
    },
    {
        title: "Pengenalan HAKI",
        from: "Sdmdigital.id",
        img: "image/sertifikat haki.jpg"
    },
     {
        title: "Software engineering",
        from: "REVEO-U",
        img: "image/serifikat 7.jpg"
    }
];


    
const projects = [
    {
        title: "LACAK SAMPAH",
        desc: "Website pemantauan dan pengelolaan sampah di lingkungan sekolah.",
        img : "image/ecosamrt.png",
        tags : ["HTML", "CSS"],
        demo : "https://ornate-mandazi-d2f835.netlify.app",
    },
    {
        title: "PRODUCTIVITY DAHSBORD",
        desc: " Website tempat untuk mengatur waktu, tugas, dan aktivitas sehari-hari agar pengguna lebih fokus dan terorganisir.",
        img : "image/kiro.png",
        tags: ["HTML", "CSS", "JavaScript"],
        demo: "https://incredible-dolphin-12b396.netlify.app",
    },
    
];

    



const hardSkills = [
    {
        name: "HTML",
        icon: "devicon-html5-plain colored"
    },
    {
        name: "CSS",
        icon: "devicon-css3-plain colored"
    },
    {
        name: "JavaScript",
        icon: "devicon-javascript-plain colored"
    },
    {
        name: "Visual Studio Code",
        icon: "devicon-vscode-plain colored"
    },
    {
        name: "Kiro",
        icon: "fa-solid fa-ghost kiro-icon"
    },
    {
        name: "Figma",
        icon: "devicon-figma-plain colored"
    },
    {
        name: "Github",
        icon: "devicon-github-original github-icon"
    },
    {
        name: "Flowgorithm",
        image: "image/images (3).png"
},
];
    
const softSkills = [
    {
        name: "Komunikasi",
        icon: "fa-solid fa-comments"
    },
    {
        name: "Kerja Sama Tim",
        icon: "fa-solid fa-people-group"
    },
    {
        name: "Manajemen Waktu",
        icon: "fa-solid fa-clock"
    },
    {
        name: "Disiplin",
        icon: "fa-solid fa-list-check"
    },
    {
        name: "Kepemimpinan",
        icon: "fa-solid fa-user-tie"
    },
    {
        name: "Tanggung Jawab",
        icon: "fa-solid fa-clipboard-check"
    },
    {
        name: "Kreativitas",
        icon: "fa-solid fa-lightbulb"
    },
    {
        name: "Problem Solving",
        icon: "fa-solid fa-puzzle-piece"
    }
];




/* ====== RENDER ====== */

const imgFallback = (emoji) =>
    `onerror="this.replaceWith(document.createTextNode('${emoji}'))"`;

document.getElementById('certGrid').innerHTML = certificates.map(c => `
    <article class="cert reveal">
        <div class="thumb">
            <img src="${c.img}" alt="${c.title}" ${imgFallback('🏅')}>
        </div>

        <h3>${c.title}</h3>
        <span>${c.from}</span>
    </article>
`).join('');
 

document.getElementById('projGrid').innerHTML = projects.map(p => `
    <article class="proj reveal">
        <div class="shot">
            <img src="${p.img}" alt="${p.title}" ${imgFallback(p.title)}>
        </div>

        <div class="body">
            <h3>${p.title}</h3>
            <p>${p.desc}</p>

            <div class="tags">
                ${(Array.isArray(p.tags) ? p.tags : []).map(t => `<span>${t}</span>`).join('')}
            </div>

            <div class="links">
                <a class="btn btn-fill" href="${p.demo}" target="_blank" rel="noopener">
                    Demo
                </a>
            </div>
        </div>
    </article>
`).join('');


/* ====== RENDER SKILLS ====== */
function renderSkill(skill) {
    return `
        <div class="chip">
            ${
                skill.image
                ? `<img src="${skill.image}" alt="${skill.name}" class="skill-icon">`
                : `<i class="${skill.icon}" aria-hidden="true"></i>`
            }
            <span>${skill.name}</span>
        </div>
    `;
}
document.getElementById("hardSkills").innerHTML =
    hardSkills.map(skill => renderSkill(skill)).join("");

document.getElementById("softSkills").innerHTML =
    softSkills.map(skill => renderSkill(skill)).join("");

/* ====== NAV ====== */

const burger = document.getElementById('burger');
const navLinks = document.getElementById('navLinks');

burger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
        navLinks.classList.remove('open');
    });
});

const sections = document.querySelectorAll('section[id]');
const links = navLinks.querySelectorAll('a');

const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            links.forEach(l => {
                l.classList.toggle(
                    'active',
                    l.getAttribute('href') === '#' + e.target.id
                );
            });
        }
    });
}, { threshold: .5 });

sections.forEach(s => spy.observe(s));


/* ====== SCROLL REVEAL ====== */

const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            e.target.classList.add('show');
            io.unobserve(e.target);
        }
    });
}, { threshold: .15 });

document.querySelectorAll('.reveal').forEach(el => io.observe(el));
