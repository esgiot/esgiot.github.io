/**
 * ProjectsSection — ESGIOT LIMITED
 * Design: Light section with filter tabs, media lightbox
 * Data driven from projects.ts — supports images, videos, and empty placeholders
 */
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { motion, AnimatePresence } from "framer-motion";
import projects, {
  categoryLabels,
  type ProjectCategory,
  type Project,
  type ProjectMedia,
} from "@/data/projects";

type FilterKey = "all" | ProjectCategory;

const filters: { key: FilterKey; en: string; zhCN: string; zhTW: string }[] = [
  { key: "all",             en: "All",             zhCN: "全部",             zhTW: "全部" },
  { key: "communication",   en: "Communication",   zhCN: "通讯系统",         zhTW: "通訊系統" },
  { key: "super-wifi",      en: "Super WiFi",      zhCN: "Super WiFi",      zhTW: "Super WiFi" },
  { key: "iot-hardware",    en: "IoT Hardware",    zhCN: "物联网硬件",       zhTW: "物聯網硬件" },
  { key: "construction-4s", en: "Construction 4S", zhCN: "地盘 4S",         zhTW: "地盤 4S" },
  { key: "cctv",            en: "CCTV",            zhCN: "CCTV",            zhTW: "CCTV" },
  { key: "smart-fire",      en: "Smart Fire",      zhCN: "消防系统",         zhTW: "消防系統" },
];

interface LightboxState {
  project: Project;
  mediaIndex: number;
}

function ProjectThumbnail({ project, lang }: { project: Project; lang: "en" | "zh-CN" | "zh-TW" }) {
  const firstMedia = project.media[0];

  if (!firstMedia) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gray-100">
        <svg viewBox="0 0 24 24" className="w-10 h-10" fill="none" stroke="#1565C0" strokeWidth={1.2} style={{ opacity: 0.3 }}>
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
        <span className="text-xs text-gray-400">
          {lang !== "en" ? "照片即将更新" : "Photos coming soon"}
        </span>
      </div>
    );
  }

  if (firstMedia.type === "video") {
    return (
      <>
        {firstMedia.poster ? (
          <img src={firstMedia.poster} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gray-200">
            <svg viewBox="0 0 24 24" className="w-12 h-12 text-gray-400" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
          </div>
        )}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "rgba(21,101,192,0.2)", border: "1px solid rgba(21,101,192,0.4)" }}>
            <svg viewBox="0 0 24 24" className="w-6 h-6 ml-0.5" fill="#1565C0"><path d="M8 5v14l11-7z" /></svg>
          </div>
        </div>
      </>
    );
  }

  return (
    <img
      src={firstMedia.url}
      alt={lang !== "en" ? project.titleZh : project.title}
      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
    />
  );
}

function MediaCountBadge({ media, lang }: { media: ProjectMedia[]; lang: "en" | "zh-CN" | "zh-TW" }) {
  if (media.length <= 1) return null;
  const videos = media.filter((m) => m.type === "video").length;
  const images = media.filter((m) => m.type === "image").length;
  let label = "";
  if (videos > 0 && images > 0) label = lang !== "en" ? `${images}张 · ${videos}片` : `${images} photos · ${videos} videos`;
  else if (videos > 0) label = lang !== "en" ? `${videos} 段影片` : `${videos} videos`;
  else label = lang !== "en" ? `+${images - 1} 张照片` : `+${images - 1} photos`;
  return (
    <div className="absolute bottom-3 right-3 text-xs px-2 py-1 rounded-full bg-black/60 text-white/80">
      {label}
    </div>
  );
}

function LightboxMedia({ media }: { media: ProjectMedia }) {
  if (media.type === "video") {
    return <video key={media.url} src={media.url} poster={media.poster} controls autoPlay className="w-full h-full object-contain" />;
  }
  return <img src={media.url} alt={media.caption} className="w-full h-full object-contain" />;
}

export default function ProjectsSection() {
  const { lang, t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const filtered = activeFilter === "all" ? projects : projects.filter((p) => p.category === activeFilter);

  const openLightbox = (project: Project, mediaIndex = 0) => {
    if (project.media.length === 0) return;
    setLightbox({ project, mediaIndex });
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    setLightbox(null);
    document.body.style.overflow = "";
  };

  const prevMedia = () => {
    if (!lightbox) return;
    const total = lightbox.project.media.length;
    setLightbox({ ...lightbox, mediaIndex: (lightbox.mediaIndex - 1 + total) % total });
  };

  const nextMedia = () => {
    if (!lightbox) return;
    const total = lightbox.project.media.length;
    setLightbox({ ...lightbox, mediaIndex: (lightbox.mediaIndex + 1) % total });
  };

  const currentMedia = lightbox?.project.media[lightbox.mediaIndex];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <div className="text-sm font-semibold text-blue-600 mb-4 uppercase tracking-wider">
            {t("Our Projects", "成功案例", "成功案例")}
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900">
              {t("PROJECT PORTFOLIO", "专案作品集", "專案作品集")}
            </h2>
          </div>
        </motion.div>

        {/* Filter tabs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActiveFilter(f.key)}
              className="px-4 py-2 text-sm font-semibold rounded transition-all duration-200 uppercase tracking-wider"
              style={{
                background: activeFilter === f.key ? "#1565C0" : "#F5F5F5",
                color: activeFilter === f.key ? "#FFFFFF" : "#666666",
                border: activeFilter === f.key ? "1px solid #1565C0" : "1px solid #E5E5E5",
              }}
            >
              {lang === "en" ? f.en : lang === "zh-TW" ? f.zhTW : f.zhCN}
            </button>
          ))}
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className={`bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow ${project.media.length > 0 ? "cursor-pointer" : "cursor-default"}`}
                onClick={() => openLightbox(project)}
              >
                {/* Thumbnail */}
                <div className="relative h-52 overflow-hidden bg-gray-100">
                  <ProjectThumbnail project={project} lang={lang} />
                  <MediaCountBadge media={project.media} lang={lang} />
                  {/* Light gradient at bottom */}
                  <div className="absolute inset-x-0 bottom-0 h-16 pointer-events-none"
                    style={{ background: "linear-gradient(to top, rgba(255,255,255,0.9), transparent)" }} />
                </div>

                {/* Info */}
                <div className="p-5">
                  <h3
                    className="text-gray-900 font-bold text-base mb-2 line-clamp-2 leading-snug"
                  >
                    {lang === "en" ? project.title : lang === "zh-TW" ? project.titleZhTW : project.titleZhCN}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
                    {lang === "en" ? project.description : lang === "zh-TW" ? project.descriptionZhTW : project.descriptionZhCN}
                  </p>
                  {project.year && (
                    <div className="text-xs text-gray-400 mt-3">
                      {project.year}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-gray-400">
            {t("No projects in this category yet.", "此類別暫無案例。", "此類別暫無案例。")}
          </div>
        )}
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lightbox && currentMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.85)" }}
            onClick={closeLightbox}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-4xl w-full rounded-xl overflow-hidden shadow-2xl"
              style={{ background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.1)" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center transition-colors"
                style={{ background: "rgba(0,0,0,0.5)" }}
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
                </svg>
              </button>

              {/* Media viewer */}
              <div className="relative aspect-video bg-black">
                <LightboxMedia media={currentMedia} />
                {lightbox.project.media.length > 1 && (
                  <>
                    <button onClick={prevMedia}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                      style={{ background: "rgba(0,0,0,0.5)" }}>
                      <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path d="M15 18l-6-6 6-6" strokeLinecap="round" />
                      </svg>
                    </button>
                    <button onClick={nextMedia}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                      style={{ background: "rgba(0,0,0,0.5)" }}>
                      <svg viewBox="0 0 24 24" className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth={2}>
                        <path d="M9 18l6-6-6-6" strokeLinecap="round" />
                      </svg>
                    </button>
                  </>
                )}
                {lightbox.project.media.length > 1 && (
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 text-white text-xs px-3 py-1 rounded-full flex items-center gap-1.5"
                    style={{ background: "rgba(0,0,0,0.6)" }}>
                    {currentMedia.type === "video" && <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>}
                    {lightbox.mediaIndex + 1} / {lightbox.project.media.length}
                  </div>
                )}
              </div>

              {/* Caption & info */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-gray-900 font-bold text-lg mb-1">
                      {lang === "en" ? lightbox.project.title : lang === "zh-TW" ? lightbox.project.titleZhTW : lightbox.project.titleZhCN}
                    </h3>
                    {(currentMedia.caption || currentMedia.captionZh) && (
                      <p className="text-gray-500 text-sm">
                        {lang === "en" ? currentMedia.caption : currentMedia.captionZh || currentMedia.caption}
                      </p>
                    )}
                  </div>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded flex-shrink-0 uppercase tracking-wider"
                    style={{ background: "rgba(21, 101, 192, 0.1)", color: "#1565C0", border: "1px solid rgba(21, 101, 192, 0.3)" }}>
                    {lang === "en" ? categoryLabels[lightbox.project.category].en : lang === "zh-TW" ? categoryLabels[lightbox.project.category].zhTW : categoryLabels[lightbox.project.category].zhCN}
                  </span>
                </div>

                {lightbox.project.media.length > 1 && (
                  <div className="flex gap-2 mt-4 overflow-x-auto pb-1">
                    {lightbox.project.media.map((m, idx) => (
                      <button key={idx}
                        onClick={() => setLightbox({ ...lightbox, mediaIndex: idx })}
                        className="flex-shrink-0 w-14 h-14 rounded-lg overflow-hidden transition-all"
                        style={{ border: idx === lightbox.mediaIndex ? "2px solid #1565C0" : "2px solid transparent", opacity: idx === lightbox.mediaIndex ? 1 : 0.5 }}>
                        {m.type === "video" ? (
                          <div className="w-full h-full flex items-center justify-center" style={{ background: "#F5F5F5" }}>
                            <svg viewBox="0 0 24 24" className="w-5 h-5 text-gray-600" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                          </div>
                        ) : (
                          <img src={m.url} alt="" className="w-full h-full object-cover" />
                        )}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}