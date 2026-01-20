document.addEventListener('DOMContentLoaded', function() {
    // Get all the day headers
    const dayHeaders = document.querySelectorAll('.day-header');
    
    // Add click event to each header
    dayHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const dayBox = this.parentElement;
            const content = this.nextElementSibling;
            
            // Close all other day boxes
            document.querySelectorAll('.day-box').forEach(box => {
                if (box !== dayBox) {
                    box.classList.remove('active');
                    box.querySelector('.day-content').style.maxHeight = null;
                }
            });
            
            // Toggle current day box
            dayBox.classList.toggle('active');
            if (dayBox.classList.contains('active')) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }
        });
    });
});

window.addEventListener("scroll", () => {
    const header = document.querySelector(".site-header");

    if (window.scrollY > 40) {
        header.style.boxShadow = "0 2px 8px rgba(0,0,0,0.15)";
    } else {
        header.style.boxShadow = "none";
    }
  
});