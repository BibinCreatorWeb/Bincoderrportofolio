// ========== JAVASCRIPT ==========

// Global variables
const sassyScroll = ["Woy pelan-pelan, bacanya pake mata bukan pake jempol!", "Kejar-kejaran sama siapa bro? Scroll-nya santai aja.", "Waduh, ngebut banget scroll-nya!"];
const sassyIdle = ["Diliatin doang, sedekah kaga.", "Bengong mulu, mending donasi kopi biar melek.", "Lagi nunggu hidayah ya?"];

let lastScrollTime = 0;
let idleTimer;
let originalTitle = document.title;

// ========== UTILITY FUNCTIONS ==========

// Show toast notification
function showToast(message, isSassy = false) {
    const toast = document.getElementById("toast");
    toast.innerText = message;
    toast.style.backgroundColor = isSassy ? "#ff0000" : "#000";
    toast.className = "show";
    setTimeout(() => { toast.className = toast.className.replace("show", ""); }, 3000);
}

// Copy to clipboard
function copyToClipboard(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => { showToast(successMsg); });
    } else {
        let textArea = document.createElement("textarea");
        textArea.value = text;
        textArea.style.position = "fixed";
        textArea.style.left = "-999999px";
        textArea.style.top = "-999999px";
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        try {
            document.execCommand('copy');
            showToast(successMsg);
        } catch (err) {
            showToast("Gagal menyalin!", true);
        }
        document.body.removeChild(textArea);
    }
}

// Share portfolio
function sharePortfolio() {
    if (navigator.share) {
        navigator.share({
            title: 'BINCODER Portfolio',
            text: 'Cek jasa Web Dev dan Bot dari BinCoderr!',
            url: window.location.href
        }).then(() => showToast("Berhasil dibagikan!"))
          .catch(() => showToast("Gagal membagikan", true));
    } else {
        copyToClipboard(window.location.href, "Link portfolio disalin!");
    }
}

// ========== MODAL FUNCTIONS ==========

// Toggle donation modal
function toggleModal() {
    const modal = document.getElementById('donationModal');
    modal.style.display = (modal.style.display === 'flex') ? 'none' : 'flex';
}

// Toggle hire modal
function toggleHireModal() {
    const modal = document.getElementById('hireModal');
    modal.style.display = (modal.style.display === 'flex') ? 'none' : 'flex';
}

// Send hire request via WhatsApp
function sendHireRequest() {
    const name = document.getElementById('hireName').value;
    const project = document.getElementById('hireProject').value;
    const desc = document.getElementById('hireDesc').value;
    if(!name || !project) return showToast("Isi dulu yang bener!", true);
    const msg = `Halo BinCoderr, saya ${name}.%0A%0ASaya ingin order projek: *${project}*%0ADeskripsi: ${desc}`;
    window.open(`https://wa.me/6288269905296?text=${msg}`);
    toggleHireModal();
}

// ========== IMAGE MODAL ==========

// Open image modal
function openImageModal(imgElement) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    modalImg.src = imgElement.src;
    modal.classList.add('active');
}

// Close image modal
function closeImageModal(event) {
    if (event.target === document.getElementById('imageModal') || event.target.classList.contains('close-modal')) {
        document.getElementById('imageModal').classList.remove('active');
    }
}

// ========== PROJECT FILTER ==========

// Filter projects by category
function filterProject(category, btn) {
    const projects = document.querySelectorAll('.project-card');
    const btns = document.querySelectorAll('.tab-btn');
    
    projects.forEach(project => {
        if (category === 'all' || project.dataset.category === category) {
            project.style.display = 'block';
        } else {
            project.style.display = 'none';
        }
    });
    
    btns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    showToast("Menampilkan project " + category.toUpperCase());
}

// ========== FAQ ==========

// Toggle FAQ
function toggleFaq(el) {
    el.classList.toggle('active');
}

// ========== SERVICES ==========

// Order via WhatsApp
function orderViaWA(serviceName) {
    const msg = `Halo BinCoderr, saya tertarik dengan layanan: *${serviceName}*. Bisa diskusi lebih lanjut?`;
    window.open(`https://wa.me/6288269905296?text=${encodeURIComponent(msg)}`);
    showToast(`Memilih ${serviceName}`);
}

// Toggle extra services
function toggleServices() {
    const extraServices = document.querySelectorAll('.extra-service');
    const btn = document.getElementById('toggleServicesBtn');
    const isHidden = window.getComputedStyle(extraServices[0]).display === 'none';
    
    extraServices.forEach(service => {
        service.style.display = isHidden ? 'flex' : 'none';
    });
    
    btn.innerHTML = isHidden ? 
        '<span>👁️</span> Sembunyikan Layanan <span>▲</span>' : 
        '<span>👁️</span> Lihat Semua Layanan <span>▼</span>';
}

// ========== SCROLL TO TOP ==========

// Check scroll position
window.onscroll = function() {
    const scrollBtn = document.getElementById('scrollToTopBtn');
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        scrollBtn.classList.add('show');
    } else {
        scrollBtn.classList.remove('show');
    }
};

// Scroll to top
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ========== LIVE CHAT ==========

// Open live chat
function openLiveChat() {
    const msg = "Halo BinCoderr! Saya dari portfolio, mau tanya-tanya nih...";
    window.open(`https://wa.me/6288269905296?text=${encodeURIComponent(msg)}`);
    showToast("Membuka chat WhatsApp...");
}

// ========== GITHUB REPOS ==========

// Fetch GitHub repos
function fetchGitHubRepos() {
    fetch('https://api.github.com/users/BibinCreatorWeb/repos?sort=updated&per_page=3')
    .then(response => response.json())
    .then(data => {
        const repoContainer = document.getElementById('github-repos');
        if (data.length === 0) {
            repoContainer.innerHTML = '<div class="text-center text-gray-500">Belum ada repositori publik.</div>';
            return;
        }
        
        let html = '';
        data.forEach(repo => {
            html += `
                <div class="repo-item">
                    <div class="repo-name">📁 ${repo.name}</div>
                    <div class="repo-desc">${repo.description || 'Tidak ada deskripsi'}</div>
                    <div class="flex gap-3 mt-2 text-xs">
                        <span>⭐ ${repo.stargazers_count}</span>
                        <span>⑂ ${repo.forks_count}</span>
                    </div>
                </div>
            `;
        });
        repoContainer.innerHTML = html;
    })
    .catch(error => {
        document.getElementById('github-repos').innerHTML = '<div class="text-center text-red-500">Gagal memuat repositori.</div>';
    });
}

// ========== TOGGLE SECTIONS ==========

// Toggle section visibility
function toggleSection(sectionId) {
    const section = document.getElementById(sectionId);
    const toggleIcon = document.getElementById(sectionId === 'qrSection' ? 'qrToggle' : 'githubToggle');
    
    if (section.classList.contains('hidden-section')) {
        section.classList.remove('hidden-section');
        toggleIcon.classList.remove('rotated');
        localStorage.setItem(sectionId + '_hidden', 'false');
    } else {
        section.classList.add('hidden-section');
        toggleIcon.classList.add('rotated');
        localStorage.setItem(sectionId + '_hidden', 'true');
    }
}

// ========== RATING SYSTEM ==========

// Load saved rating
function loadSavedRating() {
    const savedRating = localStorage.getItem('bincoderRating');
    if (savedRating) {
        const stars = document.querySelectorAll('.star');
        stars.forEach((star, index) => {
            if (index < parseInt(savedRating)) {
                star.classList.add('active');
            } else {
                star.classList.remove('active');
            }
        });
    }
}

// Initialize star rating
document.querySelectorAll('.star').forEach(star => {
    star.addEventListener('click', function() {
        const rating = this.getAttribute('data-value');
        document.querySelectorAll('.star').forEach(s => s.classList.remove('active'));
        for (let i = 0; i < rating; i++) {
            document.querySelectorAll('.star')[i].classList.add('active');
        }
        localStorage.setItem('bincoderRating', rating);
        showToast(`Makasih ratingnya! (${rating}⭐)`);
    });
});

// ========== SCROLL BEHAVIOR ==========

// Check scroll speed
function checkScrollSpeed() {
    const now = Date.now();
    if (now - lastScrollTime < 20) showToast(sassyScroll[Math.floor(Math.random() * sassyScroll.length)], true);
    lastScrollTime = now;
    resetIdleTimer();
}

// Reset idle timer
function resetIdleTimer() {
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
        const rect = document.getElementById('donasi-box').getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom >= 0) showToast(sassyIdle[Math.floor(Math.random() * sassyIdle.length)], true);
    }, 8000);
}

// Copy protection
document.addEventListener('copy', (e) => {
    if (window.getSelection().toString().length > 20) {
        showToast("Ciee mau nyolong kode ya? 💀", true);
    }
});

// Tab title change
window.addEventListener("blur", () => { document.title = "Balik Lagi Yo Bro Kalo Butuh"; });
window.addEventListener("focus", () => { document.title = originalTitle; });

// ========== GREETING ==========

// Get greeting based on time
function getGreeting() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 11) return "Selamat Pagi";
    if (hour >= 11 && hour < 15) return "Selamat Siang";
    if (hour >= 15 && hour < 18) return "Selamat Sore";
    return "Selamat Malam";
}

// ========== TYPING ANIMATION ==========

const greeting = getGreeting();
const text = `> ${greeting}, Perkenal kan saya Rezky Bintang Pratama bisa di panggil aja BinCoderr.\n> Pelajar asal Kudus, usia 15 tahun.\n> Memiliki impian besar menjadi Web Developer profesional.`;
let i = 0;

function typeWriter() {
    if (i < text.length) {
        document.getElementById("typing-text").innerHTML += text.charAt(i) === "\n" ? "<br>" : text.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
}

// ========== MUSIC PLAYER ==========

const music = document.getElementById("bgMusic");
const btn = document.getElementById("musicBtn");

function toggleMusic() {
    if (music.paused) { 
        music.play(); 
        btn.innerHTML = "⏸️"; 
        btn.classList.add("animate-pulse"); 
        showToast("Musik diputar 🎧"); 
    } else { 
        music.pause(); 
        btn.innerHTML = "📻"; 
        btn.classList.remove("animate-pulse"); 
        showToast("Musik berhenti"); 
    }
}

// ========== WINDOW LOAD ==========

window.onload = function() {
    typeWriter(); 
    resetIdleTimer(); 
    alert("Welcome, Siap? Bincoder Here");
    
    // Initialize filter to show web by default
    filterProject('web', document.querySelector('.tab-btn.active'));
    
    // Load saved rating
    loadSavedRating();
    
    // Generate QR Code
    if (document.getElementById('qrcode')) {
        new QRCode(document.getElementById('qrcode'), {
            text: window.location.href,
            width: 200,
            height: 200
        });
    }
    
    // Fetch GitHub repos
    fetchGitHubRepos();
    
    // Load state hide/show from localStorage
    if (localStorage.getItem('qrSection_hidden') === 'true') {
        document.getElementById('qrSection').classList.add('hidden-section');
        document.getElementById('qrToggle').classList.add('rotated');
    }
    
    if (localStorage.getItem('githubSection_hidden') === 'true') {
        document.getElementById('githubSection').classList.add('hidden-section');
        document.getElementById('githubToggle').classList.add('rotated');
    }
    
    // Set initial state: extra services hidden
    const extraServices = document.querySelectorAll('.extra-service');
    extraServices.forEach(service => {
        service.style.display = 'none';
    });
};
