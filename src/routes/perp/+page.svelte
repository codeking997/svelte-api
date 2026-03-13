<script>
    let { data } = $props();
</script>
{#if data.groups?.length}
    {#each data.groups as group}
    <h2>{group.crimeType}</h2>
    <ul>    
        {#each group.perps as perp}
            
           <p>{perp}</p> 
        {/each}
    </ul>
        
    {/each}
    {:else}
    <p>no groups found</p>
{/if}
