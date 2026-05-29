"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  User,
  BookOpen,
  FolderGit2,
  Brush,
  Settings,
  LogOut,
  Globe,
  Plus,
  Trash2,
  ChevronsRight,
  Loader2,
  Copy,
  Check,
  RotateCw,
  RotateCcw,
  Terminal as TermIcon,
  ShieldCheck,
  Smartphone,
  Monitor,
  Instagram,
  Twitter,
  Facebook,
  Github,
  Linkedin,
  Mail,
  Phone,
  Link2,
  Upload,
  Briefcase,
} from "lucide-react";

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

// Helper utility to compress images client-side dynamically into an optimized WebP base64 format.
// Keeps files exceptionally light (<100KB) and perfectly fits standard stateless systems.
const compressToWebP = (
  file: File,
  maxWidth = 800,
  maxHeight = 800,
  quality = 0.7,
): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (!file.type.match(/image.*/)) {
      reject(
        new Error(
          "Format berkas tidak didukung! Pastikan berkas yang Anda pilih adalah gambar (PNG/JPG/JPEG/WEBP).",
        ),
      );
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      // Soft validation cap at 10MB to avoid high system lockups
      reject(
        new Error(
          "Berkas terlalu besar! Batalkan proses; pilih file dengan ukuran maksimal 10MB untuk dikompres.",
        ),
      );
      return;
    }

    const reader = new FileReader();
    reader.onload = (readerEvent) => {
      const img = new window.Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        // Proportional boundary calculations
        if (width > height) {
          if (width > maxWidth) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          }
        } else {
          if (height > maxHeight) {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(
            new Error(
              "Gagal mengambil rendering 2D canvas untuk compression stream.",
            ),
          );
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL("image/webp", quality);
        resolve(dataUrl);
      };
      img.onerror = () => {
        reject(new Error("Gagal memuat gambar. Pastikan gambar tidak rusak."));
      };
      if (readerEvent.target && typeof readerEvent.target.result === "string") {
        img.src = readerEvent.target.result;
      } else {
        reject(new Error("Gagal membaca hasil pindaian berkas."));
      }
    };
    reader.onerror = () => {
      reject(new Error("Kesalahan sistem dalam membaca berkas lokal."));
    };
    reader.readAsDataURL(file);
  });
};

export default function DashboardClient() {
  const router = useRouter();

  // Authentication & State
  const [token, setToken] = useState<string | null>(null);
  const [username, setUsername] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [portfolio, setPortfolio] = useState<any>(null);
  const [saveStatus, setSaveStatus] = useState<string>("TERHUBUNG"); // READY | SAVING | ERROR
  const [copied, setCopied] = useState(false);

  // Custom delete confirmation modal states
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [deleteConfirmType, setDeleteConfirmType] = useState<
    "soft" | "permanent"
  >("soft");
  const [deleteConfirmId, setDeleteConfirmId] = useState<string>("");
  const [deleteConfirmName, setDeleteConfirmName] = useState<string>("");

  // Active Tab: profile | education | projects | theme | experiences
  const [activeTab, setActiveTab] = useState<
    "profile" | "education" | "projects" | "theme" | "experiences"
  >("profile");

  // New Education State helper
  const [newInst, setNewInst] = useState("");
  const [newMajor, setNewMajor] = useState("");
  const [newPeriod, setNewPeriod] = useState("");

  // New Experience State helper
  const [newExpRole, setNewExpRole] = useState("");
  const [newExpCompany, setNewExpCompany] = useState("");
  const [newExpPeriod, setNewExpPeriod] = useState("");
  const [newExpDesc, setNewExpDesc] = useState("");

  // New Project State helper
  const [newProjName, setNewProjName] = useState("");
  const [newProjDesc, setNewProjDesc] = useState("");
  const [newProjImgUrl, setNewProjImgUrl] = useState("");
  const [newProjUrl, setNewProjUrl] = useState("");

  // File upload states
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [avatarUploadError, setAvatarUploadError] = useState("");
  const [projectImgUploading, setProjectImgUploading] = useState(false);
  const [projectImgUploadError, setProjectImgUploadError] = useState("");

  // Handle local avatar file selection, auto-compress to base64 WebP
  const handleAvatarFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAvatarUploading(true);
    setAvatarUploadError("");

    try {
      // Compress to max width 400px (standard avatar size) and 0.75 quality WebP
      const compressedBase64 = await compressToWebP(file, 400, 400, 0.75);
      setEditAvatarUrl(compressedBase64);
      setSaveStatus("GAMBAR TERKOMPRES");
      setTimeout(() => setSaveStatus("TERHUBUNG"), 2000);
    } catch (err: any) {
      console.error(err);
      setAvatarUploadError(err.message || "Gagal mengompresi avatar.");
    } finally {
      setAvatarUploading(false);
    }
  };

  // Handle local project image selection, auto-compress to base64 WebP
  const handleProjectFileChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setProjectImgUploading(true);
    setProjectImgUploadError("");

    try {
      // Compress to max width 1000px (good landscape screenshot size) and 0.70 quality WebP
      const compressedBase64 = await compressToWebP(file, 1000, 800, 0.7);
      setNewProjImgUrl(compressedBase64);
      setSaveStatus("GAMBAR TERKOMPRES");
      setTimeout(() => setSaveStatus("TERHUBUNG"), 2000);
    } catch (err: any) {
      console.error(err);
      setProjectImgUploadError(
        err.message || "Gagal mengompresi gambar proyek.",
      );
    } finally {
      setProjectImgUploading(false);
    }
  };

  // Temporary local edits for inputs
  const [editFullName, setEditFullName] = useState("");
  const [editTitle, setEditTitle] = useState("");
  const [editBio, setEditBio] = useState("");
  const [editAvatarUrl, setEditAvatarUrl] = useState("");
  const [editSkillsInput, setEditSkillsInput] = useState(""); // Comma separated
  const [editContactEmail, setEditContactEmail] = useState("");
  const [editContactPhone, setEditContactPhone] = useState("");
  const [editSocials, setEditSocials] = useState<any[]>([]);

  // Helpers for adding dynamic social media accounts
  const [newSocialPlatform, setNewSocialPlatform] =
    useState<string>("instagram");
  const [newSocialUrl, setNewSocialUrl] = useState<string>("");
  const [newSocialLabel, setNewSocialLabel] = useState<string>("");

  const fetchPortfolio = React.useCallback(
    async (authToken: string) => {
      try {
        setLoading(true);
        const res = await fetch("/api/portfolio/me", {
          headers: {
            Authorization: `Bearer ${authToken}`,
          },
        });

        if (!res.ok) {
          if (res.status === 401) {
            localStorage.removeItem("bitfolio_token");
            router.push("/login");
            return;
          }
          throw new Error("Gagal memuat portofolio");
        }

        const data = await res.json();
        setPortfolio(data.portfolio);

        // Populate local edits
        setEditFullName(data.portfolio.full_name || "");
        setEditTitle(data.portfolio.title || "");
        setEditBio(data.portfolio.bio || "");
        setEditAvatarUrl(data.portfolio.avatar_url || "");
        setEditSkillsInput(
          data.portfolio.skills ? data.portfolio.skills.join(", ") : "",
        );
        setEditContactEmail(data.portfolio.contact_email || "");
        setEditContactPhone(data.portfolio.contact_phone || "");
        setEditSocials(data.portfolio.socials || []);
      } catch (err) {
        console.error(err);
        setSaveStatus("ERROR KONEKSI");
      } finally {
        setLoading(false);
      }
    },
    [
      router,
      setLoading,
      setPortfolio,
      setEditFullName,
      setEditTitle,
      setEditBio,
      setEditAvatarUrl,
      setEditSkillsInput,
      setEditContactEmail,
      setEditContactPhone,
      setEditSocials,
      setSaveStatus,
    ],
  );

  useEffect(() => {
    // Read tokens
    const savedToken = localStorage.getItem("bitfolio_token");
    const savedUsername = localStorage.getItem("bitfolio_username");

    if (!savedToken) {
      router.push("/login");
      return;
    }

    // Defer state updates to avoid synchronous setState trigger warning during mount
    setTimeout(() => {
      setToken(savedToken);
      setUsername(savedUsername || "");
      fetchPortfolio(savedToken);
    }, 0);
  }, [router, fetchPortfolio]);

  // Update profile handler (Tab 1 Profil & Sosial)
  async function handleProfileSave(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;

    setSaveStatus("MENYIMPAN...");
    try {
      const parsedSkills = editSkillsInput
        .split(",")
        .map((s) => s.trim())
        .filter((s) => s.length > 0);

      const res = await fetch("/api/portfolio/me", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          full_name: editFullName,
          title: editTitle,
          bio: editBio,
          avatar_url:
            editAvatarUrl || `https://picsum.photos/seed/${username}/300/300`,
          skills: parsedSkills,
          contact_email: editContactEmail,
          contact_phone: editContactPhone,
          socials: editSocials,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setPortfolio(data.portfolio);
      setSaveStatus("TERSIPMAN OTOMATIS!");
      setTimeout(() => setSaveStatus("TERHUBUNG"), 2000);
    } catch (err: any) {
      setSaveStatus("ERROR MENGIRIM");
      alert(err.message || "Gagal menyimpan profil");
    }
  }

  // Helper to add social account to local state
  const handleAddSocial = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!newSocialUrl) {
      alert("Masukkan URL media sosial!");
      return;
    }
    if (
      !newSocialUrl.startsWith("http://") &&
      !newSocialUrl.startsWith("https://")
    ) {
      alert("URL media sosial harus diawali http:// atau https://");
      return;
    }

    const platformLabel =
      newSocialPlatform === "other"
        ? newSocialLabel || "Lainnya"
        : newSocialPlatform;
    const newLink = {
      platform: newSocialPlatform,
      url: newSocialUrl,
      label: platformLabel,
    };

    setEditSocials([...editSocials, newLink]);
    setNewSocialUrl("");
    setNewSocialLabel("");
  };

  // Helper to remove social account from local state
  const handleRemoveSocial = (index: number) => {
    setEditSocials(editSocials.filter((_, idx) => idx !== index));
  };

  // Add education entry (Tab 2)
  async function handleAddEducation(e: React.FormEvent) {
    e.preventDefault();
    if (!token || !portfolio) return;
    if (!newInst || !newMajor || !newPeriod) {
      alert("Semua bidang pendidikan wajib diisi!");
      return;
    }

    setSaveStatus("MENYIMPAN Educations...");
    try {
      const updatedEducations = [
        ...portfolio.educations,
        { institution: newInst, major: newMajor, period: newPeriod },
      ];

      const res = await fetch("/api/portfolio/me", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          educations: updatedEducations,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setPortfolio(data.portfolio);
      setNewInst("");
      setNewMajor("");
      setNewPeriod("");
      setSaveStatus("PENDIDIKAN DITAMBAH!");
      setTimeout(() => setSaveStatus("TERHUBUNG"), 2000);
    } catch (err: any) {
      setSaveStatus("ERROR");
      alert(err.message || "Pendidikan gagal disimpan");
    }
  }

  // Delete education entry
  async function handleDeleteEducation(indexToDelete: number) {
    if (!token || !portfolio) return;

    setSaveStatus("MENYILANG...");
    try {
      const updatedEducations = portfolio.educations.filter(
        (_: any, idx: number) => idx !== indexToDelete,
      );

      const res = await fetch("/api/portfolio/me", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          educations: updatedEducations,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setPortfolio(data.portfolio);
      setSaveStatus("TERHAPUS!");
      setTimeout(() => setSaveStatus("TERHUBUNG"), 2000);
    } catch (err: any) {
      setSaveStatus("ERROR");
      alert(err.message || "Pendidikan gagal dihapus");
    }
  }

  // Add experience entry
  async function handleAddExperience(e: React.FormEvent) {
    e.preventDefault();
    if (!token || !portfolio) return;
    if (!newExpRole || !newExpCompany || !newExpPeriod) {
      alert("Nama peran, perusahaan/organisasi, dan periode wajib diisi!");
      return;
    }

    setSaveStatus("MENYIMPAN S... ");
    try {
      const currentExperiences = portfolio.experiences || [];
      const updatedExperiences = [
        ...currentExperiences,
        {
          role: newExpRole,
          company: newExpCompany,
          period: newExpPeriod,
          description: newExpDesc,
        },
      ];

      const res = await fetch("/api/portfolio/me", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          experiences: updatedExperiences,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setPortfolio(data.portfolio);
      setNewExpRole("");
      setNewExpCompany("");
      setNewExpPeriod("");
      setNewExpDesc("");
      setSaveStatus("PENGALAMAN DITAMBAH!");
      setTimeout(() => setSaveStatus("TERHUBUNG"), 2000);
    } catch (err: any) {
      setSaveStatus("ERROR");
      alert(err.message || "Pengalaman gagal disimpan");
    }
  }

  // Delete experience entry
  async function handleDeleteExperience(indexToDelete: number) {
    if (!token || !portfolio) return;

    setSaveStatus("MENYILANG...");
    try {
      const currentExperiences = portfolio.experiences || [];
      const updatedExperiences = currentExperiences.filter(
        (_: any, idx: number) => idx !== indexToDelete,
      );

      const res = await fetch("/api/portfolio/me", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          experiences: updatedExperiences,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setPortfolio(data.portfolio);
      setSaveStatus("TERHAPUS!");
      setTimeout(() => setSaveStatus("TERHUBUNG"), 2000);
    } catch (err: any) {
      setSaveStatus("ERROR");
      alert(err.message || "Pengalaman gagal dihapus");
    }
  }

  // Add new project (Tab 3)
  async function handleAddProject(e: React.FormEvent) {
    e.preventDefault();
    if (!token) return;
    if (!newProjName || !newProjDesc) {
      alert("Nama proyek dan deskripsi wajib diisi!");
      return;
    }

    setSaveStatus("MENYIMPAN Proyek...");
    try {
      const res = await fetch("/api/portfolio/projects", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          project_name: newProjName,
          description: newProjDesc,
          image_url:
            newProjImgUrl || `https://picsum.photos/seed/${Date.now()}/600/400`,
          project_url: newProjUrl || "#",
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      // Refresh local portfolio from endpoint
      await fetchPortfolio(token);
      setNewProjName("");
      setNewProjDesc("");
      setNewProjImgUrl("");
      setNewProjUrl("");
      setSaveStatus("PROYEK DITAMBAH!");
      setTimeout(() => setSaveStatus("TERHUBUNG"), 2000);
    } catch (err: any) {
      setSaveStatus("ERROR");
      alert(err.message || "Proyek gagal ditambahkan");
    }
  }

  // Soft Delete project (Mark is_deleted = true)
  async function handleSoftDeleteProject(projectId: string) {
    if (!token) return;

    setSaveStatus("MENGHAPUS...");
    try {
      const res = await fetch(`/api/portfolio/projects/${projectId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      // Refresh local portfolio from endpoint
      await fetchPortfolio(token);
      setSaveStatus("SOFT-DELETE BERHASIL!");
      setTimeout(() => setSaveStatus("TERHUBUNG"), 2000);
    } catch (err: any) {
      setSaveStatus("ERROR");
      alert(err.message || "Gagal menghapus proyek");
    }
  }

  // Permanent Delete project (pull completely from array)
  async function handlePermanentDeleteProject(projectId: string) {
    if (!token) return;

    setSaveStatus("MENGHAPUS PERMANEN...");
    try {
      const res = await fetch(
        `/api/portfolio/projects/${projectId}?permanent=true`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      await fetchPortfolio(token);
      setSaveStatus("HAPUS PERMANEN BERHASIL!");
      setTimeout(() => setSaveStatus("TERHUBUNG"), 2000);
    } catch (err: any) {
      setSaveStatus("ERROR");
      alert(err.message || "Gagal menghapus proyek secara permanen");
    }
  }

  // Restore project (Mark is_deleted = false)
  async function handleRestoreProject(projectId: string) {
    if (!token) return;

    setSaveStatus("MEMULIHKAN...");
    try {
      const res = await fetch(`/api/portfolio/projects/${projectId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ is_deleted: false }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      await fetchPortfolio(token);
      setSaveStatus("PEMULIHAN BERHASIL!");
      setTimeout(() => setSaveStatus("TERHUBUNG"), 2000);
    } catch (err: any) {
      setSaveStatus("ERROR");
      alert(err.message || "Gagal memulihkan proyek");
    }
  }

  // Update selected theme (Tab 4)
  async function handleSelectTheme(
    theme: "8bit-retro" | "cyberpunk-city" | "professional-clean",
  ) {
    if (!token || !portfolio) return;

    setSaveStatus("MENYIMPAN TEMA...");
    try {
      const res = await fetch("/api/portfolio/me", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          selected_theme: theme,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setPortfolio(data.portfolio);
      setSaveStatus("TEMA DIPERBARUI!");
      setTimeout(() => setSaveStatus("TERHUBUNG"), 2000);
    } catch (err: any) {
      setSaveStatus("ERROR");
      alert(err.message || "Gagal mengubah tema");
    }
  }

  // Copy public link helper
  function copyPublicLink() {
    if (typeof window === "undefined") return;
    const path = `${window.location.origin}/${username}`;
    navigator.clipboard.writeText(path);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  // Log Out helper
  function handleLogout() {
    localStorage.removeItem("bitfolio_token");
    localStorage.removeItem("bitfolio_username");
    localStorage.removeItem("bitfolio_email");
    router.push("/");
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#05050A] text-[#00dbe9] flex flex-col items-center justify-center font-[family-name:var(--font-space-mono)]">
        <Loader2 className="animate-spin w-16 h-16 text-[#00dbe9]" />
        <p className="mt-6 text-xs uppercase tracking-widest font-bold animate-pulse">
          MEMBANGUN KONEKSI TERMINAL AREA KERJA...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#05050A] text-[#e4e1ea] font-[family-name:var(--font-space-mono)] overflow-x-hidden flex flex-col">
      {/* HEADER CONTROL BAR */}
      <header className="bg-[#131319] border-b-[4px] border-black py-3 px-6 flex flex-col sm:flex-row justify-between items-center gap-4 shadow-[0_4px_10px_rgba(0,0,0,0.4)]">
        <div className="flex items-center space-x-3">
          <Link href="/">
            <h1 className="text-xl md:text-2xl font-[family-name:var(--font-vt323)] text-[#dbfcff] drop-shadow-[2px_2px_0_#000] cursor-pointer">
              ★ BITFOLIO_WORKBENCH
            </h1>
          </Link>
          <span className="hidden md:inline bg-[#1b1b22] border-[2px] border-[#3b494b] px-3 py-1 text-[10px] text-[#849495] font-bold">
            OPERATOR:{" "}
            <span className="text-[#33fb0a]">{username?.toUpperCase()}</span>
          </span>
        </div>

        {/* Real-time status badge */}
        <div className="flex items-center gap-4">
          <div className="flex items-center space-x-2 bg-black border-[2px] border-[#1b1b22] px-3 py-1">
            <div
              className={`w-2.5 h-2.5 rounded-full ${
                saveStatus.includes("ERROR")
                  ? "bg-[#ffb4ab]"
                  : saveStatus.includes("MENYIMPAN")
                    ? "bg-[#fface8] animate-ping"
                    : "bg-[#33fb0a]"
              }`}
            />
            <span className="text-[10px] font-bold tracking-wider">
              {saveStatus}
            </span>
          </div>

          <button
            onClick={handleLogout}
            className="border-[2px] border-black bg-[#ffb4ab] text-[#690005] hover:bg-red-400 font-bold text-[10px] px-3 py-1 flex items-center space-x-1 uppercase shadow-[0_2px_0_0_#000] active:translate-y-[2px] active:shadow-[0_0px_0_0_#000]"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">DISCONNECT</span>
          </button>
        </div>
      </header>

      {/* DASHBOARD WORKSPACE */}
      <main className="flex-grow grid grid-cols-1 lg:grid-cols-12 gap-0 lg:overflow-hidden overflow-visible">
        {/* LEFT COLUMN: THE EDIT FORM SYSTEM (8 columns on desktop) */}
        <div className="lg:col-span-7 bg-[#0d0d0d] p-4 md:p-8 flex flex-col border-b-[4px] lg:border-b-0 lg:border-r-[4px] border-black lg:overflow-y-auto overflow-visible">
          <div className="bg-[#131319] border-[4px] border-[#3b494b] p-5 mb-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div>
              <p className="text-[10px] uppercase text-[#849495] font-extrabold tracking-widest">
                PUBLISH LINK UTAMA
              </p>
              <h3 className="text-sm font-bold text-[#e4e1ea] mt-1 break-all bg-black p-2 border border-[#1b1b22] pr-12 relative select-all">
                {typeof window !== "undefined"
                  ? `${window.location.origin}/${username}`
                  : `/${username}`}
              </h3>
            </div>
            <div className="flex space-x-2 shrink-0">
              <button
                onClick={copyPublicLink}
                className="bg-[#00dbe9] border-[2px] border-black text-black font-bold text-[11px] px-4 py-2 hover:bg-[#7df4ff] active:translate-y-[2px] flex items-center space-x-2 shadow-[0_2px_0_0_#000]"
              >
                {copied ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
                <span>{copied ? "SALIN BERHASIL" : "SALIN URL"}</span>
              </button>
              <Link
                href={`/${username}`}
                target="_blank"
                className="bg-[#ff24e4] border-[2px] border-black text-black font-bold text-[11px] px-4 py-2 hover:bg-[#fface8] active:translate-y-[2px] flex items-center space-x-2 shadow-[0_2px_0_0_#000]"
              >
                <Globe className="w-4 h-4" />
                <span>LIHAT LIVE</span>
              </Link>
            </div>
          </div>

          {/* TAB BAR */}
          <div className="flex flex-wrap border-b-[4px] border-black bg-[#131319] mb-8">
            <button
              onClick={() => setActiveTab("profile")}
              className={`flex-1 min-w-[70px] py-4 px-2 text-center font-bold text-xs uppercase tracking-wider border-r-[2px] last:border-r-0 border-black transition-all flex items-center justify-center gap-1.5 ${
                activeTab === "profile"
                  ? "bg-[#ff24e4] text-[#520049] font-extrabold shadow-[inset_0_-4px_0_rgba(0,0,0,0.3)]"
                  : "text-[#849495] hover:bg-[#1b1b22] hover:text-white"
              }`}
            >
              <User className="w-4.5 h-4.5 shrink-0" />
              <span className="text-[10px] sm:text-xs">Profil</span>
            </button>
            <button
              onClick={() => setActiveTab("education")}
              className={`flex-1 min-w-[70px] py-4 px-2 text-center font-bold text-xs uppercase tracking-wider border-r-[2px] last:border-r-0 border-black transition-all flex items-center justify-center gap-1.5 ${
                activeTab === "education"
                  ? "bg-[#ff5500] text-black font-extrabold shadow-[inset_0_-4px_0_rgba(0,0,0,0.3)]"
                  : "text-[#849495] hover:bg-[#1b1b22] hover:text-white"
              }`}
            >
              <BookOpen className="w-4.5 h-4.5 shrink-0" />
              <span className="text-[10px] sm:text-xs">Riwayat</span>
            </button>
            <button
              onClick={() => setActiveTab("projects")}
              className={`flex-1 min-w-[70px] py-4 px-2 text-center font-bold text-xs uppercase tracking-wider border-r-[2px] border-black transition-all flex items-center justify-center gap-1.5 ${
                activeTab === "projects"
                  ? "bg-[#33fb0a] text-black font-extrabold shadow-[inset_0_-4px_0_rgba(0,0,0,0.3)]"
                  : "text-[#849495] hover:bg-[#1b1b22] hover:text-white"
              }`}
            >
              <FolderGit2 className="w-4.5 h-4.5 shrink-0" />
              <span className="text-[10px] sm:text-xs">Proyek</span>
            </button>
            <button
              onClick={() => setActiveTab("experiences")}
              className={`flex-1 min-w-[70px] py-4 px-2 text-center font-bold text-xs uppercase tracking-wider border-r-[2px] border-black transition-all flex items-center justify-center gap-1.5 ${
                activeTab === "experiences"
                  ? "bg-[#ffe600] text-black font-extrabold shadow-[inset_0_-4px_0_rgba(0,0,0,0.3)]"
                  : "text-[#849495] hover:bg-[#1b1b22] hover:text-white"
              }`}
            >
              <Briefcase className="w-4.5 h-4.5 shrink-0" />
              <span className="text-[10px] sm:text-xs">Pengalaman</span>
            </button>
            <button
              onClick={() => setActiveTab("theme")}
              className={`flex-1 min-w-[70px] py-4 px-2 text-center font-bold text-xs uppercase tracking-wider border-black transition-all flex items-center justify-center gap-1.5 ${
                activeTab === "theme"
                  ? "bg-[#00dbe9] text-black font-extrabold shadow-[inset_0_-4px_0_rgba(0,0,0,0.3)]"
                  : "text-[#849495] hover:bg-[#1b1b22] hover:text-white"
              }`}
            >
              <Brush className="w-4.5 h-4.5 shrink-0" />
              <span className="text-[10px] sm:text-xs">Tema</span>
            </button>
          </div>

          {/* TAB 1: PROFILE & SOCIAL */}
          {activeTab === "profile" && (
            <form
              onSubmit={handleProfileSave}
              className="bg-[#131319] border-[4px] border-[#ff24e4] p-6 md:p-8 space-y-6"
            >
              <div className="flex items-center space-x-3 text-[#fface8] mb-4">
                <User className="w-6 h-6" />
                <h2 className="text-xl font-bold uppercase tracking-wide drop-shadow-[1px_1px_0_#000]">
                  TAB_01 // MANAJEMEN PROFIL
                </h2>
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                  NAMA LENGKAP
                </label>
                <input
                  type="text"
                  value={editFullName}
                  onChange={(e) => setEditFullName(e.target.value)}
                  className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#ff24e4] px-4 py-3 outline-none select-all text-[#e4e1ea] font-mono text-xs uppercase"
                  placeholder="Isi Nama Lengkap"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                    TITLE POKOK KEAHLIAN
                  </label>
                  <input
                    type="text"
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#ff24e4] px-4 py-3 outline-none text-[#e4e1ea] font-mono text-xs uppercase"
                    placeholder="Contoh: Database Specialist"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                    FOTO PROFIL / AVATAR
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 bg-black/40 border-[2px] border-[#3b494b] p-3.5">
                    {/* Thumbnail preview */}
                    <div className="sm:col-span-3 flex flex-col items-center justify-center">
                      <div className="relative w-16 h-16 border-[3px] border-[#3b494b] bg-black overflow-hidden flex items-center justify-center">
                        {editAvatarUrl ? (
                          <img
                            src={editAvatarUrl}
                            alt="Avatar Preview"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <User className="w-8 h-8 text-[#3b494b]" />
                        )}
                      </div>
                      <span className="text-[8px] font-mono font-bold text-[#849495] mt-1.5 uppercase">
                        PREVIEW.PNG
                      </span>
                    </div>

                    {/* File upload zone */}
                    <div className="sm:col-span-9 flex flex-col justify-between space-y-2">
                      <div className="relative border border-dashed border-[#ff24e4]/60 hover:border-[#ff24e4] bg-black/60 p-3 flex flex-col items-center justify-center cursor-pointer group transition-colors">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleAvatarFileChange}
                          disabled={avatarUploading}
                          className="absolute inset-0 opacity-0 cursor-pointer z-10"
                        />
                        <div className="flex flex-col items-center justify-center text-center space-y-1">
                          {avatarUploading ? (
                            <>
                              <Loader2 className="w-5 h-5 text-[#ff24e4] animate-spin" />
                              <p className="text-[9px] font-bold font-mono uppercase text-[#fface8] animate-pulse">
                                COMPRESSING_WEBP.SYS...
                              </p>
                            </>
                          ) : (
                            <>
                              <Upload className="w-5 h-5 text-[#ff24e4] group-hover:scale-110 transition-transform" />
                              <p className="text-[9px] font-bold font-mono text-[#fface8] uppercase">
                                Pilih / Drag Foto Profil
                              </p>
                              <p className="text-[8px] text-[#849495] font-mono">
                                Resizing & instant `.webp` compression
                              </p>
                            </>
                          )}
                        </div>
                      </div>

                      {avatarUploadError && (
                        <p className="text-[9px] text-[#ffb4ab] font-bold uppercase font-mono">
                          {avatarUploadError}
                        </p>
                      )}

                      {/* Manual url entry fallback */}
                      <div className="space-y-1">
                        <label className="block text-[8px] uppercase tracking-wider font-extrabold text-[#849495]">
                          ATAU MASUKKAN URL GAMBAR SECARA MANUAL:
                        </label>
                        <input
                          type="url"
                          value={editAvatarUrl}
                          onChange={(e) => setEditAvatarUrl(e.target.value)}
                          className="w-full bg-black border border-[#3b494b] focus:border-[#ff24e4] px-2 py-1.5 outline-none text-[#e4e1ea] font-mono text-[10px]"
                          placeholder="https://..."
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                  BIO SINGKAT
                </label>
                <textarea
                  value={editBio}
                  rows={3}
                  onChange={(e) => setEditBio(e.target.value)}
                  className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#ff24e4] px-4 py-3 outline-none text-[#e4e1ea] font-mono text-xs"
                  placeholder="Ketik profil singkat Anda..."
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                  KATEGORI SKILL (PISAH DENGAN KOMA)
                </label>
                <input
                  type="text"
                  value={editSkillsInput}
                  onChange={(e) => setEditSkillsInput(e.target.value)}
                  className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#ff24e4] px-4 py-3 outline-none text-[#e4e1ea] font-mono text-xs uppercase"
                  placeholder="SQL, Cisco, Node, NextJS"
                  required
                />
                <p className="text-[10px] text-[#849495] mt-1 font-bold italic">
                  Sistem otomatis me-rendering input koma menjadi chip menu
                  visual!
                </p>
              </div>

              {/* CONTACT DETAILS: EMAIL & TELEPHONE */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-b border-[#3b494b]/30 py-4">
                <div className="space-y-2">
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                    EMAIL KONTAK
                  </label>
                  <input
                    type="email"
                    value={editContactEmail}
                    onChange={(e) => setEditContactEmail(e.target.value)}
                    className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#ff24e4] px-4 py-3 outline-none text-[#e4e1ea] font-mono text-xs"
                    placeholder="nama@email.com"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                    NOMOR TELEPON / WHATSAPP
                  </label>
                  <input
                    type="text"
                    value={editContactPhone}
                    onChange={(e) => setEditContactPhone(e.target.value)}
                    className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#ff24e4] px-4 py-3 outline-none text-[#e4e1ea] font-mono text-xs"
                    placeholder="Contoh: +62812xxxxxx"
                  />
                </div>
              </div>

              {/* SOCIAL MEDIA CONNECTOR */}
              <div className="space-y-4 border-b border-[#3b494b]/30 pb-6">
                <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                  INTEGRASI MEDIA SOSIAL
                </label>

                {/* Add new social form */}
                <div className="bg-black/40 border-[2px] border-[#3b494b] p-4 space-y-3">
                  <p className="text-[9px] uppercase font-bold tracking-wider text-[#fface8]">
                    TAMBAH HUBUNGAN SOSIAL BARU
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <select
                        value={newSocialPlatform}
                        onChange={(e) => setNewSocialPlatform(e.target.value)}
                        className="w-full bg-black border-[2px] border-[#3b494b] focus:border-[#ff24e4] text-[#e4e1ea] font-mono text-xs px-2.5 py-2 outline-none uppercase"
                      >
                        <option value="instagram">Instagram</option>
                        <option value="twitter">Twitter / X</option>
                        <option value="facebook">Facebook</option>
                        <option value="github">GitHub</option>
                        <option value="linkedin">LinkedIn</option>
                        <option value="other">Tautan Lainnya</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <input
                        type="url"
                        value={newSocialUrl}
                        onChange={(e) => setNewSocialUrl(e.target.value)}
                        placeholder="Masukkan URL Lengkap (https://...)"
                        className="w-full bg-black border-[2px] border-[#3b494b] focus:border-[#ff24e4] text-[#e4e1ea] font-mono text-xs px-3 py-2 outline-none"
                      />
                    </div>
                  </div>

                  {newSocialPlatform === "other" && (
                    <div className="space-y-1">
                      <label className="block text-[8px] uppercase font-bold tracking-widest text-[#849495]">
                        LABEL KUSTOM (OPSIONAL)
                      </label>
                      <input
                        type="text"
                        value={newSocialLabel}
                        onChange={(e) => setNewSocialLabel(e.target.value)}
                        placeholder="Contoh: TikTok, Website, Dll."
                        className="w-full bg-black border-[2px] border-[#3b494b] focus:border-[#ff24e4] text-[#e4e1ea] font-mono text-xs px-3 py-1.5 outline-none uppercase"
                      />
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={handleAddSocial}
                    className="bg-black hover:bg-[#ff24e4] border-[2px] border-[#ff24e4] text-white hover:text-black font-extrabold text-[10px] px-4 py-2 transition-colors flex items-center space-x-1 uppercase"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Tambahkan Media Sosial</span>
                  </button>
                </div>

                {/* Social media listings */}
                <div className="space-y-2">
                  <p className="text-[9px] uppercase font-bold tracking-wider text-[#849495]">
                    SOSMED YANG AKAN DITAMPILKAN :
                  </p>
                  {editSocials.length === 0 ? (
                    <p className="text-[10px] text-zinc-500 italic uppercase">
                      Belum ada media sosial yang terhubung.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {editSocials.map((soc, idx) => (
                        <div
                          key={idx}
                          className="bg-black/60 border border-[#3b494b] p-2.5 flex justify-between items-center text-xs"
                        >
                          <div className="min-w-0 flex-grow pr-2">
                            <span className="font-mono text-[9px] font-bold text-[#fface8] uppercase mr-2 bg-black border border-[#3b494b] px-1.5 py-0.5 rounded-sm">
                              {soc.platform === "other"
                                ? soc.label
                                : soc.platform}
                            </span>
                            <span className="text-[9.5px] text-[#b9cacb] font-mono truncate block mt-1">
                              {soc.url}
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleRemoveSocial(idx)}
                            className="text-[#ffb4ab] hover:text-[#ffdad6] hover:bg-black/40 border border-[#ff5555]/30 hover:border-[#ff5555] p-1 shrink-0 rounded"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="bg-[#ff24e4] border-[3px] border-black text-[#520049] hover:bg-[#fface8] font-bold text-xs uppercase tracking-widest py-3.5 px-6 w-full shadow-[0_4px_0_0_#000] active:translate-y-[4px] active:shadow-[0_0_0_0_#000] transition-all"
                >
                  SIMPAN DETAIL PROFIL [ENTER]
                </button>
              </div>
            </form>
          )}

          {/* TAB 2: RIWAYAT PENDIDIKAN */}
          {activeTab === "education" && (
            <div className="space-y-8">
              {/* Form Add */}
              <form
                onSubmit={handleAddEducation}
                className="bg-[#131319] border-[4px] border-[#ff5500] p-6 space-y-4"
              >
                <div className="flex items-center space-x-3 text-[#ff5500] mb-2">
                  <BookOpen className="w-6 h-6" />
                  <h2 className="text-xl font-bold uppercase tracking-wide">
                    TAB_02 // TAMBAH RIWAYAT PENDIDIKAN
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                      INSTITUSI / SEKOLAH
                    </label>
                    <input
                      type="text"
                      value={newInst}
                      onChange={(e) => setNewInst(e.target.value)}
                      className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#ff5500] px-4 py-3 outline-none text-[#e4e1ea] font-mono text-xs uppercase"
                      placeholder="Nama Sekolah / institusi Anda"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                      JURUSAN / KEAHLIAN
                    </label>
                    <input
                      type="text"
                      value={newMajor}
                      onChange={(e) => setNewMajor(e.target.value)}
                      className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#ff5500] px-4 py-3 outline-none text-[#e4e1ea] font-mono text-xs uppercase"
                      placeholder="Masukan jurusan anda"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                      PERIODE TAHUN
                    </label>
                    <input
                      type="text"
                      value={newPeriod}
                      onChange={(e) => setNewPeriod(e.target.value)}
                      className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#ff5500] px-4 py-3 outline-none text-[#e4e1ea] font-mono text-xs"
                      placeholder="2024 - Sekarang"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="bg-[#ff5500] border-[3px] border-black text-white hover:bg-[#ff7733] font-bold text-xs uppercase tracking-widest py-3 px-6 shadow-[0_3px_0_0_#000] active:translate-y-[3px] active:shadow-[0_0_0_0_#000] transition-all flex items-center justify-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>ENTRI BARANG PENDIDIKAN</span>
                  </button>
                </div>
              </form>

              {/* List */}
              <div className="bg-[#131319] border-[4px] border-[#3b494b]">
                <div className="bg-[#1b1b22] px-4 py-3 border-b-[3px] border-black">
                  <p className="text-[10px] uppercase tracking-wider font-extrabold text-[#849495]">
                    RIWAYAT TERDAFTAR SEKARANG
                  </p>
                </div>
                <div className="p-4 space-y-3">
                  {portfolio?.educations?.length === 0 ? (
                    <p className="text-xs text-[#849495] italic uppercase p-4 text-center">
                      Belum ada riwayat akademis tercatat.
                    </p>
                  ) : (
                    portfolio?.educations?.map((edu: any, i: number) => (
                      <div
                        key={i}
                        className="bg-black border-[2px] border-[#3b494b] p-4 flex justify-between items-center group"
                      >
                        <div>
                          <h4 className="font-bold text-xs uppercase text-[#ff5500]">
                            {edu.institution}
                          </h4>
                          <p className="text-[11px] font-bold text-[#e4e1ea] mt-1 uppercase">
                            {edu.major}
                          </p>
                          <span className="text-[10px] font-mono text-[#849495]">
                            {edu.period}
                          </span>
                        </div>
                        <button
                          onClick={() => handleDeleteEducation(i)}
                          className="p-2 border-[2px] border-[#849495] text-[#849495] hover:border-[#ffb4ab] hover:text-[#ffb4ab]"
                          title="Hapus riwayat"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: PROJECTS */}
          {activeTab === "projects" && (
            <div className="space-y-8">
              {/* Form Add */}
              <form
                onSubmit={handleAddProject}
                className="bg-[#131319] border-[4px] border-[#33fb0a] p-6 space-y-4"
              >
                <div className="flex items-center space-x-3 text-[#33fb0a] mb-2">
                  <FolderGit2 className="w-6 h-6" />
                  <h2 className="text-xl font-bold uppercase tracking-wide">
                    TAB_03 // ADD KARTU PROYEK BARU
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2 col-span-1 md:col-span-2">
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                      NAMA PROYEK
                    </label>
                    <input
                      type="text"
                      value={newProjName}
                      onChange={(e) => setNewProjName(e.target.value)}
                      className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#33fb0a] px-4 py-3 outline-none text-[#e4e1ea] font-mono text-xs uppercase"
                      placeholder="NAMA PROJECT ANDA"
                      required
                    />
                  </div>

                  <div className="space-y-2 col-span-1 md:col-span-2">
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                      GAMBAR SCREENSHOT PROYEK
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 bg-black/40 border-[2px] border-[#3b494b] p-3.5">
                      {/* Thumbnail Preview */}
                      <div className="sm:col-span-3 flex flex-col items-center justify-center">
                        <div className="relative w-24 h-16 border-[3px] border-[#3b494b] bg-black overflow-hidden flex items-center justify-center">
                          {newProjImgUrl ? (
                            <img
                              src={newProjImgUrl}
                              alt="Project Preview"
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <FolderGit2 className="w-8 h-8 text-[#3b494b]" />
                          )}
                        </div>
                        <span className="text-[8px] font-mono font-bold text-[#849495] mt-1.5 uppercase">
                          SCREENSHOT.WEBP
                        </span>
                      </div>

                      {/* File upload zone */}
                      <div className="sm:col-span-9 flex flex-col justify-between space-y-2">
                        <div className="relative border border-dashed border-[#33fb0a]/60 hover:border-[#33fb0a] bg-black/60 p-3 flex flex-col items-center justify-center cursor-pointer group transition-colors">
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleProjectFileChange}
                            disabled={projectImgUploading}
                            className="absolute inset-0 opacity-0 cursor-pointer z-10"
                          />
                          <div className="flex flex-col items-center justify-center text-center space-y-1">
                            {projectImgUploading ? (
                              <>
                                <Loader2 className="w-5 h-5 text-[#33fb0a] animate-spin" />
                                <p className="text-[9px] font-bold font-mono uppercase text-[#79ff5b] animate-pulse">
                                  COMPRESSING_WEBP.SYS...
                                </p>
                              </>
                            ) : (
                              <>
                                <Upload className="w-5 h-5 text-[#33fb0a] group-hover:scale-110 transition-transform" />
                                <p className="text-[9px] font-bold font-mono text-[#79ff5b] uppercase">
                                  Pilih / Drag Gambar Proyek
                                </p>
                                <p className="text-[8px] text-[#849495] font-mono">
                                  Resizing & instant `.webp` compression
                                </p>
                              </>
                            )}
                          </div>
                        </div>

                        {projectImgUploadError && (
                          <p className="text-[9px] text-[#ffb4ab] font-bold uppercase font-mono">
                            {projectImgUploadError}
                          </p>
                        )}

                        {/* Manual entry fallback */}
                        <div className="space-y-1">
                          <label className="block text-[8px] uppercase tracking-wider font-extrabold text-[#849495]">
                            ATAU MASUKKAN URL GAMBAR SECARA MANUAL:
                          </label>
                          <input
                            type="url"
                            value={newProjImgUrl}
                            onChange={(e) => setNewProjImgUrl(e.target.value)}
                            className="w-full bg-black border border-[#3b494b] focus:border-[#33fb0a] px-2 py-1.5 outline-none text-[#e4e1ea] font-mono text-[10px]"
                            placeholder="https://..."
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2 col-span-1 md:col-span-2">
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                      URL GITHUB / DEMO
                    </label>
                    <input
                      type="url"
                      value={newProjUrl}
                      onChange={(e) => setNewProjUrl(e.target.value)}
                      className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#33fb0a] px-4 py-3 outline-none text-[#e4e1ea] font-mono text-xs"
                      placeholder="Https://github.com/..."
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                    DESKRIPSI PROYEK
                  </label>
                  <textarea
                    value={newProjDesc}
                    rows={2}
                    onChange={(e) => setNewProjDesc(e.target.value)}
                    className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#33fb0a] px-4 py-3 outline-none text-[#e4e1ea] font-mono text-xs"
                    placeholder="Deskripsikan fitur proyek baru di sini..."
                    required
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="bg-[#33fb0a] border-[3px] border-black text-[#106e00] hover:bg-[#79ff5b] font-bold text-xs uppercase tracking-widest py-3 px-6 shadow-[0_3px_0_0_#000] active:translate-y-[3px] active:shadow-[0_0_0_0_#000] transition-all flex items-center justify-center space-x-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>TAMBAH KARTU PROYEK</span>
                  </button>
                </div>
              </form>

              {/* List (excludes soft-deleted items as they are soft-deleted from the live database view) */}
              <div className="bg-[#131319] border-[4px] border-[#3b494b]">
                <div className="bg-[#1b1b22] px-4 py-3 border-b-[3px] border-black">
                  <p className="text-[10px] uppercase tracking-wider font-extrabold text-[#849495]">
                    DAFTAR PROYEK AKTIF (SOFT-DELETE ENFORCED)
                  </p>
                </div>
                <div className="p-4 space-y-3">
                  {portfolio?.projects?.filter((p: any) => !p.is_deleted)
                    .length === 0 ? (
                    <p className="text-xs text-[#849495] italic uppercase p-4 text-center">
                      Belum ada proyek aktif.
                    </p>
                  ) : (
                    portfolio?.projects
                      ?.filter((p: any) => !p.is_deleted)
                      .map((proj: any) => (
                        <div
                          key={proj._id}
                          className="bg-black border-[2px] border-[#3b494b] p-4 flex justify-between items-start gap-4"
                        >
                          <div className="flex items-start space-x-4 flex-1 min-w-0">
                            <div className="relative w-16 h-12 border border-[#3b494b] shrink-0 bg-[#0e0e14] overflow-hidden">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={proj.image_url}
                                alt={proj.project_name}
                                className="w-full h-full object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h4 className="font-extrabold text-xs uppercase text-[#33fb0a] truncate">
                                {proj.project_name}
                              </h4>
                              <p className="text-[10px] text-[#b9cacb] mt-0.5 break-words whitespace-pre-wrap leading-relaxed">
                                {proj.description}
                              </p>
                              <span className="text-[9px] font-mono text-[#849495] font-bold block mt-1 break-all">
                                {proj.project_url}
                              </span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setDeleteConfirmId(proj._id);
                              setDeleteConfirmName(proj.project_name);
                              setDeleteConfirmType("soft");
                              setDeleteConfirmOpen(true);
                            }}
                            className="p-2 border-[2px] border-black bg-[#93000a] text-white hover:bg-red-500 hover:text-black shrink-0 shadow-[0_2px_0_0_#000] active:translate-y-[1px] active:shadow-none transition-all"
                            title="Soft-delete proyek"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))
                  )}
                </div>
              </div>

              {/* Recycle Bin List (Displays soft-deleted projects that can be restored or hard deleted) */}
              <div className="bg-[#131319] border-[4px] border-[#93000a]">
                <div className="bg-[#1b1b22] px-4 py-3 border-b-[3px] border-[#93000a] flex justify-between items-center">
                  <p className="text-[10px] uppercase tracking-wider font-extrabold text-[#ffb4ab]">
                    RECYCLE BIN (PROYEK TERHAPUS SEMENTARA)
                  </p>
                  <span className="text-[9px] bg-[#93000a] text-[#ffdad6] px-2 py-0.5 font-bold uppercase font-mono">
                    {portfolio?.projects?.filter((p: any) => p.is_deleted)
                      .length || 0}{" "}
                    TERHAPUS
                  </span>
                </div>
                <div className="p-4 space-y-3">
                  {portfolio?.projects?.filter((p: any) => p.is_deleted)
                    .length === 0 ? (
                    <p className="text-xs text-[#849495] italic uppercase p-4 text-center">
                      Recycle bin kosong.
                    </p>
                  ) : (
                    portfolio?.projects
                      ?.filter((p: any) => p.is_deleted)
                      .map((proj: any) => (
                        <div
                          key={proj._id}
                          className="bg-black/95 border-[2px] border-[#93000a]/50 p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
                        >
                          <div className="flex items-start space-x-4 flex-1 min-w-0">
                            <div className="relative w-16 h-12 border border-zinc-800 shrink-0 bg-[#0e0e14] overflow-hidden opacity-50">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={proj.image_url}
                                alt={proj.project_name}
                                className="w-full h-full object-cover grayscale"
                                referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <h4 className="font-extrabold text-xs uppercase text-[#ffdad6] truncate line-through">
                                {proj.project_name}
                              </h4>
                              <p className="text-[10px] text-[#ffdad6]/60 mt-0.5 break-words whitespace-pre-wrap leading-relaxed truncate">
                                {proj.description}
                              </p>
                            </div>
                          </div>
                          <div className="flex space-x-2 shrink-0 self-end md:self-auto">
                            {/* Restore Button */}
                            <button
                              type="button"
                              onClick={() => handleRestoreProject(proj._id)}
                              className="p-1.5 px-3 border-[2px] border-black bg-[#005a60] text-white hover:bg-[#33fb0a] hover:text-black font-extrabold text-[10px] uppercase tracking-widest flex items-center gap-1 shadow-[0_2px_0_0_#000] active:translate-y-[1px] active:shadow-none transition-all"
                              title="Pulihkan proyek ke daftar aktif"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>PULIHKAN</span>
                            </button>

                            {/* Permanent Delete Button */}
                            <button
                              type="button"
                              onClick={() => {
                                setDeleteConfirmId(proj._id);
                                setDeleteConfirmName(proj.project_name);
                                setDeleteConfirmType("permanent");
                                setDeleteConfirmOpen(true);
                              }}
                              className="p-1.5 px-3 border-[2px] border-black bg-[#93000a] text-white hover:bg-black hover:text-[#ffdad6] hover:border-[#93000a] font-extrabold text-[10px] uppercase tracking-widest flex items-center gap-1 shadow-[0_2px_0_0_#000] active:translate-y-[1px] active:shadow-none transition-all"
                              title="Hapus proyek secara permanen dari database"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                              <span>HAPUS PERMANEN</span>
                            </button>
                          </div>
                        </div>
                      ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3.5: EXPERIENCES */}
          {activeTab === "experiences" && (
            <div className="space-y-8">
              {/* Form Add */}
              <form
                onSubmit={handleAddExperience}
                className="bg-[#131319] border-[4px] border-[#ffe600] p-6 space-y-4"
              >
                <div className="flex items-center space-x-3 text-[#ffe600] mb-2">
                  <Briefcase className="w-6 h-6" />
                  <h2 className="text-xl font-bold uppercase tracking-wide">
                    TAB_EXPERIENCES // TAMBAH RIWAYAT PENGALAMAN
                    kerja/organisasi
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                      NAMA PERAN / POSISI
                    </label>
                    <input
                      type="text"
                      value={newExpRole}
                      onChange={(e) => setNewExpRole(e.target.value)}
                      className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#ffe600] px-4 py-3 outline-none text-[#e4e1ea] font-mono text-xs uppercase"
                      placeholder="CONTOH: ADMIN MEDIA SOSIAL"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                      PERUSAHAAN / ORGANISASI
                    </label>
                    <input
                      type="text"
                      value={newExpCompany}
                      onChange={(e) => setNewExpCompany(e.target.value)}
                      className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#ffe600] px-4 py-3 outline-none text-[#e4e1ea] font-mono text-xs uppercase"
                      placeholder="CONTOH: PT JAYA SENTOSA / BEM"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                      PERIODE TAHUN
                    </label>
                    <input
                      type="text"
                      value={newExpPeriod}
                      onChange={(e) => setNewExpPeriod(e.target.value)}
                      className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#ffe600] px-4 py-3 outline-none text-[#e4e1ea] font-mono text-xs"
                      placeholder="CONTOH: 2024 - Sekarang"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-[10px] uppercase font-bold tracking-widest text-[#849495]">
                    DESKRIPSI TUGAS / AKTIVITAS (OPSIONAL, PISAHKAN DENGAN BARIS
                    BARU UNTUK POIN-POIN)
                  </label>
                  <textarea
                    value={newExpDesc}
                    onChange={(e) => setNewExpDesc(e.target.value)}
                    rows={3}
                    className="w-full bg-black border-[3px] border-[#3b494b] focus:border-[#ffe600] px-4 py-3 outline-none text-[#e4e1ea] font-mono text-xs"
                    placeholder="Tuliskan detail pekerjaan atau pencapaian Anda..."
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="bg-[#ffe600] border-[3px] border-black text-black hover:bg-[#fff066] font-bold text-xs uppercase tracking-widest py-3 px-6 shadow-[0_3px_0_0_#000] active:translate-y-[3px] active:shadow-[0_0_0_0_#000] transition-all flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <Plus className="w-4 h-4 text-black" />
                    <span>SIMPAN PENGALAMAN</span>
                  </button>
                </div>
              </form>

              {/* List */}
              <div className="bg-[#131319] border-[4px] border-[#ffe600]">
                <div className="bg-[#1b1b22] px-4 py-3 border-b-[3px] border-[#ffe600] flex justify-between items-center">
                  <p className="text-[10px] uppercase tracking-wider font-extrabold text-[#ffe600]">
                    DAFTAR PENGALAMAN SAAT INI
                  </p>
                  <span className="text-[9px] bg-[#ffe600] text-black px-2 py-0.5 font-bold uppercase font-mono">
                    {portfolio?.experiences?.length || 0} TOTAL
                  </span>
                </div>
                <div className="p-4 divide-y divide-zinc-800">
                  {!portfolio?.experiences ||
                  portfolio?.experiences?.length === 0 ? (
                    <p className="text-xs text-[#849495] italic uppercase p-4 text-center">
                      Belum ada data pengalaman kerja / organisasi.
                    </p>
                  ) : (
                    portfolio?.experiences?.map((exp: any, i: number) => (
                      <div
                        key={i}
                        className="py-4 first:pt-0 last:pb-0 flex justify-between items-start gap-4 animate-fade-in"
                      >
                        <div className="min-w-0 flex-1 space-y-1">
                          <h4 className="font-extrabold text-xs uppercase text-white tracking-wide">
                            {exp.role}
                          </h4>
                          <p className="text-[10px] text-[#ffe600] font-mono uppercase tracking-wider">
                            {exp.company} {"//"} {exp.period}
                          </p>
                          {exp.description && (
                            <p className="text-[10px] text-[#b9cacb] font-mono whitespace-pre-line mt-1">
                              {exp.description}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteExperience(i)}
                          className="p-2 border-[2px] border-black bg-[#93000a] text-white hover:bg-red-500 hover:text-black shrink-0 shadow-[0_2px_0_0_#000] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer"
                          title="Hapus pengalaman"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: THEME SELECTION */}
          {activeTab === "theme" && (
            <div className="bg-[#131319] border-[4px] border-[#00dbe9] p-6 md:p-8 space-y-8">
              <div className="flex items-center space-x-3 text-[#00dbe9] mb-2">
                <Brush className="w-6 h-6" />
                <h2 className="text-xl font-bold uppercase tracking-wide">
                  TAB_04 // KONFIGURASI TEMA SKIN
                </h2>
              </div>

              <p className="text-xs text-[#b9cacb] leading-relaxed">
                Pilih skin tema utama untuk portofolio publik Anda. Seluruh
                visual rendering, skema warna, dan font akan berubah seketika
                mengikuti design tokens retro BitFolio!
              </p>

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* 8-Bit Retro */}
                <div
                  onClick={() => handleSelectTheme("8bit-retro")}
                  className={`border-[4px] cursor-pointer p-6 transition-all relative ${
                    portfolio?.selected_theme === "8bit-retro"
                      ? "border-[#ff5500] bg-[#1a1a2e]/50 shadow-[0_0_15px_rgba(255,85,0,0.3)]"
                      : "border-black bg-[#0d0d0d] hover:border-[#849495]"
                  }`}
                >
                  <div className="absolute top-3 right-3 flex items-center bg-[#ea4335]/10 border border-[#ea4335]/30 px-2 py-0.5">
                    <span className="text-[8px] font-extrabold font-mono text-[#ea4335]">
                      8BIT
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#ffd7f0] select-none font-[family-name:var(--font-press-start-2p)] text-[10px]">
                    8-BIT RETRO
                  </h3>
                  <div className="space-y-2 mt-4 text-[10px] uppercase font-bold tracking-wider text-[#849495] select-none">
                    <p>
                      Primary:{" "}
                      <span className="text-[#E94560]">
                        #E94560 [Pixel Red]
                      </span>
                    </p>
                    <p>
                      Subtext:{" "}
                      <span className="text-[#F5A623]">#F5A623 [Gold]</span>
                    </p>
                    <p>Font: Courier New / Press Start</p>
                  </div>
                  <div className="mt-4 flex space-x-2">
                    <span className="w-6 h-6 bg-[#1A1A2E] border border-black"></span>
                    <span className="w-6 h-6 bg-[#E94560] border border-black"></span>
                    <span className="w-6 h-6 bg-[#F5A623] border border-black"></span>
                  </div>
                </div>

                {/* Cyberpunk City */}
                <div
                  onClick={() => handleSelectTheme("cyberpunk-city")}
                  className={`border-[4px] cursor-pointer p-6 transition-all relative ${
                    portfolio?.selected_theme === "cyberpunk-city"
                      ? "border-[#00dbe9] bg-[#0c1214] shadow-[0_0_15px_rgba(0,219,233,0.3)]"
                      : "border-black bg-[#0d0d0d] hover:border-[#849495]"
                  }`}
                >
                  <div className="absolute top-3 right-3 flex items-center bg-[#00dbe9]/10 border border-[#00dbe9]/30 px-2 py-0.5">
                    <span className="text-[8px] font-extrabold font-mono text-[#00dbe9]">
                      NEON
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white select-none font-[family-name:var(--font-vt323)] text-xl tracking-wider">
                    CYBERPUNK CITY
                  </h3>
                  <div className="space-y-2 mt-4 text-[10px] uppercase font-bold tracking-wider text-[#849495] select-none">
                    <p>
                      Primary:{" "}
                      <span className="text-[#00FFFF]">
                        #00FFFF [Neon Cyan]
                      </span>
                    </p>
                    <p>
                      Subtext:{" "}
                      <span className="text-[#FF00FF]">#FF00FF [Magenta]</span>
                    </p>
                    <p>Font: Orbitron / VT323</p>
                  </div>
                  <div className="mt-4 flex space-x-2">
                    <span className="w-6 h-6 bg-[#0D0D0D] border border-black"></span>
                    <span className="w-6 h-6 bg-[#00FFFF] border border-black"></span>
                    <span className="w-6 h-6 bg-[#FF00FF] border border-black"></span>
                  </div>
                </div>

                {/* Professional Clean */}
                <div
                  onClick={() => handleSelectTheme("professional-clean")}
                  className={`border-[4px] cursor-pointer p-6 transition-all relative ${
                    portfolio?.selected_theme === "professional-clean"
                      ? "border-white bg-[#ececec] shadow-[0_0_15px_rgba(255,255,255,0.3)]"
                      : "border-black bg-[#0d0d0d] hover:border-[#849495]"
                  }`}
                >
                  <div className="absolute top-3 right-3 flex items-center bg-black/10 border border-black/30 px-2 py-0.5">
                    <span className="text-[8px] font-extrabold font-mono text-black">
                      CLEAN
                    </span>
                  </div>

                  <h3
                    className={`text-lg font-bold ${portfolio?.selected_theme === "professional-clean" ? "text-black" : "text-white"} select-none font-sans text-lg tracking-wider`}
                  >
                    PROFESSIONAL
                  </h3>
                  <div
                    className={`space-y-2 mt-4 text-[10px] uppercase font-bold tracking-wider ${portfolio?.selected_theme === "professional-clean" ? "text-gray-600" : "text-[#849495]"} select-none`}
                  >
                    <p>
                      Primary:{" "}
                      <span className="text-black">#000000 [Dark]</span>
                    </p>
                    <p>
                      Subtext:{" "}
                      <span className="text-gray-500">#A0AEC0 [Gray]</span>
                    </p>
                    <p>Font: Inter / Sans-Serif</p>
                  </div>
                  <div className="mt-4 flex space-x-2">
                    <span className="w-6 h-6 bg-white border border-black"></span>
                    <span className="w-6 h-6 bg-black border border-gray-500"></span>
                    <span className="w-6 h-6 bg-[#A0AEC0] border border-black"></span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: ACTIVE LIVE-PREVIEW PREVIEW COMPILER (5 columns on desktop) */}
        <div className="lg:col-span-5 bg-[#05050a] p-4 md:p-8 flex flex-col justify-between lg:overflow-y-auto overflow-visible">
          {/* Top Preview Frame bar */}
          <div className="flex justify-between items-center text-[#849495] font-bold text-[10px] uppercase tracking-widest mb-4">
            <span className="flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-[#33fb0a] animate-pulse"></span>
              <span>LIVE_COMPILATION_ENGINE</span>
            </span>
            <span className="flex items-center space-x-2">
              <Monitor className="w-4 h-4" />
              <span className="hidden sm:inline">WYSIWYG INTERACTIVE VIEW</span>
            </span>
          </div>

          {/* Interactive Live-rendered mock container inside active styled canvas! */}
          <div className="flex-grow border-[4px] border-[#3b494b] relative bg-black flex flex-col overflow-y-auto max-h-[750px] shadow-[inset_0_0_10px_rgba(0,0,0,0.8)]">
            {/* Tiny retro screen bezel effect */}
            <div className="sticky top-0 z-10 bg-[#1f1f26]/95 border-b-[2px] border-black px-4 py-2 flex items-center justify-between">
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500 border border-black"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500 border border-black"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-500 border border-black"></span>
              </div>
              <span className="text-[9px] uppercase font-bold italic tracking-wide text-[#ff24e4]">
                PREVIEW_RENDER({portfolio?.selected_theme})
              </span>
            </div>

            {/* The Live Render Sandbox */}
            {portfolio?.selected_theme === "professional-clean" ? (
              <div className="bg-gray-100 p-4 flex items-start justify-center flex-grow overflow-x-hidden overflow-y-auto">
                 <div className="bg-white w-full max-w-lg shadow-[0_10px_30px_rgba(0,0,0,0.15)] flex flex-col font-sans border border-gray-200">
                    <div className="bg-black text-white p-6 flex flex-col md:flex-row items-center gap-4 border-b-4 border-gray-300">
                      <div className="w-20 h-20 rounded-full border-2 border-gray-400 overflow-hidden shrink-0 bg-white shadow-md">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={editAvatarUrl || portfolio?.avatar_url || `https://picsum.photos/seed/${username}/300/300`}
                          alt="Current Avatar"
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="text-center md:text-left">
                        <h2 className="text-2xl font-extrabold uppercase tracking-widest text-white leading-tight">
                          {editFullName || portfolio?.full_name || "NAMA LENGKAP"}
                        </h2>
                      </div>
                    </div>
                    <div className="bg-gray-300 py-2 px-6 text-black border-b-[3px] border-black text-center md:text-left">
                      <h3 className="text-xs font-black uppercase tracking-[0.2em]">
                        {editTitle || portfolio?.title || "ROLE PROFESIONAL"}
                      </h3>
                    </div>

                    <div className="p-6 flex flex-col md:flex-row gap-6">
                       <div className="w-full md:w-5/12 space-y-6">
                          <div>
                            <h4 className="text-xs font-black uppercase tracking-widest border-b border-black pb-1 mb-2">Profil</h4>
                            <p className="text-[10px] text-gray-700 leading-relaxed font-medium">
                               {editBio || portfolio?.bio || "Bio portofolio kosong."}
                            </p>
                          </div>
                          <div>
                            <h4 className="text-xs font-black uppercase tracking-widest border-b border-black pb-1 mb-2">Kontak</h4>
                            <div className="space-y-2 text-[9px] font-semibold text-gray-800">
                               {editContactPhone && <div className="flex gap-2 items-center"><Phone className="w-3 h-3" /><span>{editContactPhone}</span></div>}
                               {editContactEmail && <div className="flex gap-2 items-center"><Mail className="w-3 h-3" /><span>{editContactEmail}</span></div>}
                               {editSocials?.map((soc: any, i: number) => (
                                  <div key={i} className="flex gap-2 items-center"><span className="w-3 h-3 flex items-center justify-center">{getSocialIcon(soc.platform)}</span><span className="truncate">{soc.url}</span></div>
                               ))}
                            </div>
                          </div>
                          <div>
                             <h4 className="text-xs font-black uppercase tracking-widest border-b border-black pb-1 mb-2">Keahlian</h4>
                             <div className="flex flex-wrap gap-1">
                               {(editSkillsInput ? editSkillsInput.split(",") : portfolio?.skills || []).map((sk: string, index: number) => {
                                  const clean = sk.trim();
                                  if (!clean) return null;
                                  return (
                                    <span key={index} className="text-[9px] font-bold uppercase bg-gray-200 text-black px-1.5 py-0.5 rounded-sm">
                                      {clean}
                                    </span>
                                  );
                               })}
                             </div>
                          </div>
                       </div>
                       
                       <div className="w-full md:w-7/12 space-y-6">
                           {portfolio?.educations && portfolio.educations.length > 0 && (
                             <div>
                               <h4 className="text-xs font-black uppercase tracking-widest border-b border-black pb-1 mb-2">Pendidikan</h4>
                               <div className="space-y-3">
                                  {portfolio.educations.map((edu: any, i: number) => (
                                     <div key={i} className="flex flex-col">
                                        <span className="text-[9px] font-bold tracking-wider">{edu.period}</span>
                                        <h5 className="text-[10px] font-black uppercase">{edu.major}</h5>
                                        <p className="text-[10px] text-gray-700">{edu.institution}</p>
                                     </div>
                                  ))}
                               </div>
                             </div>
                           )}
                           
                           {portfolio?.projects?.filter((p: any) => !p.is_deleted).length > 0 && (
                             <div>
                               <h4 className="text-xs font-black uppercase tracking-widest border-b border-black pb-1 mb-2">Proyek</h4>
                               <div className="space-y-4">
                                  {portfolio.projects.filter((p: any) => !p.is_deleted).map((proj: any) => (
                                     <div key={proj._id} className="relative group">
                                         <h5 className="text-[10px] font-black uppercase">{proj.project_name}</h5>
                                         {proj.image_url && <div className="h-16 w-full bg-gray-100 my-1 overflow-hidden rounded-sm"><img src={proj.image_url} alt="" className="w-full h-full object-cover" /></div>}
                                         <p className="text-[9px] text-gray-600 font-medium leading-relaxed mt-1 line-clamp-2">{proj.description}</p>
                                         <button
                                          type="button"
                                          onClick={() => {
                                            setDeleteConfirmId(proj._id);
                                            setDeleteConfirmName(proj.project_name);
                                            setDeleteConfirmType("soft");
                                            setDeleteConfirmOpen(true);
                                          }}
                                          className="absolute top-0 right-0 p-1 bg-red-600 hover:bg-red-500 text-white shadow-sm transition-all z-10"
                                          title="Hapus proyek ini"
                                        >
                                          <Trash2 className="w-3 h-3" />
                                        </button>
                                     </div>
                                  ))}
                               </div>
                             </div>
                           )}
                       </div>
                    </div>
                 </div>
              </div>
            ) : (
              <div
                className={`p-6 flex-grow ${
                  portfolio?.selected_theme === "8bit-retro"
                    ? "bg-[#1A1A2E] text-white font-mono"
                    : "bg-[#0D0D0D] text-[#e4e1ea] font-sans"
                }`}
              >
                {/* Dynamic Theme Heading layout */}
                <div
                  className="text-center pb-6 border-b-2 border-dashed border-[#3b494b]"
                >
                  <div
                    className="relative w-16 h-16 mx-auto mb-3 border-2 overflow-hidden bg-[#2a2930] rounded-none border-black"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={
                        editAvatarUrl ||
                        portfolio?.avatar_url ||
                        `https://picsum.photos/seed/${username}/300/300`
                      }
                      alt="Current Avatar"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
  
                  <h2
                    className={`font-bold uppercase tracking-wider ${
                      portfolio?.selected_theme === "8bit-retro"
                        ? "font-[family-name:var(--font-press-start-2p)] text-[12px] text-[#E94560]"
                        : "font-[family-name:var(--font-vt323)] text-3xl text-[#00FFFF]"
                    }`}
                  >
                    {editFullName || portfolio?.full_name || "NAMA LENGKAP"}
                  </h2>
  
                  <p
                    className={`text-[10px] tracking-widest mt-1 uppercase font-semibold ${
                      portfolio?.selected_theme === "8bit-retro"
                        ? "text-[#F5A623]"
                        : "text-[#FF00FF]"
                    }`}
                  >
                    {editTitle || portfolio?.title || "UTAMA PROFIL TITLE"}
                  </p>
                </div>
  
                {/* Bio block */}
                <div className="my-5 text-center">
                  <p
                    className="text-xs leading-relaxed italic max-w-sm mx-auto text-[#b9cacb]"
                  >
                    &ldquo;{editBio || portfolio?.bio || "Bio portofolio kosong."}
                    &rdquo;
                  </p>
                </div>
  
                {/* Live Preview Contacts & Socials */}
                <div className="my-4 pt-4 border-t border-[#3b494b]/30 space-y-3">
                  {/* Email and Phone */}
                  {(editContactEmail || editContactPhone) && (
                    <div className="flex flex-col items-center justify-center space-y-1.5 text-[10px] text-[#b9cacb] font-mono">
                      {editContactEmail && (
                        <div className="flex items-center space-x-1.5 justify-center">
                          <Mail className="w-3.5 h-3.5 text-[#ff24e4]" />
                          <span>{editContactEmail}</span>
                        </div>
                      )}
                      {editContactPhone && (
                        <div className="flex items-center space-x-1.5 justify-center">
                          <Phone className="w-3.5 h-3.5 text-[#00dbe9]" />
                          <span>{editContactPhone}</span>
                        </div>
                      )}
                    </div>
                  )}
  
                  {/* Social media logos */}
                  {editSocials && editSocials.length > 0 && (
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                      {editSocials.map((soc: any, sIdx: number) => (
                        <span
                          key={sIdx}
                          className={`p-1.5 border flex items-center justify-center ${
                            portfolio?.selected_theme === "8bit-retro"
                              ? "border-[#E94560] text-[#E94560] bg-black/40"
                              : "border-[#00FFFF] text-[#00FFFF] bg-black/40"
                          }`}
                          title={
                            soc.platform === "other" ? soc.label : soc.platform
                          }
                        >
                          {getSocialIcon(soc.platform)}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
  
                {/* Skills Area */}
                <div className="my-6">
                  <p className="text-[10px] uppercase font-bold tracking-widest text-[#849495] mb-2 text-center">
                    SKILLS_INTEGRATOR
                  </p>
                  <div className="flex flex-wrap gap-1.5 justify-center">
                    {(editSkillsInput
                      ? editSkillsInput.split(",")
                      : portfolio?.skills || []
                    ).map((sk: string, index: number) => {
                      const clean = sk.trim();
                      if (!clean) return null;
                      return (
                        <span
                          key={index}
                          className={`text-[9px] font-mono uppercase font-bold px-2 py-0.5 border ${
                            portfolio?.selected_theme === "8bit-retro"
                              ? "border-[#E94560] bg-[#1A1A2E] text-[#E94560]"
                              : "border-[#00FFFF] bg-[#0D0D0D] text-[#00FFFF]"
                          }`}
                        >
                          {clean}
                        </span>
                      );
                    })}
                  </div>
                </div>
  
                {/* Live education display */}
                <div className="my-6 space-y-3 pb-4 border-b-2 border-dashed border-[#3b494b]">
                  <p className="text-[10px] uppercase font-bold tracking-widest text-[#849495] text-center">
                    RIWAYAT_AKADEMIK
                  </p>
                  {portfolio?.educations?.map((edu: any, i: number) => (
                    <div
                      key={i}
                      className="border border-[#343541] bg-black/40 p-2.5"
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-bold text-white uppercase">
                          {edu.institution}
                        </span>
                        <span className="text-[9px] font-mono text-[#849495]">
                          {edu.period}
                        </span>
                      </div>
                      <p className="text-[10px] text-[#b9cacb] mt-0.5 uppercase tracking-wide">
                        {edu.major}
                      </p>
                    </div>
                  ))}
                </div>
  
                {/* Live projects block */}
                <div className="my-6 space-y-4">
                  <p className="text-[10px] uppercase font-bold tracking-widest text-[#849495] text-center">
                    PROYEK_BERKAS
                  </p>
                  <div className="grid grid-cols-1 gap-4">
                    {portfolio?.projects
                      ?.filter((p: any) => !p.is_deleted)
                      .map((proj: any) => (
                        <div
                          key={proj._id}
                          className="border-[2px] border-black bg-black p-3 flex flex-col relative group"
                        >
                          <div className="relative w-full h-24 bg-[#1b1b22] mb-2 border border-[#3b494b] overflow-hidden">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={proj.image_url}
                              alt={proj.project_name}
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </div>
                          <h4
                            className={`text-xs font-bold uppercase ${
                              portfolio?.selected_theme === "8bit-retro"
                                ? "text-[#E94560]"
                                : "text-[#00FFFF]"
                            }`}
                          >
                            {proj.project_name}
                          </h4>
                          <p className="text-[10px] text-[#b9cacb] leading-tight mt-1 break-words whitespace-pre-wrap">
                            {proj.description}
                          </p>
  
                          {/* Live Preview interactive Delete button overlay */}
                          <button
                            type="button"
                            onClick={() => {
                              setDeleteConfirmId(proj._id);
                              setDeleteConfirmName(proj.project_name);
                              setDeleteConfirmType("soft");
                              setDeleteConfirmOpen(true);
                            }}
                            className="absolute top-2 right-2 p-1.5 bg-[#93000a] hover:bg-[#ff24e4] text-white hover:text-black border-2 border-black shadow-[1.5px_1.5px_0_0_#000] active:translate-y-[1px] active:shadow-none transition-all z-10"
                            title="Hapus proyek ini"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="bg-[#131319] border-[2px] border-[#3b494b] p-3 text-[10px] text-center font-bold tracking-widest uppercase mt-4 text-[#849495] flex items-center justify-center space-x-2">
            <ShieldCheck className="w-4 h-4 text-[#33fb0a]" />
            <span>SISTEM ENKRIPSI DAN OTOMASI MENGIKAT AKTIF</span>
          </div>
        </div>
      </main>

      {/* RETRO DELETION CONFIRMATION MODAL */}
      {deleteConfirmOpen && (
        <div className="fixed inset-0 bg-black/85 backdrop-blur-sm flex items-center justify-center z-[9999] p-4 animate-fade-in animate-duration-150">
          <div className="w-full max-w-md bg-[#131319] border-[4px] border-[#ff24e4] shadow-[0_0_20px_rgba(255,36,228,0.3)] p-6 relative">
            {/* Top caution tag */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#ff5500] text-black text-[9px] font-extrabold uppercase px-3 py-1 tracking-widest border-[2px] border-black">
              ATTENTION Required // PROYEK_DESTROY
            </div>

            <div className="text-center pt-2 space-y-4">
              <div className="w-12 h-12 bg-[#ff5500]/10 border-[2px] border-[#ff5500] text-[#ff5500] flex items-center justify-center mx-auto rounded-none mb-2">
                <Trash2 className="w-6 h-6 animate-pulse" />
              </div>

              <h3 className="text-sm font-extrabold uppercase tracking-wider text-white">
                {deleteConfirmType === "soft"
                  ? "PINDAHKAN KE TEMPAT SAMPAH?"
                  : "HAPUS PERMANEN DARI DATABASE?"}
              </h3>

              <div className="bg-black/60 border border-zinc-800 p-3 text-left">
                <p className="text-[10px] uppercase font-mono text-[#849495] tracking-widest">
                  NAMA PROYEK:
                </p>
                <p className="text-xs font-bold text-[#e4e1ea] mt-1 break-all uppercase">
                  {deleteConfirmName}
                </p>

                <p className="text-[10px] uppercase font-mono text-[#849495] tracking-widest mt-2">
                  METODE DELETION:
                </p>
                <p
                  className={`text-[10px] font-bold mt-0.5 uppercase tracking-wider ${
                    deleteConfirmType === "soft"
                      ? "text-[#ff5500]"
                      : "text-red-500 animate-pulse"
                  }`}
                >
                  {deleteConfirmType === "soft"
                    ? "★ SOFT DELETE (bisa dipulihkan di Recycle Bin)"
                    : "☠ PERMANENT DELETE (Hancur selamanya, tidak bisa dipulihkan!)"}
                </p>
              </div>

              <div className="flex gap-4 pt-2">
                {/* Cancel Button */}
                <button
                  type="button"
                  onClick={() => {
                    setDeleteConfirmOpen(false);
                    setDeleteConfirmId("");
                    setDeleteConfirmName("");
                  }}
                  className="flex-1 py-2 px-4 border-[2px] border-black bg-zinc-800 hover:bg-zinc-700 text-white font-extrabold text-[11px] uppercase tracking-widest shadow-[0_3px_0_0_#000] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer"
                >
                  BATAL
                </button>

                {/* Action Button */}
                <button
                  type="button"
                  onClick={async () => {
                    const id = deleteConfirmId;
                    const type = deleteConfirmType;
                    // close modal immediately
                    setDeleteConfirmOpen(false);
                    setDeleteConfirmId("");
                    setDeleteConfirmName("");

                    if (type === "soft") {
                      await handleSoftDeleteProject(id);
                    } else {
                      await handlePermanentDeleteProject(id);
                    }
                  }}
                  className={`flex-1 py-2 px-4 border-[2px] border-black text-white font-extrabold text-[11px] uppercase tracking-widest shadow-[0_3px_0_0_#000] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer ${
                    deleteConfirmType === "soft"
                      ? "bg-[#ff5500] hover:bg-[#ff7733]"
                      : "bg-[#93000a] hover:bg-red-500"
                  }`}
                >
                  YA, EKSEKUSI
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
