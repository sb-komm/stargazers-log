document.addEventListener('DOMContentLoaded', () => {
  const repoList = document.getElementById('repo-list');
  const loading = document.getElementById('loading');
  const errorMessage = document.getElementById('error-message');

  fetch('events.json')
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Unable to load events.json (${response.status})`);
      }
      return response.json();
    })
    .then((repos) => {
      loading.style.display = 'none';
      if (!Array.isArray(repos) || repos.length === 0) {
        repoList.innerHTML = '<li>No starred repositories found.</li>';
        return;
      }

      repoList.innerHTML = repos
        .map((repo) => {
          const starredAt = new Date(repo.starred_at).toLocaleDateString(undefined, {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
          });

          return `
            <li class="repo-item">
              <a href="${repo.url}" target="_blank" rel="noopener noreferrer">${repo.name}</a>
              <p>${repo.description}</p>
              <div class="repo-meta">
                <span>⭐ ${repo.stars.toLocaleString()}</span>
                <span>${repo.language}</span>
                <span>Starred ${starredAt}</span>
              </div>
            </li>
          `;
        })
        .join('');
    })
    .catch((error) => {
      loading.style.display = 'none';
      errorMessage.textContent = `Error loading repositories: ${error.message}`;
    });
});