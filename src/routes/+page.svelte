<script>
  let nom = 'Développeur';
  let age = 25;
  
  function direBonjour() {
    alert(`Bonjour ${nom} !`);
  }
</script>

<style>
  .container {
    max-width: 600px;
    margin: 0 auto;
    padding: 2rem;
    font-family: Arial, sans-serif;
  }
  
  .titre {
    color: #ff3e00;
    text-align: center;
    margin-bottom: 2rem;
  }
  
  .carte {
    background: #f9f9f9;
    padding: 1.5rem;
    border-radius: 8px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  }
  
  button {
    background: #ff3e00;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
    margin-top: 1rem;
  }
  
  button:hover {
    background: #e63300;
  }
</style>

<div class="container">
  <h1 class="titre">Ma première app Svelte !</h1>
  
  <div class="carte">
    <h2>Informations personnelles</h2>
    <p>Nom : <strong>{nom}</strong></p>
    <p>Âge : <strong>{age} ans</strong></p>
    
    <button on:click={direBonjour}>
      Dire bonjour
    </button>
  </div>
</div>