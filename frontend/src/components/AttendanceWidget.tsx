
'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Clock, LogIn, LogOut, Coffee, MapPin, Camera, AlertCircle, RefreshCw } from 'lucide-react';
import { attendanceApi, AttendanceStatus } from '@/lib/api';

export function AttendanceWidget() {
    const [status, setStatus] = useState<AttendanceStatus | null>(null);
    const [loading, setLoading] = useState(true);
    const [elapsed, setElapsed] = useState(0);
    const [showCamera, setShowCamera] = useState(false);
    const [image, setImage] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [location, setLocation] = useState<{ lat: number, lng: number } | null>(null);
    const [locError, setLocError] = useState<string | null>(null);

    useEffect(() => {
        fetchStatus();
    }, []);

    // Timer Logic
    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (status?.is_clocked_in && status.record?.clock_in && !status.is_on_break) {
            // Need to calculate net time: (Now - ClockIn) - TotalBreaks
            // Simplified: Just show gross time for now or we need sophisticated calculation

            // Re-fetch logic: Gross Time - Total Break Minutes
            const startTime = new Date(status.record.clock_in).getTime();
            const breakMinutes = status.record.total_break_minutes || 0;

            const updateTimer = () => {
                const now = new Date().getTime();
                const totalSeconds = Math.floor((now - startTime) / 1000);
                setElapsed(Math.max(0, totalSeconds - (breakMinutes * 60)));
            };

            updateTimer();
            interval = setInterval(updateTimer, 1000);
        } else if (status?.is_on_break && status.break_start_time) {
            // Show break timer
            const startTime = new Date(status.break_start_time).getTime();
            const updateTimer = () => {
                const now = new Date().getTime();
                setElapsed(Math.floor((now - startTime) / 1000));
            };
            updateTimer();
            interval = setInterval(updateTimer, 1000);
        } else {
            setElapsed(0);
        }
        return () => clearInterval(interval);
    }, [status]);

    const fetchStatus = async () => {
        try {
            const res = await attendanceApi.getStatus();
            if (res.data) setStatus(res.data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    // Camera Handlers
    const startCamera = async () => {
        setShowCamera(true);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ video: true });
            if (videoRef.current) {
                videoRef.current.srcObject = stream;
            }
        } catch (err) {
            console.error("Camera access denied", err);
            alert("Camera access is required to clock in.");
            setShowCamera(false);
        }

        // Also get location
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (pos) => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
                (err) => setLocError("Location access denied. Please enable it.")
            );
        } else {
            setLocError("Geolocation is not supported by this browser.");
        }
    };

    const capturePhoto = () => {
        if (videoRef.current && canvasRef.current) {
            const context = canvasRef.current.getContext('2d');
            if (context) {
                context.drawImage(videoRef.current, 0, 0, 320, 240);
                canvasRef.current.toBlob((blob) => {
                    if (blob) {
                        const file = new File([blob], "attendance_capture.jpg", { type: "image/jpeg" });
                        setImage(file);
                        setImagePreview(URL.createObjectURL(blob));
                        // Stop stream
                        const stream = videoRef.current?.srcObject as MediaStream;
                        stream?.getTracks().forEach(track => track.stop());
                        setShowCamera(false);
                    }
                }, 'image/jpeg');
            }
        }
    };

    const handleClockIn = async () => {
        if (!image) {
            startCamera();
            return;
        }

        setLoading(true);
        try {
            await attendanceApi.clockIn(image, location?.lat, location?.lng);
            await fetchStatus();
            // Reset
            setImage(null);
            setImagePreview(null);
        } catch (e) {
            console.error(e);
            alert("Failed to clock in");
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (action: 'out' | 'break_start' | 'break_end') => {
        setLoading(true);
        try {
            if (action === 'out') {
                // Get location for clock out too?
                await attendanceApi.clockOut(location?.lat, location?.lng);
            } else if (action === 'break_start') {
                await attendanceApi.startBreak();
            } else {
                await attendanceApi.endBreak();
            }
            await fetchStatus();
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    const formatTime = (seconds: number) => {
        const h = Math.floor(seconds / 3600);
        const m = Math.floor((seconds % 3600) / 60);
        const s = seconds % 60;
        return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    if (loading && !status) return <div className="animate-pulse h-48 bg-gray-100 rounded-xl"></div>;

    // Camera UI Modal
    if (showCamera) {
        return (
            <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
                <div className="bg-white rounded-xl p-4 w-full max-w-sm">
                    <h3 className="text-lg font-bold mb-4">Take a Selfie to Clock In</h3>
                    <div className="relative aspect-video bg-black rounded-lg overflow-hidden mb-4">
                        <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover"></video>
                        <canvas ref={canvasRef} width="320" height="240" className="hidden"></canvas>
                    </div>
                    {locError && <p className="text-xs text-red-500 mb-2">{locError}</p>}
                    <div className="flex gap-2">
                        <button onClick={() => setShowCamera(false)} className="flex-1 py-2 text-gray-500">Cancel</button>
                        <button onClick={capturePhoto} className="flex-1 py-2 bg-blue-600 text-white rounded-lg font-bold">Capture</button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-3xl -mr-16 -mt-16 transition-all group-hover:bg-blue-500/10"></div>

            <div className="relative z-10">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                            <Clock className="w-5 h-5 text-blue-500" />
                            Attendance
                        </h3>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                            {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
                        </p>
                    </div>
                    {status?.is_clocked_in && (
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full flex items-center gap-1 ${status.is_on_break ? 'bg-yellow-100 text-yellow-700' : 'bg-green-100 text-green-700'}`}>
                            <span className={`w-2 h-2 rounded-full ${status.is_on_break ? 'bg-yellow-500' : 'bg-green-500 animate-pulse'}`}></span>
                            {status.is_on_break ? 'On Break' : 'Clocked In'}
                        </span>
                    )}
                </div>

                {/* Timer Display */}
                <div className="flex flex-col items-center justify-center py-4 mb-2">
                    {imagePreview && !status?.is_clocked_in && (
                        <div className="mb-4 relative">
                            <img src={imagePreview} className="w-24 h-24 rounded-full object-cover border-4 border-blue-100" />
                            <button onClick={() => { setImage(null); setImagePreview(null); }} className="absolute -right-2 -top-2 bg-red-500 text-white rounded-full p-1"><RefreshCw size={12} /></button>
                        </div>
                    )}

                    <div className="text-5xl font-mono font-bold text-gray-900 dark:text-white tracking-widest tabular-nums">
                        {status?.is_clocked_in || status?.is_on_break ? formatTime(elapsed) : '00:00:00'}
                    </div>

                    <p className="text-sm text-gray-500 mt-2 font-medium">
                        {status?.is_on_break
                            ? 'Break Time'
                            : status?.is_clocked_in
                                ? 'Productive Time'
                                : imagePreview ? 'Ready to Submit?' : 'Ready to start?'}
                    </p>
                </div>

                <div className="mt-4 space-y-3">
                    {!status?.is_clocked_in ? (
                        status?.record?.clock_out ? (
                            <div className="text-center p-4 bg-gray-50 dark:bg-gray-700/30 rounded-xl border border-gray-100 dark:border-gray-700">
                                <p className="text-sm font-medium text-gray-900 dark:text-white">
                                    Day ended at {new Date(status.record.clock_out).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                                <p className="text-xs text-gray-500 mt-1">Net Hours: {status.record.total_hours} hrs</p>
                            </div>
                        ) : (
                            imagePreview ? (
                                <button
                                    onClick={handleClockIn}
                                    disabled={loading}
                                    className="w-full py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-bold shadow-lg flex items-center justify-center gap-2"
                                >
                                    <LogIn className="w-5 h-5" /> CONFIRM CLOCK IN
                                </button>
                            ) : (
                                <button
                                    onClick={startCamera}
                                    disabled={loading}
                                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-xl font-bold shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition-all active:scale-95 transform hover:-translate-y-0.5"
                                >
                                    <Camera className="w-5 h-5" /> TAP TO CLOCK IN
                                </button>
                            )
                        )
                    ) : (
                        // Clocked In Controls
                        <div className="grid grid-cols-2 gap-3">
                            {status.is_on_break ? (
                                <button
                                    onClick={() => handleAction('break_end')}
                                    disabled={loading}
                                    className="py-3 bg-yellow-100 text-yellow-700 hover:bg-yellow-200 rounded-xl font-bold flex items-center justify-center gap-2 col-span-2"
                                >
                                    <Coffee className="w-5 h-5" /> RESUME WORK
                                </button>
                            ) : (
                                <>
                                    <button
                                        onClick={() => handleAction('break_start')}
                                        disabled={loading}
                                        className="py-3 bg-blue-50 text-blue-700 hover:bg-blue-100 rounded-xl font-bold flex items-center justify-center gap-2"
                                    >
                                        <Coffee className="w-5 h-5" /> TAKE BREAK
                                    </button>
                                    <button
                                        onClick={() => handleAction('out')}
                                        disabled={loading}
                                        className="py-3 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl font-bold flex items-center justify-center gap-2"
                                    >
                                        <LogOut className="w-5 h-5" /> CLOCK OUT
                                    </button>
                                </>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
