<script setup>
import {ref} from 'vue'
import {mode, theme} from '../store.js';

const commands = [
  {name: 'Manual Mode', action: () => mode.value = 'manual'},
  {name: 'Auto Mode', action: () => mode.value = 'auto'},
  {name: 'Random Mode', action: () => mode.value = 'random'},
  {name: 'Theme A', action: () => theme.value = 'a'},
  {name: 'Theme B', action: () => theme.value = 'b'},
  {name: 'Theme C', action: () => theme.value = 'c'},
  {name: 'Theme D', action: () => theme.value = 'd'},
  {name: 'Theme E', action: () => theme.value = 'e'},
  {name: 'Theme F', action: () => theme.value = 'f'},
];

const selectedIndex = ref(0);

window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown' && selectedIndex.value < commands.length - 1) {
    selectedIndex.value++;
  }
  if (e.key === 'ArrowUp' && selectedIndex.value > 0) {
    selectedIndex.value--;
  }
  if (e.key === 'Enter') {
    commands[selectedIndex.value].action();
  }
})

</script>

<template>
  <div class="command-bar-overlay">

    <div class="command-list">
      <div v-for="(cmd, idx) in commands"
           :class="idx === selectedIndex ? 'bg-primary text-white' : 'bg-light'" class="p-2 mb-1 rounded"
      >{{ cmd.name }}
      </div>
    </div>
  </div>
</template>


<style scoped>
.command-bar-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 999;
  display: flex;
  justify-content: center;
  align-items: center;
}
.command-list{
  width: 400px;
  background-color: white;
  padding: 16px;
  border-radius: 15px;

}


</style>