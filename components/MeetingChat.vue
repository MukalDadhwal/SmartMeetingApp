<template>
    <div class="w-80 bg-gray-800 border-l border-gray-700 flex flex-col">
        <!-- Header -->
        <div class="px-4 py-3 border-b border-gray-700">
            <div class="flex items-center justify-between">
                <h3 class="text-sm font-semibold text-white">Meeting Chat</h3>
                <button @click="$emit('close')" class="text-gray-400 hover:text-white">
                    <X class="w-5 h-5" />
                </button>
            </div>
        </div>

        <!-- Messages -->
        <div ref="messagesContainer" class="flex-1 overflow-y-auto p-4 space-y-3">
            <div v-if="messages.length === 0" class="text-center py-8">
                <MessageSquare class="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p class="text-sm text-gray-500">No messages yet</p>
                <p class="text-xs text-gray-600 mt-1">Start the conversation!</p>
            </div>

            <div v-for="(msg, index) in messages" :key="index" class="animate-fade-in">
                <div class="flex items-start gap-2">
                    <div
                        class="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                        {{ msg.sender.substring(0, 1).toUpperCase() }}
                    </div>
                    <div class="flex-1 min-w-0">
                        <div class="flex items-baseline gap-2 mb-1">
                            <span class="text-sm font-medium text-white">{{ msg.sender }}</span>
                            <span class="text-xs text-gray-500">{{ formatTime(msg.timestamp) }}</span>
                        </div>
                        <p class="text-sm text-gray-300 break-words">{{ msg.text }}</p>
                    </div>
                </div>
            </div>
        </div>

        <!-- Input -->
        <div class="p-4 border-t border-gray-700">
            <form @submit.prevent="sendMessage" class="flex gap-2">
                <input v-model="messageInput" type="text" placeholder="Type a message..."
                    class="flex-1 px-3 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                <button type="submit" :disabled="!messageInput.trim()"
                    class="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white rounded-lg transition-colors">
                    <Send class="w-4 h-4" />
                </button>
            </form>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref, watch, nextTick } from 'vue'
import { MessageSquare, Send, X } from 'lucide-vue-next'

const props = defineProps<{
    messages: Array<{ sender: string; text: string; timestamp: number }>
    roomId: string
}>()

const emit = defineEmits<{
    sendMessage: [message: string]
    close: []
}>()

const messageInput = ref('')
const messagesContainer = ref<HTMLDivElement>()

const sendMessage = () => {
    if (!messageInput.value.trim()) return

    emit('sendMessage', messageInput.value)
    messageInput.value = ''

    // Scroll to bottom
    nextTick(() => {
        if (messagesContainer.value) {
            messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
        }
    })
}

const formatTime = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit'
    })
}

// Auto scroll on new messages
watch(() => props.messages.length, () => {
    nextTick(() => {
        if (messagesContainer.value) {
            messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
        }
    })
})
</script>

<style scoped>
@keyframes fade-in {
    from {
        opacity: 0;
        transform: translateY(10px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.animate-fade-in {
    animation: fade-in 0.3s ease-out;
}
</style>
