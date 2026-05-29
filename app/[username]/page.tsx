"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Terminal,
  Cpu,
  FolderGit2,
  BookOpen,
  ChevronRight,
  AlertTriangle,
  ArrowLeft,
  Sparkles,
  Search,
  ExternalLink,
  ShieldCheck,
  Zap,
  Lock,
  Network,
  Instagram,
  Twitter,
  Facebook,
  Github,
  Linkedin,
  Mail,
  Phone,
  Link2,
  Briefcase,
} from "lucide-react";

// Blinking cursor component
const BlinkingUnderscore = () => (
  <span className="animate-pulse inline-block w-2.5 h-4 bg-current ml-1" />
);

const getSocialIcon = (platform: string) => {
  switch (platform.toLowerCase()) {
    case "instagram":
      return <Instagram className="w-4 h-4" />;
    case "twitter":
      return <Twitter className="w-4 h-4" />;
    case "facebook":
      return <Facebook className="w-4 h-4" />;
    case "github":
      return <Github className="w-4 h-4" />;
    case "linkedin":
      return <Linkedin className="w-4 h-4" />;
    default:
      return <Link2 className="w-4 h-4" />;
  }
};

export default function PublicPortfolioPage() {
  const params = useParams();
  const usernameParam = params.username as string | undefined;

  const [portfolio, setPortfolio] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [errorStatus, setErrorStatus] = useState<number | null>(null);
  const [printWarnVisible, setPrintWarnVisible] = useState(false);

  // Multilingual & dynamic translate states
  const [currentLang, setCurrentLang] = useState<"id" | "en" | "ja">("id");
  const [translationCache, setTranslationCache] = useState<Record<string, any>>(
    {},
  );
  const [transLoading, setTransLoading] = useState(false);
  const [transError, setTransError] = useState<string | null>(null);

  const fetchPublicPortfolio = async (un: string) => {
    try {
      setLoading(true);
      const res = await fetch(`/api/public/${un}`);
      if (!res.ok) {
        setErrorStatus(res.status);
        return;
      }
      const data = await res.json();
      setPortfolio(data.portfolio);
      setTranslationCache({
        id: data.portfolio,
      });
    } catch (e) {
      setErrorStatus(500);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!usernameParam) return;
    const t = setTimeout(() => {
      fetchPublicPortfolio(usernameParam);
    }, 0);
    return () => clearTimeout(t);
  }, [usernameParam]);

  // Professional localized headings dictionary
  const headings = {
    id: {
      about: "Tentang Saya",
      contact: "Saluran Kontak",
      email: "EMAIL",
      tel: "TELP",
      skills: "Keahlian Utama",
      education: "Riwayat Pendidikan",
      experiences: "Riwayat Pengalaman",
      projects: "Showcase Proyek",
      noConnectedSoc: "TIDAK ADA SOSMED TERHUBUNG",
      noSkillsData: "BELUM ADA DATA KEAHLIAN",
      noEduData: "BELUM ADA DATA RIWAYAT",
      noProjectsData: "Belum ada data proyek atau riwayat pengalaman aktif.",
      onlineStatus: "Terhubung",
      offlineHtml: "UNDUH PORTABEL (HTML)",
      savePdf: "CETAK / SIMPAN PDF",
    },
    en: {
      about: "About Me",
      contact: "Contact Info",
      email: "EMAIL",
      tel: "PHONE",
      skills: "Core Expertise",
      education: "Educational History",
      experiences: "Work Experiences",
      projects: "Project Showcase",
      noConnectedSoc: "NO CONNECTED SOCIALS",
      noSkillsData: "NO SKILLS DATA CATALOGED",
      noEduData: "NO EDUCATIONAL RECORDS",
      noProjectsData: "No active projects or experience entries found.",
      onlineStatus: "Online",
      offlineHtml: "DOWNLOAD PORTABLE (HTML)",
      savePdf: "PRINT / SAVE TO PDF",
    },
    ja: {
      about: "自己紹介",
      contact: "連絡先一覧",
      email: "メール",
      tel: "電話番号",
      skills: "主な専門スキル",
      education: "学歴・教育背景",
      experiences: "職歴・活動経歴",
      projects: "プロジェクト実績",
      noConnectedSoc: "接続されたSNSはありません",
      noSkillsData: "登録スキルはありません",
      noEduData: "登録された教育背景はありません",
      noProjectsData: "登録されたプロジェクトや経歴はありません。",
      onlineStatus: "オンライン",
      offlineHtml: "オフライン版 (HTML) ダウンロード",
      savePdf: "PDF保存 / 印刷",
    },
  };

  const activeHeadings = headings[currentLang];
  const activePortfolio = translationCache[currentLang] || portfolio;

  const handleLangChange = async (target: "id" | "en" | "ja") => {
    if (target === currentLang) return;
    if (translationCache[target]) {
      setCurrentLang(target);
      return;
    }

    try {
      setTransLoading(true);
      setTransError(null);

      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          portfolio: {
            title: portfolio.title,
            bio: portfolio.bio,
            skills: portfolio.skills,
            educations: portfolio.educations,
            experiences: portfolio.experiences,
            projects: portfolio.projects,
          },
          targetLanguage: target,
        }),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || "Gagal menerjemahkan konten.");
      }

      const data = await res.json();
      const translatedData = data.translated;

      // Mengembalikan properti non-translatable (seperti image_url, project_url, is_deleted, dan _id)
      // agar tidak hilang atau dirusak oleh LLM saat penerjemahan.
      const restoredProjects = (translatedData.projects || []).map(
        (tProj: any, index: number) => {
          const originalProj = portfolio.projects?.[index] || {};
          return {
            ...tProj,
            _id: originalProj._id || tProj._id,
            image_url: originalProj.image_url || tProj.image_url,
            project_url: originalProj.project_url || tProj.project_url,
            is_deleted: originalProj.is_deleted ?? tProj.is_deleted,
          };
        },
      );

      const restoredEducations = (translatedData.educations || []).map(
        (tEdu: any, index: number) => {
          const originalEdu = portfolio.educations?.[index] || {};
          return {
            ...tEdu,
            _id: originalEdu._id || tEdu._id,
          };
        },
      );

      const restoredExperiences = (translatedData.experiences || []).map(
        (tExp: any, index: number) => {
          const originalExp = portfolio.experiences?.[index] || {};
          return {
            ...tExp,
            _id: originalExp._id || tExp._id,
          };
        },
      );

      const fullTranslatedPayload = {
        ...portfolio,
        title: translatedData.title || portfolio.title,
        bio: translatedData.bio || portfolio.bio,
        skills: translatedData.skills || portfolio.skills,
        educations: restoredEducations,
        experiences: restoredExperiences,
        projects: restoredProjects,
      };

      setTranslationCache((prev) => ({
        ...prev,
        [target]: fullTranslatedPayload,
      }));
      setCurrentLang(target);
    } catch (err: any) {
      setTransError(err.message || "Gagal menerjemahkan.");
    } finally {
      setTransLoading(false);
    }
  };

  const handlePrintClick = () => {
    try {
      if (window.self !== window.top) {
        setPrintWarnVisible(true);
        setTimeout(() => setPrintWarnVisible(false), 5000);
      } else {
        window.print();
      }
    } catch (e) {
      window.print();
    }
  };

  const downloadOfflineHTML = () => {
    const activePort = activePortfolio || portfolio;
    if (!activePort) return;

    const th = activePort.selected_theme === "8bit-retro";
    const bgColor = th ? "#1A1A2E" : "#0D0D0D";
    const accentColor = th ? "#E94560" : "#00FFFF";
    const headingFontName = th ? "'Press Start 2P'" : "'VT323'";
    const bodyFontName = "Courier New";
    const mainGlow = th
      ? "box-shadow: 0 0 12px rgba(233,69,96,0.25);"
      : "box-shadow: 0 0 15px rgba(0,255,255,0.25);";
    const secondaryColorText = th ? "#F5A623" : "#FF00FF";

    // Helper to safely escape characters
    const escapeHtml = (str: string) => {
      if (!str) return "";
      return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    };

    // Grab heading vocabulary for selected language
    const activeHead = headings[currentLang];

    // Build lists
    const skillsListHTML = (activePort.skills || [])
      .map(
        (skill: string) => `
      <span style="font-size: 10px; font-family: monospace; padding: 4px 8px; font-weight: bold; border: 2px solid black; background-color: black; color: ${accentColor}; display: inline-block; text-transform: uppercase; box-shadow: 1px 1px 0px 0px #000;">
        ${escapeHtml(skill)}
      </span>
    `,
      )
      .join(" ");

    const socialsListHTML = (activePort.socials || [])
      .map((soc: any) => {
        let iconColor = th ? "#E94560" : "#00FFFF";
        return `
        <a 
          href="${escapeHtml(soc.url)}" 
          target="_blank" 
          rel="noreferrer"
          style="font-size: 10px; font-family: monospace; display: inline-block; padding: 4px 8px; border: 2px solid ${iconColor}; color: ${iconColor}; text-decoration: none; text-transform: uppercase; font-weight: bold; background-color: rgba(0,0,0,0.3); margin-right: 5px; margin-bottom: 5px;"
        >
          [${escapeHtml(soc.platform === "other" ? soc.label || "Other" : soc.platform)}]
        </a>
      `;
      })
      .join("");

    const educationsHTML = (activePort.educations || [])
      .map(
        (edu: any) => `
      <div style="border-left: 3px solid ${accentColor}; background-color: rgba(255, 255, 255, 0.02); padding: 8px 12px; margin-bottom: 8px; border: 1px solid #1f1f22; border-left: 3px solid ${accentColor};">
        <div style="display: flex; justify-content: space-between; align-items: start; flex-wrap: wrap; gap: 4px;">
          <h4 style="font-weight: bold; font-size: 11px; text-transform: uppercase; color: #e4e1ea; margin: 0;">${escapeHtml(edu.institution)}</h4>
          <span style="font-size: 9px; font-family: monospace; font-weight: bold; color: #849495;">${escapeHtml(edu.period)}</span>
        </div>
        <p style="font-size: 10px; font-weight: bold; text-transform: uppercase; margin: 3px 0 0 0; color: ${accentColor};">${escapeHtml(edu.major)}</p>
      </div>
    `,
      )
      .join("");

    const experiencesHTML = (activePort.experiences || [])
      .map(
        (exp: any) => `
      <div style="border-left: 3px solid #ffe600; background-color: rgba(255, 255, 255, 0.02); padding: 8px 12px; margin-bottom: 8px; border: 1px solid #1f1f22; border-left: 3px solid #ffe600;">
        <div style="display: flex; justify-content: space-between; align-items: start; flex-wrap: wrap; gap: 4px;">
          <h4 style="font-weight: bold; font-size: 11px; text-transform: uppercase; color: #e4e1ea; margin: 0;">${escapeHtml(exp.role)}</h4>
          <span style="font-size: 9px; font-family: monospace; font-weight: bold; color: #849495;">${escapeHtml(exp.period)}</span>
        </div>
        <p style="font-size: 10px; font-weight: bold; text-transform: uppercase; margin: 3px 0; color: #ffe600;">${escapeHtml(exp.company)}</p>
        ${exp.description ? `<p style="font-size: 9px; color: #b9cacb; margin: 4px 0 0 0; line-height: 1.4; font-family: monospace; white-space: pre-line;">${escapeHtml(exp.description)}</p>` : ""}
      </div>
    `,
      )
      .join("");

    const projectsHTML = (activePort.projects || [])
      .filter((proj: any) => !proj.is_deleted)
      .map(
        (proj: any) => `
      <div style="border: 3px solid black; background-color: #131319; display: flex; flex-direction: row; align-items: center; gap: 12px; padding: 10px; box-shadow: 2px 2px 0px 0px #000; overflow: hidden; margin-bottom: 8px;">
        <div style="flex-shrink: 0; width: 80px; height: 60px; background-color: black; border: 2px solid black; overflow: hidden; position: relative;">
          <img 
            src="${escapeHtml(proj.image_url)}" 
            alt="${escapeHtml(proj.project_name)}" 
            style="width: 100%; height: 100%; object-fit: contain; background-color: #0c0c10; opacity: 0.8;"
            onerror="this.src='https://picsum.photos/seed/${encodeURIComponent(proj.project_name)}/200/150'"
          />
        </div>
        <div style="flex-grow: 1; min-width: 0;">
          <h4 style="font-size: 12px; font-weight: bold; text-transform: uppercase; color: ${accentColor}; margin: 0 0 4px 0;">
            ${escapeHtml(proj.project_name)}
          </h4>
          <p style="font-size: 10px; color: #b9cacb; margin: 0 0 4px 0; line-height: 1.4; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; font-family: monospace; word-break: break-word; white-space: pre-wrap;">
            ${escapeHtml(proj.description)}
          </p>
          <a 
            href="${escapeHtml(proj.project_url || "#")}" 
            target="_blank"
            rel="noreferrer"
            style="display: inline-flex; align-items: center; gap: 4px; color: ${secondaryColorText}; font-weight: bold; font-size: 9px; text-decoration: none; text-transform: uppercase;"
          >
            <span>URL &gt;</span>
          </a>
        </div>
      </div>
    `,
      )
      .join("");

    const htmlContent = `<!DOCTYPE html>
<html lang="${currentLang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(activePort.full_name)} - Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap" rel="stylesheet">
  <style>
    /* Reset & Fonts setup */
    * { box-sizing: border-box; }
    body {
      background-color: ${bgColor};
      color: #b9cacb;
      margin: 0;
      padding: 16px;
      font-family: ${bodyFontName}, monospace;
      line-height: 1.4;
      font-size: 11px;
    }
    
    /* Layout styling */
    .container {
      max-width: 820px;
      margin: 0 auto;
      width: 100%;
    }
    
    /* Header box */
    .header-box {
      border: 3px solid black;
      background-color: #10101A;
      padding: 16px;
      margin-bottom: 16px;
      display: flex;
      align-items: center;
      gap: 20px;
      ${mainGlow}
    }
    .header-avatar-container {
      width: 76px;
      height: 76px;
      border: 3px solid ${accentColor};
      background-color: black;
      flex-shrink: 0;
      overflow: hidden;
    }
    .header-avatar {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    .header-text {
      flex-grow: 1;
    }
    .header-name {
      font-family: ${headingFontName}, sans-serif;
      font-size: ${th ? "12px" : "26px"};
      color: white;
      text-transform: uppercase;
      margin: 0 0 4px 0;
    }
    .header-badge {
      display: inline-block;
      background-color: black;
      color: ${accentColor};
      border: 1.5px solid ${accentColor};
      padding: 3px 8px;
      font-size: 9px;
      font-weight: bold;
      text-transform: uppercase;
      margin-bottom: 4px;
    }
    .header-meta {
      font-size: 9px;
      color: #849495;
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
    }

    .grid {
      display: grid;
      grid-template-cols: 1fr;
      gap: 16px;
    }
    @media (min-width: 768px) {
      .grid {
        grid-template-cols: 5fr 7fr;
        align-items: start;
      }
    }
    
    /* Box stylings */
    .section-box {
      border: 3px solid black;
      background-color: #131319;
      padding: 14px;
      margin-bottom: 14px;
    }
    
    /* Heading settings */
    h2, h3, h4 {
      font-family: ${headingFontName}, sans-serif;
      color: white;
      text-transform: uppercase;
      margin-top: 0;
    }
    
    .tag-title {
      font-size: 11px;
      font-weight: bold;
      color: ${secondaryColorText};
      border-bottom: 2px solid black;
      padding-bottom: 4px;
      margin-bottom: 10px;
      display: flex;
      align-items: center;
      gap: 6px;
      font-family: ${headingFontName}, sans-serif;
    }
  </style>
</head>
<body>
  <div class="container">
    
    <!-- Top resume style header -->
    <div class="header-box">
      <div class="header-avatar-container">
        <img 
          class="header-avatar" 
          src="${escapeHtml(activePort.avatar_url || "")}" 
          alt="${escapeHtml(activePort.full_name)}"
          onerror="this.src='https://picsum.photos/seed/${encodeURIComponent(activePort.username || "user")}/300/300'"
        />
      </div>
      <div class="header-text">
        <h1 class="header-name">${escapeHtml(activePort.full_name)}</h1>
        <div class="header-badge">${escapeHtml(activePort.title)}</div>
        <div class="header-meta">
          <span>PORTAL: bitfolio.run/${escapeHtml(activePort.username)}</span>
          <span>SYSTEM: COMPILER v3.0</span>
          <span style="color: #33fb0a;">STATUS: ${escapeHtml(activeHead.onlineStatus.toUpperCase())}</span>
        </div>
      </div>
    </div>

    <div class="grid">
      <!-- LEFT WORKFIELD: PROFILE & STATS -->
      <aside>
        
        <div class="section-box">
          <div class="tag-title">${escapeHtml(activeHead.about.toUpperCase())}</div>
          <p style="font-size: 10px; color: #b9cacb; font-style: italic; margin: 0; line-height: 1.4;">
            &ldquo;${escapeHtml(activePort.bio)}&rdquo;
          </p>
        </div>

        <!-- CONTACT DETAILS & SOCIALS IF CONNECTED -->
        ${
          activePort.contact_email ||
          activePort.contact_phone ||
          (activePort.socials && activePort.socials.length > 0)
            ? `
        <div class="section-box">
          <div class="tag-title">${escapeHtml(activeHead.contact.toUpperCase())}</div>
          <div style="font-size: 10px; color: #b9cacb; margin-top: 6px; font-family: monospace;">
            ${activePort.contact_email ? `<div style="margin-bottom:6px;"><span style="color:${accentColor}; font-weight:bold;">${escapeHtml(activeHead.email)}:</span> ${escapeHtml(activePort.contact_email)}</div>` : ""}
            ${activePort.contact_phone ? `<div style="margin-bottom:8px;"><span style="color:${secondaryColorText}; font-weight:bold;">${escapeHtml(activeHead.tel)}:</span> ${escapeHtml(activePort.contact_phone)}</div>` : ""}
          </div>
          <div style="margin-top: 10px; display: flex; flex-wrap: wrap; gap: 4px;">
            ${socialsListHTML || `<div style="font-size:9px; color:#849495;">${escapeHtml(activeHead.noConnectedSoc)}</div>`}
          </div>
        </div>
        `
            : ""
        }

        <!-- SKILLS LIST -->
        <div class="section-box">
          <div class="tag-title">${escapeHtml(activeHead.skills.toUpperCase())}</div>
          <div style="display: flex; flex-wrap: wrap; gap: 5px; margin-top: 6px;">
            ${skillsListHTML || `<div style="font-size:10px; color:#849495;">${escapeHtml(activeHead.noSkillsData)}</div>`}
          </div>
        </div>

        <!-- EDUCATIONS LIST -->
        <div class="section-box">
          <div class="tag-title">${escapeHtml(activeHead.education.toUpperCase())}</div>
          <div style="margin-top: 6px;">
            ${educationsHTML || `<div style="font-size:10px; color:#849495;">${escapeHtml(activeHead.noEduData)}</div>`}
          </div>
        </div>

        <!-- EXPERIENCES LIST -->
        ${
          activePort.experiences && activePort.experiences.length > 0
            ? `
        <div class="section-box">
          <div class="tag-title" style="color: #ffe600; border-color: #ffe600;">${escapeHtml(activeHead.experiences.toUpperCase())}</div>
          <div style="margin-top: 6px;">
            ${experiencesHTML}
          </div>
        </div>
        `
            : ""
        }

      </aside>

      <!-- RIGHT WORKFIELD: PROJECTS -->
      ${
        activePort.projects &&
        activePort.projects.filter((p: any) => !p.is_deleted).length > 0
          ? `
      <main>
        
        <div style="border: 3px solid black; background-color: #10101A; padding: 8px 12px; margin-bottom: 12px;">
          <h3 style="font-size: 11px; margin: 0; color: ${accentColor}; font-family: ${headingFontName};">
            ${escapeHtml(activeHead.projects.toUpperCase())} (${activePort.projects.filter((p: any) => !p.is_deleted).length})
          </h3>
        </div>

        <div class="projects-list">
          ${projectsHTML}
        </div>

      </main>
      `
          : ""
      }
    </div>

    <!-- FOOTER -->
    <footer style="border-top: 3px solid black; background-color: #131319; padding: 12px; display: flex; justify-content: space-between; font-size: 9px; color: #849495; margin-top: 20px; text-transform: uppercase;">
      <div>BITFOLIO COMPILER v3.0 · DESIGNED BY RUBBY IBNU ANANTARA</div>
      <div>© 2026 · [OFFLINE STATE]</div>
    </footer>

  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activePort.username || "bitfolio"}_portfolio_${currentLang}.html`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#05050A] text-[#00dbe9] flex flex-col items-center justify-center font-mono">
        <div className="w-16 h-16 border-[4px] border-[#00dbe9] border-t-transparent animate-spin mb-6"></div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] animate-pulse">
          KOMPILASI GENERATOR BIT_DECRYPTOR...
        </p>
      </div>
    );
  }

  // 404/Error Screen
  if (errorStatus || !portfolio) {
    return (
      <div className="min-h-screen bg-[#05050A] text-[#ffb4ab] flex flex-col items-center justify-center p-6 font-mono text-center">
        <div className="border-[4px] border-[#ffb4ab] bg-[#1a0f0f] max-w-lg p-8 md:p-12 shadow-[0_0_30px_rgba(255,180,171,0.15)] select-all">
          <AlertTriangle className="w-16 h-16 text-[#ffb4ab] mx-auto mb-6 animate-bounce" />
          <h2 className="text-2xl md:text-3xl font-[family-name:var(--font-vt323)] uppercase tracking-wider text-white">
            ERROR_SECTOR_404: DIRECTORY NOT FOUND
          </h2>
          <p className="text-xs uppercase text-[#ffdad6] font-bold tracking-widest mt-2">
            DATABASE PORTFOLIO TIDAK ADA
          </p>
          <div className="bg-black/80 font-mono text-[11px] p-4 text-left border border-[#ffb4ab]/40 my-6 leading-relaxed">
            <span className="text-[#ffb4ab]">&gt; STATUS_CODE:</span>{" "}
            404_PAGE_NOT_FOUND
            <br />
            <span className="text-[#ffb4ab]">&gt; USERNAME_INPUT:</span> &quot;
            {usernameParam?.toUpperCase()}&quot;
            <br />
            <span className="text-[#ffb4ab]">&gt; LOG:</span> Jaringan ke basis
            data terputus atau alamat username yang dimasukkan tidak terdaftar
            dalam server BitFolio.
          </div>
          <Link
            href="/"
            className="inline-block bg-[#ffb4ab] border-[3px] border-black text-black px-6 py-2.5 font-bold uppercase tracking-widest text-xs hover:bg-[#ffdad6] hover:scale-105 active:scale-95 transition-all"
          >
            KEMBALI KE TERMINAL UTAMA
          </Link>
        </div>
      </div>
    );
  }

  // Extract Theme Variable settings
  const isRetro = activePortfolio.selected_theme === "8bit-retro";
  const isClean = activePortfolio.selected_theme === "professional-clean";

  // Extract active non-deleted projects
  const activeProjects = (activePortfolio.projects || []).filter(
    (p: any) => !p.is_deleted,
  );

  // Styles dynamically computed from theme tokens in the blueprint!
  const themeStyles = {
    bg: isClean ? "bg-white" : isRetro ? "bg-[#1A1A2E]" : "bg-[#0D0D0D]",
    headingFont: isClean
      ? "font-sans text-4xl md:text-5xl font-extrabold tracking-tight text-black"
      : isRetro
        ? "font-[family-name:var(--font-press-start-2p)] text-[12px] md:text-[15px]"
        : "font-[family-name:var(--font-vt323)] text-5xl md:text-6xl tracking-wide",
    bodyFont: isClean ? "font-sans" : "font-mono",
    accentColorText: isClean
      ? "text-black"
      : isRetro
        ? "text-[#E94560]"
        : "text-[#00FFFF]",
    secondaryAccentText: isClean
      ? "text-gray-500"
      : isRetro
        ? "text-[#F5A623]"
        : "text-[#FF00FF]",
    accentBorder: isClean
      ? "border-black"
      : isRetro
        ? "border-[#E94560]"
        : "border-[#00FFFF]",
    secondaryBorder: isClean
      ? "border-gray-500"
      : isRetro
        ? "border-[#F5A623]"
        : "border-[#FF00FF]",
    glowShadow: isClean
      ? "shadow-none"
      : isRetro
        ? "shadow-[0_0_15px_rgba(233,69,96,0.25)]"
        : "shadow-[0_0_20px_rgba(0,255,255,0.25)]",
    cardBorder: isClean
      ? "border-gray-200"
      : isRetro
        ? "border-[#3b494b]"
        : "border-[#1b1b22]",
  };

  return (
    <div
      className={`min-h-screen ${themeStyles.bg} py-6 md:py-12 px-4 md:px-8 selection:bg-[#ff24e4] selection:text-black ${themeStyles.bodyFont} relative overflow-hidden flex flex-col justify-between`}
    >
      {/* Dynamic PDF & Print optimization stylesheet */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @media print {
          /* Force browser custom color rendering */
          * {
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          
          /* IMPORTANT: Set background on html to ensure @page margins are colored and not white! */
          html, body {
            background-color: ${isClean ? "#ffffff" : isRetro ? "#1A1A2E" : "#0D0D0D"} !important;
            height: auto !important;
            min-height: 100% !important;
          }
          
          .min-h-screen {
            background-color: ${isClean ? "#ffffff" : isRetro ? "#1A1A2E" : "#0D0D0D"} !important;
            background-image: none !important;
            color: ${isClean ? "#000000" : "#b9cacb"} !important;
            box-sizing: border-box !important;
            padding: 0 !important;
            margin: 0 !important;
          }
          
          @page {
            size: A4 portrait;
            /* Use padding-like margins to prevent text from sticking to the top/bottom edges of new pages. */
            /* Because html has a background-color, this margin will be painted dark, NOT white. */
            margin: ${isClean ? "8mm 8mm" : "15mm 12mm"}; 
          }

          /* General spacing improvements for printed cards so they don't look crammed */
          article, section, .grid > div {
             page-break-inside: avoid !important;
             break-inside: avoid !important;
             margin-bottom: ${isClean ? "8px" : "24px"} !important;
          }

          h1, h2, h3, h4 {
             page-break-after: avoid !important;
             break-after: avoid !important;
          }

          /* Prevent cards from breaking awkwardly in middle of page */
          .border-\\[3px\\], .border-\\[2px\\], .hidden.print\\:block > div {
            page-break-inside: avoid !important;
            break-inside: avoid !important;
          }

          /* Force page margins and hide header navigation */
          .print-hidden, .print\\:hidden {
            display: none !important;
          }
        }
      `,
        }}
      />

      {/* Cyberpunk ambient rains / grid styles */}
      {!isRetro && (
        <div className="absolute inset-0 pointer-events-none opacity-[0.04] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.3)_50%)] bg-[size:100%_6px]" />
      )}

      {/* Back button, Language options, and Download links */}
      <div className="max-w-7xl mx-auto w-full mb-8 z-10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 print:hidden">
        <div className="flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center space-x-2 bg-black/60 border-[2px] border-black hover:border-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#849495] hover:text-white transition-all shadow-[0_2px_0_0_#000]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>PORTAL BITFOLIO</span>
          </Link>

          {/* Language Selector Deck */}
          <div className="flex items-center gap-2">
            <div className="flex bg-black border-[2px] border-black text-[10px] font-bold uppercase overflow-hidden shadow-[2px_2px_0_0_#000]">
              <button
                onClick={() => handleLangChange("id")}
                disabled={transLoading}
                className={`px-3 py-1.5 transition-all outline-none cursor-pointer ${currentLang === "id" ? "bg-[#33fb0a] text-black font-extrabold" : "text-[#849495] hover:bg-zinc-900"}`}
              >
                ID
              </button>
              <button
                onClick={() => handleLangChange("en")}
                disabled={transLoading}
                className={`px-3 py-1.5 transition-all outline-none cursor-pointer border-l-[2px] border-black ${currentLang === "en" ? "bg-[#ff24e4] text-black font-extrabold" : "text-[#849495] hover:bg-zinc-900"}`}
              >
                EN
              </button>
              <button
                onClick={() => handleLangChange("ja")}
                disabled={transLoading}
                className={`px-3 py-1.5 transition-all outline-none cursor-pointer border-l-[2px] border-black ${currentLang === "ja" ? "bg-[#00dbe9] text-black font-extrabold" : "text-[#849495] hover:bg-zinc-900"}`}
              >
                JA
              </button>
            </div>
            {transLoading && (
              <span className="text-[9px] text-[#00dbe9] font-mono animate-pulse uppercase select-none">
                Translating...
              </span>
            )}
            {transError && (
              <span
                className="text-[9px] text-red-500 font-mono uppercase select-none"
                title={transError}
              >
                [! Error]
              </span>
            )}
          </div>
        </div>

        {/* DOWNLOAD / EXPORT UTILITIES Box */}
        <div className="flex flex-wrap gap-2.5 relative">
          <button
            onClick={downloadOfflineHTML}
            className={`cursor-pointer inline-flex items-center space-x-2 bg-black hover:bg-[#ff24e4] hover:text-black hover:border-black border-[2px] ${themeStyles.accentBorder} px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-white transition-all shadow-[2px_2px_0_0_#000]`}
          >
            <Zap className="w-4 h-4 text-[#ff24e4] animate-pulse" />
            <span>{activeHeadings.offlineHtml}</span>
          </button>
          <button
            onClick={handlePrintClick}
            className={`cursor-pointer inline-flex items-center space-x-2 bg-black hover:bg-[#00dbe9] hover:text-black hover:border-black border-[2px] ${themeStyles.secondaryBorder} px-4 py-2 text-xs font-extrabold uppercase tracking-widest text-white transition-all shadow-[2px_2px_0_0_#000]`}
          >
            <Terminal className="w-4 h-4 text-[#00dbe9]" />
            <span>{activeHeadings.savePdf}</span>
          </button>

          {printWarnVisible && (
            <div className="absolute top-full mt-2 right-0 bg-black border-[2px] border-[#ffb4ab] text-[#ffb4ab] text-[10px] p-3 shadow-[0_4px_10px_rgba(255,180,171,0.2)] z-50">
              <p className="font-bold mb-1">FITUR DIBLOKIR BROWSER PREVIEW</p>
              <p>
                Buka aplikasi ini di tab baru (icon↗️) untuk menggunakan fitur
                Cetak/PDF.
              </p>
            </div>
          )}
        </div>
      </div>

      {isClean ? (
        <main className="max-w-[210mm] min-h-[297mm] mx-auto w-full bg-white text-black shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative print:shadow-none print:max-w-none print:w-full z-10 flex-grow mt-4 print:mt-0 font-sans border border-gray-200 flex flex-col mb-16 print:mb-0">
          {/* Top Header */}
          <div className="bg-black text-white p-8 md:p-12 flex flex-col md:flex-row items-center md:items-start gap-8 border-b-8 border-gray-300 print:p-6 print:gap-6 print:border-b-4">
            <div className="w-40 h-40 print:w-28 print:h-28 rounded-full border-4 print:border-2 border-gray-400 overflow-hidden shrink-0 bg-white shadow-lg print:shadow-none">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={
                  activePortfolio.avatar_url ||
                  `https://picsum.photos/seed/${activePortfolio.username}/300/300`
                }
                alt={activePortfolio.full_name}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex-grow text-center md:text-left mt-4 md:mt-2 print:mt-1">
              <h1 className="text-4xl md:text-5xl print:text-3xl font-extrabold uppercase tracking-[0.15em] leading-tight flex flex-col gap-2 print:gap-1">
                {activePortfolio.full_name
                  .split(" ")
                  .map((namePart: string, idx: number) => (
                    <span
                      key={idx}
                      className={idx === 1 ? "text-gray-300" : ""}
                    >
                      {namePart}
                    </span>
                  ))}
              </h1>
            </div>
          </div>

          {/* Job Title Ribbon */}
          <div className="bg-gray-300 py-3 px-8 md:px-12 text-black w-full border-b-[6px] border-black print:border-b-2 print:py-1.5 print:px-6">
            <h2 className="text-sm md:text-base print:text-[11px] font-black uppercase tracking-[0.3em]">
              {activePortfolio.title}
            </h2>
          </div>

          {/* Main 2-Column Content Area */}
          <div className="flex flex-col md:flex-row p-8 md:p-12 gap-12 print:p-6 print:gap-6 grow relative">
            {/* Left Column */}
            <div className="w-full md:w-5/12 space-y-10 print:space-y-6 relative">
              <div className="hidden md:block absolute right-[-24px] print:right-[-12px] top-0 bottom-0 w-px bg-black print:bg-black print:border-l print:border-black"></div>

              {/* Bio */}
              <div className="space-y-4 print:space-y-2">
                <h3 className="flex items-center text-lg font-black uppercase tracking-widest gap-3 print:text-base print:gap-2">
                  <span className="text-xl print:text-lg">&gt;</span>
                  <span>{activeHeadings.about}</span>
                </h3>
                <div className="w-full h-0.5 bg-black mt-1 mb-4 print:mb-2"></div>
                <p className="text-sm text-gray-700 leading-relaxed font-medium print:text-xs">
                  {activePortfolio.bio}
                </p>
              </div>

              {/* Skills */}
              <div className="space-y-4 print:space-y-2">
                <h3 className="flex items-center text-lg font-black uppercase tracking-widest gap-3 print:text-base print:gap-2">
                  <span className="text-xl print:text-lg">&gt;</span>
                  <span>{activeHeadings.skills}</span>
                </h3>
                <div className="w-full h-0.5 bg-black mt-1 mb-4 print:mb-2"></div>
                <ul className="space-y-4 print:space-y-2">
                  {activePortfolio.skills?.map(
                    (skill: string, index: number) => (
                      <li key={index} className="flex items-center gap-3 print:gap-2">
                        <span
                          className="text-sm font-bold w-1/3 truncate print:text-xs"
                          title={skill}
                        >
                          {skill}
                        </span>
                        <div className="flex-grow h-2 bg-gray-200 print:h-1.5">
                          <div
                            className="h-full bg-black"
                            style={{ width: "80%" }}
                          ></div>
                        </div>
                      </li>
                    ),
                  )}
                </ul>
              </div>

              {/* Contact */}
              <div className="space-y-4 print:space-y-2">
                <h3 className="flex items-center text-lg font-black uppercase tracking-widest gap-3 print:text-base print:gap-2">
                  <span className="text-xl print:text-lg">&gt;</span>
                  <span>Detail Kontak</span>
                </h3>
                <div className="w-full h-0.5 bg-black mt-1 mb-4 print:mb-2"></div>
                <div className="space-y-4 print:space-y-2 text-sm font-semibold text-gray-800">
                  {activePortfolio.contact_phone && (
                    <div className="flex items-start gap-4 print:items-center print:gap-2">
                      <Phone className="w-5 h-5 print:w-4 print:h-4 shrink-0" />
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[10px] uppercase font-black text-black">
                          Telepon
                        </span>
                        <span>{activePortfolio.contact_phone}</span>
                      </div>
                    </div>
                  )}
                  {activePortfolio.contact_email && (
                    <div className="flex items-start gap-4 print:items-center print:gap-2">
                      <Mail className="w-5 h-5 print:w-4 print:h-4 shrink-0" />
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[10px] uppercase font-black text-black">
                          Surel
                        </span>
                        <span className="break-all text-xs print:text-[10px]">
                          {activePortfolio.contact_email}
                        </span>
                      </div>
                    </div>
                  )}
                  {activePortfolio.socials?.map((soc: any, idx: number) => (
                    <div
                      key={idx}
                      className="flex items-start gap-4 print:items-center print:gap-2"
                    >
                      <div className="w-5 h-5 print:w-4 print:h-4 shrink-0 text-black flex items-center justify-center [&>svg]:w-5 [&>svg]:h-5 print:[&>svg]:w-4 print:[&>svg]:h-4">
                        {getSocialIcon(soc.platform)}
                      </div>
                      <div className="flex flex-col gap-0.5">
                        <span className="text-[10px] uppercase font-black text-black">
                          {soc.platform}
                        </span>
                        <a
                          href={soc.url}
                          target="_blank"
                          className="break-all text-blue-600 hover:underline text-xs print:text-[10px]"
                        >
                          {soc.url.replace(/^https?:\/\/(www\.)?/, "")}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="w-full md:w-7/12 space-y-12 print:space-y-6">
              {/* Education */}
              {activePortfolio.educations &&
                activePortfolio.educations.length > 0 && (
                  <div className="space-y-4 print:space-y-2">
                    <h3 className="flex items-center text-lg font-black uppercase tracking-widest gap-3 print:text-base print:gap-2">
                      <span className="text-xl print:text-lg">&gt;</span>
                      <span>{activeHeadings.education}</span>
                    </h3>
                    <div className="w-full h-0.5 bg-black mt-1 mb-6 print:mb-2"></div>
                    <div className="space-y-6 print:space-y-3">
                      {activePortfolio.educations.map(
                        (edu: any, index: number) => (
                          <div key={index} className="flex flex-col">
                            <span className="text-[11px] print:text-[10px] font-bold text-black tracking-wider mb-1 print:mb-0">
                              {edu.period}
                            </span>
                            <h4 className="text-sm print:text-xs font-black uppercase tracking-wider">
                              {edu.major}
                            </h4>
                            <p className="text-sm print:text-xs text-gray-700 font-semibold">
                              {edu.institution}
                            </p>
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                )}

              {/* Experiences */}
              {activePortfolio.experiences &&
                activePortfolio.experiences.length > 0 && (
                  <div className="space-y-4 print:space-y-2">
                    <h3 className="flex items-center text-lg font-black uppercase tracking-widest gap-3 print:text-base print:gap-2">
                      <span className="text-xl print:text-lg">&gt;</span>
                      <span>{activeHeadings.experiences}</span>
                    </h3>
                    <div className="w-full h-0.5 bg-black mt-1 mb-6 print:mb-2"></div>
                    <div className="space-y-8 print:space-y-4">
                      {activePortfolio.experiences.map(
                        (exp: any, index: number) => (
                          <div key={index} className="flex flex-col">
                            <h4 className="text-sm print:text-xs font-black uppercase text-black mb-1 print:mb-0">
                              {exp.role}
                            </h4>
                            <span className="text-[11px] print:text-[10px] font-bold text-gray-800 tracking-wider mb-0.5 uppercase">
                              {exp.company}
                            </span>
                            <span className="text-[10px] print:text-[9px] font-black text-gray-500 tracking-wider mb-2 print:mb-1">
                              {exp.period}
                            </span>
                            {exp.description && (
                              <p className="text-xs print:text-[10px] text-gray-700 leading-relaxed text-justify font-medium mt-1">
                                {exp.description}
                              </p>
                            )}
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                )}

              {/* Projects */}
              {activeProjects && activeProjects.length > 0 && (
                <div className="space-y-4 print:space-y-2">
                  <h3 className="flex items-center text-lg font-black uppercase tracking-widest gap-3 print:text-base print:gap-2">
                    <span className="text-xl print:text-lg">&gt;</span>
                    <span>{activeHeadings.projects}</span>
                  </h3>
                  <div className="w-full h-0.5 bg-black mt-1 mb-6 print:mb-2"></div>
                  <div className="space-y-8 print:space-y-3">
                    {activeProjects.map((proj: any, index: number) => (
                      <div key={index} className="flex flex-col gap-3 print:gap-1.5">
                        <h4 className="text-sm print:text-xs font-black uppercase text-black flex justify-between items-center">
                          <span>{proj.project_name}</span>
                          {proj.project_url && (
                            <a
                              href={proj.project_url}
                              target="_blank"
                              className="text-xs print:text-[10px] font-bold text-blue-600 hover:underline normal-case"
                            >
                              Link ↗
                            </a>
                          )}
                        </h4>

                        <div className="flex flex-col gap-3 print:gap-1.5 print:break-inside-avoid">
                          {proj.image_url && (
                            <div className="h-32 print:h-16 bg-gray-100 w-full rounded overflow-hidden">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={proj.image_url}
                                alt={proj.project_name}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                          {proj.description && (
                            <p className="text-xs print:text-[10px] text-gray-700 leading-relaxed font-medium">
                              {proj.description}
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="h-6 bg-black w-full mt-auto mb-0"></div>
        </main>
      ) : (
        <>
          {/* TWO COLUMN GRID WORKFIELD */}
          <main className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start z-10 flex-grow print:hidden">
            {/* LEFT COLUMN: IDENTITAS (4 columns) */}
            <section className="lg:col-span-5 space-y-8">
              <div
                className={`border-[4px] border-black bg-[#131319] p-4 sm:p-8 relative ${themeStyles.glowShadow} transition-all duration-300`}
              >
                {/* Top thematic chip tag */}
                <div className="absolute top-4 right-4 text-[9px] font-mono uppercase bg-black/50 border border-black/80 px-2 py-0.5 tracking-widest text-[#849495] font-bold">
                  ID // {activePortfolio.username?.toUpperCase()}
                </div>

                {/* Avatar container with special themed border accent */}
                <div
                  className={`relative w-32 h-32 rounded-none border-[4px] border-black ${themeStyles.accentBorder} mx-auto mb-6 bg-black overflow-hidden`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      activePortfolio.avatar_url ||
                      `https://picsum.photos/seed/${activePortfolio.username}/300/300`
                    }
                    alt={activePortfolio.full_name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* User Details */}
                <div className="text-center space-y-4">
                  <h2
                    className={`font-bold uppercase leading-tight ${themeStyles.headingFont}`}
                  >
                    {activePortfolio.full_name}
                  </h2>

                  <div className="inline-block bg-black border border-black px-4 py-1.5 shadow-[1px_1px_0_0_rgba(255,255,255,0.1)]">
                    <p
                      className={`text-xs uppercase font-extrabold tracking-widest ${themeStyles.accentColorText}`}
                    >
                      {activePortfolio.title}
                    </p>
                  </div>

                  <div className="border-t-[3px] border-black pt-4">
                    <p className="text-sm text-[#b9cacb] leading-relaxed max-w-md mx-auto italic">
                      &ldquo;{activePortfolio.bio}&rdquo;
                    </p>
                  </div>

                  {/* CONTACT DETAILS & SOCIAL CHIPS */}
                  {(activePortfolio.contact_email ||
                    activePortfolio.contact_phone ||
                    (activePortfolio.socials &&
                      activePortfolio.socials.length > 0)) && (
                    <div className="border-t-[3px] border-black pt-4 space-y-4">
                      {/* Email & Phone numbers */}
                      {(activePortfolio.contact_email ||
                        activePortfolio.contact_phone) && (
                        <div className="flex flex-col items-center justify-center space-y-2 text-xs font-mono text-[#b9cacb]">
                          {activePortfolio.contact_email && (
                            <div className="flex items-center space-x-2">
                              <Mail
                                className={`w-4 h-4 ${themeStyles.accentColorText}`}
                              />
                              <span className="select-all">
                                {activePortfolio.contact_email}
                              </span>
                            </div>
                          )}
                          {activePortfolio.contact_phone && (
                            <div className="flex items-center space-x-2">
                              <Phone
                                className={`w-4 h-4 ${themeStyles.secondaryAccentText}`}
                              />
                              <span className="select-all">
                                {activePortfolio.contact_phone}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Social media connections */}
                      {activePortfolio.socials &&
                        activePortfolio.socials.length > 0 && (
                          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                            {activePortfolio.socials.map(
                              (soc: any, sIdx: number) => (
                                <a
                                  key={sIdx}
                                  href={soc.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className={`p-2 border-[2px] hover:-translate-y-0.5 active:translate-y-0 transition-all rounded-none flex items-center justify-center shadow-[1.5px_1.5px_0_0_#000] hover:shadow-[3px_3px_0_0_#000] ${
                                    isRetro
                                      ? "border-[#E94560] text-[#E94560] bg-black/40 hover:bg-[#E94560] hover:text-white"
                                      : "border-[#00FFFF] text-[#00FFFF] bg-black/40 hover:bg-[#00FFFF] hover:text-black"
                                  }`}
                                  title={
                                    soc.platform === "other"
                                      ? soc.label
                                      : soc.platform
                                  }
                                >
                                  {getSocialIcon(soc.platform)}
                                </a>
                              ),
                            )}
                          </div>
                        )}
                    </div>
                  )}
                </div>

                {/* Custom Interactive Terminal Signal Indicator */}
                <div className="bg-black border-[2px] border-black mt-8 p-3 flex items-center justify-between text-[10px] uppercase font-bold text-[#849495] tracking-widest">
                  <span className="flex items-center space-x-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#33fb0a] animate-ping" />
                    <span className="text-[#33fb0a]">
                      {activeHeadings.onlineStatus}
                    </span>
                  </span>
                  <span>SECURE_SHA_256</span>
                </div>
              </div>

              {/* SKILLS BOX CONTROLLER */}
              <div className="border-[4px] border-black bg-[#131319] p-4 sm:p-8 space-y-4">
                <h3
                  className={`text-sm font-extrabold uppercase tracking-widest border-b-[2px] border-black pb-2 flex items-center gap-1.5 ${themeStyles.secondaryAccentText}`}
                >
                  <Cpu className="w-4 h-4" />
                  <span>{activeHeadings.skills.toUpperCase()}</span>
                </h3>
                <div className="flex flex-wrap gap-2 pt-2">
                  {activePortfolio.skills?.map(
                    (skill: string, index: number) => (
                      <span
                        key={index}
                        className={`text-[10px] font-mono px-3 py-1 font-bold border border-black bg-black transition-all hover:translate-y-[-2px] hover:shadow-[0_2px_0_0_#000] uppercase ${themeStyles.accentColorText}`}
                      >
                        {skill}
                      </span>
                    ),
                  )}
                </div>
              </div>

              {/* ACADEMICS / RIWAYAT PENDIDIKAN BOX */}
              <div className="border-[4px] border-black bg-[#131319] p-4 sm:p-8 space-y-6">
                <h3
                  className={`text-sm font-extrabold uppercase tracking-widest border-b-[2px] border-black pb-2 flex items-center gap-1.5 ${themeStyles.secondaryAccentText}`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{activeHeadings.education.toUpperCase()}</span>
                </h3>

                <div className="space-y-4">
                  {activePortfolio.educations?.map(
                    (edu: any, index: number) => (
                      <div
                        key={index}
                        className="border-l-[4px] border-black bg-black/40 p-4 transition-all hover:bg-black/60 relative group pl-6"
                      >
                        {/* Bullet accent */}
                        <div
                          className={`absolute left-[-6px] top-5 w-2.5 h-2.5 border border-black ${themeStyles.accentBorder} bg-black group-hover:bg-[#ff24e4]`}
                        />

                        <div className="flex justify-between items-start flex-wrap gap-1">
                          <h4 className="font-extrabold text-xs uppercase text-[#e4e1ea]">
                            {edu.institution}
                          </h4>
                          <span className="text-[10px] font-mono font-bold text-[#849495]">
                            {edu.period}
                          </span>
                        </div>
                        <p
                          className={`text-[11px] font-bold uppercase mt-1 ${themeStyles.accentColorText}`}
                        >
                          {edu.major}
                        </p>
                      </div>
                    ),
                  )}
                </div>
              </div>
            </section>

            {/* RIGHT COLUMN: DAFTAR PROYEK & PENGALAMAN (7 columns) */}
            <section className="lg:col-span-7 space-y-10">
              {/* PENGALAMAN KERJA / ORGANISASI */}
              {activePortfolio.experiences &&
                activePortfolio.experiences.length > 0 && (
                  <div className="space-y-6">
                    <div className="border-[4px] border-black bg-[#10101A] p-4 sm:p-6 flex justify-between items-center relative shadow-[3px_3px_0_0_#000]">
                      <h3 className="text-base md:text-lg font-extrabold uppercase tracking-widest flex items-center gap-2 text-[#ffe600]">
                        <Briefcase className="w-5 h-5" />
                        <span>
                          {activeHeadings.experiences.toUpperCase()} (
                          {activePortfolio.experiences.length})
                        </span>
                        <BlinkingUnderscore />
                      </h3>
                      <div className="flex space-x-1.5">
                        <div className="w-3 h-3 bg-red-500 border border-black"></div>
                        <div className="w-3 h-3 bg-yellow-500 border border-black"></div>
                        <div className="w-3 h-3 bg-green-500 border border-black"></div>
                      </div>
                    </div>

                    <div className="space-y-4">
                      {activePortfolio.experiences.map(
                        (exp: any, index: number) => (
                          <div
                            key={index}
                            className="border-[4px] border-black bg-[#131319] p-6 relative group transition-all duration-200 hover:-translate-y-1 shadow-[4px_4px_0_0_#000] hover:shadow-[6px_6px_0_0_#ffe600]"
                          >
                            <div className="flex justify-between items-start flex-wrap gap-2 border-b-[2px] border-neutral-800 pb-2 mb-2">
                              <div>
                                <h4 className="font-extrabold text-xs sm:text-sm uppercase text-white tracking-wide">
                                  {exp.role}
                                </h4>
                                <p className="text-xs text-[#ffe600] font-mono uppercase tracking-wider">
                                  {exp.company}
                                </p>
                              </div>
                              <span className="text-[10px] bg-white/10 text-white font-mono px-2.5 py-1 font-bold border border-black">
                                {exp.period}
                              </span>
                            </div>

                            {exp.description && (
                              <p className="text-xs text-[#b9cacb] font-mono leading-relaxed whitespace-pre-line mt-2 text-justify">
                                {exp.description}
                              </p>
                            )}
                          </div>
                        ),
                      )}
                    </div>
                  </div>
                )}

              {/* DAFTAR PROYEK */}
              {activeProjects.length > 0 && (
                <div className="space-y-6">
                  <div className="border-[4px] border-black bg-[#10101A] p-4 sm:p-6 flex justify-between items-center relative shadow-[3px_3px_0_0_#000]">
                    <h3
                      className={`text-base md:text-lg font-extrabold uppercase tracking-widest flex items-center gap-2 ${themeStyles.accentColorText}`}
                    >
                      <FolderGit2 className="w-5 h-5" />
                      <span>
                        {activeHeadings.projects.toUpperCase()} (
                        {activeProjects.length})
                      </span>
                      <BlinkingUnderscore />
                    </h3>
                    <div className="flex space-x-1.5">
                      <div className="w-3 h-3 bg-red-500 border border-black"></div>
                      <div className="w-3 h-3 bg-yellow-500 border border-black"></div>
                      <div className="w-3 h-3 bg-green-500 border border-black"></div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {activeProjects.map((proj: any) => (
                      <article
                        key={proj._id}
                        className={`border-[4px] border-black bg-[#131319] flex flex-col justify-between h-full group hover:translate-y-[-4px] shadow-[0_4px_0_0_#000] hover:shadow-[0_8px_0_0_#000] active:translate-y-[2px] active:shadow-[0_2px_0_0_#000] transition-all duration-200 relative overflow-hidden`}
                      >
                        {/* Proyek header details */}
                        <div>
                          <div className="relative aspect-[4/3] border-b-[4px] border-black bg-black overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={proj.image_url}
                              alt={proj.project_name}
                              className="w-full h-full object-contain bg-[#0c0c10] opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300"
                              referrerPolicy="no-referrer"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 pointer-events-none" />
                          </div>

                          <div className="p-4 sm:p-6 space-y-3">
                            <h4
                              className={`text-base font-extrabold uppercase tracking-wide drop-shadow-[1px_1px_0_#000] group-hover:underline decoration-2 ${themeStyles.accentColorText}`}
                            >
                              {proj.project_name}
                            </h4>
                            <p className="text-xs text-[#b9cacb] leading-relaxed break-words whitespace-pre-wrap">
                              {proj.description}
                            </p>
                          </div>
                        </div>

                        {/* Footer Link button */}
                        <div className="p-4 sm:p-6 pt-0 sm:pt-0 mt-auto">
                          <a
                            href={proj.project_url || "#"}
                            target="_blank"
                            rel="noreferrer"
                            className="border-[2px] border-black bg-[#1b1b22] hover:bg-[#ff24e4] hover:text-black hover:border-black font-semibold text-[10px] md:text-xs py-2 px-4 uppercase tracking-widest transition-colors flex items-center justify-center space-x-2 shadow-[2px_2px_0_0_#000] group-hover:bg-[#00dbe9] group-hover:text-black"
                          >
                            <span>LIHAT PROYEK B_URL</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              {activeProjects.length === 0 &&
                (!portfolio.experiences ||
                  portfolio.experiences.length === 0) && (
                  <div className="border-[4px] border-black bg-[#131319] p-12 text-center text-[#849495] uppercase font-bold tracking-widest text-[#849495] text-xs">
                    📂 Belum ada data proyek berkas atau riwayat pengalaman
                    kerja / organisasi aktif yang dapat ditampilkan.
                  </div>
                )}
            </section>
          </main>

          {/* FOOTER */}
          <footer className="max-w-7xl mx-auto w-full border-t-[4px] border-black bg-[#131319] px-6 py-6 flex flex-col sm:flex-row justify-between items-center mt-16 text-[10px] text-[#849495] uppercase font-bold tracking-wider gap-4 print:hidden">
            <div>
              BITFOLIO_SYS COMPILER v3.0 · DESIGNED BY RUBBY IBNU ANANTARA
            </div>
            <div className="flex space-x-2">
              <span className="text-[#33fb0a]">● CONNECTED</span>
              <span>·</span>
              <span>© 2026</span>
            </div>
          </footer>

          {/* 100% PRINT-OPTIMIZED COMPACT SINGLE-PAGE RESUME LAYOUT */}
          <div className="hidden print:block w-full text-[#b9cacb] text-[11px] leading-relaxed relative">
            {/* Print Resume Header Card */}
            <div className="border-[3px] border-black bg-[#10101A] p-5 mb-5 flex items-center gap-6 relative shadow-[3px_3px_0_0_#000] overflow-hidden">
              <div
                className={`relative w-20 h-20 border-[3px] border-black ${themeStyles.accentBorder} bg-black flex-shrink-0`}
              >
                {activePortfolio.avatar_url && (
                  <img
                    src={activePortfolio.avatar_url}
                    alt={activePortfolio.full_name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                )}
              </div>
              <div className="flex-grow">
                <h1
                  className={`font-bold uppercase leading-tight ${themeStyles.headingFont} text-white mb-2`}
                >
                  {activePortfolio.full_name}
                </h1>
                <div
                  className={`inline-block bg-black border ${themeStyles.accentBorder} px-3 py-1 mb-1.5`}
                >
                  <p
                    className={`text-[10px] uppercase font-extrabold tracking-widest ${themeStyles.accentColorText}`}
                  >
                    {activePortfolio.title}
                  </p>
                </div>
                <div className="text-[8.5px] text-[#849495] flex flex-wrap gap-x-3 gap-y-1 font-mono uppercase mt-1 items-center">
                  {activePortfolio.contact_email && (
                    <span>EMAIL: {activePortfolio.contact_email}</span>
                  )}
                  {activePortfolio.contact_phone && (
                    <>
                      {activePortfolio.contact_email && <span>·</span>}
                      <span>TELP: {activePortfolio.contact_phone}</span>
                    </>
                  )}
                </div>
                {activePortfolio.socials &&
                  activePortfolio.socials.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2 text-[8.5px] font-mono">
                      {activePortfolio.socials.map((soc: any, sIdx: number) => (
                        <span
                          key={sIdx}
                          className="bg-black border border-zinc-800 px-2 py-1 rounded-none flex items-center gap-1.5 text-[#e4e1ea]"
                        >
                          <span
                            className="shrink-0 text-[#33fb0a] flex items-center [&>svg]:w-[11px] [&>svg]:h-[11px]"
                            title={soc.platform}
                          >
                            {getSocialIcon(soc.platform)}
                          </span>
                          <span className="text-[#849495]">:</span>
                          <span className="truncate">
                            {soc.url.replace(/^https?:\/\/(www\.)?/, "")}
                          </span>
                        </span>
                      ))}
                    </div>
                  )}
              </div>
            </div>

            {/* Print Profile, Skills, & Education grid */}
            <div className="grid grid-cols-2 gap-5 mb-5 items-stretch">
              {/* Left Block: About & Skills */}
              <div className="space-y-4 flex flex-col justify-between">
                {/* About Box - full flex growth */}
                <div className="border-[3px] border-black bg-[#131319] p-4 flex-grow space-y-2">
                  <h3
                    className={`text-[10px] font-extrabold uppercase tracking-widest border-b-[2px] border-black pb-1 flex items-center gap-1.5 ${themeStyles.secondaryAccentText}`}
                  >
                    <span>{activeHeadings.about.toUpperCase()}</span>
                  </h3>
                  <p className="text-[9.5px] text-[#b9cacb] leading-relaxed italic">
                    &ldquo;{activePortfolio.bio}&rdquo;
                  </p>
                </div>

                {/* Skills Box */}
                <div className="border-[3px] border-black bg-[#131319] p-4 space-y-2">
                  <h3
                    className={`text-[10px] font-extrabold uppercase tracking-widest border-b-[2px] border-black pb-1 flex items-center gap-1.5 ${themeStyles.secondaryAccentText}`}
                  >
                    <span>{activeHeadings.skills.toUpperCase()}</span>
                  </h3>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activePortfolio.skills?.map(
                      (skill: string, index: number) => (
                        <span
                          key={index}
                          className={`text-[8.5px] font-mono px-2 py-0.5 font-bold border border-black bg-black uppercase ${themeStyles.accentColorText}`}
                        >
                          {skill}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              </div>

              {/* Right Block: Academic History & Work Experiences */}
              <div className="border-[3px] border-black bg-[#131319] p-4 space-y-4 flex flex-col h-full justify-start">
                {/* Academic history section */}
                {activePortfolio.educations &&
                  activePortfolio.educations.length > 0 && (
                    <div className="space-y-2">
                      <h3
                        className={`text-[10px] font-extrabold uppercase tracking-widest border-b-[2px] border-black pb-1 flex items-center gap-1.5 ${themeStyles.secondaryAccentText}`}
                      >
                        <span>{activeHeadings.education.toUpperCase()}</span>
                      </h3>
                      <div className="space-y-2 pt-1 font-mono">
                        {activePortfolio.educations.map(
                          (edu: any, index: number) => (
                            <div
                              key={index}
                              className="border-l-[3px] border-black bg-black/40 p-2 pl-3 text-[9px]"
                            >
                              <div className="flex justify-between items-start gap-1 font-bold">
                                <h4 className="text-white uppercase leading-tight text-[9px]">
                                  {edu.institution}
                                </h4>
                                <span className="text-[#849495] flex-shrink-0 text-[8px]">
                                  {edu.period}
                                </span>
                              </div>
                              <p
                                className={`font-bold uppercase text-[8.5px] mt-0.5 ${themeStyles.accentColorText}`}
                              >
                                {edu.major}
                              </p>
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  )}

                {/* Experiences section */}
                {activePortfolio.experiences &&
                  activePortfolio.experiences.length > 0 && (
                    <div className="space-y-2 border-t-[2px] border-black pt-2">
                      <h3 className="text-[10px] font-extrabold uppercase tracking-widest border-b-[2px] border-black pb-1 flex items-center gap-1.5 text-[#ffe600]">
                        <span>{activeHeadings.experiences.toUpperCase()}</span>
                      </h3>
                      <div className="space-y-2 pt-1 font-mono">
                        {activePortfolio.experiences.map(
                          (exp: any, index: number) => (
                            <div
                              key={index}
                              className="border-l-[3px] border-black bg-black/40 p-2 pl-3 text-[9px]"
                            >
                              <div className="flex justify-between items-start gap-1 font-bold">
                                <h4 className="text-white uppercase leading-tight text-[9px]">
                                  {exp.role}
                                </h4>
                                <span className="text-[#849495] flex-shrink-0 text-[8px] font-sans">
                                  {exp.period}
                                </span>
                              </div>
                              <p className="font-bold uppercase text-[8.5px] mt-0.5 text-[#ffe600]">
                                {exp.company}
                              </p>
                              {exp.description && (
                                <p className="text-[8px] text-[#b9cacb] leading-normal mt-1 whitespace-pre-wrap break-words">
                                  {exp.description}
                                </p>
                              )}
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  )}

                {(!activePortfolio.educations ||
                  activePortfolio.educations.length === 0) &&
                  (!activePortfolio.experiences ||
                    activePortfolio.experiences.length === 0) && (
                    <div className="text-center py-8 text-[9px] text-[#849495] uppercase">
                      Belum ada data riwayat akademis / pengalaman kerja.
                    </div>
                  )}
              </div>
            </div>

            {/* Full-width Projects Showcase with balanced horizontal 2-Column Grid - OPTIONAL */}
            {activeProjects.length > 0 && (
              <div className="border-[3px] border-black bg-[#131319] p-4 space-y-3">
                <h3
                  className={`text-[10px] font-extrabold uppercase tracking-widest border-b-[2px] border-black pb-1 flex items-center gap-1.5 ${themeStyles.accentColorText}`}
                >
                  <span>
                    {activeHeadings.projects.toUpperCase()} (
                    {activeProjects.length})
                  </span>
                </h3>

                <div className="grid grid-cols-2 gap-4 pt-1 items-stretch">
                  {activeProjects.map((proj: any) => (
                    <div
                      key={proj._id}
                      className="border-[2px] border-black bg-[#1a1a23]/60 p-3 flex gap-4 items-start shadow-[1px_1px_0_0_#000] overflow-hidden"
                    >
                      {/* Small crisp thumbnail constraint */}
                      <div className="relative w-16 h-12 border border-black bg-black flex-shrink-0 overflow-hidden">
                        {proj.image_url && (
                          <img
                            src={proj.image_url}
                            alt={proj.project_name}
                            className="w-full h-full object-contain bg-[#0c0c10] opacity-80"
                            referrerPolicy="no-referrer"
                          />
                        )}
                      </div>

                      <div className="flex-grow min-w-0">
                        <h4
                          className={`text-[10px] font-extrabold uppercase tracking-wide text-white leading-tight ${themeStyles.accentColorText}`}
                        >
                          {proj.project_name}
                        </h4>
                        <p className="text-[9px] text-[#b9cacb] leading-normal mt-1 break-words whitespace-pre-wrap">
                          {proj.description}
                        </p>
                        {proj.project_url && (
                          <span className="text-[8px] font-semibold text-[#849495] mt-1 block truncate">
                            LINK:{" "}
                            {proj.project_url.replace(
                              /^https?:\/\/(www\.)?/,
                              "",
                            )}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
