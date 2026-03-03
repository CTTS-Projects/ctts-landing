"use client"

import React from 'react'

const NoiseBackground = () => {
    return (
        <div className="fixed inset-0 z-[0] pointer-events-none select-none">
            {/* Base Gradient */}
            <div className="absolute inset-0 bg-slate-950" />

            {/* Animated Gradients */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px] animate-pulse" />
            <div className="absolute bottom-[10%] right-[-10%] w-[35%] h-[35%] rounded-full bg-indigo-600/20 blur-[120px] animate-pulse delay-700" />
            <div className="absolute top-[30%] right-[10%] w-[25%] h-[25%] rounded-full bg-cyan-600/10 blur-[100px] animate-pulse delay-500" />

            {/* Noise Texture */}
            <div className="absolute inset-0 noise" />
        </div>
    )
}

export default NoiseBackground
