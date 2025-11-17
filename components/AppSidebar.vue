<template>
    <aside class="fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-gray-200 hidden lg:block">
        <div class="flex flex-col h-full">
            <!-- Logo -->
            <div class="flex items-center gap-3 px-6 py-5 border-b border-gray-200">
                <div
                    class="w-8 h-8 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <VideoIcon class="w-5 h-5 text-white" />
                </div>
                <h1 class="text-xl font-bold text-gray-900">SummitAI</h1>
            </div>

            <!-- Navigation -->
            <nav class="flex-1 px-4 py-6 space-y-1">
                <NuxtLink v-for="item in navigation" :key="item.name" :to="item.href"
                    class="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors" :class="isActive(item.href)
                        ? 'bg-blue-50 text-blue-700'
                        : 'text-gray-700 hover:bg-gray-100'">
                    <component :is="item.icon" class="w-5 h-5" />
                    {{ item.name }}
                </NuxtLink>
            </nav>

            <!-- User Profile -->
            <div class="px-4 py-4 border-t border-gray-200">
                <div class="flex items-center gap-3 px-3 py-2">
                    <div
                        class="w-9 h-9 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                        U
                    </div>
                    <div class="flex-1 min-w-0">
                        <p class="text-sm font-medium text-gray-900 truncate">Matt</p>
                        <p class="text-xs text-gray-500 truncate">mattmurdock@gmail.com</p>
                    </div>
                </div>
            </div>
        </div>
    </aside>
</template>

<script setup lang="ts">
import {
    Home,
    VideoIcon,
    Video,
    BarChart3,
    Settings
} from 'lucide-vue-next'

const route = useRoute()

const navigation = [
    { name: 'Overview', href: '/', icon: Home },
    { name: 'Meeting', href: '/meeting', icon: Video },
    { name: 'Recordings', href: '/recordings', icon: VideoIcon },
    { name: 'Analytics', href: '/analytics', icon: BarChart3 },
    { name: 'Settings', href: '/settings', icon: Settings },
]

const isActive = (href: string) => {
    if (href === '/') {
        return route.path === '/'
    }
    return route.path.startsWith(href)
}
</script>
