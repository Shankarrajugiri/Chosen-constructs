import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import "./Home.css";
import companyInfo from "../config/companyInfo";
import useSwipe from "../hooks/useSwipe";
import logoImg from "../assets/Logo.png";
import post1 from "../assets/Post1.jpg";
import post2 from "../assets/Post2.jpg";
import youtube from "../assets/youtube.jpg";
import site1 from "../assets/Site1.jpeg";
import site2 from "../assets/Site2.jpeg";
import site3 from "../assets/Site3.jpeg";
import homeAfter from "../assets/Home_After.jpeg";

const useCountUp = (target, duration = 1500, startOnVisible = true) => {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!startOnVisible) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) setHasStarted(true);
      },
      { threshold: 0.5 },
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasStarted, startOnVisible]);

  useEffect(() => {
    if (!hasStarted) return;
    const isPercent = String(target).includes("%");
    const isPlus = String(target).includes("+");
    const numericTarget = parseInt(String(target).replace(/[^0-9]/g, ""), 10);
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * numericTarget);
      setCount(
        isPercent ? `${current}%` : isPlus ? `${current}+` : `${current}`,
      );
      if (progress < 1) requestAnimationFrame(animate);
      else setCount(target);
    };
    requestAnimationFrame(animate);
  }, [hasStarted, target, duration]);

  return { count, ref };
};

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const media = [
    { type: "image", url: logoImg, whiteBg: true },
    { type: "image", url: site1 },
    { type: "image", url: site2 },
    { type: "image", url: site3 },
    { type: "image", url: homeAfter },
    { type: "image", url: post1 },
    { type: "image", url: post2 },
    { type: "image", url: youtube },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % media.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [media.length]);

  const [scrollY, setScrollY] = useState(0);
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const goToSlide = (index) => setCurrentSlide(index);
  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % media.length);
  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + media.length) % media.length);

  const swipeHandlers = useSwipe({
    onSwipeLeft: nextSlide,
    onSwipeRight: prevSlide,
  });

  return (
    <section id="home" className="home-section">
      {/* Floating orbs */}
      <div className="orbs">
        <div
          className="orb orb-1"
          style={{ transform: `translateY(${scrollY * 0.15}px)` }}
        />
        <div
          className="orb orb-2"
          style={{ transform: `translateY(${-scrollY * 0.1}px)` }}
        />
        <div
          className="orb orb-3"
          style={{ transform: `translateY(${scrollY * 0.08}px)` }}
        />
      </div>

      <div className="home-container">
        <div className="home-content">
          <div className="text-content">
            <motion.span
              className="eyebrow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              Quality · Integrity · Excellence
            </motion.span>
            <motion.h1
              className="main-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: 0.25,
                ease: [0.23, 1, 0.32, 1],
              }}
            >
              Your Dream, Our <span className="highlight">Purpose</span>
            </motion.h1>
            <div className="title-divider" />
            <p className="description">{companyInfo.description}</p>

            <motion.div
              className="hero-cta"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
            >
              <a href="#projects" className="btn-primary">
                View Projects
              </a>
              <a href="#contact" className="btn-ghost">
                Contact Us
              </a>
            </motion.div>

            <div
              className="scroll-indicator"
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              <span>Scroll</span>
              <div className="scroll-pill">
                <div className="scroll-dot" />
              </div>
            </div>
          </div>

          {/* Portfolio carousel */}
          <div className="carousel-content">
            <h2 className="carousel-title">Our Work Portfolio</h2>
            <div className="carousel" {...swipeHandlers}>
              <div className="carousel-inner">
                {media.map((item, index) => (
                  <div
                    key={index}
                    className={`carousel-item ${index === currentSlide ? "active" : ""} ${item.whiteBg ? "carousel-item-white" : ""}`}
                  >
                    {item.type === "image" ? (
                      <img
                        src={item.url}
                        alt={`Construction project ${index + 1}`}
                      />
                    ) : (
                      <video
                        src={item.url}
                        controls
                        muted
                        loop
                        playsInline
                        className="carousel-video"
                      >
                        Your browser does not support the video tag.
                      </video>
                    )}
                  </div>
                ))}
              </div>

              <button className="carousel-btn prev" onClick={prevSlide}>
                &#10094;
              </button>
              <button className="carousel-btn next" onClick={nextSlide}>
                &#10095;
              </button>

              <div className="carousel-indicators">
                {media.map((_, index) => (
                  <button
                    key={index}
                    className={`indicator ${index === currentSlide ? "active" : ""}`}
                    onClick={() => goToSlide(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats pinned at bottom */}
      <div className="stats-container">
        <StatItem
          value={companyInfo.stats.projectsCompleted}
          label="Projects Completed"
        />
        <StatItem
          value={companyInfo.stats.yearsExperience}
          label="Years Experience"
        />
        <StatItem
          value={companyInfo.stats.clientSatisfaction}
          label="Client Satisfaction"
        />
      </div>
    </section>
  );
};

const StatItem = ({ value, label }) => {
  const { count, ref } = useCountUp(value);
  return (
    <div className="stat-item" ref={ref}>
      <h3 className="stat-number">{count || value}</h3>
      <p className="stat-label">{label}</p>
    </div>
  );
};

export default Home;
