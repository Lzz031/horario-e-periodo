function updateTime() {
    const now = new Date();
    
    // Exibir dia da semana
    const daysOfWeek = ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"];
    const dayOfWeek = daysOfWeek[now.getDay()];
    document.getElementById('day-of-week').textContent = `Hoje é: ${dayOfWeek}`;
    
    // Exibir hora atual
    let hours = now.getHours();
    let minutes = now.getMinutes();
    minutes = minutes < 10 ? '0' + minutes : minutes;
    const timeString = `${hours}:${minutes}`;
    document.getElementById('current-time').textContent = `Hora: ${timeString}`;
    
    // Determinar o período do dia
    let period;
    let periodClass;

    if (hours >= 5 && hours < 12) {
        period = "Manhã";
        periodClass = "morning";
    } else if (hours >= 12 && hours < 18) {
        period = "Tarde";
        periodClass = "afternoon";
    } else {
        period = "Noite";
        periodClass = "evening";
    }

    document.getElementById('period').textContent = `Período: ${period}`;
    document.body.className = periodClass;
}

// Atualizar a hora a cada minuto
setInterval(updateTime, 60000);

// Chamada inicial
updateTime();
