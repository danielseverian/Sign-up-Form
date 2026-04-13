// Seleciona o botão do switch
const toggleTheme = () => {
    document.documentElement.classList.toggle('light');
    const avatar = document.querySelector('#profile img');
    if (document.documentElement.classList.contains('light')) {
        avatar.src = './assets/assets/avatar-light.png';
        avatar.alt = 'Daniel Severian de óculos escuros estiloso';
    } else {
        avatar.src = './assets/assets/avatar.png';
        avatar.alt = 'Daniel Severian em foto de perfil';
    }
}
