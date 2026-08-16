<script lang="ts">
	import { formatMoney } from '$lib/domain/money';
	import type { Quote } from '$lib/domain/types';
	let { quote }: { quote: Quote } = $props();
	let extraNames = $derived(quote.extras.map((extra) => extra.name.toLowerCase()).join(', '));
</script>

<section class="w-full max-w-md rounded-2xl bg-white/75 p-5 shadow-sm" aria-live="polite" aria-atomic="true">
	<h3 class="text-xl font-bold">{quote.drink.name} {quote.size.name.toLowerCase()}</h3>
	<p class="mt-2">{quote.milk.id === 'none' ? quote.milk.name : `Preparado con ${quote.milk.name.toLowerCase()}`}</p>
	<p>{extraNames ? `Extras: ${extraNames}` : 'Sin extras'}</p>
	<p class="mt-4 text-xl">Total: <strong>{formatMoney(quote.total)} USD</strong></p>
</section>
