<template>
    <div class="p-8">
        <h1 class="text-3xl font-bold text-gray-900 mb-6">Settings</h1>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <!-- Sidebar Navigation -->
            <div class="lg:col-span-1">
                <div class="bg-white rounded-xl border border-gray-200 p-4">
                    <nav class="space-y-1">
                        <button
                            class="w-full flex items-center gap-3 px-4 py-3 text-left bg-blue-50 text-blue-700 rounded-lg font-medium">
                            <User class="w-5 h-5" />
                            Profile
                        </button>
                        <button
                            class="w-full flex items-center gap-3 px-4 py-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg">
                            <Video class="w-5 h-5" />
                            Audio & Video
                        </button>
                        <button
                            class="w-full flex items-center gap-3 px-4 py-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg">
                            <Bell class="w-5 h-5" />
                            Notifications
                        </button>
                        <button
                            class="w-full flex items-center gap-3 px-4 py-3 text-left text-gray-700 hover:bg-gray-50 rounded-lg">
                            <Shield class="w-5 h-5" />
                            Privacy
                        </button>
                    </nav>
                </div>
            </div>

            <!-- Main Content -->
            <div class="lg:col-span-2 space-y-6">
                <!-- Profile Settings -->
                <div class="bg-white rounded-xl border border-gray-200 p-6">
                    <h2 class="text-xl font-semibold text-gray-900 mb-6">Profile Information</h2>

                    <div class="flex items-center gap-6 mb-6">
                        <div
                            class="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                            MM
                        </div>
                        <div>
                            <button
                                class="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
                                Change Avatar
                            </button>
                            <p class="text-xs text-gray-500 mt-2">JPG, PNG or GIF. Max size 2MB</p>
                        </div>
                    </div>

                    <div class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                            <input type="text" value="Matt"
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Email</label>
                            <input type="email" value="mattmurdock@gmail.com"
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Role</label>
                            <input type="text" value="Product Manager"
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500" />
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-2">Department</label>
                            <select
                                class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                                <option>Product</option>
                                <option>Engineering</option>
                                <option>Design</option>
                                <option>Marketing</option>
                                <option>Sales</option>
                            </select>
                        </div>
                    </div>

                    <div class="flex gap-3 mt-6">
                        <button
                            class="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
                            Save Changes
                        </button>
                        <button
                            class="px-6 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors">
                            Cancel
                        </button>
                    </div>
                </div>

                <!-- Preferences -->
                <div class="bg-white rounded-xl border border-gray-200 p-6">
                    <h2 class="text-xl font-semibold text-gray-900 mb-6">Preferences</h2>

                    <div class="space-y-4">
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="font-medium text-gray-900">Auto-join with video</p>
                                <p class="text-sm text-gray-500">Automatically turn on camera when joining</p>
                            </div>
                            <button class="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600">
                                <span
                                    class="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition"></span>
                            </button>
                        </div>
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="font-medium text-gray-900">Auto-join with audio</p>
                                <p class="text-sm text-gray-500">Automatically unmute when joining</p>
                            </div>
                            <button class="relative inline-flex h-6 w-11 items-center rounded-full bg-gray-200">
                                <span
                                    class="translate-x-1 inline-block h-4 w-4 transform rounded-full bg-white transition"></span>
                            </button>
                        </div>
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="font-medium text-gray-900">Enable AI summaries</p>
                                <p class="text-sm text-gray-500">Generate meeting summaries automatically</p>
                            </div>
                            <button class="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600">
                                <span
                                    class="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition"></span>
                            </button>
                        </div>
                        <div class="flex items-center justify-between">
                            <div>
                                <p class="font-medium text-gray-900">Desktop notifications</p>
                                <p class="text-sm text-gray-500">Get notified about meeting events</p>
                            </div>
                            <button class="relative inline-flex h-6 w-11 items-center rounded-full bg-blue-600">
                                <span
                                    class="translate-x-6 inline-block h-4 w-4 transform rounded-full bg-white transition"></span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<script setup lang="ts">
import { User, Video, Bell, Shield } from 'lucide-vue-next'
</script>
