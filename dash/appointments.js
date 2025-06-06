document.addEventListener('DOMContentLoaded', function() {
    // Initialize FullCalendar
    var calendarEl = document.getElementById('calendar');
    var calendar = new FullCalendar.Calendar(calendarEl, {
        initialView: 'dayGridMonth',
        headerToolbar: {
            left: 'prev,next today',
            center: 'title',
            right: 'dayGridMonth,timeGridWeek,timeGridDay'
        },
        events: [
            {
                title: 'Medical Consultation',
                start: new Date(new Date().setHours(10, 30, 0, 0)),
                end: new Date(new Date().setHours(11, 0, 0, 0)),
                extendedProps: {
                    expert: 'Dr. Amira Ben Ammar',
                    client: 'Mohamed Dridi',
                    type: 'video',
                    status: 'scheduled',
                    service: 'Medical Consultation',
                    duration: '30 min'
                }
            },
            {
                title: 'Legal Advice',
                start: new Date(new Date().setHours(14, 0, 0, 0)),
                end: new Date(new Date().setHours(15, 0, 0, 0)),
                extendedProps: {
                    expert: 'Maître Karim Trabelsi',
                    client: 'Leila Abid',
                    type: 'phone',
                    status: 'scheduled',
                    service: 'Legal Advice',
                    duration: '60 min'
                }
            },
            {
                title: 'Business Strategy',
                start: new Date(new Date(Date.now() + 86400000).setHours(9, 0, 0, 0)),
                end: new Date(new Date(Date.now() + 86400000).setHours(9, 45, 0, 0)),
                extendedProps: {
                    expert: 'Salma Boukadida',
                    client: 'Youssef Hammami',
                    type: 'video',
                    status: 'scheduled',
                    service: 'Business Strategy',
                    duration: '45 min'
                }
            },
            {
                title: 'Tech Consultation',
                start: new Date(new Date(Date.now() - 86400000).setHours(11, 30, 0, 0)),
                end: new Date(new Date(Date.now() - 86400000).setHours(12, 30, 0, 0)),
                extendedProps: {
                    expert: 'Prof. Mohamed Gharbi',
                    client: 'Samia Ben Youssef',
                    type: 'in-person',
                    status: 'canceled',
                    service: 'Tech Consultation',
                    duration: '60 min'
                }
            }
        ],
        eventClick: function(info) {
            openAppointmentDetails(info.event);
        }
    });
    calendar.render();

    // Helper functions to get images
    function getExpertImage(expertName) {
        const experts = {
            'Dr. Amira Ben Ammar': 'https://randomuser.me/api/portraits/women/45.jpg',
            'Maître Karim Trabelsi': 'https://randomuser.me/api/portraits/men/32.jpg',
            'Salma Boukadida': 'https://randomuser.me/api/portraits/women/68.jpg',
            'Prof. Mohamed Gharbi': 'https://randomuser.me/api/portraits/men/75.jpg'
        };
        return experts[expertName] || 'https://randomuser.me/api/portraits/lego/1.jpg';
    }

    function getClientImage(clientName) {
        // In a real app, you'd have client images stored
        return 'https://randomuser.me/api/portraits/' + 
               (clientName === 'Mohamed Dridi' ? 'men/22.jpg' :
                clientName === 'Leila Abid' ? 'women/33.jpg' :
                clientName === 'Youssef Hammami' ? 'men/19.jpg' : 'women/28.jpg');
    }

    // Function to add appointment to list view
    function addAppointmentToList(event) {
        const tbody = document.querySelector('.appointments-table tbody');
        if (!tbody) return; // Guard clause if table doesn't exist
        
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>
                <span class="date">${event.start.toLocaleDateString()}</span>
                <span class="time">${event.start.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
            </td>
            <td>
                <img src="${getExpertImage(event.extendedProps.expert)}" alt="Expert">
                <span>${event.extendedProps.expert}</span>
            </td>
            <td>
                <img src="${getClientImage(event.extendedProps.client)}" alt="Client">
                <span>${event.extendedProps.client}</span>
            </td>
            <td>${event.extendedProps.service || event.title}</td>
            <td>${event.extendedProps.duration || 'N/A'}</td>
            <td>${event.extendedProps.type === 'video' ? 'Video Call' : 
                  event.extendedProps.type === 'phone' ? 'Phone Call' : 'In-Person'}</td>
            <td><span class="status ${event.extendedProps.status}">${event.extendedProps.status.charAt(0).toUpperCase() + event.extendedProps.status.slice(1)}</span></td>
            <td>
                <button class="action-btn view"><i class="fas fa-eye"></i></button>
                <button class="action-btn edit"><i class="fas fa-edit"></i></button>
                <button class="action-btn cancel"><i class="fas fa-times"></i></button>
            </td>
        `;
        
        tbody.appendChild(row);
        
        // Add event listener to the new view button
        row.querySelector('.action-btn.view').addEventListener('click', function() {
            openAppointmentDetails(event);
        });
    }

    // View toggle functionality
    const viewToggleBtns = document.querySelectorAll('.view-btn');
    const calendarView = document.getElementById('calendarView');
    const listView = document.getElementById('listView');

    viewToggleBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            viewToggleBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            if (this.dataset.view === 'calendar') {
                if (calendarView) calendarView.style.display = 'block';
                if (listView) listView.style.display = 'none';
            } else {
                if (calendarView) calendarView.style.display = 'none';
                if (listView) {
                    listView.style.display = 'block';
                    // Populate list view when switching to it
                    const tbody = document.querySelector('.appointments-table tbody');
                    if (tbody) {
                        tbody.innerHTML = ''; // Clear existing rows
                        calendar.getEvents().forEach(event => {
                            addAppointmentToList(event);
                        });
                    }
                }
            }
        });
    });

    // Modal functionality
    const appointmentDetailsModal = document.getElementById('appointmentDetailsModal');
    const closeModalBtns = document.querySelectorAll('.close-modal');

    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            if (appointmentDetailsModal) {
                appointmentDetailsModal.style.display = 'none';
            }
        });
    });

    // Click outside modal to close
    window.addEventListener('click', function(event) {
        if (event.target === appointmentDetailsModal && appointmentDetailsModal) {
            appointmentDetailsModal.style.display = 'none';
        }
    });

    // Open appointment details
    function openAppointmentDetails(event) {
        if (!appointmentDetailsModal) return; // Guard clause if modal doesn't exist
        
        const detailService = document.getElementById('detailService');
        const detailStatus = document.getElementById('detailStatus');
        const detailDate = document.getElementById('detailDate');
        const detailDuration = document.getElementById('detailDuration');
        const detailType = document.getElementById('detailType');
        const detailNotes = document.getElementById('detailNotes');
        
        // Set the details based on the event data
        if (detailService) detailService.textContent = event.title;
        
        if (detailStatus) {
            detailStatus.textContent = event.extendedProps.status;
            detailStatus.className = 'status ' + event.extendedProps.status;
        }
        
        const startDate = new Date(event.start);
        const endDate = new Date(event.end);
        const duration = Math.round((endDate - startDate) / (1000 * 60)); // in minutes
        
        if (detailDate) {
            detailDate.textContent = startDate.toLocaleDateString('en-US', { 
                month: 'long', 
                day: 'numeric', 
                year: 'numeric', 
                hour: 'numeric', 
                minute: '2-digit' 
            });
        }
        
        if (detailDuration) {
            detailDuration.textContent = `(${duration} minutes)`;
        }
        
        if (detailType) {
            detailType.textContent = event.extendedProps.type === 'video' ? 'Video Call' : 
                                     event.extendedProps.type === 'phone' ? 'Phone Call' : 'In-Person';
        }
        
        // Set appropriate icon for type
        const typeIcon = document.querySelector('.appointment-detail-type i');
        if (typeIcon) {
            typeIcon.className = event.extendedProps.type === 'video' ? 'fas fa-video' : 
                                event.extendedProps.type === 'phone' ? 'fas fa-phone' : 'fas fa-user';
        }
        
        // Show the modal
        appointmentDetailsModal.style.display = 'flex';
    }

    // Handle existing view buttons in the list (if any exist on page load)
    function attachViewButtonListeners() {
        const viewButtons = document.querySelectorAll('.action-btn.view');
        viewButtons.forEach(btn => {
            // Remove existing listeners to prevent duplicates
            btn.removeEventListener('click', handleViewButtonClick);
            btn.addEventListener('click', handleViewButtonClick);
        });
    }

    function handleViewButtonClick() {
        const row = this.closest('tr');
        if (!row) return;
        
        try {
            const dateText = row.cells[0].querySelector('.date')?.textContent || '';
            const timeText = row.cells[0].querySelector('.time')?.textContent || '';
            const durationText = row.cells[4]?.textContent || '30';
            
            // Parse duration (assuming format like "30 min" or just "30")
            const durationMatch = durationText.match(/(\d+)/);
            const durationMinutes = durationMatch ? parseInt(durationMatch[1]) : 30;
            
            const startDateTime = new Date(`${dateText} ${timeText}`);
            const endDateTime = new Date(startDateTime.getTime() + (durationMinutes * 60000));
            
            const event = {
                title: row.cells[3]?.textContent || 'Appointment',
                start: startDateTime,
                end: endDateTime,
                extendedProps: {
                    expert: row.cells[1]?.querySelector('span')?.textContent || '',
                    client: row.cells[2]?.querySelector('span')?.textContent || '',
                    type: row.cells[5]?.textContent.includes('Video') ? 'video' : 
                          row.cells[5]?.textContent.includes('Phone') ? 'phone' : 'in-person',
                    status: row.cells[6]?.querySelector('.status')?.textContent.toLowerCase() || 'scheduled',
                    duration: durationText,
                    service: row.cells[3]?.textContent || 'Service'
                }
            };
            
            openAppointmentDetails(event);
        } catch (error) {
            console.error('Error opening appointment details:', error);
        }
    }

    // Initialize existing view button listeners
    attachViewButtonListeners();
});