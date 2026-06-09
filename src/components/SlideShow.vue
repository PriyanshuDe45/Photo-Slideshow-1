<script setup>
import {ref, computed, watch, toHandlerKey} from 'vue'
import {images, mode, theme} from '../store.js'

let timer = null;

const currentIndex = ref(0)

const currentImage = computed(() => {
  return images.value[currentIndex.value]
});

function handleKey(e) {
  if (e.key === 'ArrowRight') {
    currentIndex.value = currentIndex.value + 1;

    if (currentIndex.value >= images.value.length) {
      currentIndex.value = 0;
    }
  }
  if (e.key === 'ArrowLeft') {
    currentIndex.value = currentIndex.value - 1;

    if (currentIndex.value < 0) {
      currentIndex.value = images.value.length - 1;
    }
  }
}


watch(mode, (newMode) => {
  clearInterval(timer);
  window.removeEventListener('keydown', handleKey);

  if (newMode === 'manual') {
    window.addEventListener('keydown', handleKey);
  } else if (newMode === 'auto') {
    timer = setInterval(() => {
      currentIndex.value = currentIndex.value + 1;
      if (currentIndex.value >= images.value.length) {
        currentIndex.value = 0;
      }
    }, 3000);
  } else if (newMode === 'random') {
    timer = setInterval(() => {
      currentIndex.value = Math.floor(Math.random() * images.value.length);
    }, 3000);
  }
}, {immediate: true});


const themeDPile = ref([]);
watch(currentIndex, () => {
  if (images.value.length === 0) return;
  const randomDeg = Math.floor(Math.random() * 11) - 5;

  themeDPile.value.push({
    ...currentImage.value,
    deg: randomDeg
  });
});

</script>

<template>
  <div v-if="images.length > 0" class="slideshow-container">


    <!--    Theme A-->
    <div v-if="theme=== 'a'">
      <img :src="currentImage.src" class="main-image">
      <h2 class="caption"> {{ currentImage.name }}</h2>
    </div>


    <!--    Theme B-->
    <div v-if="theme === 'b'">
      <transition name="slide-b" mode="out-in">
        <img :src="currentImage.src" :key="currentIndex" class="main-image">
      </transition>

      <transition name="slide-b" mode="out-in">
        <h2 class="caption" :key="currentIndex.src" style="transition-delay: 0.3s"> {{ currentImage.name }}</h2>
      </transition>
    </div>

    <!--    Theme C-->

    <div v-if="theme === 'c'">
      <transition name="slide-c" mode="out-in">
        <img :src="currentImage.src" :key="currentIndex" class="main-image">
      </transition>

      <h2 class="caption">
        <transition name="slide-c" mode="out-in" v-for="(word,idx) in currentImage.name.split(' ')"
                    :key="currentIndex + idx">

          <span :style="{transitionDelay: `${(idx+1) *0.3}s`, display: 'inline-block', marginRight: '5px '}">
            {{ word }}
          </span>
        </transition>
      </h2>
    </div>

<!--    Theme D-->

    <div v-if="theme === 'd'">
      <template v-for="image in themeDPile" :key="image.id + image.deg">
        <transition name="slide-d" appear mode="out-in">
          <div class="polaroid" :style="{transform : `translate(-50%, -50%) rotate(${image.deg}deg)`}">
            <img :src="image.src">
            <div class="polaroid-caption">{{image.name}}</div>
          </div>
        </transition>
      </template>
    </div>


<!--    Theme E-->

=
    <div v-if="theme === 'e'" class="theme-e-container">
      <transition mode="out-in" appear name="door-left">
        <div class="half left-side" :key="currentIndex">
          <img :src="currentImage.src" class="main-image">
        </div>
      </transition>

      <transition mode="out-in" appear name="door-right">
        <div class="half right-side" :key="currentIndex">
          <img :src="currentImage.src" class="main-image">
        </div>
      </transition>

      <transition mode="out-in" appear name="new-image">
        <div class="half" :key="currentIndex">
          <img :src="currentImage.src" class="main-image">
        </div>
      </transition>
    </div>

<!--    Theme F-->
    <div v-if="theme === 'f'">
      <transition name="slide-f" mode="out-in">
        <img :src="currentImage.src" :key="currentIndex" class="main-image">
      </transition>
      <h2 class="caption"> {{ currentImage.name }}</h2>
    </div>

  </div>


</template>

<style scoped>
.slideshow-container {
  overflow: hidden;
  position: relative;
  width: 100%;
  height: 100%;
}

.slide-b-enter-active,
.slide-b-leave-active {
  transition: all 0.5s ease-in-out;
}

.slide-b-enter-from {
  transform: translateX(-100%);
}

.slide-b-leave-to {
  transform: translateX(100%);
}

.slide-c-enter-active, .slide-c-leave-active {
  transition: all .5s ease;
}

.slide-c-enter-from {
  transform: translateY(100%);
}

.slide-c-leave-to {
  transform: translateY(-100%);
}

.caption {
  position: absolute;
  left: 0;
  bottom: 0;
  padding: 10px 20px;
  background: white;
  color: black;
  border-radius: 0 1rem 0 1rem;
  margin: 0;
  z-index: 50;
}

.polaroid{
  position: absolute;
  left:50%;
  top:50%;
  width:85%;
  height:85%;
  border: 15px solid white;
  border-bottom : 60px solid white;
  box-shadow: 0 10px 20px rgba(0,0,0,0.5);
}

.polaroid img{
  width:100%;
  height:100%;
  object-fit: cover;
}

.polaroid-caption{
  position: absolute;
  bottom: -45px;
  left: 10px;
  color:black;
  font-weight: bold;
}

.slide-d-enter-active{
  transition: all .5s ease;
}
.slide-d-enter-from {
  margin-left: -140%;
}

.main-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.theme-e-container{
  perspective: 1000px;
  position: relative;
  width: 100%;
  height: 100%;
}

.half{
  position: absolute;
  width: 100%;
  height: 100%;
}

.left-side{
  clip-path: polygon(0 0, 50% 0, 50% 100%, 0 100%);
  transform-origin: left;
}

.right-side{
  clip-path: polygon(50% 0, 100% 0, 100% 100%, 50% 100%);
  transform-origin: right;
}


.door-left-leave-active, .door-right-leave-active, .new-image-enter-active{
  transition : all 1s ease-in-out;
}

.door-left-leave-to { transform: rotateY(140deg);}
.door-right-leave-to { transform: rotateY(-140deg);}
.new-image-enter-from { transform: translateZ(-10000px);}


.slide-f-enter-active, .slide-f-leave-active {
  transition: all .8s ease;
}
.slide-f-enter-from {
  opacity: 0;
  transform: scale(1.3);
  filter: blur(10px);
}

.slide-f-leave-to {
  opacity: 0;
  transform: scale(0.7);
  filter: blur(10px);
}
</style>