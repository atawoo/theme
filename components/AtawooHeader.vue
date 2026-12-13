<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui';
import AccountMenu from './AccountMenu.vue';
import SiteSwitcher from './SiteSwitcher.vue';

/** The header of every atawoo site. The account corner looks after itself (see session.ts). */
withDefaults(
  defineProps<{
    site: string;
    home?: string;
    /** The site's own entries in the account menu, above Log out. */
    items?: DropdownMenuItem[];
  }>(),
  { home: '/', items: () => [] },
);
const emit = defineEmits<{ logout: [] }>();
</script>

<template>
  <header class="border-b border-default">
    <div class="mx-auto flex max-w-[1200px] items-center gap-5 px-4 py-3 sm:px-6">
      <slot name="brand">
        <SiteSwitcher :site="site" :home="home" />
      </slot>
      <nav v-if="$slots.nav" class="flex min-w-0 items-center gap-4 text-label">
        <slot name="nav" />
      </nav>
      <span class="flex-1" />
      <div v-if="$slots.actions" class="flex items-center gap-2">
        <slot name="actions" />
      </div>
      <slot name="account">
        <AccountMenu :items="items" @logout="emit('logout')" />
      </slot>
    </div>
  </header>
</template>
