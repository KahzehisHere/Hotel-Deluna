document.getElementById('checkAvailabilityForm').addEventListener('submit', function (event) {
    var checkInDate = new Date(document.getElementById('check_in').value);
    var checkOutDate = new Date(document.getElementById('check_out').value);

    if (checkOutDate <= checkInDate) {
        alert('Check-out date must be after the check-in date.');
        document.getElementById('check_out').focus();
        event.preventDefault(); // Prevent form submission
        return false;
    }

    var timeDifference = checkOutDate - checkInDate;
    var daysDifference = timeDifference / (1000 * 3600 * 24);

    // Set the daysDifference value in the hidden input
    document.getElementById('days_difference').value = daysDifference;

    alert('There are currently available rooms for ' + daysDifference + ' days.');
    
    // Store the value in localStorage
    localStorage.setItem('days_difference', daysDifference);
    // Prevent the form submission to see the effect without redirecting for testing purposes
    event.preventDefault();
    window.location.href = 'booking.html';
});