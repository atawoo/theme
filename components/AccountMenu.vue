<script setup lang="ts">
import type { DropdownMenuItem } from '@nuxt/ui';
import UAvatar from '@nuxt/ui/components/Avatar.vue';
import UButton from '@nuxt/ui/components/Button.vue';
import UDropdownMenu from '@nuxt/ui/components/DropdownMenu.vue';
import UInput from '@nuxt/ui/components/Input.vue';
import UPopover from '@nuxt/ui/components/Popover.vue';
import { computed, onMounted, ref } from 'vue';
import { loadSession, login, logout, session, sessionLoaded } from '../session';

/**
 * The account corner of every atawoo site: a login popover when logged out,
 * avatar, name and the site's own items when logged in.
 */
const props = withDefaults(defineProps<{ items?: DropdownMenuItem[] }>(), { items: () => [] });
const emit = defineEmits<{ logout: [] }>();

onMounted(() => void loadSession());

const menu = computed<DropdownMenuItem[][]>(() => [
  ...(props.items.length ? [props.items] : []),
  [
    {
      label: 'Log out',
      icon: 'i-lucide-log-out',
      onSelect: async () => {
        await logout();
        emit('logout');
      },
    },
  ],
]);

const name = computed(() => session.value && (session.value.displayName || `@${session.value.handle ?? session.value.did}`));

const handle = ref('');
const error = ref('');
const busy = ref(false);

async function submit() {
  error.value = '';
  busy.value = true;
  try {
    await login(handle.value);
  } catch (e) {
    error.value = (e as Error).message;
    busy.value = false;
  }
}
</script>

<template>
  <!-- Nothing until it's known who's here: no "Log in" flashing for someone who is. -->
  <span v-if="!sessionLoaded" class="size-8" />

  <UPopover v-else-if="!session" :content="{ align: 'end', sideOffset: 8 }">
    <UButton color="neutral" variant="outline" label="Log in" />
    <template #content>
      <form class="flex w-72 flex-col gap-3 p-4" @submit.prevent="submit">
        <p class="text-small text-muted">Log in with your Bluesky or atproto handle.</p>
        <UInput
          v-model="handle"
          placeholder="you.bsky.social"
          autocomplete="username"
          autocapitalize="off"
          :spellcheck="false"
          icon="i-lucide-at-sign"
          autofocus
        />
        <p v-if="error" class="text-small text-error">{{ error }}</p>
        <UButton type="submit" block :loading="busy" :disabled="handle.trim().length < 3">Log in</UButton>
      </form>
    </template>
  </UPopover>

  <UDropdownMenu v-else :items="menu" :content="{ align: 'end' }">
    <UButton color="neutral" variant="ghost" class="gap-2 px-1.5" :aria-label="name ?? undefined">
      <UAvatar :src="session.avatar ?? undefined" :alt="session.handle ?? session.did" size="sm" class="rounded-full" />
      <span class="hidden max-w-48 truncate text-small text-default sm:inline">{{ name }}</span>
      <svg width="14" height="14" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" class="text-muted">
        <path d="M5 8l5 5 5-5" />
      </svg>
    </UButton>
  </UDropdownMenu>
</template>
