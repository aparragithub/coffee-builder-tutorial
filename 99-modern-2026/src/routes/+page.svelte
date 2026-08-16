<script lang="ts">
	import type { PageProps } from './$types';
	import { untrack } from 'svelte';
	import type { GroupId, QuoteSelection } from '$lib/domain/types';
	import { calculateQuote } from '$lib/application/calculate-quote';
	import { correctMilk } from '$lib/domain/drink-rules';
	import OptionGroup from '$lib/components/OptionGroup.svelte';
	import DrinkPreview from '$lib/components/DrinkPreview.svelte';
	import OrderSummary from '$lib/components/OrderSummary.svelte';

	let { data }: PageProps = $props();
	const initial = untrack(() => Object.fromEntries(data.catalog.groups.map((group) => [group.id, group.options.filter((option) => option.initial).map((option) => option.id)])) as Record<GroupId, string[]>);
	let selection = $state<QuoteSelection>({ drinkId: initial.drinks[0], sizeId: initial.sizes[0], milkId: initial.milks[0], extraIds: initial.extras });
	let milkRule = $derived(data.catalog.drinkRules.find((rule) => rule.drinkId === selection.drinkId)?.milkRule ?? 'optional');
	let quote = $derived(calculateQuote(data.catalog, selection));
	let selectedByGroup = $derived<Record<GroupId, string[]>>({ drinks: [selection.drinkId], sizes: [selection.sizeId], milks: [selection.milkId], extras: selection.extraIds });

	function change(groupId: string, optionId: string, checked: boolean) {
		if (groupId === 'extras') selection.extraIds = checked ? [...selection.extraIds, optionId] : selection.extraIds.filter((id) => id !== optionId);
		else if (groupId === 'drinks') {
			selection.drinkId = optionId;
			const rule = data.catalog.drinkRules.find((item) => item.drinkId === optionId)?.milkRule ?? 'optional';
			selection.milkId = correctMilk(rule, selection.milkId);
		} else if (groupId === 'sizes') selection.sizeId = optionId;
		else if (groupId === 'milks') selection.milkId = optionId;
	}

	function reset() { selection = { drinkId: initial.drinks[0], sizeId: initial.sizes[0], milkId: initial.milks[0], extraIds: [...initial.extras] }; }
</script>

<svelte:head><title>Prepara tu café</title><meta name="description" content="Configura una bebida y calcula su presupuesto." /></svelte:head>

<header class="bg-amber-950 px-4 py-8 text-center text-white"><h1 class="text-4xl font-bold tracking-tight">Prepara tu café</h1><p class="mx-auto mt-2 max-w-2xl text-lg text-amber-100">Elige tu bebida; el catálogo viene de SQLite y el presupuesto se calcula al instante.</p></header>
<main class="mx-auto max-w-6xl px-4 py-8">
	<section class="grid overflow-hidden rounded-3xl bg-white shadow-xl lg:grid-cols-12" aria-label="Preparador de café">
		<form class="space-y-6 bg-amber-50 p-6 md:p-8 lg:col-span-5" onsubmit={(event) => event.preventDefault()}>
			{#each data.catalog.groups as group}<OptionGroup {group} selected={selectedByGroup[group.id]} {milkRule} onchange={change} />{/each}
			<button class="rounded-xl bg-amber-900 px-5 py-3 font-bold text-white transition hover:bg-amber-950 focus:outline-none focus:ring-4 focus:ring-amber-300" type="button" onclick={reset}>Restablecer selección</button>
		</form>
		<section class="flex min-h-[620px] flex-col items-center justify-between bg-amber-200 p-6 text-center md:p-8 lg:col-span-7" aria-labelledby="preview-title">
			<h2 id="preview-title" class="text-2xl font-bold">Tu bebida</h2>
			<DrinkPreview drinkId={selection.drinkId} sizeId={selection.sizeId} milkId={selection.milkId} extraIds={selection.extraIds} />
			<OrderSummary {quote} />
		</section>
	</section>
</main>
<footer class="bg-amber-950 px-4 py-6 text-center text-amber-100"><p>Aplicación educativa con SvelteKit, Tailwind CSS, SQLite y Drizzle ORM.</p></footer>
