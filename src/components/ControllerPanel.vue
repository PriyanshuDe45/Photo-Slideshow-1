<script setup>
import {generateCaption, getId} from "@/helper.js"; // Ensure this path is correct
import {images, mode, theme} from "@/store.js";
import {ref} from "vue";

const grabId = ref(null);
const targetId = ref(null);

function orderMouseDown(id) {
  grabId.value = id;
  window.addEventListener("mouseup", orderMouseUp);
}

function orderMouseEnter(id) {
  targetId.value = id;
}

function orderMouseUp() {
  if (grabId.value && targetId.value) {
    const grabIndex = images.value.findIndex(image => image.id === grabId.value);
    const targetIndex = images.value.findIndex(image => image.id === targetId.value);

    const table = images.value[grabIndex];
    images.value[grabIndex] = images.value[targetIndex];
    images.value[targetIndex] = table;
  }
  grabId.value = null;
  targetId.value = null;
  window.removeEventListener("mouseup", orderMouseUp);
}

function fileDropImageLoad(e) {
  const files = e.dataTransfer.files;
  for (let i = 0; i < files.length; i++) {
    const imageUrl = URL.createObjectURL(files[i]);
    images.value.push({src: imageUrl, name: generateCaption(files[i].name), id: getId()});
  }
}

function fileImageLoad(e) {
  const files = e.target.files;
  for (let i = 0; i < files.length; i++) {
    const imageUrl = URL.createObjectURL(files[i]);
    images.value.push({src: imageUrl, name: generateCaption(files[i].name), id: getId()});
  }
}
</script>

<template>
  <div class="mb-4">
    <h5 class="fw-bold">Upload Photos</h5>
    <input type="file" class="form-control mb-2" multiple @input="fileImageLoad">
    <div class="drop-area d-flex justify-content-center align-items-center" @drop.prevent="fileDropImageLoad" @dragover.prevent>
      <span class="text-muted fw-bold">Drag & Drop photos here</span>
    </div>
  </div>

  <div class="mb-4">
    <h5 class="fw-bold">Play Mode</h5>
    <div class="btn-group w-100 shadow-sm">
      <button class="btn" :class="mode=== 'manual' ? 'btn-primary' : 'btn-outline-primary'" @click="mode='manual'">Manual</button>
      <button class="btn" :class="mode=== 'auto' ? 'btn-primary' : 'btn-outline-primary'" @click="mode='auto'">Auto</button>
      <button class="btn" :class="mode=== 'random' ? 'btn-primary' : 'btn-outline-primary'" @click="mode='random'">Random</button>
    </div>
  </div>

  <div class="mb-4">
    <h5 class="fw-bold">Themes</h5>
    <div class="d-flex flex-wrap gap-2 shadow-sm">
      <button class="btn flex-fill" :class="theme === 'a' ? 'btn-success' : 'btn-outline-success'" @click="theme='a'">A</button>
      <button class="btn flex-fill" :class="theme === 'b' ? 'btn-success' : 'btn-outline-success'" @click="theme='b'">B</button>
      <button class="btn flex-fill" :class="theme === 'c' ? 'btn-success' : 'btn-outline-success'" @click="theme='c'">C</button>
      <button class="btn flex-fill" :class="theme === 'd' ? 'btn-success' : 'btn-outline-success'" @click="theme='d'">D</button>
      <button class="btn flex-fill" :class="theme === 'e' ? 'btn-success' : 'btn-outline-success'" @click="theme='e'">E</button>
      <button class="btn flex-fill" :class="theme === 'f' ? 'btn-success' : 'btn-outline-success'" @click="theme='f'">F</button>
    </div>
  </div>

  <div class="mb-4">
    <h5 class="fw-bold">Reorder</h5>
    <div class="row g-2">
      <div class="col-4" v-for="image in images" :key="image.id" @mousedown="orderMouseDown(image.id)" @mouseenter="orderMouseEnter(image.id)">
        <img :src="image.src" class="img-fluid rounded shadow-sm" style="height: 80px; width: 100%; object-fit: cover; cursor: grab">
      </div>
    </div>
  </div>
</template>

<style scoped>
.drop-area {
  background-color: #f8f9fa;
  height: 100px;
  border: 3px dashed #dee2e6;
  border-radius: 1rem;
}
</style>