// Filter experts based on tab selection
function filterExperts(filter) {
    const rows = document.querySelectorAll('#expertsTable tbody tr');
    let visibleCount = 0;
    
    // Update active tab - Fixed the tab matching logic
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        // Check if the button's data-tab matches the current filter
        if (btn.dataset.tab === filter || 
            (filter === 'all' && btn.dataset.tab === 'all-experts') ||
            (filter === 'pending' && btn.dataset.tab === 'pending-approval') ||
            (filter === 'top-rated' && btn.dataset.tab === 'top-rated') ||
            (filter === 'new' && btn.dataset.tab === 'new-experts')) {
            btn.classList.add('active');
        }
    });
    
    rows.forEach(row => {
        // Skip pending experts in all views except pending
        const isPending = row.classList.contains('pending-expert');
        
        if (filter === 'all' || filter === 'all-experts') {
            // Hide pending experts from "All Experts" view
            if (isPending) {
                row.classList.add('hidden-row');
            } else {
                row.classList.remove('hidden-row');
                visibleCount++;
            }
        } else if (filter === 'pending' || filter === 'pending-approval') {
            if (isPending) {
                row.classList.remove('hidden-row');
                visibleCount++;
            } else {
                row.classList.add('hidden-row');
            }
        } else if (filter === 'top-rated') {
            if (row.classList.contains('top-expert') && !isPending) {
                row.classList.remove('hidden-row');
                visibleCount++;
            } else {
                row.classList.add('hidden-row');
            }
        } else if (filter === 'new' || filter === 'new-experts') {
            if (row.classList.contains('new-expert') && !isPending) {
                row.classList.remove('hidden-row');
                visibleCount++;
            } else {
                row.classList.add('hidden-row');
            }
        }
    });
    
    updateShowingCount(visibleCount);
}

// Fixed function name to match HTML onclick calls
function Experts(filter) {
    filterExperts(filter);
}

// Update showing count in table footer
function updateShowingCount(count) {
    document.getElementById('showingCount').textContent = `1-${count}`;
    document.getElementById('totalCount').textContent = count;
}

// Initialize the table
document.addEventListener('DOMContentLoaded', function() {
    // Start with all experts view
    filterExperts('all');
    
    // Add click event listeners to tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const tabFilter = this.dataset.tab;
            if (tabFilter === 'all-experts') {
                filterExperts('all');
            } else if (tabFilter === 'pending-approval') {
                filterExperts('pending');
            } else if (tabFilter === 'top-rated') {
                filterExperts('top-rated');
            } else if (tabFilter === 'new-experts') {
                filterExperts('new');
            }
        });
    });
    
    // Remove/hide add expert functionality
    const addExpertBtn = document.getElementById('addExpertBtn');
    if (addExpertBtn) {
        addExpertBtn.style.display = 'none';
    }
    
    // Hide any add expert modals or forms
    const addExpertModal = document.getElementById('addExpertModal');
    if (addExpertModal) {
        addExpertModal.style.display = 'none';
    }
    
    // Remove add expert buttons from DOM entirely
    const addButtons = document.querySelectorAll('.btn-add, .add-expert-btn, [data-action="add-expert"]');
    addButtons.forEach(btn => btn.remove());
});

// Pending Approvals Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    // View application button
    const viewButtons = document.querySelectorAll('.action-btn.view');
    viewButtons.forEach(button => {
        button.addEventListener('click', function() {
            document.getElementById('reviewModal').style.display = 'flex';
        });
    });
    
    // Approve expert button - Modified to move expert to approved list
    const approveButtons = document.querySelectorAll('.action-btn.approve');
    approveButtons.forEach(button => {
        button.addEventListener('click', function() {
            const expertRow = this.closest('tr');
            if (confirm('Are you sure you want to approve this expert?')) {
                // Remove pending status and add to approved experts
                moveExpertToApproved(expertRow);
                expertRow.remove();
                updatePendingCount();
                alert('Expert approved successfully!');
            }
        });
    });
    
    // Reject expert button
    const rejectButtons = document.querySelectorAll('.action-btn.reject');
    rejectButtons.forEach(button => {
        button.addEventListener('click', function() {
            const expertRow = this.closest('tr');
            if (confirm('Are you sure you want to reject this expert?')) {
                expertRow.remove();
                updatePendingCount();
                alert('Expert rejected successfully!');
            }
        });
    });
    
    // Export pending list
    const exportBtn = document.getElementById('exportPendingBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', function() {
            alert('Pending experts list exported successfully!');
        });
    }
    
    // Modal approve/reject buttons
    const modalApprove = document.querySelector('.btn-approve');
    const modalReject = document.querySelector('.btn-reject');
    
    if (modalApprove) {
        modalApprove.addEventListener('click', function() {
            document.getElementById('reviewModal').style.display = 'none';
            // Find the currently viewed expert and approve them
            const currentExpertRow = document.querySelector('.pending-table tbody tr:not(.hidden-row)');
            if (currentExpertRow) {
                moveExpertToApproved(currentExpertRow);
                currentExpertRow.remove();
                updatePendingCount();
            }
            alert('Expert approved successfully!');
        });
    }
    
    if (modalReject) {
        modalReject.addEventListener('click', function() {
            document.getElementById('reviewModal').style.display = 'none';
            alert('Expert rejected successfully!');
        });
    }
    
    document.querySelectorAll('.close-modal').forEach(function(button) {
        button.addEventListener('click', function() {
            document.getElementById('reviewModal').style.display = 'none';
        });
    });
    
    // Function to move expert from pending to approved
    function moveExpertToApproved(pendingRow) {
        // Find the main experts table
        const expertsTableBody = document.querySelector('#expertsTable tbody');
        if (expertsTableBody) {
            // Clone the row structure and modify it for approved status
            const newRow = pendingRow.cloneNode(true);
            
            // Remove pending-expert class and add approved status
            newRow.classList.remove('pending-expert');
            newRow.classList.add('approved-expert');
            
            // Update data attributes for active status
            newRow.setAttribute('data-status', 'active');
            
            // Update any status indicators in the row to "Active"
            const statusElements = newRow.querySelectorAll('.status-badge, .expert-status, .status');
            statusElements.forEach(el => {
                el.textContent = 'Active';
                // Update CSS classes for active status
                el.className = el.className.replace('pending', 'active');
                el.className = el.className.replace('status-pending', 'status-active');
                
                // Add active status styling if using specific classes
                if (el.classList.contains('status-badge')) {
                    el.classList.remove('pending-approval', 'pending');
                    el.classList.add('active');
                }
            });
            
            // Update any status text that might say "Pending Approval"
            const textNodes = newRow.querySelectorAll('*');
            textNodes.forEach(node => {
                if (node.textContent && node.textContent.toLowerCase().includes('pending')) {
                    node.textContent = node.textContent.replace(/pending approval/gi, 'Active');
                    node.textContent = node.textContent.replace(/pending/gi, 'Active');
                }
            });
            
            // Remove action buttons from the approved row
            const actionButtons = newRow.querySelectorAll('.action-btn');
            actionButtons.forEach(btn => btn.remove());
            
            // Add the approved expert to the main table
            expertsTableBody.appendChild(newRow);
        }
    }
    
    // Update pending count
    function updatePendingCount() {
        const pendingCount = document.querySelectorAll('.pending-table tbody tr').length;
        const showingInfo = document.querySelector('.showing-info');
        if (showingInfo) {
            showingInfo.innerHTML = `Showing <span>1-${pendingCount}</span> of <span>${pendingCount}</span> pending approvals`;
        }
        
        // Update badge in sidebar if exists
        const pendingBadge = document.querySelector('.menu li.active .badge');
        if (pendingBadge) {
            pendingBadge.textContent = pendingCount;
        }
        
        // Update the main experts table count after approval
        setTimeout(() => {
            const currentFilter = document.querySelector('.tab-btn.active')?.dataset.tab || 'all';
            filterExperts(currentFilter);
        }, 100);
    }
});