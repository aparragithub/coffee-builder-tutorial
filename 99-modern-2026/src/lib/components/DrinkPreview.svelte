<script lang="ts">
	let { drinkId, sizeId, milkId, extraIds }: { drinkId: string; sizeId: string; milkId: string; extraIds: string[] } = $props();
	let cupClasses = $derived(['cup', drinkId, sizeId, milkId !== 'none' ? milkId : '', extraIds.includes('extraShot') ? 'extra-shot' : '', extraIds.includes('vanilla') ? 'vanilla' : '', extraIds.includes('caramel') ? 'caramel' : ''].filter(Boolean).join(' '));
</script>

<div class="drink-stage flex w-full flex-col items-center justify-end" aria-hidden="true">
	<div class={cupClasses}>
		{#if extraIds.includes('whippedCream')}<div class="cream-layer"></div>{/if}
		<div class="foam-layer"></div><div class="milk-layer"></div><div class="coffee-layer"></div>
	</div>
	<div class="saucer"></div>
</div>
