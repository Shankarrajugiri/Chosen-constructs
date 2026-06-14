import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import "./Projects.css";
import SectionHeader from "./SectionHeader";
import useSwipe from "../hooks/useSwipe";
import useRevealOnScroll from "../hooks/useRevealOnScroll";
import homeBefore from "../assets/Home_Before.jpeg";
import homeAfter from "../assets/Home_After.jpeg";
import site1 from "../assets/Site1.jpeg";
import site2 from "../assets/Site2.jpeg";
import site3 from "../assets/Site3.jpeg";
import interior1 from "../assets/Interior1.jpeg";
import interior2 from "../assets/Interior2.jpeg";
import interior3 from "../assets/Interior3.jpeg";
import interior4 from "../assets/Interior4.jpeg";
import interior5 from "../assets/Interior5.jpeg";
import interior6 from "../assets/Interior6.jpeg";
import interior7 from "../assets/Interior7.jpeg";

const projects = [
  {
    id: 1,
    title: "Modern House Construction",
    description:
      "A complete modern house build — from structural framework to finished exterior. Featuring contemporary design with clean lines, textured cladding, large windows, and landscaped entrance.",
    media: [
      { type: "video", url: "/videos/Home_Video.mov" },
      { type: "video", url: "/videos/Home_Video_2.mov" },
      { type: "image", url: homeAfter, label: "After" },
      { type: "image", url: homeBefore, label: "Before" },
    ],
  },
  {
    id: 2,
    title: "Building Construction",
    description:
      "Vue Residencies (Raghuram Pradeep constructions) — Club house construction for a premium residential complex. Showcasing modern architecture with high-quality finishes and spacious interiors.",
    media: [
      { type: "image", url: site2 },
      { type: "image", url: site1 },
      { type: "image", url: site3 },
    ],
  },
  {
    id: 3,
    title: "Renovation & Remodeling",
    description:
      "Transforming existing spaces with modern upgrades and complete redesigns — structural improvements, fresh finishes, and renewed purpose for every room.",
    media: [
      { type: "image", url: interior1 },
      { type: "image", url: interior2 },
      { type: "image", url: interior3 },
      { type: "image", url: interior4 },
      { type: "image", url: interior5 },
      { type: "image", url: interior6 },
      { type: "image", url: interior7 },
    ],
  },
];

const Lightbox = ({ project, onClose }) => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight")
        setCurrent((p) => (p + 1) % project.media.length);
      if (e.key === "ArrowLeft")
        setCurrent(
          (p) => (p - 1 + project.media.length) % project.media.length,
        );
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return createPortal(
    <div className="lightbox-overlay" onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-image-wrap">
          {project.media[current].type === "image" ? (
            <img src={project.media[current].url} alt={project.title} />
          ) : project.media[current].type === "video" ? (
            <video
              src={project.media[current].url}
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            <div className="project-image-placeholder">
              <span>🏗️</span>
              <p>Images coming soon</p>
            </div>
          )}
          {project.media[current].label && (
            <span
              className={`media-label media-label-${project.media[current].label.toLowerCase()}`}
            >
              {project.media[current].label}
            </span>
          )}
          <button className="lightbox-close" onClick={onClose}>
            ✕
          </button>
          {project.media.length > 1 && (
            <>
              <button
                className="lightbox-nav prev"
                onClick={() =>
                  setCurrent(
                    (p) =>
                      (p - 1 + project.media.length) % project.media.length,
                  )
                }
              >
                &#10094;
              </button>
              <button
                className="lightbox-nav next"
                onClick={() =>
                  setCurrent((p) => (p + 1) % project.media.length)
                }
              >
                &#10095;
              </button>
              <div className="lightbox-counter">
                {current + 1} / {project.media.length}
              </div>
            </>
          )}
        </div>
        <div className="lightbox-info">
          <h3 className="lightbox-title">{project.title}</h3>
          <p className="lightbox-description">{project.description}</p>
          {project.media.length > 1 && (
            <div className="lightbox-dots">
              {project.media.map((_, i) => (
                <button
                  key={i}
                  className={`lightbox-dot ${i === current ? "active" : ""}`}
                  onClick={() => setCurrent(i)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);
  const [lightboxProject, setLightboxProject] = useState(null);

  return (
    <motion.section
      id="projects"
      className="projects-section"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.5 }}
    >
      <div className="projects-container">
        <SectionHeader
          label="Portfolio"
          title="Our Projects"
          subtitle="Explore our portfolio of successful construction projects"
        />
        <div className="projects-grid">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              isActive={activeProject === project.id}
              setActiveProject={setActiveProject}
              onOpenLightbox={setLightboxProject}
            />
          ))}
        </div>
        {lightboxProject && (
          <Lightbox
            project={lightboxProject}
            onClose={() => setLightboxProject(null)}
          />
        )}
      </div>
    </motion.section>
  );
};

const ProjectCard = ({
  project,
  index,
  isActive,
  setActiveProject,
  onOpenLightbox,
}) => {
  const [currentMedia, setCurrentMedia] = useState(0);
  const cardRef = useRef(null);
  const { ref: revealRef, visible } = useRevealOnScroll({
    threshold: 0.1,
    delay: index * 80,
  });

  const nextMedia = () =>
    setCurrentMedia((prev) => (prev + 1) % project.media.length);
  const prevMedia = () =>
    setCurrentMedia(
      (prev) => (prev - 1 + project.media.length) % project.media.length,
    );

  const swipeHandlers = useSwipe({
    onSwipeLeft: nextMedia,
    onSwipeRight: prevMedia,
  });

  const handleMouseMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -6;
    const rotateY = ((x - centerX) / centerX) * 6;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "";
  };

  return (
    <div
      ref={(el) => {
        cardRef.current = el;
        revealRef.current = el;
      }}
      className={`project-card ${isActive ? "active" : ""} ${visible ? "visible" : ""}`}
      onClick={() => onOpenLightbox(project)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="project-image-container" {...swipeHandlers}>
        {project.media[currentMedia].type === "image" ? (
          <img
            src={project.media[currentMedia].url}
            alt={project.title}
            className="project-image"
          />
        ) : project.media[currentMedia].type === "video" ? (
          <video
            src={project.media[currentMedia].url}
            autoPlay
            muted
            loop
            playsInline
            className="project-video"
          />
        ) : (
          <div className="project-image-placeholder">
            <span>🏗️</span>
            <p>Images coming soon</p>
          </div>
        )}
        {project.media[currentMedia].label && (
          <span
            className={`media-label media-label-${project.media[currentMedia].label.toLowerCase()}`}
          >
            {project.media[currentMedia].label}
          </span>
        )}
        {project.media.length > 1 && (
          <>
            <button
              className="project-nav-btn prev"
              onClick={(e) => {
                e.stopPropagation();
                prevMedia();
              }}
            >
              &#10094;
            </button>
            <button
              className="project-nav-btn next"
              onClick={(e) => {
                e.stopPropagation();
                nextMedia();
              }}
            >
              &#10095;
            </button>
            <div className="image-counter">
              {currentMedia + 1} / {project.media.length}
            </div>
          </>
        )}
      </div>
      <div className="project-content">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
      </div>
    </div>
  );
};

export default Projects;
