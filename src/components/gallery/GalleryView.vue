<template>
  <v-container class="gallery-container">
    <v-row class="gallery-header" align="center" justify="space-between">
      <v-col cols="auto">
        <v-btn icon="mdi:mdi-close" variant="outlined" size="large" @click="$emit('close')"></v-btn>
      </v-col>
      <v-col cols="auto" class="text-right">
        <h2 class="gallery-title pe-2">Галерея</h2>
      </v-col>
    </v-row>

    <v-row class="gallery-main-image-container" justify="center">
      <v-col cols="12" class="pa-0 ma-0">
        <div class="gallery-main-image-frame">
          <span class="gallery-image-count">{{ currentImageIndex + 1 }}/{{ images.length }}</span>
          <v-img
            :src="images[currentImageIndex]"
            alt="Main Gallery Image"
            class="gallery-main-image"
          ></v-img>
        </div>
      </v-col>
    </v-row>

    <v-row class="gallery-navigation" align="center" justify="center">
      <v-col cols="auto">
        <v-btn
          icon="mdi:mdi-chevron-left"
          variant="text"
          size="x-large"
          @click="previousImage"
        ></v-btn>
      </v-col>
      <v-col cols="12" md="auto">
        <v-row class="gallery-thumbnails pt-2" justify="center">
          <v-col
            v-for="(image, index) in images"
            :key="index"
            cols="auto"
            class="gallery-thumbnail-col"
          >
            <v-img
              :src="image"
              alt="Thumbnail"
              class="gallery-thumbnail"
              :class="{ 'active-thumbnail': index === currentImageIndex }"
              @click="selectImage(index)"
              cover
            ></v-img>
          </v-col>
        </v-row>
      </v-col>
      <v-col cols="auto">
        <v-btn
          icon="mdi:mdi-chevron-right"
          variant="text"
          size="x-large"
          @click="nextImage"
        ></v-btn>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
import { ref} from 'vue'

const props = defineProps({
  images: {
    type: Array as () => string[],
    required: true,
  },
})

const emit = defineEmits(['close'])

const currentImageIndex = ref(0)

const nextImage = () => {
  currentImageIndex.value = (currentImageIndex.value + 1) % props.images.length
}

const previousImage = () => {
  currentImageIndex.value =
    (currentImageIndex.value - 1 + props.images.length) % props.images.length
}

const selectImage = (index: number) => {
  currentImageIndex.value = index
}
</script>

<style scoped>
.gallery-container {
  width: 100%;
  height: 100%;
  display: flex;
  overflow: auto;
  align-items: center;
  flex-direction: column;
  background-color: rgba(255, 255, 255, 1);
  padding: 0rem;
}

.gallery-header {
  width: 100%;
  padding: 0rem;
  margin: 0;
}

.gallery-title {
  color: var(--Text_color, #282828);
  font-size: 32px;
  font-style: normal;
  font-weight: 700;
  line-height: 52px; /* 162.5% */
  text-transform: uppercase;
}

.gallery-main-image-container {
  width: 100%;
  display: flex;
  position: relative;
  align-items: center;
  flex-shrink: 1;
  justify-content: center;
  padding: 0rem;
  margin: 0;
}

.gallery-main-image-frame {
  gap: 13px;
  width: 100%;
  display: flex;
  position: relative;
  align-items: center;
  flex-shrink: 0;
  flex-direction: column;
}

.gallery-image-count {
  color: var(--dl-color-default-textcolor);
  align-self: stretch;
  text-align: center;
  line-height: 26px;
  padding-bottom: 0rem;
}

.gallery-main-image {
  width: 100%;
  height: auto;
  max-height: 75vh;
  align-self: stretch;
  border-radius: 16px;
}

.gallery-navigation {
  width: 100%;
  padding: 0;
  margin: 0;
}

.gallery-thumbnails {
  width: 100%;
  gap: 1rem;
  flex-wrap: wrap;
}

.gallery-thumbnail-col {
  padding: 0;
}

.gallery-thumbnail {
  width: 100%;
  min-width: 135px;
  height: 135px;
  border-radius: 16px;
  cursor: pointer;
}

.active-thumbnail {
  box-sizing: content-box;
  border-color: rgba(211, 55, 83, 1);
  border-style: solid;
  border-width: 2px;
}
</style>
