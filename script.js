const lenderSelect = document.getElementById('lender');
const otherLenderInput = document.getElementById('otherLender');
const form = document.getElementById('loanForm');

// Handle "Other" lender (optional)
lenderSelect.addEventListener('change', function () {
    if (this.value === 'Other') {
        otherLenderInput.style.display = 'block';
    } else {
        otherLenderInput.style.display = 'none';
        otherLenderInput.value = '';
    }
});

form.addEventListener('submit', async function (e) {
    e.preventDefault();

    if (!form.name.value.trim()) {
        mess(
            `<div class="error"> Name is required. </div>`
        )
        return;
    }

    if (!form.email.value.trim()) {
        mess(
            `<div class="error"> Email is required. </div>`
        )
        return;
    }

    const formData = {
        contactName: form.name.value.trim(),
        email: form.email.value || null,
        phone: form.phone.value || null,
        loanAmount: form.loanAmount.value || null,
        over36: form.interestRate.value || null,
        lender: form.lender.value || null,
        lenderName: form.otherLender.value || null,
        userMessage: form.additionalInfo.value || null
    };

    form.style.display = "none";
    mess(
        `<div class="pro"> Sending .. </div>`
    )
    const liveHostnames = [
        'loansvictims.com',
        'www.loansvictims.com'
    ];

    const API_URL = liveHostnames.includes(window.location.hostname)
        ? 'https://server.loansvictims.com'
        : 'http://localhost:5000';

    try {
        const response = await fetch(`${API_URL}/submit-loan`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(formData)
        });

        if (!response.ok) throw new Error('Server error');

        // ✅ parse response
        const data = await response.json();

        // ✅ only proceed if backend says success
        if (data.success) {

            form.reset();
            otherLenderInput.style.display = 'none';
            mess(`<div class="succ">Thank you! Your claim was successfully submitted. Your claim ID is #${data.loanId}. A member of our team will reach out to you shortly. If you have any questions, please contact us at support@illinoisvictimsa.com
 or illinoisvictimsa.claim@gmail.com
. </div> `)
        } else {
            throw new Error('Submission failed');
        }

    } catch (err) {

        mess(
            `<div class="error"> Submission failed. Please try again. </div>`
        )
        console.error(err);
    }
});


function mess(m) {
    document.getElementById("mess").innerHTML = m
}


const subscribeForm = document.getElementById('subscribeForm');
const subscribeEmail = document.getElementById('subscribeEmail');
const subscribeMess = document.getElementById('subscribeMess');

subscribeForm.addEventListener('submit', async function(e) {
    e.preventDefault();

    if (!subscribeEmail.value.trim()) {
        subscribeMess.innerHTML = `<div class="error">Email is required.</div>`;
        return;
    }

    const emailData = { email: subscribeEmail.value.trim() };

    // Optional: show sending status
    subscribeMess.innerHTML = `<div class="succ">Sending...</div>`;

    const liveHostnames = ['illinoisvictims.com', 'www.illinoisvictims.com'];
    const API_URL = liveHostnames.includes(window.location.hostname)
        ? 'https://server.illinoisvictims.com'
        : 'http://localhost:5000';

    try {
        const response = await fetch(`${API_URL}/subscribe`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(emailData)
        });

        if (!response.ok) throw new Error('Server error');

        const data = await response.json();

        if (data.success) {
            subscribeForm.reset();
            subscribeMess.innerHTML = `<div class="succ">Thank you! You've successfully subscribed.</div>`;
        } else {
            throw new Error('Subscription failed');
        }

    } catch (err) {
        subscribeMess.innerHTML = `<div class="error">Subscription failed. Please try again.</div>`;
        console.error(err);
    }
});
