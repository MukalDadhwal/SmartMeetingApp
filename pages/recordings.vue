<template>
    <div class="p-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-6">Recordings</h1>
        <div class="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <VideoIcon class="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 class="text-xl font-semibold text-gray-900 mb-2">No Recordings Yet</h3>
            <p class="text-gray-600 mb-6">Your meeting recordings will appear here</p>
            <NuxtLink to="/meeting"
                class="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
                <Video class="w-5 h-5" />
                Start a Meeting
            </NuxtLink>
        </div>
    </div>
</template>

<script setup lang="ts">
import { VideoIcon, Video } from 'lucide-vue-next'
</script>
