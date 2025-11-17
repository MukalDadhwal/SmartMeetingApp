<template>
    <div class="h-screen flex flex-col bg-gray-900">
        <!-- Top Bar -->
        <div class="bg-gray-800 border-b border-gray-700 px-6 py-3 flex items-center justify-between">
            <div class="flex items-center gap-4">
                <h2 class="text-lg font-semibold text-white">{{ roomId || 'No Room' }}</h2>
                <span v-if="isRecording" class="flex items-center gap-2 text-sm text-red-400">
                    <span class="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                    Recording
                </span>
            </div>
            <div class="flex items-center gap-3">
                <button v-if="isInMeeting" @click="toggleChat"
                    class="px-4 py-2 rounded-lg bg-gray-700 hover:bg-gray-600 text-white text-sm font-medium transition-colors flex items-center gap-2">
                    <MessageSquare class="w-4 h-4" />
                    Chat
                    <span v-if="unreadMessages > 0"
                        class="bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {{ unreadMessages }}
                    </span>
                </button>
            </div>
        </div>

        <div class="flex-1 flex overflow-hidden">
            <!-- Main Video Area -->
            <div class="flex-1 p-4">
                <MeetingVideoGrid :local-stream="localStream" :remote-streams="remoteStreams"
                    :is-in-meeting="isInMeeting" />
            </div>

            <!-- Chat Sidebar -->
            <MeetingChat v-if="showChat && isInMeeting" :messages="chatMessages" :room-id="roomId"
                @send-message="handleSendMessage" @close="toggleChat" />
        </div>

        <!-- Bottom Controls -->
        <div class="bg-gray-800 border-t border-gray-700 px-6 py-4">
            <div class="flex items-center justify-between max-w-7xl mx-auto">
                <!-- Left Side - Room Info -->
                <div class="flex items-center gap-4">
                    <div v-if="!isInMeeting" class="flex items-center gap-2">
                        <input v-model="roomIdInput" type="text" placeholder="Enter Room ID"
                            class="px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            @keyup.enter="joinMeeting" />
                    </div>
                </div>

                <!-- Center - Main Controls -->
                <div class="flex items-center gap-3">
                    <button v-if="!isInMeeting" @click="joinMeeting" :disabled="!roomIdInput"
                        class="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors flex items-center gap-2">
                        <Video class="w-5 h-5" />
                        Join Meeting
                    </button>

                    <template v-else>
                        <button @click="toggleMute"
                            :class="isMuted ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-700 hover:bg-gray-600'"
                            class="p-3 rounded-lg text-white transition-colors" :title="isMuted ? 'Unmute' : 'Mute'">
                            <component :is="isMuted ? MicOff : Mic" class="w-5 h-5" />
                        </button>

                        <button @click="toggleVideo"
                            :class="isVideoOff ? 'bg-red-600 hover:bg-red-700' : 'bg-gray-700 hover:bg-gray-600'"
                            class="p-3 rounded-lg text-white transition-colors"
                            :title="isVideoOff ? 'Turn On Video' : 'Turn Off Video'">
                            <component :is="isVideoOff ? VideoOff : VideoIcon" class="w-5 h-5" />
                        </button>

                        <button @click="leaveMeeting"
                            class="px-6 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors flex items-center gap-2">
                            <PhoneOff class="w-5 h-5" />
                            Leave
                        </button>

                        <button @click="finalizeMeeting" :disabled="isGeneratingSummary"
                            class="px-6 py-2.5 bg-green-600 hover:bg-green-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg font-medium transition-colors flex items-center gap-2">
                            <component :is="isGeneratingSummary ? Loader : Sparkles" class="w-5 h-5"
                                :class="isGeneratingSummary ? 'animate-spin' : ''" />
                            {{ isGeneratingSummary ? 'Generating...' : 'End & Summarize' }}
                        </button>
                    </template>
                </div>

                <!-- Right Side - Additional Options -->
                <div class="w-32"></div>
            </div>
        </div>

        <!-- Summary Modal -->
        <MeetingSummaryModal v-if="showSummary" :summary="meetingSummary" :transcript="meetingTranscript"
            @close="showSummary = false" />
    </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import {
    Video,
    VideoOff,
    Mic,
    MicOff,
    PhoneOff,
    MessageSquare,
    Sparkles,
    Loader,
    VideoIcon as VideoIconComponent
} from 'lucide-vue-next'

const VideoIcon = VideoIconComponent

definePageMeta({
    layout: false
})

// Use WebRTC composable
const {
    socket,
    localStream,
    remoteStreams,
    isRecording,
    joinRoom,
    leaveRoom,
    sendChatMessage,
    toggleAudio,
    toggleVideo: toggleVideoTrack
} = useWebRTC()

// State
const roomIdInput = ref('')
const roomId = ref('')
const isInMeeting = ref(false)
const isMuted = ref(false)
const isVideoOff = ref(false)
const showChat = ref(false)
const chatMessages = ref<any[]>([])
const unreadMessages = ref(0)
const isGeneratingSummary = ref(false)
const showSummary = ref(false)
const meetingSummary = ref('')
const meetingTranscript = ref('')
const isHost = ref(false)

// Listen for chat messages
watch(socket, (newSocket) => {
    if (newSocket) {
        newSocket.on('chat', ({ from, message }: { from: string; message: string }) => {
            chatMessages.value.push({
                sender: from === newSocket.id ? `You${isHost.value ? ' (Host)' : ''}` : from.substring(0, 5),
                text: message,
                timestamp: Date.now()
            })
            if (!showChat.value) {
                unreadMessages.value++
            }
        })
    }
})

// Methods
const joinMeeting = async () => {
    if (!roomIdInput.value) return

    const success = await joinRoom(roomIdInput.value)

    if (success) {
        roomId.value = roomIdInput.value
        isInMeeting.value = true
        // First person to join is the host
        if (remoteStreams.value.size === 0) {
            isHost.value = true
        }
    } else {
        alert('Failed to join meeting. Please check camera/microphone permissions.')
    }
}

const leaveMeeting = () => {
    leaveRoom()

    isInMeeting.value = false
    roomId.value = ''
    roomIdInput.value = ''
    showChat.value = false
    chatMessages.value = []
    isMuted.value = false
    isVideoOff.value = false
    isHost.value = false
}

const toggleMute = () => {
    isMuted.value = toggleAudio()
}

const toggleVideo = () => {
    isVideoOff.value = toggleVideoTrack()
}

const toggleChat = () => {
    showChat.value = !showChat.value
    if (showChat.value) {
        unreadMessages.value = 0
    }
}

const handleSendMessage = async (message: string) => {
    if (!roomId.value) return

    await sendChatMessage(roomId.value, message)
}

const finalizeMeeting = async () => {
    if (!roomId.value) return

    isGeneratingSummary.value = true

    try {
        const config = useRuntimeConfig()
        const response = await fetch(`${config.public.apiBase}/ai/finalize/?meeting_id=${roomId.value}`, {
            method: 'POST'
        })

        const data = await response.json()

        if (data.summary) {
            meetingSummary.value = data.summary
            meetingTranscript.value = data.transcript || ''
            showSummary.value = true
        }
    } catch (error) {
        console.error('Failed to generate summary:', error)
        alert('Failed to generate meeting summary')
    } finally {
        isGeneratingSummary.value = false
    }
}
</script>
