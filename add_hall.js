document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('add-hall-form');
    const statusEl = document.getElementById('status');
    const backBtn = document.getElementById('back-btn');

    // Submit handler
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        statusEl.textContent = '';
        // Build request payload
        const payload = {
            name: document.getElementById('name').value.trim(),
            location: document.getElementById('location').value.trim(),
            capacity: parseInt(document.getElementById('capacity').value, 10),
            hasProjector: document.getElementById('hasProjector').checked,
            hasAc: document.getElementById('hasAc').checked,
            hasWhiteboard: document.getElementById('hasWhiteboard').checked,
            description: document.getElementById('description').value.trim()
        };
        try {
            const response = await fetch('http://203.94.72.18/trainee/api/production/hall/save', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });
            if (response.ok) {
                const data = await response.json();
                statusEl.style.color = 'green';
                statusEl.textContent = 'Hall saved successfully!';
                console.log('Save response:', data);
                // Optionally clear form
                form.reset();
            } else {
                const err = await response.text();
                statusEl.style.color = 'red';
                statusEl.textContent = `Error: ${response.status} ${err}`;
                console.error('Save error:', response.status, err);
            }
        } catch (err) {
            statusEl.style.color = 'red';
            statusEl.textContent = 'Network error while saving hall.';
            console.error('Network error:', err);
        }
    });

    // Back button returns to dashboard
    backBtn.addEventListener('click', () => {
        window.location.href = 'index.html';
    });
});
