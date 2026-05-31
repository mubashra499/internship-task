// Wait for DOM to load
    document.addEventListener('DOMContentLoaded', function() {
        
        // ----- SIDEBAR TOGGLE (Mobile) -----
        const sideMenu = document.querySelector('#sideMenu');
        const menuBtn = document.querySelector('#menu_bar');
        const closeBtn = document.querySelector('#close_btn');
        
        // Open sidebar on mobile
        if(menuBtn) {
            menuBtn.addEventListener('click', () => {
                sideMenu.classList.add('show-sidebar');
            });
        }
        
        // Close sidebar
        if(closeBtn) {
            closeBtn.addEventListener('click', () => {
                sideMenu.classList.remove('show-sidebar');
            });
        }
        
        // Close sidebar when clicking outside on mobile
        document.addEventListener('click', function(event) {
            const isMobile = window.innerWidth <= 768;
            if (isMobile && sideMenu && menuBtn) {
                if (!sideMenu.contains(event.target) && !menuBtn.contains(event.target)) {
                    sideMenu.classList.remove('show-sidebar');
                }
            }
        });
        
        // ----- THEME TOGGLER (Dark/Light Mode) -----
        const themeToggler = document.querySelector('#themeToggler');
        if(themeToggler) {
            // Check saved theme
            const savedTheme = localStorage.getItem('dashboard-theme');
            if(savedTheme === 'dark') {
                document.body.classList.add('dark-theme-variables');
                const spans = themeToggler.querySelectorAll('span');
                spans[0].classList.add('active');
                spans[1].classList.remove('active');
            }
            
            themeToggler.addEventListener('click', () => {
                document.body.classList.toggle('dark-theme-variables');
                const spans = themeToggler.querySelectorAll('span');
                spans[0].classList.toggle('active');
                spans[1].classList.toggle('active');
                
                if(document.body.classList.contains('dark-theme-variables')) {
                    localStorage.setItem('dashboard-theme', 'dark');
                } else {
                    localStorage.setItem('dashboard-theme', 'light');
                }
            });
        }
        
        // ----- SIDEBAR CLICK HANDLER - Changes content when option clicked -----
        const sidebarLinks = document.querySelectorAll('.sidebar a');
        const allSections = document.querySelectorAll('.content-section');
        
        sidebarLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();  // Prevent page reload
                
                // Get the section name from data-section attribute
                const sectionName = this.getAttribute('data-section');
                
                if(sectionName) {
                    // Remove active class from all sidebar links
                    sidebarLinks.forEach(l => l.classList.remove('active'));
                    // Add active class to clicked link
                    this.classList.add('active');
                    
                    // Hide all content sections
                    allSections.forEach(section => {
                        section.classList.remove('active-section');
                    });
                    
                    // Show the selected section
                    const targetSection = document.getElementById(`${sectionName}-section`);
                    if(targetSection) {
                        targetSection.classList.add('active-section');
                    }
                    
                    // Close sidebar on mobile after clicking an option
                    if(window.innerWidth <= 768) {
                        sideMenu.classList.remove('show-sidebar');
                    }
                }
            });
        });
        
        // Set today's date in date input
        const dateInput = document.querySelector('#dateInput');
        if(dateInput) {
            const today = new Date().toISOString().split('T')[0];
            dateInput.value = today;
        }
        
        // Handle window resize - remove sidebar show class when resizing to desktop
        window.addEventListener('resize', function() {
            if(window.innerWidth > 768) {
                sideMenu.classList.remove('show-sidebar');
            }
        });
    });