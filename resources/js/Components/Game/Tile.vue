<script setup>

import { computed } from "vue";
// Defines the --player-*-color variables used below.
import "./playerColors.js";
import { DIRECTION_DEGREES, showsArrow } from "./directions.js";

const props = defineProps({
  contents: Number,
  players: Array,
});

const player = computed(() => {
    switch(props.contents)
    {
      case 2:
      case 3:
        return 'player-1';
      case 4:
      case 5:
        return 'player-2';
      case 6:
      case 7:
        return 'player-3';
      case 8:
      case 9:
        return 'player-4';
      default:
        return 'empty';
    }
});

// The rider on this tile, if it's a player's head.
const rider = computed(() => [2, 4, 6, 8].includes(props.contents)
    ? props.players?.find((value) => value.slot === props.contents)
    : null);

const crashed = computed(() => {
  if ([2, 4, 6, 8].includes(props.contents)) {
    return props.players.find((value) => value.slot === props.contents)?.status === 'crashed';
  }
  return false;
});

</script>

<template>
  <div
    :class="{
      tile: true,
      [player]: true,
      crashed: crashed,
    }"
  >
    <svg v-if="showsArrow(rider)" :style="{ transform: `rotate(${DIRECTION_DEGREES[rider.direction]}deg)` }" viewBox="0 0 10 10" class="arrow" aria-hidden="true">
      <path d="M5 1.5 8.5 8 5 6.5 1.5 8z"/>
    </svg>
  </div>
</template>

<style>
.tile {
  aspect-ratio: 1;
  border: 1px solid navy;
}

.arrow {
  display: block;
  width: 100%;
  height: 100%;
  fill: rgba(0, 0, 0, 0.75);
}

.player-1 {
  background-color: var(--player-1-color);
}

.player-2 {
  background-color: var(--player-2-color);
}

.player-3 {
  background-color: var(--player-3-color);
}

.player-4 {
  background-color: var(--player-4-color);
}

.crashed {
  background-color: var(--player-crashed-color);
}
</style>
