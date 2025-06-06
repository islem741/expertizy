document.addEventListener('DOMContentLoaded', function() {
    // Initialize Chart
    const ctx = document.getElementById('revenueChart').getContext('2d');
    const revenueChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
            datasets: [{
                label: 'Consulting Revenue',
                data: [8500, 10200, 9800, 11500, 12450, 14200, 15800],
                backgroundColor: 'rgba(67, 97, 238, 0.1)',
                borderColor: 'rgba(67, 97, 238, 1)',
                borderWidth: 2,
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        display: true,
                        color: 'rgba(0, 0, 0, 0.05)'
                    },
                    ticks: {
                        callback: function(value) {
                            return '$' + value.toLocaleString();
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });

    // Change chart data based on period selection
    document.getElementById('chart-period').addEventListener('change', function() {
        const period = this.value;
        let labels, data;
        
        if (period === 'week') {
            labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            data = [1200, 1900, 1700, 2100, 2400, 1800, 1500];
        } else if (period === 'month') {
            labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'];
            data = [8500, 10200, 9800, 11500, 12450, 14200, 15800];
        } else if (period === 'quarter') {
            labels = ['Q1', 'Q2', 'Q3', 'Q4'];
            data = [28500, 38150, 40200, 45200];
        }
        
        revenueChart.data.labels = labels;
        revenueChart.data.datasets[0].data = data;
        revenueChart.update();
    });

    // Menu active state
    const menuItems = document.querySelectorAll('.menu li');
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            menuItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Notification bell click
    const notificationBell = document.querySelector('.notifications');
    notificationBell.addEventListener('click', function() {
        alert('You have 3 new notifications');
        this.querySelector('.notification-count').style.display = 'none';
    });

    // Quick action buttons
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.querySelector('span').textContent;
            alert(`"${action}" action clicked. This would open a modal or new page in a real application.`);
        });
    });

    // Mobile menu toggle (for smaller screens)
    // This would be implemented with a hamburger menu in a real responsive design
});