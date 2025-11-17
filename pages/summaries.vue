<template>
    <div class="p-8">
        <div class="mb-8">
            <h1 class="text-3xl font-bold text-gray-900 mb-2">Meeting Summaries</h1>
            <p class="text-gray-600">Access AI-generated summaries and transcripts from your meetings</p>
        </div>

        <!-- Filters -->
        <div class="bg-white rounded-xl border border-gray-200 p-4 mb-6">
            <div class="flex flex-wrap gap-4">
                <div class="flex-1 min-w-[200px]">
                    <input type="text" placeholder="Search summaries..."
                        class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                </div>
                <select
                    class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option>All Time</option>
                    <option>This Week</option>
                    <option>This Month</option>
                    <option>Last 3 Months</option>
                </select>
                <select
                    class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option>All Meetings</option>
                    <option>Team Meetings</option>
                    <option>Client Meetings</option>
                    <option>1-on-1s</option>
                </select>
            </div>
        </div>

        <!-- Summaries List -->
        <div class="space-y-4">
            <div v-for="(summary, index) in summaries" :key="index"
                class="bg-white rounded-xl border border-gray-200 hover:shadow-lg transition-shadow">
                <div class="p-6">
                    <div class="flex items-start justify-between mb-4">
                        <div class="flex-1">
                            <h3 class="text-xl font-semibold text-gray-900 mb-2">{{ summary.title }}</h3>
                            <div class="flex items-center gap-4 text-sm text-gray-500">
                                <div class="flex items-center gap-1">
                                    <Clock class="w-4 h-4" />
                                    {{ summary.date }}
                                </div>
                                <div class="flex items-center gap-1">
                                    <Users class="w-4 h-4" />
                                    {{ summary.participants }} participants
                                </div>
                                <div class="flex items-center gap-1">
                                    <Timer class="w-4 h-4" />
                                    {{ summary.duration }}
                                </div>
                            </div>
                        </div>
                        <span
                            class="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Completed</span>
                    </div>

                    <!-- Summary Content -->
                    <div class="mb-4">
                        <h4 class="text-sm font-semibold text-gray-900 mb-2">Summary</h4>
                        <p class="text-sm text-gray-700 leading-relaxed">{{ summary.summary }}</p>
                    </div>

                    <!-- Key Points -->
                    <div class="mb-4">
                        <h4 class="text-sm font-semibold text-gray-900 mb-2">Key Decisions</h4>
                        <ul class="space-y-1">
                            <li v-for="(decision, idx) in summary.decisions" :key="idx"
                                class="text-sm text-gray-700 flex items-start gap-2">
                                <span class="text-blue-600 mt-1">•</span>
                                <span>{{ decision }}</span>
                            </li>
                        </ul>
                    </div>

                    <!-- Action Items -->
                    <div class="mb-4">
                        <h4 class="text-sm font-semibold text-gray-900 mb-2">Action Items</h4>
                        <div class="space-y-2">
                            <div v-for="(action, idx) in summary.actions" :key="idx"
                                class="flex items-start gap-3 p-3 bg-amber-50 rounded-lg">
                                <CheckCircle class="w-4 h-4 text-amber-600 mt-0.5" />
                                <div class="flex-1">
                                    <p class="text-sm text-gray-900">{{ action.task }}</p>
                                    <p class="text-xs text-gray-500 mt-1">Assigned to: {{ action.assignee }} • Due:
                                        {{ action.due }}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Actions -->
                    <div class="flex gap-3 pt-4 border-t border-gray-200">
                        <button
                            class="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
                            <FileText class="w-4 h-4" />
                            View Full Transcript
                        </button>
                        <button
                            class="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors">
                            <Download class="w-4 h-4" />
                            Download
                        </button>
                        <button
                            class="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors">
                            <Share2 class="w-4 h-4" />
                            Share
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Empty State -->
        <div v-if="summaries.length === 0" class="bg-white rounded-xl border border-gray-200 p-12 text-center">
            <FileText class="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 class="text-xl font-semibold text-gray-900 mb-2">No Summaries Yet</h3>
            <p class="text-gray-600 mb-6">Meeting summaries will appear here after your meetings are finalized</p>
            <NuxtLink to="/meeting"
                class="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
                <Video class="w-5 h-5" />
                Start a Meeting
            </NuxtLink>
        </div>
    </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Clock, Users, Timer, CheckCircle, FileText, Download, Share2, Video } from 'lucide-vue-next'

const summaries = ref([
    {
        title: "Product Strategy Meeting",
        date: "2 hours ago",
        participants: 6,
        duration: "45 minutes",
        summary: "Discussed Q4 product roadmap priorities, focusing on the new AI-powered analytics dashboard. Team agreed to prioritize user experience improvements and mobile responsiveness. Budget allocation for development resources was approved.",
        decisions: [
            "Launch AI analytics dashboard in Q4",
            "Allocate $150K budget for development",
            "Prioritize mobile-first design approach"
        ],
        actions: [
            { task: "Create detailed technical specifications", assignee: "Sarah Chen", due: "Nov 20" },
            { task: "Design mockups for mobile interface", assignee: "Mike Johnson", due: "Nov 18" },
            { task: "Set up weekly standup meetings", assignee: "Matt", due: "Nov 16" }
        ]
    },
    {
        title: "Client Demo - Acme Corp",
        date: "Yesterday",
        participants: 4,
        duration: "1 hour 15 minutes",
        summary: "Successfully demonstrated the SummitAI platform to Acme Corp stakeholders. They were particularly impressed with the real-time transcription and AI summarization features. Discussed integration possibilities with their existing tools.",
        decisions: [
            "Proceed with pilot program for 50 users",
            "Integrate with Acme's Slack workspace",
            "Schedule follow-up technical deep dive"
        ],
        actions: [
            { task: "Prepare pilot program proposal", assignee: "Alex Rivera", due: "Nov 22" },
            { task: "Configure Slack integration", assignee: "Tech Team", due: "Nov 25" },
            { task: "Schedule technical workshop", assignee: "Matt", due: "Nov 19" }
        ]
    },
    {
        title: "Team Standup",
        date: "2 days ago",
        participants: 8,
        duration: "30 minutes",
        summary: "Quick sync on current sprint progress. Backend team completed API updates, frontend team is 80% done with dashboard redesign. QA identified minor bugs in the recording feature that need attention.",
        decisions: [
            "Extend sprint by 2 days to fix critical bugs",
            "Add additional QA resources for testing",
            "Deploy hotfix for recording issue by end of week"
        ],
        actions: [
            { task: "Fix recording bug in Chrome", assignee: "Dev Team", due: "Nov 17" },
            { task: "Complete dashboard redesign", assignee: "Frontend Team", due: "Nov 19" },
            { task: "Run full regression testing", assignee: "QA Team", due: "Nov 20" }
        ]
    }
])
</script>
