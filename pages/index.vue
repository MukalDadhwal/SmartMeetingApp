<template>
    <div class="p-8">
        <!-- Header -->
        <div class="mb-8">
            <h1 class="text-3xl font-bold text-gray-900 mb-2">Welcome to SummitAI</h1>
            <p class="text-gray-600">AI-powered meeting platform with automated transcription and summarization</p>
        </div>

        <!-- Quick Actions -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <a href="/meeting" target="_blank"
                class="group p-6 bg-white rounded-xl border-2 border-gray-200 hover:border-blue-500 hover:shadow-lg transition-all cursor-pointer">
                <div
                    class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-500 transition-colors">
                    <Video class="w-6 h-6 text-blue-600 group-hover:text-white" />
                </div>
                <h3 class="text-lg font-semibold text-gray-900 mb-2">Start a Meeting</h3>
                <p class="text-sm text-gray-600">Create or join a video meeting with AI assistance</p>
            </a>

            <div @click="showScheduleModal = true"
                class="group p-6 bg-white rounded-xl border-2 border-gray-200 hover:border-purple-500 hover:shadow-lg transition-all cursor-pointer">
                <div
                    class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-500 transition-colors">
                    <Calendar class="w-6 h-6 text-purple-600 group-hover:text-white" />
                </div>
                <h3 class="text-lg font-semibold text-gray-900 mb-2">Schedule Meeting</h3>
                <p class="text-sm text-gray-600">Plan ahead with calendar integration</p>
            </div>

            <NuxtLink to="/summaries"
                class="group p-6 bg-white rounded-xl border-2 border-gray-200 hover:border-green-500 hover:shadow-lg transition-all cursor-pointer">
                <div
                    class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-500 transition-colors">
                    <FileText class="w-6 h-6 text-green-600 group-hover:text-white" />
                </div>
                <h3 class="text-lg font-semibold text-gray-900 mb-2">View Summaries</h3>
                <p class="text-sm text-gray-600">Access AI-generated meeting summaries</p>
            </NuxtLink>
        </div>

        <!-- Recent Activity -->
        <div class="bg-white rounded-xl border border-gray-200 p-6">
            <h2 class="text-xl font-semibold text-gray-900 mb-4">Recent Meetings</h2>
            <div class="space-y-3">
                <div
                    class="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                            <Video class="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                            <h3 class="font-semibold text-gray-900">Product Strategy Meeting</h3>
                            <p class="text-sm text-gray-500">2 hours ago • 6 participants</p>
                        </div>
                    </div>
                    <span class="text-sm font-medium text-blue-600">View Summary</span>
                </div>
                <div
                    class="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                            <Video class="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                            <h3 class="font-semibold text-gray-900">Client Demo - Acme Corp</h3>
                            <p class="text-sm text-gray-500">Yesterday • 4 participants</p>
                        </div>
                    </div>
                    <span class="text-sm font-medium text-blue-600">View Summary</span>
                </div>
                <div
                    class="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                    <div class="flex items-center gap-4">
                        <div class="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                            <Video class="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                            <h3 class="font-semibold text-gray-900">Team Standup</h3>
                            <p class="text-sm text-gray-500">2 days ago • 8 participants</p>
                        </div>
                    </div>
                    <span class="text-sm font-medium text-blue-600">View Summary</span>
                </div>
            </div>
        </div>

        <!-- Schedule Meeting Modal -->
        <div v-if="showScheduleModal" @click="showScheduleModal = false"
            class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div @click.stop class="bg-white rounded-xl shadow-2xl w-full max-w-2xl mx-4">
                <div class="flex items-center justify-between p-6 border-b border-gray-200">
                    <h2 class="text-2xl font-bold text-gray-900">Schedule Meeting</h2>
                    <button @click="showScheduleModal = false"
                        class="text-gray-400 hover:text-gray-600 transition-colors">
                        <X class="w-6 h-6" />
                    </button>
                </div>
                <div class="p-6">
                    <!-- Calendar placeholder -->
                    <div class="mb-6">
                        <div class="bg-blue-50 rounded-lg p-4 mb-4">
                            <div class="flex items-center justify-between mb-4">
                                <button class="text-gray-600 hover:text-gray-900">
                                    <ChevronLeft class="w-5 h-5" />
                                </button>
                                <h3 class="text-lg font-semibold text-gray-900">November 2025</h3>
                                <button class="text-gray-600 hover:text-gray-900">
                                    <ChevronRight class="w-5 h-5" />
                                </button>
                            </div>
                            <div class="grid grid-cols-7 gap-2 mb-2">
                                <div v-for="day in ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']" :key="day"
                                    class="text-center text-xs font-medium text-gray-600 py-2">
                                    {{ day }}
                                </div>
                            </div>
                            <div class="grid grid-cols-7 gap-2">
                                <div v-for="date in 30" :key="date"
                                    class="text-center py-2 rounded-lg hover:bg-blue-100 cursor-pointer transition-colors"
                                    :class="date === 15 ? 'bg-blue-600 text-white hover:bg-blue-700' : 'text-gray-700'">
                                    {{ date }}
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Meeting details form -->
                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Meeting Title</label>
                            <input type="text" placeholder="Enter meeting title"
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500" />
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">Start Time</label>
                                <input type="time"
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500" />
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-2">End Time</label>
                                <input type="time"
                                    class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500" />
                            </div>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Description (Optional)</label>
                            <textarea rows="3" placeholder="Add meeting description"
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"></textarea>
                        </div>
                    </div>

                    <div class="flex gap-3 mt-6">
                        <button
                            class="flex-1 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition-colors">
                            Schedule Meeting
                        </button>
                        <button @click="showScheduleModal = false"
                            class="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors">
                            Cancel
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Video, Calendar, FileText, X, ChevronLeft, ChevronRight } from 'lucide-vue-next'

const showScheduleModal = ref(false)
</script>
