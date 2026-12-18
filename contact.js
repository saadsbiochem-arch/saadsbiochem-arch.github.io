const inquiryForm = document.querySelector('.inquiry-form');
const sendButton = inquiryForm.querySelector('button[type="submit"]');
const feedback = document.querySelector('.inquiry-status');
const fallback = document.querySelector('.inquiry-fallback');

inquiryForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (sendButton.disabled) return;

    const submittedFields = new URLSearchParams(new FormData(inquiryForm));
    const request = new AbortController();
    const timeout = window.setTimeout(() => request.abort(), 10000);

    sendButton.disabled = true;
    feedback.dataset.state = 'pending';
    feedback.textContent = 'Sending your message…';
    fallback.hidden = true;

    try {
        const response = await fetch(inquiryForm.action, {
            method: 'POST',
            headers: { 'Accept': 'application/json' },
            body: submittedFields,
            signal: request.signal
        });
        if (!response.ok) throw new Error('Submission service returned an error');

        const result = await response.json();
        if (result.success !== true || result.is_spam === true) {
            throw new Error('Submission service did not accept the message');
        }

        feedback.dataset.state = 'success';
        feedback.textContent = 'Your message has been sent. A member of our team will contact you.';
        if (new URLSearchParams(new FormData(inquiryForm)).toString() === submittedFields.toString()) {
            inquiryForm.reset();
            inquiryForm.hidden = true;
            feedback.focus();
        }
    } catch {
        feedback.dataset.state = 'error';
        feedback.textContent = 'We couldn’t confirm that your message was sent. Your message is still here. Please try again or email us directly.';
        fallback.hidden = false;
    } finally {
        window.clearTimeout(timeout);
        sendButton.disabled = false;
    }
});
