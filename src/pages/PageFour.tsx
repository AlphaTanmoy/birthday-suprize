
"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Gift as GiftIcon, Sparkles, X } from "lucide-react";

import AnimatedButton from "@/components/AnimatedButton";
import MediaDisplay from "@/components/MediaDisplay";
import { gifts } from "@/data/gifts";

interface PageFourProps {
    onNext: () => void;
}

export default function PageFour({
    onNext,
}: PageFourProps) {
    const [openedGifts, setOpenedGifts] = useState<number[]>([]);
    const [activeGift, setActiveGift] = useState<number | null>(null);

    const selectedGift = gifts.find(
        (gift) => gift.id === activeGift
    );

    // Automatically close the popup after 5 seconds
    useEffect(() => {
        if (activeGift === null) return;

        const timer = window.setTimeout(() => {
            setActiveGift(null);
        }, 5000);

        return () => window.clearTimeout(timer);
    }, [activeGift]);

    const openGift = (giftId: number) => {
        setOpenedGifts((previous) =>
            previous.includes(giftId)
                ? previous
                : [...previous, giftId]
        );

        setActiveGift(giftId);
    };

    const allGiftsOpened = openedGifts.length === gifts.length;

    return (
        <main className="main-container">
            <motion.section
                className="surprise-card gift-page-card"
                initial={{ opacity: 0, y: 30, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6 }}
            >
                <span className="decoration decoration-top-left">
                    ✿
                </span>

                <span className="decoration decoration-top-right">
                    ♡
                </span>

                <div className="card-content">

                    <motion.h1
                        className="heading"
                        initial={{ opacity: 0, y: -15 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        A Little Something For You! 🎁
                    </motion.h1>

                    <p className="message-text">
                        Open all three gifts to discover your surprises!
                    </p>

                    <div className="gift-progress">
                        <span>
                            {openedGifts.length} / 3 Gifts Opened
                        </span>

                        <div className="gift-progress-track">
                            <motion.div
                                className="gift-progress-fill"
                                animate={{
                                    width: `${(openedGifts.length / gifts.length) * 100}%`,
                                }}
                                transition={{ duration: 0.4 }}
                            />
                        </div>
                    </div>

                    <div className="gift-grid">

                        {gifts.map((gift, index) => {
                            const isOpened = openedGifts.includes(gift.id);

                            return (
                                <motion.button
                                    key={gift.id}
                                    type="button"
                                    className={`gift-box ${isOpened ? "gift-opened" : ""}`}
                                    onClick={() => openGift(gift.id)}
                                    whileHover={{ y: -8, scale: 1.05 }}
                                    whileTap={{ scale: 0.9 }}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        delay: index * 0.15,
                                        duration: 0.5,
                                    }}
                                    aria-label={`Open ${gift.title}`}
                                >
                                    {isOpened ? (
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="gift-open-icon"
                                        >
                                            <MediaDisplay
                                                src={gift.image}
                                                alt={gift.title}
                                                className="gift-box-image"
                                            />
                                            <span>Opened!</span>
                                        </motion.div>
                                    ) : (
                                        <>
                                            <MediaDisplay
                                                src={gift.image}
                                                alt={gift.title}
                                                className="gift-box-image"
                                            />

                                            <span className="gift-number">
                                                Gift {gift.id}
                                            </span>
                                        </>
                                    )}
                                </motion.button>
                            );
                        })}

                    </div>

                    <AnimatePresence>
                        {allGiftsOpened && (
                            <motion.div
                                className="all-gifts-message"
                                initial={{ opacity: 0, scale: 0.8, y: 15 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                            >
                                <p className="subheading">
                                    Yayy! All surprises unlocked! 💖
                                </p>

                                <AnimatedButton onClick={onNext}>
                                    NEXT ❤️
                                </AnimatedButton>
                            </motion.div>
                        )}
                    </AnimatePresence>

                </div>
            </motion.section>

            {/* Gift surprise popup */}

            <AnimatePresence>
                {selectedGift && (
                    <motion.div
                        className="gift-modal-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setActiveGift(null)}
                    >
                        <motion.div
                            className="gift-modal"
                            initial={{ scale: 0.7, y: 30, opacity: 0 }}
                            animate={{ scale: 1, y: 0, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{
                                type: "spring",
                                stiffness: 220,
                                damping: 20,
                            }}
                            onClick={(event) => event.stopPropagation()}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="gift-modal-title"
                        >
                            <button
                                type="button"
                                className="modal-close"
                                onClick={() => setActiveGift(null)}
                                aria-label="Close surprise"
                            >
                                <X size={22} />
                            </button>

                            <span className="modal-sparkle">
                                ✨
                            </span>

                            <h2 id="gift-modal-title" className="subheading">
                                {selectedGift.title}
                            </h2>

                            <div className="gift-reveal-image">
                                <span className="gift-reveal-emoji">
                                    {selectedGift.emoji}
                                </span>
                            </div>

                            <p className="message-text">
                                {selectedGift.description}
                            </p>

                            <p className="modal-timer">
                                This surprise will close automatically in 5 seconds! ❤️
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </main>
    );
}
