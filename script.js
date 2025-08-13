// Global data storage
const doctorsData = {
    general: [
        { id: 1, name: "Dr. Sarah Johnson", specialization: "General Medicine", experience: "15 years", rating: "4.8", description: "Experienced general practitioner with expertise in preventive care and chronic disease management." },
        { id: 2, name: "Dr. Michael Chen", specialization: "Internal Medicine", experience: "12 years", rating: "4.7", description: "Board-certified internist specializing in adult medicine and preventive healthcare." },
        { id: 3, name: "Dr. Emily Rodriguez", specialization: "Family Medicine", experience: "10 years", rating: "4.9", description: "Family medicine specialist providing comprehensive care for all age groups." }
    ],
    pediatrics: [
        { id: 4, name: "Dr. James Wilson", specialization: "Pediatrics", experience: "18 years", rating: "4.9", description: "Pediatrician with extensive experience in child development and adolescent health." },
        { id: 5, name: "Dr. Lisa Thompson", specialization: "Pediatric Care", experience: "14 years", rating: "4.8", description: "Specialized in newborn care and early childhood development." }
    ],
    dermatology: [
        { id: 6, name: "Dr. Robert Kim", specialization: "Dermatology", experience: "16 years", rating: "4.8", description: "Dermatologist specializing in skin conditions, cosmetic procedures, and skin cancer screening." },
        { id: 7, name: "Dr. Amanda Davis", specialization: "Dermatology", experience: "11 years", rating: "4.7", description: "Expert in treating acne, psoriasis, and other common skin disorders." }
    ],
    cardiology: [
        { id: 8, name: "Dr. David Martinez", specialization: "Cardiology", experience: "20 years", rating: "4.9", description: "Cardiologist with expertise in heart disease prevention and treatment." },
        { id: 9, name: "Dr. Jennifer Lee", specialization: "Cardiology", experience: "13 years", rating: "4.8", description: "Specialized in interventional cardiology and cardiac rehabilitation." }
    ],
    orthopedics: [
        { id: 10, name: "Dr. Thomas Brown", specialization: "Orthopedics", experience: "17 years", rating: "4.8", description: "Orthopedic surgeon specializing in joint replacement and sports injuries." },
        { id: 11, name: "Dr. Rachel Green", specialization: "Orthopedics", experience: "12 years", rating: "4.7", description: "Expert in treating back pain, fractures, and musculoskeletal conditions." }
    ],
    neurology: [
        { id: 12, name: "Dr. Christopher White", specialization: "Neurology", experience: "19 years", rating: "4.9", description: "Neurologist specializing in stroke treatment and neurological disorders." },
        { id: 13, name: "Dr. Michelle Garcia", specialization: "Neurology", experience: "15 years", rating: "4.8", description: "Expert in epilepsy, multiple sclerosis, and movement disorders." }
    ]
};

// Test API connection function
async function testApiConnection() {
    try {
        console.log('🧪 Testing API connection...');
        console.log('🔑 API Key:', window.CONFIG?.API_KEY ? 'Configured' : 'Not configured');
        console.log('🌐 API URL:', window.CONFIG?.API_BASE_URL);
        
        if (!window.apiService) {
            console.error('❌ API Service not available');
            return false;
        }
        
        const isConnected = await window.apiService.testConnection();
        console.log('🔗 API Connection:', isConnected ? '✅ Success' : '❌ Failed');
        return isConnected;
    } catch (error) {
        console.error('❌ API Test failed:', error);
        return false;
    }
}

// Use the API service for symptom analysis
async function analyzeSymptoms(symptoms) {
    try {
        // Check if API service is available
        if (!window.apiService) {
            throw new Error('API service not available. Please check your configuration.');
        }
        
        console.log('🔍 Starting API analysis for symptoms:', symptoms.substring(0, 50) + '...');
        console.log('🔑 Using API Key:', window.CONFIG?.API_KEY ? 'Yes' : 'No');
        
        // Store symptoms for reference
        window.apiService.lastAnalyzedSymptoms = symptoms;
        
        // Call the API service
        const analysis = await window.apiService.analyzeSymptoms(symptoms);
        console.log('✅ API analysis completed successfully:', analysis.riskLevel);
        return analysis;
        
    } catch (error) {
        console.error('❌ API analysis failed:', error.message);
        console.error('🔍 Full error:', error);
        
        if (window.CONFIG && window.CONFIG.USE_API_ONLY) {
            throw error; // surface error, do not fallback
        }
        // Fallback to mock analysis if API fails
        console.warn('🔄 Falling back to mock analysis...');
        return await mockAnalysis(symptoms);
    }
}

// Fallback mock analysis function
async function mockAnalysis(symptoms) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simple keyword-based analysis as fallback
    const symptomsLower = symptoms.toLowerCase();
    let riskLevel = 'low';
    let probableCauses = [];
    let precautions = [];
    let homeRemedies = [];
    let recommendedSpecialist = 'general';
    let urgency = 'routine';
    
    if (symptomsLower.includes('chest pain') || symptomsLower.includes('heart') || symptomsLower.includes('shortness of breath')) {
        riskLevel = 'high';
        urgency = 'immediate';
        recommendedSpecialist = 'cardiology';
        probableCauses = ['Cardiac issues', 'Angina', 'Heart attack symptoms'];
        precautions = ['Seek immediate medical attention', 'Call emergency services if severe', 'Avoid physical exertion'];
        homeRemedies = ['Rest immediately', 'Take prescribed medications if available', 'Monitor symptoms closely'];
    } else if (symptomsLower.includes('headache') || symptomsLower.includes('migraine')) {
        riskLevel = 'moderate';
        urgency = 'within_24_hours';
        recommendedSpecialist = 'neurology';
        probableCauses = ['Tension headache', 'Migraine', 'Sinusitis', 'Dehydration'];
        precautions = ['Avoid bright lights and loud noises', 'Stay hydrated', 'Get adequate rest'];
        homeRemedies = ['Rest in a quiet, dark room', 'Apply cold compress', 'Stay hydrated', 'Over-the-counter pain relievers'];
    } else if (symptomsLower.includes('fever') || symptomsLower.includes('cough') || symptomsLower.includes('cold')) {
        riskLevel = 'moderate';
        urgency = 'within_week';
        recommendedSpecialist = 'general';
        probableCauses = ['Viral infection', 'Common cold', 'Flu', 'Respiratory infection'];
        precautions = ['Rest and stay hydrated', 'Avoid contact with others', 'Monitor temperature'];
        homeRemedies = ['Rest', 'Stay hydrated', 'Over-the-counter fever reducers', 'Warm fluids'];
    } else {
        riskLevel = 'low';
        urgency = 'routine';
        recommendedSpecialist = 'general';
        probableCauses = ['General discomfort', 'Minor health issue', 'Stress-related symptoms'];
        precautions = ['Monitor symptoms', 'Maintain healthy lifestyle', 'Get adequate rest'];
        homeRemedies = ['Rest', 'Stay hydrated', 'Healthy diet', 'Regular exercise'];
    }
    
    return {
        riskLevel,
        probableCauses,
        precautions,
        homeRemedies,
        recommendedSpecialist,
        urgency,
        symptoms: symptoms,
        timestamp: new Date().toISOString()
    };
}

// Page-specific functionality
document.addEventListener('DOMContentLoaded', function() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    // Test API connection on page load
    testApiConnection();
    
    switch(currentPage) {
        case 'symptom-input.html':
            initSymptomPage();
            break;
        case 'analysis-result.html':
            initAnalysisPage();
            break;
        case 'doctor-booking.html':
            initDoctorBookingPage();
            break;
        case 'confirmation.html':
            initConfirmationPage();
            break;
    }
});

// Symptom Input Page
function initSymptomPage() {
    const form = document.getElementById('symptomForm');
    const analyseBtn = document.getElementById('analyseBtn');
    const btnText = document.getElementById('btnText');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const testApiBtn = document.getElementById('testApiBtn');
    
    // Test API button
    testApiBtn.addEventListener('click', async function() {
        testApiBtn.disabled = true;
        testApiBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Testing...';
        
        try {
            const isConnected = await testApiConnection();
            if (isConnected) {
                alert('✅ API connection successful! You can now analyze symptoms.');
            } else {
                alert('❌ API connection failed. Check console for details.');
            }
        } catch (error) {
            alert('❌ API test failed: ' + error.message);
        } finally {
            testApiBtn.disabled = false;
            testApiBtn.innerHTML = '<i class="fas fa-vial"></i> Test API Connection';
        }
    });
    
    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const symptoms = document.getElementById('symptoms').value.trim();
        if (!symptoms) {
            alert('Please describe your symptoms.');
            return;
        }
        
        // Show loading state
        analyseBtn.disabled = true;
        btnText.textContent = 'Analyzing...';
        loadingSpinner.style.display = 'inline-block';
        
        try {
            console.log('🚀 Starting symptom analysis...');
            console.log('📝 Symptoms:', symptoms);
            
            const analysis = await analyzeSymptoms(symptoms);
            
            console.log('📊 Analysis results:', analysis);
            
            // Store analysis results
            localStorage.setItem('analysisResults', JSON.stringify(analysis));
            
            // Redirect to results page
            window.location.href = 'analysis-result.html';
        } catch (error) {
            console.error('❌ Analysis error:', error);
            alert('Error analyzing symptoms. Please try again. Check console for details.');
        } finally {
            // Reset button state
            analyseBtn.disabled = false;
            btnText.textContent = 'Analyse Symptoms';
            loadingSpinner.style.display = 'none';
        }
    });
}

// Analysis Result Page
function initAnalysisPage() {
    const analysisResults = JSON.parse(localStorage.getItem('analysisResults'));
    
    if (!analysisResults) {
        window.location.href = 'symptom-input.html';
        return;
    }
    
    // Display risk level
    const riskIndicator = document.getElementById('riskIndicator');
    const riskClass = `risk-${analysisResults.riskLevel}`;
    const riskText = analysisResults.riskLevel.charAt(0).toUpperCase() + analysisResults.riskLevel.slice(1);
    
    riskIndicator.className = `risk-indicator ${riskClass}`;
    riskIndicator.innerHTML = `
        <i class="fas fa-${analysisResults.riskLevel === 'high' ? 'exclamation-triangle' : analysisResults.riskLevel === 'moderate' ? 'info-circle' : 'check-circle'}"></i>
        Risk Level: ${riskText}
    `;
    
    // Display probable causes
    const probableCausesDiv = document.getElementById('probableCauses');
    probableCausesDiv.innerHTML = analysisResults.probableCauses.map(cause => `<p>• ${cause}</p>`).join('');
    
    // Display precautions
    const precautionsDiv = document.getElementById('precautions');
    precautionsDiv.innerHTML = analysisResults.precautions.map(precaution => `<p>• ${precaution}</p>`).join('');
    
    // Display home remedies
    const homeRemediesDiv = document.getElementById('homeRemedies');
    homeRemediesDiv.innerHTML = analysisResults.homeRemedies.map(remedy => `<p>• ${remedy}</p>`).join('');
}

// Doctor Booking Page
function initDoctorBookingPage() {
    const departmentsView = document.getElementById('departmentsView');
    const doctorsView = document.getElementById('doctorsView');
    const backToDepartmentsBtn = document.getElementById('backToDepartments');
    const departmentTitle = document.getElementById('departmentTitle');
    const doctorsList = document.getElementById('doctorsList');
    const bookingModal = document.getElementById('bookingModal');
    const closeModal = document.getElementById('closeModal');
    const confirmBooking = document.getElementById('confirmBooking');
    
    let selectedDoctor = null;
    let selectedDate = null;
    let selectedTime = null;
    
    // Department selection
    document.querySelectorAll('.department-card').forEach(card => {
        card.addEventListener('click', function() {
            const department = this.dataset.department;
            const doctors = doctorsData[department];
            
            if (doctors) {
                displayDoctors(department, doctors);
                departmentsView.style.display = 'none';
                doctorsView.style.display = 'block';
            }
        });
    });
    
    // Back to departments
    backToDepartmentsBtn.addEventListener('click', function() {
        doctorsView.style.display = 'none';
        departmentsView.style.display = 'block';
    });
    
    // Close modal
    closeModal.addEventListener('click', function() {
        bookingModal.style.display = 'none';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(event) {
        if (event.target === bookingModal) {
            bookingModal.style.display = 'none';
        }
    });
    
    // Confirm booking
    confirmBooking.addEventListener('click', function() {
        if (selectedDoctor && selectedDate && selectedTime) {
            const bookingDetails = {
                doctor: selectedDoctor,
                date: selectedDate,
                time: selectedTime,
                bookingId: 'BK' + Date.now()
            };
            
            localStorage.setItem('bookingDetails', JSON.stringify(bookingDetails));
            window.location.href = 'confirmation.html';
        } else {
            alert('Please select a date and time for your appointment.');
        }
    });
    
    function displayDoctors(department, doctors) {
        const departmentNames = {
            general: 'General Medicine',
            pediatrics: 'Pediatrics',
            dermatology: 'Dermatology',
            cardiology: 'Cardiology',
            orthopedics: 'Orthopedics',
            neurology: 'Neurology'
        };
        
        departmentTitle.textContent = departmentNames[department];
        
        doctorsList.innerHTML = doctors.map(doctor => `
            <div class="doctor-card" data-doctor-id="${doctor.id}">
                <div class="doctor-avatar">
                    <i class="fas fa-user-md"></i>
                </div>
                <h4>${doctor.name}</h4>
                <p><strong>${doctor.specialization}</strong></p>
                <p>Experience: ${doctor.experience}</p>
                <p>Rating: ⭐ ${doctor.rating}</p>
                <p style="font-size: 0.8rem; color: #666;">${doctor.description}</p>
            </div>
        `).join('');
        
        // Add click event to doctor cards
        document.querySelectorAll('.doctor-card').forEach(card => {
            card.addEventListener('click', function() {
                const doctorId = parseInt(this.dataset.doctorId);
                const doctor = doctors.find(d => d.id === doctorId);
                if (doctor) {
                    openBookingModal(doctor);
                }
            });
        });
    }
    
    function openBookingModal(doctor) {
        selectedDoctor = doctor;
        
        // Update modal content
        document.getElementById('modalTitle').textContent = `Book Appointment with ${doctor.name}`;
        document.getElementById('doctorInfo').innerHTML = `
            <h4>${doctor.name}</h4>
            <p><strong>Specialization:</strong> ${doctor.specialization}</p>
            <p><strong>Experience:</strong> ${doctor.experience}</p>
            <p><strong>Rating:</strong> ⭐ ${doctor.rating}</p>
        `;
        
        // Generate date options (next 7 days)
        const dateSelector = document.getElementById('dateSelector');
        dateSelector.innerHTML = '';
        
        for (let i = 0; i < 7; i++) {
            const date = new Date();
            date.setDate(date.getDate() + i);
            const dateStr = date.toLocaleDateString('en-US', { 
                weekday: 'short', 
                month: 'short', 
                day: 'numeric' 
            });
            const dateValue = date.toISOString().split('T')[0];
            
            const dateOption = document.createElement('div');
            dateOption.className = 'date-option';
            dateOption.textContent = dateStr;
            dateOption.dataset.date = dateValue;
            
            dateOption.addEventListener('click', function() {
                document.querySelectorAll('.date-option').forEach(opt => opt.classList.remove('selected'));
                this.classList.add('selected');
                selectedDate = this.dataset.date;
                generateTimeSlots();
            });
            
            dateSelector.appendChild(dateOption);
        }
        
        // Generate time slots
        generateTimeSlots();
        
        // Show modal
        bookingModal.style.display = 'block';
    }
    
    function generateTimeSlots() {
        const timeSlots = document.getElementById('timeSlots');
        timeSlots.innerHTML = '';
        
        const times = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'];
        
        times.forEach(time => {
            const timeSlot = document.createElement('div');
            timeSlot.className = 'time-slot';
            timeSlot.textContent = time;
            
            timeSlot.addEventListener('click', function() {
                document.querySelectorAll('.time-slot').forEach(slot => slot.classList.remove('selected'));
                this.classList.add('selected');
                selectedTime = time;
            });
            
            timeSlots.appendChild(timeSlot);
        });
    }
}

// Confirmation Page
function initConfirmationPage() {
    const bookingDetails = JSON.parse(localStorage.getItem('bookingDetails'));
    
    if (!bookingDetails) {
        window.location.href = 'index.html';
        return;
    }
    
    const bookingDetailsDiv = document.getElementById('bookingDetails');
    bookingDetailsDiv.innerHTML = `
        <p><strong>Doctor:</strong> ${bookingDetails.doctor.name}</p>
        <p><strong>Specialization:</strong> ${bookingDetails.doctor.specialization}</p>
        <p><strong>Date:</strong> ${new Date(bookingDetails.date).toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        })}</p>
        <p><strong>Time:</strong> ${bookingDetails.time}</p>
        <p><strong>Booking ID:</strong> ${bookingDetails.bookingId}</p>
    `;
    
    // Clear booking details from localStorage after displaying
    localStorage.removeItem('bookingDetails');
}
