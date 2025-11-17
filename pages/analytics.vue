<template>
    <div class="p-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-6">Analytics</h1>

        <!-- Stats Overview -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div class="bg-white rounded-xl border border-gray-200 p-6">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-sm font-medium text-gray-600">Total Meetings</span>
                    <Users class="w-5 h-5 text-blue-600" />
                </div>
                <p class="text-3xl font-bold text-gray-900">47</p>
                <p class="text-sm text-green-600 mt-1">+12% from last month</p>
            </div>

            <div class="bg-white rounded-xl border border-gray-200 p-6">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-sm font-medium text-gray-600">Total Duration</span>
                    <Clock class="w-5 h-5 text-purple-600" />
                </div>
                <p class="text-3xl font-bold text-gray-900">38h</p>
                <p class="text-sm text-green-600 mt-1">+8% from last month</p>
            </div>

            <div class="bg-white rounded-xl border border-gray-200 p-6">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-sm font-medium text-gray-600">Participants</span>
                    <UserPlus class="w-5 h-5 text-green-600" />
                </div>
                <p class="text-3xl font-bold text-gray-900">156</p>
                <p class="text-sm text-green-600 mt-1">+23% from last month</p>
            </div>

            <div class="bg-white rounded-xl border border-gray-200 p-6">
                <div class="flex items-center justify-between mb-2">
                    <span class="text-sm font-medium text-gray-600">Avg Duration</span>
                    <TrendingUp class="w-5 h-5 text-orange-600" />
                </div>
                <p class="text-3xl font-bold text-gray-900">48m</p>
                <p class="text-sm text-red-600 mt-1">-3% from last month</p>
            </div>
        </div>

        <!-- Charts Section -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div class="bg-white rounded-xl border border-gray-200 p-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">Meeting Activity</h3>
                <div class="h-64 flex items-end justify-around gap-2">
                    <div class="flex-1 bg-blue-500 rounded-t-lg" style="height: 60%"></div>
                    <div class="flex-1 bg-blue-500 rounded-t-lg" style="height: 45%"></div>
                    <div class="flex-1 bg-blue-500 rounded-t-lg" style="height: 80%"></div>
                    <div class="flex-1 bg-blue-500 rounded-t-lg" style="height: 55%"></div>
                    <div class="flex-1 bg-blue-500 rounded-t-lg" style="height: 90%"></div>
                    <div class="flex-1 bg-blue-500 rounded-t-lg" style="height: 75%"></div>
                    <div class="flex-1 bg-blue-600 rounded-t-lg" style="height: 95%"></div>
                </div>
                <div class="flex justify-around text-xs text-gray-500 mt-4">
                    <span>Mon</span>
                    <span>Tue</span>
                    <span>Wed</span>
                    <span>Thu</span>
                    <span>Fri</span>
                    <span>Sat</span>
                    <span>Sun</span>
                </div>
            </div>

            <div class="bg-white rounded-xl border border-gray-200 p-6">
                <h3 class="text-lg font-semibold text-gray-900 mb-4">Top Meeting Rooms</h3>
                <div class="space-y-4">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                <Hash class="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                                <p class="font-medium text-gray-900">team-standup</p>
                                <p class="text-sm text-gray-500">Daily sync</p>
                            </div>
                        </div>
                        <span class="text-sm font-semibold text-gray-900">23 meetings</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                                <Hash class="w-5 h-5 text-purple-600" />
                            </div>
                            <div>
                                <p class="font-medium text-gray-900">product-review</p>
                                <p class="text-sm text-gray-500">Weekly review</p>
                            </div>
                        </div>
                        <span class="text-sm font-semibold text-gray-900">12 meetings</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                                <Hash class="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                                <p class="font-medium text-gray-900">client-demo</p>
                                <p class="text-sm text-gray-500">Client presentations</p>
                            </div>
                        </div>
                        <span class="text-sm font-semibold text-gray-900">8 meetings</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <div class="flex items-center gap-3">
                            <div class="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
                                <Hash class="w-5 h-5 text-orange-600" />
                            </div>
                            <div>
                                <p class="font-medium text-gray-900">brainstorm</p>
                                <p class="text-sm text-gray-500">Creative sessions</p>
                            </div>
                        </div>
                        <span class="text-sm font-semibold text-gray-900">4 meetings</span>
                    </div>
                </div>
            </div>
        </div>

        <!-- Recent Insights -->
        <div class="bg-white rounded-xl border border-gray-200 p-6">
            <h3 class="text-lg font-semibold text-gray-900 mb-4">Recent Insights</h3>
            <div class="space-y-3">
                <div class="flex items-start gap-3 p-3 bg-blue-50 rounded-lg">
                    <Lightbulb class="w-5 h-5 text-blue-600 mt-0.5" />
                    <div>
                        <p class="text-sm font-medium text-gray-900">Peak meeting time is 2-4 PM</p>
                        <p class="text-xs text-gray-600">Most productive meetings happen in early afternoon</p>
                    </div>
                </div>
                <div class="flex items-start gap-3 p-3 bg-green-50 rounded-lg">
                    <TrendingUp class="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                        <p class="text-sm font-medium text-gray-900">Meeting attendance up 15%</p>
                        <p class="text-xs text-gray-600">More team members joining regular syncs</p>
                    </div>
                </div>
                <div class="flex items-start gap-3 p-3 bg-purple-50 rounded-lg">
                    <Clock class="w-5 h-5 text-purple-600 mt-0.5" />
                    <div>
                        <p class="text-sm font-medium text-gray-900">Average meeting length: 48 minutes</p>
                        <p class="text-xs text-gray-600">Meetings are well-scoped and efficient</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { Users, Clock, UserPlus, TrendingUp, Hash, Lightbulb } from 'lucide-vue-next'
</script>
