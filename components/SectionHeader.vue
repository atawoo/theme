<script setup lang="ts">
withDefaults(defineProps<{ title: string; count?: number | string; as?: string }>(), { as: 'h2' });
</script>

<template>
  <div class="flex items-baseline gap-2 border-b border-accented pb-3">
    <component :is="as" class="text-title text-highlighted">{{ title }}</component>
    <span v-if="count !== undefined" class="font-mono text-meta text-muted">{{ count }}</span>
    <span class="flex-1" />
    <div v-if="$slots.actions" class="flex items-center gap-2 self-center">
      <slot name="actions" />
    </div>
  </div>
</template>
