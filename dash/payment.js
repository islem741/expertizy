const paymentsData = [
            {
                id: 'PAY-2024-001',
                client: { name: 'Amina Ben Salah', email: 'amina.bensalah@email.com', avatar: 'AB' },
                expert: 'Dr. Mohamed Trabelsi',
                consultation: 'Career Guidance Session',
                amount: 150,
                method: { type: 'credit-card', name: 'Credit Card', icon: 'fas fa-credit-card' },
                status: 'completed',
                date: '2024-06-04',
                time: '14:30',
                duration: '60 mins',
                transactionId: 'TXN-789456123'
            },
            {
                id: 'PAY-2024-002',
                client: { name: 'Khalil Nasri', email: 'khalil.nasri@email.com', avatar: 'KN' },
                expert: 'Prof. Leila Hammami',
                consultation: 'Business Strategy Consultation',
                amount: 200,
                method: { type: 'credit-card', name: 'Credit Card', icon: 'fas fa-credit-card' },
                status: 'pending',
                date: '2024-06-04',
                time: '16:00',
                duration: '90 mins',
                transactionId: 'TXN-789456124'
            },
            {
                id: 'PAY-2024-003',
                client: { name: 'Fatma Jendoubi', email: 'fatma.jendoubi@email.com', avatar: 'FJ' },
                expert: 'Dr. Slim Bouaziz',
                consultation: 'Health & Wellness Consultation',
                amount: 120,
                method: { type: 'credit-card', name: 'Credit Card', icon: 'fas fa-credit-card' },
                status: 'completed',
                date: '2024-06-03',
                time: '10:15',
                duration: '45 mins',
                transactionId: 'TXN-789456125'
            },
            {
                id: 'PAY-2024-004',
                client: { name: 'Youssef Chahed', email: 'youssef.chahed@email.com', avatar: 'YC' },
                expert: 'Ms. Nadia Karray',
                consultation: 'Legal Advisory Session',
                amount: 250,
                method: { type: 'credit-card', name: 'Credit Card', icon: 'fas fa-credit-card' },
                status: 'failed',
                date: '2024-06-03',
                time: '13:45',
                duration: '75 mins',
                transactionId: 'TXN-789456126'
            },
            {
                id: 'PAY-2024-005',
                client: { name: 'Sarra Mahjoub', email: 'sarra.mahjoub@email.com', avatar: 'SM' },
                expert: 'Dr. Hichem Belgacem',
                consultation: 'Financial Planning Session',
                amount: 180,
                method: { type: 'credit-card', name: 'Credit Card', icon: 'fas fa-credit-card' },
                status: 'refunded',
                date: '2024-06-02',
                time: '11:30',
                duration: '60 mins',
                transactionId: 'TXN-789456127'
            },
            {
                id: 'PAY-2024-006',
                client: { name: 'Ahmed Mzoughi', email: 'ahmed.mzoughi@email.com', avatar: 'AM' },
                expert: 'Dr. Rim Boudriga',
                consultation: 'Tech Consulting Session',
                amount: 300,
                method: { type: 'credit-card', name: 'Credit Card', icon: 'fas fa-credit-card' },
                status: 'completed',
                date: '2024-06-02',
                time: '15:20',
                duration: '120 mins',
                transactionId: 'TXN-789456128'
            },
            {
                id: 'PAY-2024-007',
                client: { name: 'Ines Gharbi', email: 'ines.gharbi@email.com', avatar: 'IG' },
                expert: 'Prof. Karim Khemiri',
                consultation: 'Academic Mentoring',
                amount: 100,
                method: { type: 'credit-card', name: 'Credit Card', icon: 'fas fa-credit-card' },
                status: 'completed',
                date: '2024-06-01',
                time: '09:00',
                duration: '45 mins',
                transactionId: 'TXN-789456129'
            },
            {
                id: 'PAY-2024-008',
                client: { name: 'Maher Souissi', email: 'maher.souissi@email.com', avatar: 'MS' },
                expert: 'Dr. Samia Ben Othman',
                consultation: 'Psychology Consultation',
                amount: 175,
                method: { type: 'credit-card', name: 'Credit Card', icon: 'fas fa-credit-card' },
                status: 'pending',
                date: '2024-06-01',
                time: '14:15',
                duration: '90 mins',
                transactionId: 'TXN-789456130'
            }
        ];

        // Initialize the page
        document.addEventListener('DOMContentLoaded', function() {
            renderPaymentsTable();
            setupEventListeners();
        });

        // Setup event listeners
        function setupEventListeners() {
            // Export and report buttons
            document.getElementById('exportPaymentsBtn').addEventListener('click', exportPaymentsData);
            document.getElementById('generateReportBtn').addEventListener('click', generatePaymentReport);
            document.getElementById('issueRefundBtn').addEventListener('click', issueRefund);
        }

        // Render payments table
        function renderPaymentsTable() {
            const tbody = document.getElementById('paymentsTableBody');
            tbody.innerHTML = '';

            paymentsData.forEach(payment => {
                const row = createPaymentRow(payment);
                tbody.appendChild(row);
            });

            updateShowingCount();
        }

        // Create payment table row
        function createPaymentRow(payment) {
            const tr = document.createElement('tr');
            tr.setAttribute('data-payment-id', payment.id);

            tr.innerHTML = `
                <td>
                    <span class="payment-id">${payment.id}</span>
                </td>
                <td>
                    <div class="client-info">
                        <div class="client-avatar">${payment.client.avatar}</div>
                        <div class="client-details">
                            <h4>${payment.client.name}</h4>
                            <p>${payment.client.email}</p>
                        </div>
                    </div>
                </td>
                <td>
                    <div class="expert-info">${payment.expert}</div>
                </td>
                <td>
                    <div>${payment.consultation}</div>
                    <small style="color: #64748b;">${payment.duration}</small>
                </td>
                <td>
                    <div class="amount">${payment.amount}</div>
                </td>
                <td>
                    <div class="payment-method">
                        <div class="method-icon">
                            <i class="${payment.method.icon}"></i>
                        </div>
                        <span>${payment.method.name}</span>
                    </div>
                </td>
                <td>
                    <span class="status-badge status-${payment.status}">${payment.status}</span>
                </td>
                <td>
                    <div>${formatDate(payment.date)}</div>
                    <small style="color: #64748b;">${payment.time}</small>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="action-btn view" onclick="viewPaymentDetails('${payment.id}')">
                            <i class="fas fa-eye"></i> View
                        </button>
                        ${payment.status === 'completed' ? 
                            `<button class="action-btn refund" onclick="showRefundDialog('${payment.id}')">
                                <i class="fas fa-undo"></i> Refund
                            </button>` : ''
                        }
                    </div>
                </td>
            `;

            return tr;
        }

        // Format date for display
        function formatDate(dateString) {
            const date = new Date(dateString);
            return date.toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric' 
            });
        }

        // View payment details
        function viewPaymentDetails(paymentId) {
            const payment = paymentsData.find(p => p.id === paymentId);
            if (!payment) return;

            const modal = document.getElementById('paymentModal');
            const detailsContainer = document.getElementById('paymentDetails');

            detailsContainer.innerHTML = `
                <div class="detail-group">
                    <div class="detail-label">Payment ID</div>
                    <div class="detail-value payment-id">${payment.id}</div>
                </div>
                <div class="detail-group">
                    <div class="detail-label">Transaction ID</div>
                    <div class="detail-value">${payment.transactionId}</div>
                </div>
                <div class="detail-group">
                    <div class="detail-label">Client</div>
                    <div class="detail-value">
                        <strong>${payment.client.name}</strong><br>
                        <small>${payment.client.email}</small>
                    </div>
                </div>
                <div class="detail-group">
                    <div class="detail-label">Expert</div>
                    <div class="detail-value">${payment.expert}</div>
                </div>
                <div class="detail-group">
                    <div class="detail-label">Consultation</div>
                    <div class="detail-value">
                        ${payment.consultation}<br>
                        <small>Duration: ${payment.duration}</small>
                    </div>
                </div>
                <div class="detail-group">
                    <div class="detail-label">Amount</div>
                    <div class="detail-value amount">${payment.amount}</div>
                </div>
                <div class="detail-group">
                    <div class="detail-label">Payment Method</div>
                    <div class="detail-value">
                        <i class="${payment.method.icon}"></i> ${payment.method.name}
                    </div>
                </div>
                <div class="detail-group">
                    <div class="detail-label">Status</div>
                    <div class="detail-value">
                        <span class="status-badge status-${payment.status}">${payment.status}</span>
                    </div>
                </div>
                <div class="detail-group">
                    <div class="detail-label">Date & Time</div>
                    <div class="detail-value">${formatDate(payment.date)} at ${payment.time}</div>
                </div>
            `;

            // Show/hide refund button based on payment status
            const refundBtn = document.getElementById('issueRefundBtn');
            if (payment.status === 'completed') {
                refundBtn.style.display = 'inline-flex';
                refundBtn.setAttribute('data-payment-id', paymentId);
            } else {
                refundBtn.style.display = 'none';
            }

            modal.style.display = 'flex';
        }

        // Close payment modal
        function closePaymentModal() {
            document.getElementById('paymentModal').style.display = 'none';
        }

        // Show refund dialog
        function showRefundDialog(paymentId) {
            if (confirm('Are you sure you want to issue a refund for this payment?')) {
                issueRefundForPayment(paymentId);
            }
        }

        // Issue refund
        function issueRefund() {
            const paymentId = document.getElementById('issueRefundBtn').getAttribute('data-payment-id');
            if (paymentId) {
                issueRefundForPayment(paymentId);
                closePaymentModal();
            }
        }

        // Issue refund for payment
        function issueRefundForPayment(paymentId) {
            const paymentIndex = paymentsData.findIndex(p => p.id === paymentId);
            if (paymentIndex !== -1) {
                paymentsData[paymentIndex].status = 'refunded';
                renderPaymentsTable(); // Refresh the table
                alert('Refund has been processed successfully!');
            }
        }

        // Export payments data
        function exportPaymentsData() {
            const csvContent = generateCSV(paymentsData);
            downloadCSV(csvContent, 'payments_export.csv');
            alert('Payments data exported successfully!');
        }

        // Generate CSV content
        function generateCSV(data) {
            const headers = ['Payment ID', 'Client Name', 'Client Email', 'Expert', 'Consultation', 'Amount', 'Method', 'Status', 'Date', 'Time'];
            const csvRows = [headers.join(',')];

            data.forEach(payment => {
                const row = [
                    payment.id,
                    payment.client.name,
                    payment.client.email,
                    payment.expert,
                    payment.consultation,
                    payment.amount,
                    payment.method.name,
                    payment.status,
                    payment.date,
                    payment.time
                ];
                csvRows.push(row.join(','));
            });

            return csvRows.join('\n');
        }

        // Download CSV file
        function downloadCSV(csvContent, filename) {
            const blob = new Blob([csvContent], { type: 'text/csv' });
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.setAttribute('hidden', '');
            a.setAttribute('href', url);
            a.setAttribute('download', filename);
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
        }

        // Generate payment report
        function generatePaymentReport() {
            const totalRevenue = paymentsData
                .filter(p => p.status === 'completed')
                .reduce((sum, p) => sum + p.amount, 0);

            const statusCounts = paymentsData.reduce((counts, payment) => {
                counts[payment.status] = (counts[payment.status] || 0) + 1;
                return counts;
            }, {});

            const methodCounts = paymentsData.reduce((counts, payment) => {
                counts[payment.method.name] = (counts[payment.method.name] || 0) + 1;
                return counts;
            }, {});

            const reportData = {
                totalTransactions: paymentsData.length,
                totalRevenue: totalRevenue,
                statusBreakdown: statusCounts,
                methodBreakdown: methodCounts,
                dateRange: getDateRange()
            };

            console.log('Payment Report:', reportData);
            alert(`Payment Report Generated!\n\nTotal Transactions: ${reportData.totalTransactions}\nTotal Revenue: ${reportData.totalRevenue}\n\nCheck console for detailed report.`);
        }

        // Get date range for report
        function getDateRange() {
            if (paymentsData.length === 0) return 'No data';
            
            const dates = paymentsData.map(p => new Date(p.date));
            const minDate = new Date(Math.min(...dates));
            const maxDate = new Date(Math.max(...dates));
            
            return `${formatDate(minDate.toISOString().split('T')[0])} - ${formatDate(maxDate.toISOString().split('T')[0])}`;
        }

        // Update showing count
        function updateShowingCount() {
            const showingCount = Math.min(paymentsData.length, 15);
            document.getElementById('showingCount').textContent = `1-${showingCount}`;
            document.getElementById('totalCount').textContent = paymentsData.length;
        }

        // Refresh payments (simulate API call)
        function refreshPayments() {
            // Simulate loading
            const refreshBtn = document.querySelector('[onclick="refreshPayments()"]');
            const originalText = refreshBtn.innerHTML;
            refreshBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Refreshing...';
            refreshBtn.disabled = true;

            setTimeout(() => {
                renderPaymentsTable();
                refreshBtn.innerHTML = originalText;
                refreshBtn.disabled = false;
                alert('Payments data refreshed!');
            }, 1500);
        }

        // Close modal when clicking outside
        window.onclick = function(event) {
            const modal = document.getElementById('paymentModal');
            if (event.target === modal) {
                closePaymentModal();
            }
        }