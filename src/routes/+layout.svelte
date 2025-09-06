<style>
  nav {
    background: #ff3e00;
    padding: 1rem;
    margin-bottom: 2rem;
  }
  
  nav a {
    color: white;
    text-decoration: none;
    margin-right: 1rem;
    padding: 0.5rem 1rem;
    border-radius: 4px;
  }
  
  nav a:hover {
    background: rgba(255,255,255,0.1);
  }
</style>

<nav>
  <a href="/">Accueil</a>
  <a href="/todos">Mes Tâches</a>
</nav>

<main>
  <slot />
</main>
