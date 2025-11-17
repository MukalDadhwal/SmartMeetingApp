import { ref, onMounted, onUnmounted } from 'vue'
import { io, Socket } from 'socket.io-client'

interface PeerConnection {
    pc: RTCPeerConnection
    stream?: MediaStream
}

export const useWebRTC = () => {
    const socket = ref<Socket | null>(null)
    const localStream = ref<MediaStream | null>(null)
    const remoteStreams = ref<Map<string, MediaStream>>(new Map())
    const peers = ref<Map<string, PeerConnection>>(new Map())
    const mediaRecorder = ref<MediaRecorder | null>(null)
    const isRecording = ref(false)

    const config = useRuntimeConfig()
    const apiBase = config.public.apiBase as string

    const initSocket = () => {
        socket.value = io(apiBase)

        socket.value.on('connect', () => {
            console.log('Socket.IO connected:', socket.value?.id)
        })

        socket.value.on('new-peer', async ({ peer }: { peer: string }) => {
            console.log('New peer joined:', peer)
            const pc = createPeerConnection(peer)

            if (localStream.value) {
                localStream.value.getTracks().forEach(track => {
                    if (localStream.value) {
                        pc.addTrack(track, localStream.value)
                    }
                })
            }

            const offer = await pc.createOffer()
            await pc.setLocalDescription(offer)

            socket.value?.emit('signal', {
                target: peer,
                data: { type: 'offer', sdp: offer.sdp }
            })
        })

        socket.value.on('existing-peer', ({ peer }: { peer: string }) => {
            console.log('Existing peer:', peer)
            const pc = createPeerConnection(peer)

            if (localStream.value) {
                localStream.value.getTracks().forEach(track => {
                    if (localStream.value) {
                        pc.addTrack(track, localStream.value)
                    }
                })
            }
        })

        socket.value.on('signal', async ({ from, data }: { from: string; data: any }) => {
            let peerConn = peers.value.get(from)

            if (!peerConn) {
                peerConn = { pc: createPeerConnection(from) }
                if (localStream.value) {
                    localStream.value.getTracks().forEach(track => {
                        if (localStream.value && peerConn) {
                            peerConn.pc.addTrack(track, localStream.value)
                        }
                    })
                }
            }

            if (data.type === 'offer') {
                await peerConn.pc.setRemoteDescription({ type: 'offer', sdp: data.sdp })
                const answer = await peerConn.pc.createAnswer()
                await peerConn.pc.setLocalDescription(answer)
                socket.value?.emit('signal', {
                    target: from,
                    data: { type: 'answer', sdp: answer.sdp }
                })
            } else if (data.type === 'answer') {
                await peerConn.pc.setRemoteDescription({ type: 'answer', sdp: data.sdp })
            } else if (data.candidate) {
                try {
                    await peerConn.pc.addIceCandidate(data.candidate)
                } catch (e) {
                    console.error('Error adding ICE candidate:', e)
                }
            }
        })

        socket.value.on('peer-left', ({ peer }: { peer: string }) => {
            console.log('Peer left:', peer)
            const peerConn = peers.value.get(peer)
            if (peerConn) {
                peerConn.pc.close()
                peers.value.delete(peer)
            }
            remoteStreams.value.delete(peer)
        })

        socket.value.on('chat', ({ from, message }: { from: string; message: string }) => {
            // Handled in component
        })
    }

    const createPeerConnection = (peerId: string): RTCPeerConnection => {
        const pc = new RTCPeerConnection({
            iceServers: [
                { urls: 'stun:stun.l.google.com:19302' },
                { urls: 'stun:stun1.l.google.com:19302' }
            ]
        })

        pc.onicecandidate = (event) => {
            if (event.candidate) {
                socket.value?.emit('signal', {
                    target: peerId,
                    data: { candidate: event.candidate }
                })
            }
        }

        pc.ontrack = (event) => {
            console.log('Received remote track from:', peerId)
            if (event.streams[0]) {
                remoteStreams.value.set(peerId, event.streams[0])
            }
        }

        peers.value.set(peerId, { pc })
        return pc
    }

    const joinRoom = async (roomId: string) => {
        try {
            // Initialize socket if not already connected
            if (!socket.value || !socket.value.connected) {
                initSocket()
                // Wait for socket to connect
                await new Promise<void>((resolve) => {
                    const checkConnection = () => {
                        if (socket.value?.connected) {
                            resolve()
                        } else {
                            setTimeout(checkConnection, 100)
                        }
                    }
                    checkConnection()
                })
            }

            // Get user media
            const stream = await navigator.mediaDevices.getUserMedia({
                video: true,
                audio: { deviceId: 'default' }
            })

            console.log('Got user media stream:', stream)
            console.log('Video tracks:', stream.getVideoTracks())
            console.log('Audio tracks:', stream.getAudioTracks())

            localStream.value = stream

            // Join room via Socket.IO
            console.log('Emitting join event for room:', roomId)
            socket.value?.emit('join', { room: roomId })

            // Start recording
            startRecording(roomId)

            return true
        } catch (error) {
            console.error('Failed to join room:', error)
            return false
        }
    }

    const leaveRoom = () => {
        // Stop recording
        stopRecording()

        // Stop local tracks
        if (localStream.value) {
            localStream.value.getTracks().forEach(track => track.stop())
            localStream.value = null
        }

        // Close all peer connections
        peers.value.forEach(({ pc }) => pc.close())
        peers.value.clear()
        remoteStreams.value.clear()

        // Leave the room but keep socket connected
        if (socket.value && socket.value.connected) {
            socket.value.emit('leave')
        }
    }

    const startRecording = (roomId: string) => {
        if (!localStream.value) return

        try {
            const audioTracks = localStream.value.getAudioTracks()
            if (!audioTracks.length) {
                console.warn('No audio track found!')
                return
            }

            const audioStream = new MediaStream(audioTracks)

            let options: MediaRecorderOptions = {}
            if (MediaRecorder.isTypeSupported('audio/webm;codecs=opus')) {
                options = { mimeType: 'audio/webm;codecs=opus' }
            } else if (MediaRecorder.isTypeSupported('audio/webm')) {
                options = { mimeType: 'audio/webm' }
            }

            mediaRecorder.value = new MediaRecorder(audioStream, options)

            mediaRecorder.value.ondataavailable = async (e) => {
                if (e.data && e.data.size > 5000) {
                    console.log('Audio chunk ready:', e.data.size, 'bytes')
                    await uploadChunk(e.data, roomId)
                }
            }

            mediaRecorder.value.onerror = (err) => console.error('Recorder error:', err)
            mediaRecorder.value.onstart = () => {
                console.log('MediaRecorder started')
                isRecording.value = true
            }
            mediaRecorder.value.onstop = () => {
                console.log('MediaRecorder stopped')
                isRecording.value = false
            }

            mediaRecorder.value.start(5000) // 5 second chunks
        } catch (err) {
            console.error('Failed to start MediaRecorder:', err)
        }
    }

    const stopRecording = async () => {
        if (!mediaRecorder.value) return

        if (mediaRecorder.value.state === 'recording') {
            mediaRecorder.value.requestData()
            await new Promise(r => setTimeout(r, 1000))
            mediaRecorder.value.stop()
        }

        mediaRecorder.value = null
    }

    const uploadChunk = async (blob: Blob, meetingId: string) => {
        const formData = new FormData()
        formData.append('meeting_id', meetingId)
        formData.append('chunk', blob, `chunk_${Date.now()}.webm`)

        try {
            const response = await fetch(`${apiBase}/ai/upload_chunk/`, {
                method: 'POST',
                body: formData
            })

            if (!response.ok) {
                const text = await response.text()
                console.error('Upload failed:', response.status, text)
                return
            }

            const data = await response.json()
            console.log('Uploaded chunk:', data)
        } catch (e) {
            console.error('Upload error:', e)
        }
    }

    const sendChatMessage = async (roomId: string, message: string) => {
        const ts = Date.now() / 1000
        const clientId = socket.value?.id || 'unknown'

        // Send via Socket.IO
        socket.value?.emit('chat', {
            room: roomId,
            message
        })

        // Log to backend
        try {
            await fetch(`${apiBase}/ai/log_chat/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    meeting_id: roomId,
                    sender: clientId,
                    text: message,
                    ts
                })
            })
        } catch (e) {
            console.error('Failed to log chat:', e)
        }
    }

    const toggleAudio = () => {
        if (localStream.value) {
            const audioTracks = localStream.value.getAudioTracks()
            audioTracks.forEach(track => {
                track.enabled = !track.enabled
            })
            return !audioTracks[0]?.enabled
        }
        return false
    }

    const toggleVideo = () => {
        if (localStream.value) {
            const videoTracks = localStream.value.getVideoTracks()
            videoTracks.forEach(track => {
                track.enabled = !track.enabled
            })
            return !videoTracks[0]?.enabled
        }
        return false
    }

    onMounted(() => {
        initSocket()
    })

    onUnmounted(() => {
        leaveRoom()
        // Disconnect socket on unmount
        if (socket.value) {
            socket.value.disconnect()
            socket.value = null
        }
    })

    return {
        socket,
        localStream,
        remoteStreams,
        isRecording,
        joinRoom,
        leaveRoom,
        sendChatMessage,
        toggleAudio,
        toggleVideo
    }
}
