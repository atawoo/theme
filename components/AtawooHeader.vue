<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui';
import ULink from '@nuxt/ui/components/Link.vue';
import AccountMenu, { type Account } from './AccountMenu.vue';

withDefaults(
  defineProps<{
    site: string;
    home?: string;
    account?: Account | null;
    items?: DropdownMenuItem[];
  }>(),
  { home: '/', account: null, items: () => [] },
);
const emit = defineEmits<{ login: []; logout: [] }>();
</script>

<template>
  <header class="border-b border-default">
    <div class="mx-auto flex max-w-[1200px] items-center gap-5 px-4 py-3 sm:px-6">
      <slot name="brand">
        <ULink :to="home" raw class="text-xl/8 tracking-[-0.01em] text-highlighted">
          <span class="font-bold">awoo</span><span class="text-muted">.{{ site }}</span>
        </ULink>
      </slot>
      <nav v-if="$slots.nav" class="flex min-w-0 items-center gap-4 text-label">
        <slot name="nav" />
      </nav>
      <span class="flex-1" />
      <div v-if="$slots.actions" class="flex items-center gap-2">
        <slot name="actions" />
      </div>
      <slot name="account">
        <AccountMenu :account="account" :items="items" @login="emit('login')" @logout="emit('logout')" />
      </slot>
    </div>
  </header>
</template>
