// Get the booking form element
const bookingForm = document.getElementById('bookingForm');

// Add event listener for form submission
bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();

    // Get the form data
    const teacher = document.getElementById('teacher').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    // Validate the form data
    if (teacher && date && time) {
        // Book the appointment
        bookAppointment(teacher, date, time);
    } else {
        alert('Please fill in all fields');
    }
});

// Function to book the appointment
function bookAppointment(teacher, date, time) {
    // For demonstration purposes, just log the appointment details
    console.log(Appointment booked with ${teacher} on ${date} at ${time});

    // Display a confirmation message
    alert(Appointment booked with ${teacher} on ${date} at ${time});
}