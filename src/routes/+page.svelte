<script>
    let { data } = $props();
</script>
<nav>
    <a href="/perp">Se gjerningsmenn</a>
</nav>
{#if data.cases && data.cases.length > 0}
    {#each data.cases as caseItem}
        <div>
            <h3>{caseItem.crimeType}</h3>
            <p>{caseItem.description}</p>
            <p>Case ID: {caseItem.caseId}</p>
            <p>Offer: {caseItem.victim?.firstName + " "+ caseItem.victim?.lastName}</p>
            <p>Gjerningsmann: {caseItem.perp?.firstName + " " + caseItem.perp?.lastName}</p>
        </div>
        
    {/each}
{:else}
    <p>No cases found</p>
{/if}
