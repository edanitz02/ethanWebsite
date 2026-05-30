"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { TechTag } from "./TechTag"
import type { Project } from "@/data/projects"

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.article
      className="group rounded-2xl overflow-hidden flex flex-col h-full transition-all duration-300"
      style={{
        backgroundColor: "white",
        border: "1px solid color-mix(in srgb, var(--color-ink) 8%, transparent)",
        boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
      }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.1, duration: 0.55, ease: "easeOut" }}
      whileHover={{ boxShadow: "0 12px 36px color-mix(in srgb, var(--color-indigo) 14%, transparent)", y: -4 }}
    >
      {/* Image / placeholder */}
      <div
        className="relative h-48 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, var(--color-indigo-light), var(--color-indigo))`,
        }}
      >
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <span
              className="font-mono text-5xl font-bold select-none"
              style={{ color: "rgba(255,255,255,0.2)" }}
            >
              {"</>"}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display font-bold text-xl text-[var(--color-ink)] leading-tight">
            {project.title}
          </h3>
          <span className="font-mono text-xs text-[var(--color-muted)] shrink-0 mt-1">
            {project.year}
          </span>
        </div>

        <p className="text-sm text-[var(--color-muted)] leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 mt-4">
          {project.techStack.map((tech) => (
            <TechTag key={tech}>{tech}</TechTag>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-4 mt-5">
          <Link
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-[var(--color-indigo)] hover:text-[var(--color-indigo-dark)] transition-colors"
          >
            GitHub →
          </Link>
          {project.liveUrl && (
            <Link
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[var(--color-coral)] hover:text-[var(--color-coral-dark)] transition-colors"
            >
              Live Demo →
            </Link>
          )}
        </div>
      </div>
    </motion.article>
  )
}
