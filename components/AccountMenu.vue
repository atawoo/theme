<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui';
import UAvatar from '@nuxt/ui/components/Avatar.vue';
import UButton from '@nuxt/ui/components/Button.vue';
import UDropdownMenu from '@nuxt/ui/components/DropdownMenu.vue';
import { computed } from 'vue';

export interface Account {
  handle: string;
  avatar?: string;
}

const props = withDefaults(defineProps<{ account: Account | null; items?: DropdownMenuItem[] }>(), { items: () => [] });
const emit = defineEmits<{ login: []; logout: [] }>();

const menu = computed<DropdownMenuItem[][]>(() => [
  ...(props.items.length ? [props.items] : []),
  [{ label: 'Log out', onSelect: () => emit('logout') }],
]);
</script>

<template>
  <UButton v-if="!account" color="neutral" variant="outline" label="Log in" @click="emit('login')" />
  <UDropdownMenu v-else :items="menu" :content="{ align: 'end' }">
    <UButton color="neutral" variant="ghost" class="gap-2 px-1.5" :aria-label="`@${account.handle}`">
      <UAvatar :src="account.avatar" :alt="account.handle" size="sm" :ui="{ root: 'rounded-sm' }" />
      <span class="hidden max-w-48 truncate font-mono text-meta text-muted sm:inline">@{{ account.handle }}</span>
      <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" class="text-muted">
        <path d="M5 8l5 5 5-5" />
      </svg>
    </UButton>
  </UDropdownMenu>
</template>
