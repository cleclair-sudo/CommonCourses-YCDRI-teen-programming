document.getElementById('editorLogin').addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const error = document.getElementById('loginError');
    const button = form.querySelector('button');
    button.disabled = true;
    error.hidden = true;
    try {
        const response = await fetch(form.action, { method: 'POST', body: new FormData(form) });
        if (!response.ok) throw new Error('Unable to sign in. Please try again.');
        const state = await fetch('/admin/api/state');
        if (state.ok) {
            location.reload();
            return;
        }
        const page = new DOMParser().parseFromString(await response.text(), 'text/html');
        error.textContent = page.querySelector('.adm-alert-err')?.textContent.trim() || 'Unable to sign in.';
    } catch (problem) {
        error.textContent = problem.message;
    }
    error.hidden = false;
    button.disabled = false;
});
