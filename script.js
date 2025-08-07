document.getElementById('userForm').addEventListener('submit', function(e) {
  e.preventDefault();

  const username = document.getElementById('username').value.trim();
  if (!username) return;

  const profileDiv = document.getElementById('profile');
  const reposDiv = document.getElementById('repos');

  profileDiv.innerHTML = 'Loading...';
  reposDiv.innerHTML = '';

  // Fetch user profile
  fetch(`https://api.github.com/users/${username}`)
    .then(res => {
      if (!res.ok) throw new Error('User not found');
      return res.json();
    })
    .then(user => {
      profileDiv.innerHTML = `
        <img src="${user.avatar_url}" alt="${user.login}'s avatar" />
        <h2>${user.name || 'No name'}</h2>
        <p>@${user.login}</p>
        <p>Followers: ${user.followers} | Following: ${user.following}</p>
        <p>Public Repos: ${user.public_repos}</p>
      `;
    })
    .catch(err => {
      profileDiv.innerHTML = `<p style="color:red;">${err.message}</p>`;
    });

  // Fetch repos
  fetch(`https://api.github.com/users/${username}/repos`)
    .then(res => res.json())
    .then(repos => {
      if (repos.length === 0) {
        reposDiv.innerHTML = '<p>No public repos found.</p>';
        return;
      }

      reposDiv.innerHTML = '<h3>Public Repositories:</h3>';
      repos.forEach(repo => {
        const a = document.createElement('a');
        a.href = repo.html_url;
        a.target = '_blank';
        a.className = 'repo-pill';
        a.textContent = repo.name;
        reposDiv.appendChild(a);
      });
    });
});
