<script>
  export let tache;
  export let onToggle;
  export let onDelete;
</script>

<style>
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
</style>

<div class="tache" class:terminee={tache.terminee}>
  <input 
    type="checkbox" 
    bind:checked={tache.terminee}
    on:change={() => onToggle(tache.id)}
  />
  <span style="flex: 1">{tache.texte}</span>
  <button 
    style="background: #ff4444; color: white; border: none; padding: 0.25rem 0.5rem; border-radius: 4px; cursor: pointer;"
    on:click={() => onDelete(tache.id)}
  >
    Supprimer
  </button>
</div>