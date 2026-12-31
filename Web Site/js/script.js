document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('eventModal');
    const closeBtn = document.getElementById('closeModal');
    const viewEventBtn = document.getElementById('modalViewEvent');

    // Open the upcoming event pop-up automatically after 1.5 seconds
    if (modal) {
        setTimeout(() => {
            modal.style.display = 'flex';
        }, 1500);

        // Close when clicking the X button
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }

        // Close and scroll down to Live Event when clicking "View Full Details"
        if (viewEventBtn) {
            viewEventBtn.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }

        // Close when clicking outside the pop-up box
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    }
});// JavaScript Document