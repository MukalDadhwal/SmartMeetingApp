<template>
    <Teleport to="body">
        <div class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <div class="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden shadow-2xl">
                <!-- Header -->
                <div
                    class="px-6 py-4 border-b border-gray-200 flex items-center justify-between bg-gradient-to-r from-blue-50 to-purple-50">
                    <div class="flex items-center gap-3">
                        <div
                            class="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                            <Sparkles class="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h2 class="text-xl font-bold text-gray-900">Meeting Summary</h2>
                            <p class="text-sm text-gray-600">AI-generated insights from your meeting</p>
                        </div>
                    </div>
                    <button @click="$emit('close')" class="p-2 hover:bg-white/50 rounded-lg transition-colors">
                        <X class="w-6 h-6 text-gray-600" />
                    </button>
                </div>

                <!-- Content -->
                <div class="p-6 overflow-y-auto max-h-[calc(90vh-80px)]">
                    <!-- Summary Sections -->
                    <div class="prose max-w-none">
                        <div v-html="formattedSummary" class="summary-content"></div>
                    </div>

                    <!-- Transcript Section -->
                    <div v-if="transcript" class="mt-8 pt-6 border-t border-gray-200">
                        <button @click="showTranscript = !showTranscript"
                            class="flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-gray-900 mb-4">
                            <FileText class="w-5 h-5" />
                            Full Transcript
                            <ChevronDown class="w-4 h-4 transition-transform"
                                :class="showTranscript ? 'rotate-180' : ''" />
                        </button>

                        <div v-show="showTranscript" class="bg-gray-50 rounded-lg p-4">
                            <pre class="text-sm text-gray-700 whitespace-pre-wrap font-sans">{{ transcript }}</pre>
                        </div>
                    </div>

                    <!-- Actions -->
                    <div class="mt-8 flex gap-3">
                        <button @click="downloadSummary"
                            class="flex-1 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors flex items-center justify-center gap-2">
                            <Download class="w-5 h-5" />
                            Download Summary
                        </button>
                        <button @click="$emit('close')"
                            class="px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors">
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </Teleport>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { Sparkles, X, FileText, ChevronDown, Download } from 'lucide-vue-next'

const props = defineProps<{
    summary: string
    transcript?: string
}>()

const emit = defineEmits<{
    close: []
}>()

const showTranscript = ref(false)

const formattedSummary = computed(() => {
    let html = props.summary

    // Format section headers
    html = html.replace(/^(SUMMARY|DECISIONS|ACTION ITEMS|TIMESTAMPS|NEXT STEPS):?$/gm,
        '<h3 class="text-lg font-bold text-gray-900 mt-6 mb-3 flex items-center gap-2"><span class="w-1.5 h-6 bg-blue-500 rounded-full"></span>$1</h3>')

    // Format bullet points
    html = html.replace(/^[-•]\s+(.+)$/gm, '<li class="ml-6 mb-2 text-gray-700">$1</li>')

    // Wrap consecutive list items
    html = html.replace(/(<li[^>]*>.*<\/li>\s*)+/g, '<ul class="list-disc mb-4">$&</ul>')

    // Format numbered lists
    html = html.replace(/^\d+\.\s+(.+)$/gm, '<li class="ml-6 mb-2 text-gray-700">$1</li>')
    html = html.replace(/(<li[^>]*>.*<\/li>\s*)+/g, '<ol class="list-decimal mb-4">$&</ol>')

    // Format paragraphs
    html = html.replace(/^(?!<[hulo]|<li)(.+)$/gm, '<p class="mb-4 text-gray-700 leading-relaxed">$1</p>')

    return html
})

const downloadSummary = () => {
    const content = `MEETING SUMMARY\n${'='.repeat(50)}\n\n${props.summary}\n\n${props.transcript ? `\n\nFULL TRANSCRIPT\n${'='.repeat(50)}\n\n${props.transcript}` : ''}`

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `meeting-summary-${new Date().toISOString()}.txt`
    a.click()
    URL.revokeObjectURL(url)
}
</script>

<style scoped>
.summary-content :deep(h3) {
    @apply text-lg font-bold text-gray-900 mt-6 mb-3;
}

.summary-content :deep(ul),
.summary-content :deep(ol) {
    @apply mb-4;
}

.summary-content :deep(li) {
    @apply ml-6 mb-2 text-gray-700;
}

.summary-content :deep(p) {
    @apply mb-4 text-gray-700 leading-relaxed;
}
</style>
