function toggleMode() {
    const html = document.documentElement;
    html.classList.toggle('dark');
    
    // Opcional: Salvar a preferência do usuário no localStorage
    const isDark = html.classList.contains('dark');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  }
  
  // Opcional: Carregar a preferência salva do usuário
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark');
  }