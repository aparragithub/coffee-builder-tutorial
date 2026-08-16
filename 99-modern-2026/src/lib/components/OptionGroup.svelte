<script lang="ts">
	import { formatMoney } from '$lib/domain/money';
	import type { OptionGroup, MilkRule } from '$lib/domain/types';
	import { isMilkAllowed } from '$lib/domain/drink-rules';

	let { group, selected, milkRule, onchange }: { group: OptionGroup; selected: string[]; milkRule: MilkRule; onchange: (groupId: string, optionId: string, checked: boolean) => void } = $props();
</script>

<fieldset class="border-0 p-0">
	<legend class="mb-2 text-lg font-bold">{group.name}</legend>
	<div class="grid gap-2">
		{#each group.options as option}
			{@const disabled = group.id === 'milks' && !isMilkAllowed(milkRule, option.id)}
			<label class="flex cursor-pointer items-center gap-3 rounded-xl border border-amber-200 bg-white px-3 py-2 transition hover:border-amber-500 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50">
				<input class="h-4 w-4 accent-amber-900" type={group.inputType} name={group.id} value={option.id} checked={selected.includes(option.id)} {disabled} onchange={(event) => onchange(group.id, option.id, event.currentTarget.checked)} />
				<span class="flex-1">{option.name}</span>
				{#if option.price > 0}<span class="text-sm font-semibold text-amber-800">+{formatMoney(option.price)}</span>{/if}
			</label>
		{/each}
	</div>
</fieldset>
