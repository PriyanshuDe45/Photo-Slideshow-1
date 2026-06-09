<script setup>
import ControllerPanel from "@/components/ControllerPanel.vue";
import SlideShow from "@/components/SlideShow.vue";
import {ref} from "vue";
import CommandBar from "@/components/CommandBar.vue";

const slideArea = ref(null);


const isCommand = ref(false);

window.addEventListener("keydown", (e) => {
  if(e.ctrlKey && e.key === 'k') {
    e.preventDefault();
    isCommand.value = true;
  }

  if(e.key === '/') isCommand.value = true;
  if(e.key === 'Escape') isCommand.value = false;
});

function fullScreenToggle() {
  if (document.fullscreenElement) {
    document.exitFullscreen();
  } else {
    slideArea.value.requestFullscreen();
  }
}
</script>
<template>
  <div class="container-fluid vh-100 p-4 bg-secondary text-white">
    <div class="row h-100 g-4">

      <div class="col-12 col-md-8 h-100 position-relative bg-dark rounded-4 overflow-hidden shadow-lg" ref="slideArea">
        <button class="btn btn-outline-light position-absolute top-0 end-0 m-3" style="z-index:100;" @click="fullScreenToggle">Fullscreen</button>
        <SlideShow/>
      </div>

      <div class="col-12 col-md h-100 bg-white text-dark rounded-4 shadow-lg p-4" style="overflow-y:auto;">
        <ControllerPanel/>
      </div>

    </div>
  </div>
  <CommandBar v-if="isCommand" />
</template>

<style scoped>
</style>
