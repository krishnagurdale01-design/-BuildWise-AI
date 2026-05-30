"use client";

import React from "react";
import { motion } from "framer-motion";

export default function Skyline() {
  return (
    <div className="relative w-full h-[220px] md:h-[280px] overflow-hidden flex items-end">
      {/* Abstract Grid background inside skyline */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-transparent z-10 pointer-events-none" />

      <svg
        viewBox="0 0 1000 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full text-primary/10"
      >
        {/* Deep background shapes */}
        <motion.path
          d="M 50 300 L 50 180 L 90 180 L 90 300 M 120 300 L 120 140 L 180 140 L 180 300 M 220 300 L 220 220 L 270 220 L 270 300"
          stroke="rgba(212, 175, 55, 0.08)"
          strokeWidth="1.5"
          strokeDasharray="5, 5"
        />

        {/* Skyline Outline paths with stroke-draw animation */}
        <motion.path
          d="M 0 300 
             L 100 300 
             L 100 120 L 130 120 L 130 80 L 140 80 L 140 120 L 160 120 
             L 160 300 
             L 210 300 
             L 210 160 L 280 160 L 280 300 
             L 330 300 
             L 330 90 L 340 70 L 350 90 L 350 300 
             L 420 300 
             L 420 200 L 460 200 L 460 170 L 480 170 L 480 300 
             L 530 300 
             L 530 50 L 580 50 L 580 300 
             L 630 300 
             L 630 180 L 690 180 L 690 300 
             L 750 300 
             L 750 110 L 820 110 L 820 300 
             L 880 300 
             L 880 230 L 940 230 L 940 300 
             L 1000 300"
          stroke="url(#goldGradient)"
          strokeWidth="2.5"
          className="animate-skyline"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Interactive Construction Crane Elements */}
        <g transform="translate(680, 50)">
          {/* Crane Tower */}
          <motion.line
            x1="30"
            y1="130"
            x2="30"
            y2="0"
            stroke="#aa7c11"
            strokeWidth="2"
            strokeDasharray="4, 2"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.5, delay: 0.5 }}
          />
          {/* Crane Jib */}
          <motion.line
            x1="-50"
            y1="0"
            x2="80"
            y2="0"
            stroke="#d4af37"
            strokeWidth="3"
            initial={{ rotate: -10 }}
            animate={{ rotate: [ -10, 10, -10 ] }}
            transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
            style={{ originX: "30px", originY: "0px" }}
          />
          {/* Crane Counterweight */}
          <motion.rect
            x="-45"
            y="2"
            width="15"
            height="10"
            fill="#aa7c11"
            initial={{ rotate: -10 }}
            animate={{ rotate: [ -10, 10, -10 ] }}
            transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
            style={{ originX: "30px", originY: "0px" }}
          />
          {/* Crane Hook Line */}
          <motion.line
            x1="60"
            y1="0"
            x2="60"
            y2="45"
            stroke="#d4af37"
            strokeWidth="1"
            initial={{ rotate: -10 }}
            animate={{ rotate: [ -10, 10, -10 ] }}
            transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
            style={{ originX: "30px", originY: "0px" }}
          />
          {/* Scaffolding Cross Bracing */}
          <path d="M -30 130 L -10 110 M -10 130 L -30 110 M -30 110 L -10 90 M -10 110 L -30 90" stroke="rgba(212, 175, 55, 0.15)" strokeWidth="1" />
        </g>

        {/* Scaffoldings and architectural details */}
        <g transform="translate(380, 200)">
          <line x1="0" y1="100" x2="0" y2="0" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="1.5" />
          <line x1="35" y1="100" x2="35" y2="0" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="1.5" />
          <line x1="0" y1="20" x2="35" y2="20" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="1" />
          <line x1="0" y1="50" x2="35" y2="50" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="1" />
          <line x1="0" y1="80" x2="35" y2="80" stroke="rgba(212, 175, 55, 0.3)" strokeWidth="1" />
          {/* Diagonals */}
          <line x1="0" y1="20" x2="35" y2="50" stroke="rgba(212, 175, 55, 0.15)" strokeWidth="1" />
          <line x1="35" y1="20" x2="0" y2="50" stroke="rgba(212, 175, 55, 0.15)" strokeWidth="1" />
          <line x1="0" y1="50" x2="35" y2="80" stroke="rgba(212, 175, 55, 0.15)" strokeWidth="1" />
          <line x1="35" y1="50" x2="0" y2="80" stroke="rgba(212, 175, 55, 0.15)" strokeWidth="1" />
        </g>

        {/* Definitions for luxury gold color gradients */}
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#aa7c11" stopOpacity="0.4" />
            <stop offset="30%" stopColor="#d4af37" stopOpacity="1" />
            <stop offset="50%" stopColor="#f3e5ab" stopOpacity="1" />
            <stop offset="70%" stopColor="#d4af37" stopOpacity="1" />
            <stop offset="100%" stopColor="#aa7c11" stopOpacity="0.4" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
