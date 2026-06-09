<script setup>
import ControllerPanel from "@/components/ControllerPanel.vue";
import SlideShow from "@/components/SlideShow.vue";
import {ref} from "vue";

const slideArea = ref(null);


function fullScreenToggle() {
  if (document.fullscreenElement) {
    document.exitFullscreen();
  } else {
    slideArea.value.requestFullscreen();
  }
}
</script>

<template>
  <div class="container-fluid vh-100 p-4 bg-secondary">
    <div class="row h-100 g-4">


      <div class="col-8 h-100 position-relative bg-dark rounded-4 overflow-hidden shadow-lg" ref="slideArea">

        <button class="btn btn-outline-light position-absolute top-0 end-0 m-3" style="z-index:100;"
                @click="fullScreenToggle">Fullscreen
        </button>
        <SlideShow/>
      </div>
      <div class="col h-100 bg-white rounded-4 shadow-lg p-4" style="overflow-y:auto;">
        <ControllerPanel/>
      </div>

    </div>


  </div>
</template>

<style scoped>
</style>
