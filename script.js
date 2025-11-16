// Splash screen functionality
const splashScreen = document.getElementById('splashScreen');
const mainContent = document.getElementById('mainContent');

// Show splash screen for 2 seconds, then show main content
setTimeout(() => {
    splashScreen.classList.add('hidden');
    setTimeout(() => {
        mainContent.classList.add('visible');
    }, 500);
}, 2000);

// Form functionality
const sendEmailBtn = document.getElementById('sendEmailBtn');
const notification = document.getElementById('notification');
const emailFallback = document.getElementById('emailFallback');
const pilotCertYes = document.getElementById('pilotCertYes');
const pilotCertNo = document.getElementById('pilotCertNo');
const pilotCertNumberGroup = document.getElementById('pilotCertNumberGroup');
const pilotCertNumber = document.getElementById('pilotCertNumber');

// Show/hide pilot certificate number field based on selection
pilotCertYes.addEventListener('change', function() {
    if (this.checked) {
        pilotCertNumberGroup.style.display = 'block';
    }
});

pilotCertNo.addEventListener('change', function() {
    if (this.checked) {
        pilotCertNumberGroup.style.display = 'none';
        pilotCertNumber.value = '';
    }
});

function showNotification(message, type = 'success') {
    notification.querySelector('span').textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 4000);
}

// Get all form data and format it for the message
function getAllFormData() {
    const data = {};
    
    // Get all input values
    data.pilotCertificate = document.querySelector('input[name="pilotCertificate"]:checked')?.value || '';
    data.pilotCertNumber = document.getElementById('pilotCertNumber').value;
    data.operationalManual = document.querySelector('input[name="operationalManual"]:checked')?.value || '';
    data.uinNumber = document.getElementById('uinNumber').value;
    data.insurance = document.querySelector('input[name="insurance"]:checked')?.value || '';
    data.logbook = document.querySelector('input[name="logbook"]:checked')?.value || '';
    data.zone = document.getElementById('zone').value;
    
    // Get checkbox values for obstacles
    const obstacleCheckboxes = document.querySelectorAll('input[name="obstacles"]:checked');
    data.obstacles = Array.from(obstacleCheckboxes).map(cb => cb.value).join(', ');
    
    data.areaDetails = document.getElementById('areaDetails').value;
    data.weatherCondition = document.getElementById('weatherCondition').value;
    data.windSpeed = document.getElementById('windSpeed').value;
    data.remoteBattery = document.getElementById('remoteBattery').value;
    data.groundBattery = document.getElementById('groundBattery').value;
    data.motorSpin = document.querySelector('input[name="motorSpin"]:checked')?.value || '';
    data.structuralCheck = document.querySelector('input[name="structuralCheck"]:checked')?.value || '';
    data.gpsDetails = document.getElementById('gpsDetails').value;
    data.vdop = document.getElementById('vdop').value;
    data.hdop = document.getElementById('hdop').value;
    data.batteryPercentage = document.getElementById('batteryPercentage').value;
    data.flightMode = document.getElementById('flightMode').value;
    data.throttleCheck = document.querySelector('input[name="throttleCheck"]:checked')?.value || '';
    data.pitchCheck = document.querySelector('input[name="pitchCheck"]:checked')?.value || '';
    data.rollCheck = document.querySelector('input[name="rollCheck"]:checked')?.value || '';
    data.yawCheck = document.querySelector('input[name="yawCheck"]:checked')?.value || '';
    data.batteryVoltage = document.getElementById('batteryVoltage').value;
    data.propellerCheck = document.querySelector('input[name="propellerCheck"]:checked')?.value || '';
    data.motorCheck = document.querySelector('input[name="motorCheck"]:checked')?.value || '';
    data.postStructuralCheck = document.querySelector('input[name="postStructuralCheck"]:checked')?.value || '';
    data.remoteControlCheck = document.querySelector('input[name="remoteControlCheck"]:checked')?.value || '';
    data.notes = document.getElementById('notes').value;
    data.userEmail = document.getElementById('userEmail').value;
    
    return data;
}

// Format form data into a readable message
function formatFormData(data) {
    let message = "DRONE CHECKLIST SUBMISSION\n\n";
    message += "=== PILOT INFORMATION ===\n";
    message += `Remote Pilot Certificate: ${data.pilotCertificate || 'Not specified'}\n`;
    if (data.pilotCertificate === 'yes') {
        message += `Pilot Certificate Number: ${data.pilotCertNumber || 'Not provided'}\n`;
    }
    message += `Operational Manual: ${data.operationalManual || 'Not specified'}\n`;
    message += `UIN Registration: ${data.uinNumber || 'Not provided'}\n`;
    message += `Insurance: ${data.insurance || 'Not specified'}\n`;
    message += `Log Book: ${data.logbook || 'Not specified'}\n\n`;
    
    message += "=== FLIGHT AREA ASSESSMENT ===\n";
    message += `Flight Zone: ${data.zone || 'Not specified'}\n`;
    message += `Obstacles: ${data.obstacles || 'None specified'}\n`;
    message += `Take-off/Landing Area: ${data.areaDetails || 'Not provided'}\n`;
    message += `Weather Condition: ${data.weatherCondition || 'Not specified'}\n`;
    if (data.windSpeed) {
        message += `Wind Speed: ${data.windSpeed} km/h\n`;
    }
    message += `\n`;
    
    message += "=== EQUIPMENT CHECKS ===\n";
    message += `Remote Pilot Station Battery: ${data.remoteBattery || 'Not specified'}%\n`;
    message += `Ground Control Station Battery: ${data.groundBattery || 'Not specified'}%\n`;
    message += `Free Spin of Motors: ${data.motorSpin || 'Not specified'}\n`;
    message += `Structural Check: ${data.structuralCheck || 'Not specified'}\n\n`;
    
    message += "=== NAVIGATION & FLIGHT PARAMETERS ===\n";
    message += `GPS Details: ${data.gpsDetails || 'Not provided'}\n`;
    message += `VDOP: ${data.vdop || 'Not specified'}\n`;
    message += `HDOP: ${data.hdop || 'Not specified'}\n`;
    message += `Aircraft Battery: ${data.batteryPercentage || 'Not specified'}%\n`;
    message += `Flight Mode: ${data.flightMode || 'Not specified'}\n`;
    message += `Throttle Check: ${data.throttleCheck || 'Not specified'}\n`;
    message += `Pitch Check: ${data.pitchCheck || 'Not specified'}\n`;
    message += `Roll Check: ${data.rollCheck || 'Not specified'}\n`;
    message += `Yaw Check: ${data.yawCheck || 'Not specified'}\n\n`;
    
    message += "=== POST-FLIGHT INSPECTION ===\n";
    message += `Battery Voltage: ${data.batteryVoltage || 'Not specified'}\n`;
    message += `Propeller Check: ${data.propellerCheck || 'Not specified'}\n`;
    message += `Motor Check: ${data.motorCheck || 'Not specified'}\n`;
    message += `Structural Check: ${data.postStructuralCheck || 'Not specified'}\n`;
    message += `Remote Control Check: ${data.remoteControlCheck || 'Not specified'}\n\n`;
    
    if (data.notes) {
        message += `Additional Notes: ${data.notes}\n\n`;
    }
    
    message += `Submitted by: ${data.userEmail}\n`;
    message += `Submission Date: ${new Date().toLocaleString()}\n\n`;
    
    message += "End of Drone Checklist Submission";
    
    return message;
}

// Email fallback functionality
sendEmailBtn.addEventListener('click', () => {
    const userEmail = document.getElementById('userEmail').value.trim();
    
    if (!userEmail) {
        showNotification('Please enter your email address', 'error');
        document.getElementById('userEmail').focus();
        return;
    }
    
    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(userEmail)) {
        showNotification('Please enter a valid email address', 'error');
        document.getElementById('userEmail').focus();
        return;
    }

    // Show loading state
    sendEmailBtn.classList.add('loading');
    sendEmailBtn.disabled = true;
    
    try {
        // Get all form data
        const formData = getAllFormData();
        
        // Format the message
        const message = formatFormData(formData);
        
        const subject = encodeURIComponent("Drone Checklist Submission");
        const body = encodeURIComponent(message);
        const mailtoLink = `mailto:operations@phdrones.com?subject=${subject}&body=${body}`;
        
        window.location.href = mailtoLink;
        showNotification('Email client opened. Form will be cleared.', 'info');
        
        // Clear form after email is prepared
        setTimeout(() => {
            document.querySelectorAll('input, select, textarea').forEach(element => {
                if (element.type !== 'button' && element.type !== 'submit') {
                    element.value = '';
                    element.checked = false;
                }
            });
            pilotCertNumberGroup.style.display = 'none';
            emailFallback.classList.remove('show');
        }, 2000);
        
    } catch (error) {
        console.error('Form processing error:', error);
        showNotification('Error processing form data', 'error');
    } finally {
        // Remove loading state
        sendEmailBtn.classList.remove('loading');
        sendEmailBtn.disabled = false;
    }
});