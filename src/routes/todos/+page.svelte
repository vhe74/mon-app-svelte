<script>
  let taches = [
    { id: 1, texte: 'Apprendre Svelte', terminee: false },
    { id: 2, texte: 'Créer une app', terminee: false }
  ];
  
  let nouvelleTache = '';
  let prochainId = 3;
  
  function ajouterTache() {
    if (nouvelleTache.trim()) {
      taches = [...taches, {
        id: prochainId++,
        texte: nouvelleTache.trim(),
        terminee: false
      }];
      nouvelleTache = '';
    }
  }
  
  function supprimerTache(id) {
    console.log('Supprimer la tâche avec l\'ID :', id);
    taches = taches.filter(t => t.id !== id);
  }
  
  function basculerTache(id) {
    console.log('Tâche avec l\'ID :', id, ' a été basculée');
    taches = taches.map(t => 
      t.id === id ? { ...t, terminee: !t.terminee } : t
    );
  }
  
  // Variables réactives
  $: tachesRestantes = taches.filter(t => !t.terminee).length;
  $: tachesTotal = taches.length;
</script>

<style>
  .todo-app {
    max-width: 500px;
    margin: 2rem auto;
    padding: 1rem;
  }
  
  .stats {
    background: #e8f4f8;
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 1rem;
    text-align: center;
  }
  
  .ajout-tache {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1rem;
  }
  
  .ajout-tache input {
    flex: 1;
    padding: 0.5rem;
    border: 1px solid #ddd;
    border-radius: 4px;
  }
  
  .tache {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem;
    border: 1px solid #eee;
    border-radius: 4px;
    margin-bottom: 0.5rem;
  }
  
  .tache.terminee {
    background: #f0f8f0;
    text-decoration: line-through;
    opacity: 0.7;
  }
  
  .tache input[type="checkbox"] {
    margin: 0;
  }
  
  .tache-texte {
    flex: 1;
  }
  
  .btn-supprimer {
    background: #ff4444;
    color: white;
    border: none;
    padding: 0.25rem 0.5rem;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.8rem;
  }
  
  .btn-ajouter {
    background: #4CAF50;
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
  }
</style>

<div class="todo-app">
  <h1>📋 Ma Liste de Tâches</h1>
  
  <div class="stats">
    <p><strong>{tachesRestantes}</strong> sur <strong>{tachesTotal}</strong> tâches restantes</p>
  </div>
  
  <div class="ajout-tache">
    <input 
      bind:value={nouvelleTache}
      placeholder="Ajouter une nouvelle tâche..."
      on:keydown={(e) => e.key === 'Enter' && ajouterTache()}
    />
    <button class="btn-ajouter" on:click={ajouterTache}>
      Ajouter
    </button>
  </div>
  
  {#if taches.length === 0}
    <p>Aucune tâche pour le moment !</p>
  {:else}
    {#each taches as tache (tache.id)}
      <div class="tache" class:terminee={tache.terminee}>
        <input 
          type="checkbox" 
          bind:checked={tache.terminee}
          on:change={() => basculerTache(tache.id)}
        />
        <span class="tache-texte">{tache.texte}</span>
        <button 
          class="btn-supprimer"
          on:click={() => supprimerTache(tache.id)}
        >
          Supprimer
        </button>
      </div>
    {/each}
  {/if}
</div>