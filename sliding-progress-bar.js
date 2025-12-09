import * as React from "react"
import { useState, useRef, useEffect } from "react"

export default function SlidingProgressBar() {
    const [progress, setProgress] = useState(0)
    const [isMobile, setIsMobile] = useState(false)
    const progressBarRef = useRef(null)
    const handleRef = useRef(null)

    const handleDrag = (e) => {
        const progressBar = progressBarRef.current
        const handle = handleRef.current
        let clientX

        if (e.touches) {
            clientX = e.touches[0].clientX
        } else {
            clientX = e.clientX
        }

        if (progressBar && handle) {
            const progressBarRect = progressBar.getBoundingClientRect()
            const newProgress = Math.min(
                Math.max(0, clientX - progressBarRect.left),
                progressBarRect.width
            )
            setProgress(newProgress)
        }
    }

    const handleMouseDown = () => {
        window.addEventListener("mousemove", handleDrag)
        window.addEventListener("mouseup", handleMouseUp)
    }

    const handleMouseUp = () => {
        window.removeEventListener("mousemove", handleDrag)
        window.removeEventListener("mouseup", handleMouseUp)
    }

    const handleTouchStart = () => {
        window.addEventListener("touchmove", handleDrag)
        window.addEventListener("touchend", handleTouchEnd)
    }

    const handleTouchEnd = () => {
        window.removeEventListener("touchmove", handleDrag)
        window.removeEventListener("touchend", handleTouchEnd)
    }

    useEffect(() => {
        if (typeof window !== "undefined") {
            const mediaQuery = window.matchMedia("(max-width: 768px)")
            setIsMobile(mediaQuery.matches)

            const handleMediaQueryChange = (e) => {
                setIsMobile(e.matches)
            }
            mediaQuery.addEventListener("change", handleMediaQueryChange)

            if (progressBarRef.current) {
                const progressBarWidth = progressBarRef.current.offsetWidth
                setProgress(progressBarWidth * 0.2) // Set default progress to 25% of the progress bar's width
            }

            return () => {
                window.removeEventListener("mousemove", handleDrag)
                window.removeEventListener("mouseup", handleMouseUp)
                window.removeEventListener("touchmove", handleDrag)
                window.removeEventListener("touchend", handleTouchEnd)
                mediaQuery.removeEventListener("change", handleMediaQueryChange)
            }
        }
    }, [])

    const progressPercentage = progressBarRef.current
        ? Math.round((progress / progressBarRef.current.offsetWidth) * 100)
        : 0

    const handlePosition = progress - 10
    const numberPosition = progress + 20 // Adjust this to position the number as desired

    var rewards = 0
    if (progressPercentage >= 1 && progressPercentage <= 39) {
        rewards = Math.floor(20000 / progressPercentage)
    } else if (progressPercentage >= 40 && progressPercentage <= 69) {
        rewards = Math.floor(40000 / progressPercentage)
    } else if (progressPercentage >= 70 && progressPercentage <= 100) {
        rewards = Math.floor(60000 / progressPercentage)
    }

    return (
        <div
            style={{
                width: "100%",
                padding: isMobile ? "10px" : "20px",
                textAlign: "center",
            }}
        >
            <div
                style={{
                    position: "relative",
                    background:
                        "linear-gradient(90deg, rgba(248,250,252,1) 10%, rgba(151,49,246,1) 45%, rgba(248,250,252,0.8) 50%)",
                    backgroundClip: "text",
                    color: "transparent",
                    paddingBottom: isMobile ? "20px" : "40px",
                    fontSize: isMobile ? "27px" : "44px",
                    fontWeight: "bold",
                }}
            >
                Reward per user {rewards} TOKENS
            </div>
            <div
                style={{
                    position: "relative",
                    paddingTop: "40px",
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        left: `${numberPosition}px`,
                        top: "0px",
                        fontSize: isMobile ? "18px" : "20px",
                        backgroundColor: "#e0e0e0",
                        padding: "5px 10px",
                        borderRadius: "10px",
                        transform: "translateX(-50%)",
                        whiteSpace: "nowrap",
                    }}
                >
                    {progressPercentage} purchases
                </div>
                <div
                    ref={progressBarRef}
                    style={{
                        position: "relative",
                        width: "100%",
                        height: isMobile ? "15px" : "20px",
                        backgroundColor: "#e0e0e0",
                        borderRadius: "10px",
                    }}
                >
                    <div
                        style={{
                            position: "absolute",
                            left: 0,
                            top: 0,
                            width: `${progress}px`,
                            height: "100%",
                            backgroundColor: "#9731f6",
                            borderRadius: "10px",
                        }}
                    />
                    <div
                        ref={handleRef}
                        onMouseDown={handleMouseDown}
                        onTouchStart={handleTouchStart}
                        style={{
                            position: "absolute",
                            left: `${handlePosition}px`,
                            top: isMobile ? "-2px" : "-5px",
                            width: isMobile ? "20px" : "30px",
                            height: isMobile ? "20px" : "30px",
                            backgroundColor: "#9731f6",
                            borderRadius: "50%",
                            cursor: "pointer",
                        }}
                    />
                </div>
            </div>
        </div>
    )
}
