document.addEventListener('DOMContentLoaded', function() {
    const buttonSync = document.querySelector('#sync')
    const nameElement = document.querySelector('#name');
    const avatarElement = document.querySelector('#avatar');
    const reposElement = document.querySelector('#repos');
    const followersElement = document.querySelector('#followers');
    const followingElement = document.querySelector('#following');
    const linkElement = document.querySelector('#link')

    nameElement.innerText = ' ';
    followersElement.innerText = ' ';
    followingElement.innerText = ' ';
    reposElement.innerText = ' ';
    linkElement.href = ' ';

    buttonSync.addEventListener('click', function() {
        const usernameElement = document.getElementById('username').value;
        fetch(`https://api.github.com/users/${usernameElement}`)
        
        .then(function(res) {
            return res.json();
        })
        
        .then(function(json) {
            
            if (typeof json.name === 'undefined') {
                nameElement.innerText = 'Nome não disponível';
                return
            }

            avatarElement.src = json.avatar_url;
            nameElement.innerText = json.name;
            followersElement.innerText = json.followers;
            followingElement.innerText = json.following;
            reposElement.innerText = json.public_repos;
            linkElement.href = json.html_url;

            linkElement.classList.add('active');
        })

        .catch(function(erro) {
            alert("Ocorreu um erro. Tente novamente mais tarde")
        })
    })
})