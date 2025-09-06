<script>
  let nom = 'Développeur';
  let age = 25;
  let email = '';
  
  function direBonjour() {
    alert(`Bonjour ${nom} !`);
  }

  $: presentation = `Je m'appelle ${nom}, j'ai ${age} ans`;  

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

  label {
    display: block;
    margin: 1rem 0;
    }

  input {
    width: 100%;
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    margin-top: 0.25rem;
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

<div>
  <label>
    Nom :
    <input bind:value={nom} placeholder="Votre nom" />
  </label>
</div>

<div>
  <label>
    Âge :
    <input type="number" bind:value={age} />
  </label>
</div>

<div>
  <label>
    Email :
    <input type="email" bind:value={email} placeholder="votre@email.com" />
  </label>
</div>

<p><em>{presentation}</em></p>
{#if email}
  <p>Email : {email}</p>
{/if}

</div>