<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui';
import UDropdownMenu from '@nuxt/ui/components/DropdownMenu.vue';
import { computed } from 'vue';
import { SITES } from './sites';

const props = withDefaults(defineProps<{ site: string; home?: string }>(), { home: '/' });

const current = computed(() => SITES.find((s) => s.key === props.site));
const name = computed(() => current.value?.name ?? `awoo.${props.site}`);

const items = computed<DropdownMenuItem[]>(() =>
  SITES.map((s) => ({
    label: s.name,
    avatar: { src: s.icon, alt: '', ui: { root: 'rounded-none bg-transparent' } },
    ...(s.key === props.site ? { to: props.home, class: 'font-semibold' } : { href: s.url }),
  })),
);
</script>

<template>
  <UDropdownMenu :items="items" :content="{ align: 'start' }">
    <button type="button" class="-mx-1.5 flex items-center gap-2 rounded-sm px-1.5 py-0.5 hover:bg-elevated" :aria-label="`${name}, switch site`">
      <img v-if="current" :src="current.icon" alt="" width="24" height="24" class="size-6" />
      <span class="text-xl/8 tracking-[-0.01em] text-highlighted">
        <span class="font-bold">awoo</span><span class="text-muted">.{{ site }}</span>
      </span>
      <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" class="text-muted">
        <path d="M5 8l5 5 5-5" />
      </svg>
    </button>
  </UDropdownMenu>
</template>
