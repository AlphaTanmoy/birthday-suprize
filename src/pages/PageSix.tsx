
"use client";

import { motion } from "motion/react";
import { Heart, Sparkles, Camera } from "lucide-react";
import AnimatedButton from "@/components/AnimatedButton";
import MediaDisplay from "@/components/MediaDisplay";
import { galleryPhotos } from "@/data/gallery";

interface PageSixProps {
  onNext: () => void;
}

export default function PageSix({ onNext }: PageSixProps) {
  return (
    <main className="main-container">
      <motion.section
        className="surprise-card gallery-page-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="gallery-decoration gallery-heart">
          <Heart size={27} fill="currentColor" />
        </div>

        <div className="gallery-decoration gallery-sparkle">
          <Sparkles size={30} />
        </div>

        <div className="gallery-header">
          <Camera size={25} className="gallery-camera-icon" />

          <p className="birthday-eyebrow">
            LITTLE MOMENTS, BIG MEMORIES
          </p>

          <h1 className="heading gallery-title">
            Our Memories 📸
          </h1>

          <p className="birthday-subtitle">
            Every picture tells a beautiful story...
          </p>
        </div>

        <div className="scrapbook-gallery">
          {galleryPhotos.map((photo, index) => (
            <motion.div
              key={photo.id}
              className="scrapbook-photo"
              style={{ rotate: photo.rotation }}
              initial={{ opacity: 0, y: 35, rotate: 0 }}
              animate={{
                opacity: 1,
                y: 0,
                rotate: photo.rotation,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
              }}
              whileHover={{
                scale: 1.06,
                rotate: 0,
                zIndex: 5,
              }}
            >
              <div className="scrapbook-tape" />

              <MediaDisplay
                src={photo.image}
                alt={`Memory ${photo.id}`}
                className="gallery-photo-image"
              />

              <p className="scrapbook-caption">
                {photo.caption}
              </p>
            </motion.div>
          ))}
        </div>

        <p className="gallery-bottom-message">
          And there are many more memories to make... ❤️
        </p>

        <AnimatedButton onClick={onNext}>
          NEXT SURPRISE ❤️
        </AnimatedButton>

        {/* Single floating GIF in bottom-right */}
        <motion.div
          className="gallery-floating-gif"
          initial={{ opacity: 0, x: 70, y: 70, scale: 0.5 }}
          animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          transition={{
            delay: 0.8,
            duration: 0.7,
            type: "spring",
            stiffness: 120,
          }}
        >
          <MediaDisplay
            src="/assets/gifs/s11.gif"
            alt="Cute floating Shinchan animation"
            className="floating-gif-image"
          />
        </motion.div>

      </motion.section>
    </main>
  );
}
