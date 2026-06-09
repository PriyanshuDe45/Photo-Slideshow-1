<script setup>
import {ref} from "vue";

const images = ref([]);

function fileDropImageLoad(e) {
  const files = e.dataTransfer.files;
  for (let i = 0; i < files.length; i++) {
    const imageUrl = URL.createObjectURL(files[i]);
    images.value.push({src: imageUrl, name: generateCaption(files[i].name)});
  }
}

function fileImageLoad(e) {
  const files = e.target.files;
  for (let i = 0; i < files.length; i++) {
    const imageUrl = URL.createObjectURL(files[i]);
    images.value.push({src: imageUrl, name: generateCaption(files[i].name)});
  }
}

function generateCaption(caption) {
  return caption.replace(/\.jpeg|\.jpg|\.png|\.gif/, '')
      .split(/[\s\-_]/)
      .map(word => word[0].toUpperCase() + word.slice(1))
      .join(' ');

}
</script>

<template>
  <input type="file" multiple @input="fileImageLoad">

  <div class="drop-area" @drop.prevent="fileDropImageLoad" @dragover.prevent></div>
</template>

<style scoped>
.drop-area {
  background-color: lightgray;
  height: 50vh;
  width: 100vh;
}
</style>
