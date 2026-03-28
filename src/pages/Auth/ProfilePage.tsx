import { useState, useEffect, useRef, useCallback } from "react";
import { getUserById } from "../../APIs/user/userAPICalls";

// ─── Types ────────────────────────────────────────────────────────────────────
// Shape coming from the API
interface APIUser {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
  updatedAt: string;
}

// Shape used in the UI (local fields filled with defaults)
interface UserProfile {
  id: string;
  name: string;
  email: string;
  username: string;
  bio: string;
  avatarUrl: string;
  joinedAt: string;         // mapped from createdAt
  coursesCompleted: number; // local default — integrate later
  lessonsCompleted: number; // local default — integrate later
  streak: number;           // local default — integrate later
}

interface FormState {
  name: string;
  username: string;
  bio: string;
  email: string;
}

type PageState = "loading" | "error" | "view" | "edit" | "saving";

// ─── Map API response → UI profile ───────────────────────────────────────────
const mapAPIToProfile = (apiUser: APIUser): UserProfile => ({
  id: apiUser.id,
  name: apiUser.name,
  email: apiUser.email,
  joinedAt: apiUser.createdAt,
  // Not in API yet — read from localStorage so edits persist locally
  username: localStorage.getItem(`profile_username_${apiUser.id}`) ?? apiUser.email.split("@")[0],
  bio: localStorage.getItem(`profile_bio_${apiUser.id}`) ?? "",
  avatarUrl: localStorage.getItem(`profile_avatar_${apiUser.id}`) ?? "",
  // Stats — hardcoded until backend provides them
  coursesCompleted: 0,
  lessonsCompleted: 0,
  streak: 0,
});

// ─── Fetch profile ────────────────────────────────────────────────────────────
const fetchProfile = async (): Promise<UserProfile> => {
  // getUserById() returns the full axios/fetch response
  // Response shape: { success, message, data: { id, name, email, role, createdAt, updatedAt } }
  const response = await getUserById();
  const apiUser: APIUser = response?.data?.data ?? response?.data;
  if (!apiUser?.id) throw new Error("Invalid profile response");
  return mapAPIToProfile(apiUser);
};

// ─── Skeleton ─────────────────────────────────────────────────────────────────
const Skeleton = ({ className }: { className: string }) => (
  <div className={`animate-pulse rounded-lg bg-slate-800/60 ${className}`} />
);

const ProfileSkeleton = () => (
  <div className="flex flex-col gap-8">
    <div className="relative h-36 rounded-2xl bg-slate-800/40 overflow-hidden">
      <div className="absolute bottom-0 left-8 translate-y-1/2">
        <Skeleton className="w-24 h-24 rounded-2xl ring-4 ring-[#080c14]" />
      </div>
    </div>
    <div className="pt-14 px-2 flex flex-col gap-3">
      <Skeleton className="h-7 w-48" />
      <Skeleton className="h-4 w-64" />
    </div>
    <div className="grid grid-cols-3 gap-4">
      {[0, 1, 2].map((i) => <Skeleton key={i} className="h-24 rounded-2xl" />)}
    </div>
  </div>
);

// ─── Stat card ────────────────────────────────────────────────────────────────
const StatCard = ({
  label,
  value,
  icon,
  accent,
}: {
  label: string;
  value: number | string;
  icon: React.ReactNode;
  accent: string;
}) => (
  <div className="relative overflow-hidden rounded-2xl bg-slate-900/60 border border-slate-800/60 p-5 flex flex-col gap-3 group hover:border-slate-700/80 transition-all duration-300">
    <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${accent}`}>
      {icon}
    </div>
    <div>
      <p className="text-2xl font-bold text-white tracking-tight">{value}</p>
      <p className="text-xs text-slate-500 mt-0.5">{label}</p>
    </div>
    <div className={`absolute -bottom-4 -right-4 w-16 h-16 rounded-full blur-2xl opacity-20 group-hover:opacity-30 transition-opacity ${accent}`} />
  </div>
);

// ─── Avatar ───────────────────────────────────────────────────────────────────
const AvatarDisplay = ({
  src,
  name,
  onUpload,
}: {
  src: string;
  name: string;
  onUpload: (file: File) => void;
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const initials = name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="relative group w-24 h-24 flex-shrink-0">
      {src ? (
        <img
          src={src}
          alt={name}
          className="w-24 h-24 rounded-2xl object-cover ring-4 ring-[#080c14] group-hover:ring-indigo-500/30 transition-all duration-300"
        />
      ) : (
        <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center ring-4 ring-[#080c14] text-white text-2xl font-bold">
          {initials}
        </div>
      )}
      <button
        onClick={() => inputRef.current?.click()}
        className="absolute inset-0 rounded-2xl bg-black/60 flex flex-col items-center justify-center gap-1
          opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
      >
        <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <span className="text-white text-[10px] font-medium">Upload</span>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) onUpload(file);
        }}
      />
    </div>
  );
};

// ─── Field ────────────────────────────────────────────────────────────────────
const Field = ({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  multiline,
  error,
  disabled,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  type?: string;
  placeholder?: string;
  multiline?: boolean;
  error?: string;
  disabled?: boolean;
}) => {
  const baseClass = `w-full bg-slate-900/60 border rounded-xl px-4 py-3 text-sm text-slate-200
    placeholder-slate-600 outline-none transition-all duration-200
    focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/50
    disabled:opacity-40 disabled:cursor-not-allowed
    ${error ? "border-red-500/50" : "border-slate-800/60 hover:border-slate-700/80"}`;

  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-slate-400 tracking-wide uppercase">{label}</label>
      {multiline ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={3}
          disabled={disabled}
          className={`${baseClass} resize-none`}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          className={baseClass}
        />
      )}
      {error && <p className="text-xs text-red-400">{error}</p>}
    </div>
  );
};

// ─── Main ─────────────────────────────────────────────────────────────────────
export const ProfilePage = () => {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [pageState, setPageState] = useState<PageState>("loading");
  const [form, setForm] = useState<FormState>({ name: "", username: "", bio: "", email: "" });
  const [formErrors, setFormErrors] = useState<Partial<FormState>>({});
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);

  // ── Fetch on mount ────────────────────────────────────────────────────────
  useEffect(() => {
    (async () => {
      try {
        const data = await fetchProfile();
        setProfile(data);
        setForm({
          name: data.name,
          username: data.username,
          bio: data.bio,
          email: data.email,
        });
        setPageState("view");
      } catch (err) {
        console.error("Profile fetch error:", err);
        setPageState("error");
      }
    })();
  }, []);

  // ── Validation ────────────────────────────────────────────────────────────
  const validate = (): boolean => {
    const errors: Partial<FormState> = {};
    if (!form.name.trim()) errors.name = "Name is required";
    if (!form.username.trim()) errors.username = "Username is required";
    else if (!/^[a-z0-9_]{3,20}$/.test(form.username))
      errors.username = "3–20 chars: lowercase, numbers, underscore only";
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  // ── Form change ───────────────────────────────────────────────────────────
  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setForm((prev) => ({ ...prev, [name]: value }));
      setFormErrors((prev) => ({ ...prev, [name]: undefined }));
    },
    []
  );

  // ── Save locally (update API pending) ────────────────────────────────────
  const handleSave = () => {
    if (!validate() || !profile) return;
    setPageState("saving");

    // Persist locally until update API is ready
    localStorage.setItem(`profile_username_${profile.id}`, form.username);
    localStorage.setItem(`profile_bio_${profile.id}`, form.bio);

    setProfile((prev) =>
      prev ? { ...prev, name: form.name, username: form.username, bio: form.bio } : prev
    );

    setPageState("view");
    setSuccessMsg("Profile updated! (Saved locally — API integration pending)");
    setTimeout(() => setSuccessMsg(null), 4000);
  };

  // ── Avatar — base64 locally until avatar API is ready ────────────────────
  const handleAvatarUpload = (file: File) => {
    if (!profile) return;
    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      localStorage.setItem(`profile_avatar_${profile.id}`, base64);
      setProfile((prev) => (prev ? { ...prev, avatarUrl: base64 } : prev));
      setSuccessMsg("Avatar updated locally!");
      setTimeout(() => setSuccessMsg(null), 3000);
    };
    reader.readAsDataURL(file);
  };

  // ── Cancel ────────────────────────────────────────────────────────────────
  const handleCancel = () => {
    if (!profile) return;
    setForm({ name: profile.name, username: profile.username, bio: profile.bio, email: profile.email });
    setFormErrors({});
    setApiError(null);
    setPageState("view");
  };

  const joinedYear = profile?.joinedAt
    ? new Date(profile.joinedAt).toLocaleDateString("en-US", { month: "long", year: "numeric" })
    : "";

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#080c14] text-white">
      {/* Ambient blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-violet-600/6 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-2xl mx-auto px-4 py-10">

        {pageState === "loading" && <ProfileSkeleton />}

        {pageState === "error" && (
          <div className="flex flex-col items-center justify-center gap-4 py-24 text-center">
            <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
              <svg className="w-7 h-7 text-red-400" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
              </svg>
            </div>
            <div>
              <p className="text-slate-200 font-semibold">Failed to load profile</p>
              <p className="text-slate-500 text-sm mt-1">Check your connection and try again</p>
            </div>
            <button
              onClick={() => { setPageState("loading"); window.location.reload(); }}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-sm font-semibold transition-colors"
            >
              Retry
            </button>
          </div>
        )}

        {profile && pageState !== "loading" && pageState !== "error" && (
          <div className="flex flex-col gap-6">

            {/* Toast */}
            {(successMsg || apiError) && (
              <div className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
                ${successMsg
                  ? "bg-emerald-500/10 border border-emerald-500/20 text-emerald-400"
                  : "bg-red-500/10 border border-red-500/20 text-red-400"}`}
              >
                {successMsg
                  ? <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" /></svg>
                  : <svg className="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" /></svg>
                }
                {successMsg ?? apiError}
              </div>
            )}

            {/* Cover + Avatar */}
            <div className="relative">
              <div className="h-36 rounded-2xl overflow-hidden bg-gradient-to-r from-indigo-900/60 via-violet-900/40 to-slate-900/60 border border-slate-800/40 relative">
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "linear-gradient(rgba(99,102,241,0.3) 1px,transparent 1px),linear-gradient(90deg,rgba(99,102,241,0.3) 1px,transparent 1px)",
                    backgroundSize: "40px 40px",
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#080c14]/80 via-transparent to-transparent" />
              </div>

              <div className="absolute bottom-0 left-6 translate-y-1/2">
                <AvatarDisplay
                  src={profile.avatarUrl}
                  name={profile.name}
                  onUpload={handleAvatarUpload}
                />
              </div>

              <div className="absolute bottom-0 right-0 translate-y-1/2 flex gap-2">
                {pageState === "view" && (
                  <button
                    onClick={() => setPageState("edit")}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700
                      border border-slate-700/60 text-sm font-medium text-slate-300 hover:text-white transition-all duration-200"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" />
                      <path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" />
                    </svg>
                    Edit Profile
                  </button>
                )}

                {(pageState === "edit" || pageState === "saving") && (
                  <>
                    <button
                      onClick={handleCancel}
                      disabled={pageState === "saving"}
                      className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700/60
                        text-sm font-medium text-slate-400 hover:text-white transition-all duration-200 disabled:opacity-50"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSave}
                      disabled={pageState === "saving"}
                      className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500
                        text-sm font-semibold text-white transition-all duration-200 disabled:opacity-60 disabled:cursor-wait
                        shadow-lg shadow-indigo-900/40"
                    >
                      {pageState === "saving" ? (
                        <>
                          <svg className="w-3.5 h-3.5 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4" />
                          </svg>
                          Saving…
                        </>
                      ) : (
                        <>
                          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z" />
                            <polyline points="17 21 17 13 7 13 7 21" />
                            <polyline points="7 3 7 8 15 8" />
                          </svg>
                          Save Changes
                        </>
                      )}
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Name + meta */}
            <div className="pt-14 px-1 flex flex-col gap-1">
              <h1 className="text-2xl font-bold text-white tracking-tight">{profile.name}</h1>
              <div className="flex items-center gap-3 text-sm text-slate-500 flex-wrap">
                <span className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" />
                  </svg>
                  @{profile.username}
                </span>
                <span className="w-1 h-1 rounded-full bg-slate-700" />
                <span className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  Joined {joinedYear}
                </span>
                <span className="w-1 h-1 rounded-full bg-slate-700" />
                <span className="flex items-center gap-1.5">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  {profile.email}
                </span>
              </div>
              {profile.bio && (
                <p className="text-slate-400 text-sm mt-2 leading-relaxed max-w-lg">{profile.bio}</p>
              )}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3">
              <StatCard
                label="Courses Done"
                value={profile.coursesCompleted}
                accent="bg-indigo-500/15 text-indigo-400"
                icon={
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
                  </svg>
                }
              />
              <StatCard
                label="Lessons Done"
                value={profile.lessonsCompleted}
                accent="bg-violet-500/15 text-violet-400"
                icon={
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                  </svg>
                }
              />
              <StatCard
                label="Day Streak 🔥"
                value={profile.streak}
                accent="bg-orange-500/15 text-orange-400"
                icon={
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M13.5 0.67s.74 2.65.74 4.8c0 2.06-1.35 3.73-3.41 3.73-2.07 0-3.63-1.67-3.63-3.73l.03-.36C5.21 7.51 4 10.62 4 14c0 4.42 3.58 8 8 8s8-3.58 8-8C20 8.61 17.41 3.8 13.5.67zM11.71 19c-1.78 0-3.22-1.4-3.22-3.14 0-1.62 1.05-2.76 2.81-3.12 1.77-.36 3.6-1.21 4.62-2.58.39 1.29.59 2.65.59 4.04 0 2.65-2.15 4.8-4.8 4.8z" />
                  </svg>
                }
              />
            </div>

            {/* Edit form */}
            {(pageState === "edit" || pageState === "saving") && (
              <div className="bg-slate-900/40 border border-slate-800/50 rounded-2xl p-6 flex flex-col gap-5">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-1 h-5 rounded-full bg-indigo-500" />
                  <h2 className="text-sm font-semibold text-slate-300 tracking-wide uppercase">Edit Profile</h2>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <Field
                    label="Full Name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    error={formErrors.name}
                    disabled // name update API pending
                  />
                  <Field
                    label="Username"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                    placeholder="your_username"
                    error={formErrors.username}
                  />
                </div>

                {/* Email — read only */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-medium text-slate-400 tracking-wide uppercase">Email</label>
                  <div className="w-full bg-slate-900/30 border border-slate-800/40 rounded-xl px-4 py-3 text-sm text-slate-500 flex items-center gap-2">
                    <svg className="w-3.5 h-3.5 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0110 0v4" />
                    </svg>
                    {form.email}
                    <span className="ml-auto text-[10px] bg-slate-800 text-slate-500 px-2 py-0.5 rounded-full">Cannot change</span>
                  </div>
                </div>

                <Field
                  label="Bio"
                  name="bio"
                  value={form.bio}
                  onChange={handleChange}
                  placeholder="Tell others a bit about yourself…"
                  multiline
                />

                <div className="flex items-center gap-2 px-3 py-2.5 bg-amber-500/5 border border-amber-500/15 rounded-xl">
                  <svg className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                  </svg>
                  <p className="text-xs text-amber-400/80">
                    Changes are saved locally until the update API is integrated.
                  </p>
                </div>
              </div>
            )}

            {/* Empty bio prompt */}
            {pageState === "view" && !profile.bio && (
              <div
                onClick={() => setPageState("edit")}
                className="border border-dashed border-slate-800 rounded-2xl p-5 flex items-center gap-3
                  cursor-pointer hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all duration-200 group"
              >
                <div className="w-8 h-8 rounded-lg bg-slate-800 group-hover:bg-indigo-500/10 flex items-center justify-center transition-colors">
                  <svg className="w-4 h-4 text-slate-500 group-hover:text-indigo-400 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-slate-400 group-hover:text-slate-300 transition-colors font-medium">Add a bio</p>
                  <p className="text-xs text-slate-600">Tell the community about yourself</p>
                </div>
              </div>
            )}

          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;