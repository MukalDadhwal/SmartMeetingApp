<template>
    <div class="h-full flex items-center justify-center">
        <div v-if="!isInMeeting" class="text-center">
            <div class="w-24 h-24 bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6">
                <Video class="w-12 h-12 text-gray-500" />
            </div>
            <h3 class="text-xl font-semibold text-white mb-2">No Active Meeting</h3>
            <p class="text-gray-400">Enter a room ID and click "Join Meeting" to start</p>
        </div>

        <div v-else class="w-full h-full grid gap-4" :class="gridClass">
            <!-- Local Video -->
            <div class="relative bg-gray-800 rounded-xl overflow-hidden group">
                <video ref="localVideoRef" autoplay muted playsinline class="w-full h-full object-cover" />
                <div class="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                    <p class="text-sm font-medium text-white">You</p>
                </div>
                <div v-if="!localStream" class="absolute inset-0 flex items-center justify-center bg-gray-800">
                    <div class="text-center">
                        <div class="w-16 h-16 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-3">
                            <User class="w-8 h-8 text-gray-400" />
                        </div>
                        <p class="text-gray-400 text-sm">Camera Off</p>
                    </div>
                </div>
            </div>

            <!-- Remote Videos -->
            <div v-for="[peerId, stream] in remoteStreams" :key="peerId"
                class="relative bg-gray-800 rounded-xl overflow-hidden group">
                <video :ref="el => setRemoteVideoRef(el, peerId)" autoplay playsinline
                    class="w-full h-full object-cover" />
                <div class="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                    <p class="text-sm font-medium text-white">Participant {{ peerId.substring(0, 4) }}</p>
                </div>
            </div>

            <!-- Empty Slots -->
            <div v-for="i in emptySlots" :key="`empty-${i}`"
                class="relative bg-gray-800 rounded-xl overflow-hidden border-2 border-dashed border-gray-700 flex items-center justify-center">
                <div class="text-center">
                    <UserPlus class="w-8 h-8 text-gray-600 mx-auto mb-2" />
                    <p class="text-sm text-gray-500">Waiting for participant...</p>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted, onUpdated } from 'vue'
import { Video, User, UserPlus } from 'lucide-vue-next'

const props = defineProps<{
    localStream: MediaStream | null
    remoteStreams: Map<string, MediaStream>
    isInMeeting: boolean
}>()

const localVideoRef = ref<HTMLVideoElement>()
const remoteVideoRefs = ref<Map<string, HTMLVideoElement>>(new Map())

const totalParticipants = computed(() => {
    return (props.isInMeeting ? 1 : 0) + props.remoteStreams.size
})

const gridClass = computed(() => {
    const count = Math.max(totalParticipants.value, 2)
    if (count === 1) return 'grid-cols-1'
    if (count === 2) return 'grid-cols-2'
    if (count <= 4) return 'grid-cols-2 grid-rows-2'
    return 'grid-cols-3 grid-rows-2'
})

const emptySlots = computed(() => {
    const count = totalParticipants.value
    if (count === 0) return 0
    if (count === 1) return 1
    if (count === 2) return 0
    if (count <= 4) return 4 - count
    return 6 - count
})

const setRemoteVideoRef = (el: any, peerId: string) => {
    if (el) {
        remoteVideoRefs.value.set(peerId, el as HTMLVideoElement)
        // Set stream immediately if it exists
        const stream = props.remoteStreams.get(peerId)
        if (stream) {
            el.srcObject = stream
        }
    }
}

// Function to update local video
const updateLocalVideo = () => {
    console.log('updateLocalVideo called - video:', localVideoRef.value, 'stream:', props.localStream)
    if (localVideoRef.value && props.localStream) {
        const videoEl = localVideoRef.value
        console.log('Current srcObject:', videoEl.srcObject)
        console.log('New stream:', props.localStream)
        console.log('Stream tracks:', props.localStream.getTracks())

        if (videoEl.srcObject !== props.localStream) {
            console.log('Setting srcObject to new stream')
            videoEl.srcObject = props.localStream
            videoEl.muted = true
            videoEl.autoplay = true
            videoEl.playsInline = true

            // Force play
            videoEl.play()
                .then(() => console.log('✅ Local video playing'))
                .catch(e => console.error('❌ Error playing local video:', e))
        } else {
            console.log('srcObject already set correctly')
        }
    } else {
        console.log('❌ Cannot update - missing video element or stream')
    }
}

// Watch for stream changes
watch(() => props.localStream, () => {
    console.log('👀 localStream watcher fired with:', props.localStream)
    updateLocalVideo()
})

// Run on mount
onMounted(() => {
    console.log('🔵 Component mounted')
    updateLocalVideo()
})

// Run after every update (most reliable for ensuring video gets set)
onUpdated(() => {
    console.log('🔄 Component updated')
    updateLocalVideo()
})

// Update remote videos when streams change
watch(() => props.remoteStreams, (newStreams) => {
    newStreams.forEach((stream, peerId) => {
        const videoEl = remoteVideoRefs.value.get(peerId)
        if (videoEl) {
            console.log('Setting remote video stream for', peerId, stream.getTracks())
            videoEl.srcObject = stream
            videoEl.play().catch(e => console.error('Error playing remote video:', e))
        }
    })
}, { deep: true })
</script>
