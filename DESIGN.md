# DESIGN.md
## Plannr — Design Specification

**Versi:** 1.0  
**Tanggal:** Juni 2026  
**Status:** Final  

---

## 1. Design Principles

Plannr dirancang dengan prinsip berikut:

- **Modern tapi santai** — Tidak kaku seperti enterprise software. Terasa seperti tool yang menyenangkan untuk dipakai sehari-hari.
- **Responsif sejati** — Bukan sekadar "bisa dibuka di mobile", tapi benar-benar nyaman di semua ukuran layar.
- **Bernyawa** — Setiap interaksi punya feedback visual. Tidak ada aksi yang terasa beku.
- **Fokus pada konten** — UI membantu user, bukan mengalihkan perhatian.

---

## 2. Design Tokens

### 2.1 Color Palette

```css
:root {
  /* Primary */
  --color-primary:        #7F77DD;
  --color-primary-hover:  #6E65CC;
  --color-primary-light:  #EEEDFE;
  --color-primary-dark:   #534AB7;
  --color-primary-900:    #26215C;

  /* Accent */
  --color-accent:         #D85A30;
  --color-accent-light:   #FAEEDA;

  /* Semantic */
  --color-success:        #1D9E75;
  --color-success-light:  #E1F5EE;
  --color-warning:        #BA7517;
  --color-warning-light:  #FAEEDA;
  --color-danger:         #E24B4A;
  --color-danger-light:   #FCEBEB;
  --color-info:           #185FA5;
  --color-info-light:     #E6F1FB;

  /* Neutral */
  --color-text-primary:   #2C2C2A;
  --color-text-secondary: #888780;
  --color-text-disabled:  #BDBCBA;
  --color-border:         #E8E7E4;
  --color-bg:             #FAFAF9;
  --color-surface:        #FFFFFF;
  --color-overlay:        rgba(0, 0, 0, 0.45);
}
```

### 2.2 Typography

```css
/* Import di index.css */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap');

:root {
  --font-base:    'Inter', system-ui, -apple-system, sans-serif;

  --text-xs:      12px;   /* caption, badge */
  --text-sm:      13px;   /* helper text, label */
  --text-base:    14px;   /* body default */
  --text-md:      15px;   /* card title */
  --text-lg:      18px;   /* section heading */
  --text-xl:      22px;   /* page title mobile */
  --text-2xl:     28px;   /* page title desktop */

  --weight-regular: 400;
  --weight-medium:  500;
  --weight-semibold: 600;

  --leading-tight:  1.2;
  --leading-normal: 1.5;
  --leading-loose:  1.75;

  --tracking-tight: -0.02em;
  --tracking-normal: 0;
  --tracking-wide:  0.06em;   /* untuk label uppercase */
}
```

### 2.3 Spacing Scale

```css
:root {
  --space-1:  4px;
  --space-2:  8px;
  --space-3:  12px;
  --space-4:  16px;
  --space-5:  20px;
  --space-6:  24px;
  --space-8:  32px;
  --space-10: 40px;
  --space-12: 48px;
}
```

### 2.4 Border Radius

```css
:root {
  --radius-sm:  6px;    /* badge, pill */
  --radius-md:  8px;    /* button, input */
  --radius-lg:  12px;   /* card */
  --radius-xl:  16px;   /* modal, dialog */
  --radius-full: 9999px; /* chip, avatar */
}
```

### 2.5 Shadows

```css
:root {
  --shadow-sm:  0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
  --shadow-md:  0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04);
  --shadow-lg:  0 8px 24px rgba(0,0,0,0.10), 0 4px 8px rgba(0,0,0,0.06);
  --shadow-xl:  0 20px 48px rgba(0,0,0,0.14), 0 8px 16px rgba(0,0,0,0.06);
}
```

---

## 3. Breakpoints & Responsive Layout

### 3.1 Breakpoint Definition

```js
// tailwind.config.js
screens: {
  'sm':  '480px',   // mobile landscape
  'md':  '768px',   // tablet
  'lg':  '1024px',  // desktop
  'xl':  '1280px',  // wide desktop
}
```

### 3.2 Layout Behavior Per Breakpoint

| Elemen | Mobile (<768px) | Tablet (768–1023px) | Desktop (≥1024px) |
|---|---|---|---|
| **Sidebar** | Hidden, drawer overlay | Collapsed (icon only, 64px) | Expanded (220px) |
| **Sidebar toggle** | Hamburger di topbar | Toggle icon di sidebar | Toggle icon di sidebar |
| **Main content** | Full width | Full width | Dengan margin sidebar |
| **Task grid** | 1 kolom | 1–2 kolom | 1–2 kolom |
| **Metric cards** | 2 kolom | 3 kolom | 3 kolom |
| **Dialog** | Full screen bottom sheet | Centered modal (480px) | Centered modal (480px) |
| **Topbar** | Selalu visible | Visible | Hidden (sidebar sudah ada) |

### 3.3 Sidebar Responsive Behavior

```
Desktop (≥1024px):
├── Default: expanded (220px) dengan teks label
├── Toggled: collapsed (64px) hanya icon
└── Tidak ada overlay

Tablet (768–1023px):
├── Default: collapsed (64px) hanya icon
├── Toggled: expanded (220px) dengan overlay backdrop
└── Klik backdrop → tutup

Mobile (<768px):
├── Default: hidden (0px, off-screen)
├── Toggled: drawer slide-in dari kiri (80% viewport width, max 300px)
└── Klik backdrop → tutup, swipe kiri → tutup
```

### 3.4 Sidebar Component

```jsx
// State management
const [sidebarOpen, setSidebarOpen] = useState(false);
const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

// Di desktop: collapsed/expanded
// Di tablet+mobile: open/closed dengan overlay
```

**Class Tailwind untuk sidebar:**
```jsx
<aside
  className={cn(
    "fixed top-0 left-0 h-full z-30 bg-white border-r border-border",
    "transition-all duration-300 ease-in-out",
    // Desktop
    "lg:translate-x-0 lg:relative lg:z-auto",
    sidebarCollapsed ? "lg:w-16" : "lg:w-[220px]",
    // Tablet
    "md:translate-x-0 md:w-16",
    sidebarOpen && "md:w-[220px]",
    // Mobile
    sidebarOpen ? "translate-x-0 w-[80vw] max-w-[300px]" : "-translate-x-full w-[80vw] max-w-[300px]"
  )}
/>

{/* Backdrop untuk mobile & tablet */}
{sidebarOpen && (
  <div
    className="fixed inset-0 bg-overlay z-20 lg:hidden"
    onClick={() => setSidebarOpen(false)}
  />
)}
```

---

## 4. Component Library

### 4.1 Button

Tiga varian utama:

```jsx
// Primary
<button className="
  inline-flex items-center gap-1.5 px-4 py-2
  bg-primary text-white font-medium text-sm rounded-md
  hover:bg-primary-hover active:scale-[0.97]
  transition-all duration-150
  disabled:opacity-50 disabled:cursor-not-allowed
">

// Outline
<button className="
  inline-flex items-center gap-1.5 px-4 py-2
  border border-primary text-primary font-medium text-sm rounded-md
  hover:bg-primary-light active:scale-[0.97]
  transition-all duration-150
">

// Ghost
<button className="
  inline-flex items-center gap-1.5 px-4 py-2
  text-text-secondary font-medium text-sm rounded-md
  hover:bg-gray-100 active:scale-[0.97]
  transition-all duration-150
">

// Danger (untuk delete)
<button className="
  inline-flex items-center gap-1.5 px-4 py-2
  bg-danger text-white font-medium text-sm rounded-md
  hover:bg-red-600 active:scale-[0.97]
  transition-all duration-150
">
```

**Micro-interaction:** `active:scale-[0.97]` memberikan efek "tertekan" saat di-klik.

### 4.2 Input

```jsx
<input className="
  w-full px-3 py-2 text-sm rounded-md
  bg-white border border-border text-text-primary
  placeholder:text-text-disabled
  focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary
  transition-all duration-150
"/>
```

**State focus:** Ring violet transparan (30% opacity) muncul saat input aktif.

### 4.3 Badge

```jsx
// Status
const statusStyles = {
  todo:        "bg-primary-light text-primary-dark",
  in_progress: "bg-info-light text-info",
  done:        "bg-success-light text-success",
};

// Priority
const priorityStyles = {
  high:   "bg-danger-light text-danger",
  medium: "bg-warning-light text-warning",
  low:    "bg-success-light text-success",
};

<span className={cn(
  "inline-flex items-center gap-1 text-xs font-medium px-2.5 py-0.5 rounded-full",
  statusStyles[status]
)}>
```

### 4.4 Task Card

```jsx
<div className="
  bg-white border border-border rounded-xl p-4
  hover:shadow-md hover:-translate-y-0.5
  transition-all duration-200 ease-out
  cursor-pointer
">
  {/* Priority bar di sisi kiri */}
  <div className="flex gap-3">
    <div className={cn("w-1 rounded-full self-stretch", priorityBarColor[priority])} />
    <div className="flex-1">
      {/* content */}
    </div>
  </div>
</div>
```

**Hover effect:** Card sedikit terangkat (`-translate-y-0.5`) dan shadow muncul.

### 4.5 Sidebar Nav Item

```jsx
<NavLink
  to={href}
  className={({ isActive }) => cn(
    "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium",
    "transition-all duration-150",
    isActive
      ? "bg-primary-light text-primary-dark"
      : "text-text-secondary hover:bg-gray-100 hover:text-text-primary"
  )}
>
  <Icon size={18} />
  {/* Teks tersembunyi saat collapsed */}
  <span className={cn(
    "transition-all duration-200 whitespace-nowrap overflow-hidden",
    isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100"
  )}>
    {label}
  </span>
</NavLink>
```

---

## 5. Dialog System

Setiap aksi penting menggunakan **Dialog/Modal** untuk konfirmasi atau input. Tidak ada perubahan state yang langsung terjadi tanpa feedback ke user.

### 5.1 Dialog yang Ada di Aplikasi

| Trigger | Dialog Type | Judul | Deskripsi |
|---|---|---|---|
| Klik "Login" | Form dialog | Sign in to Plannr | Form email + password |
| Klik "Register" | Form dialog | Create your account | Form nama + email + password |
| Klik "Logout" | Confirm dialog | Sign out? | Konfirmasi keluar |
| Klik "+ New task" | Form dialog | New task | Form lengkap buat task |
| Klik "Edit" di task | Form dialog | Edit task | Form isi ulang data task |
| Klik "Delete" di task | Confirm dialog | Delete task? | Konfirmasi hapus permanen |
| Klik "Mark as done" | (inline, tanpa dialog) | — | Update langsung di card |

### 5.2 Base Dialog Component

```jsx
// Menggunakan Radix UI Dialog atau implementasi manual dengan portal
<Dialog open={open} onOpenChange={setOpen}>
  <DialogContent
    className="
      fixed z-50 bg-white rounded-2xl shadow-xl
      // Desktop: centered modal
      md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2
      md:w-full md:max-w-[480px]
      // Mobile: bottom sheet
      bottom-0 left-0 right-0 rounded-b-none rounded-t-2xl
      md:bottom-auto
      // Animasi (lihat Section 6)
    "
  >
    <DialogHeader>
      <DialogTitle />
      <DialogClose />
    </DialogHeader>
    <DialogBody>
      {children}
    </DialogBody>
    <DialogFooter>
      <Button variant="ghost" onClick={onClose}>Cancel</Button>
      <Button variant="primary" onClick={onConfirm}>Confirm</Button>
    </DialogFooter>
  </DialogContent>
  <DialogOverlay className="fixed inset-0 bg-overlay z-40" />
</Dialog>
```

### 5.3 Confirm Dialog (Logout & Delete)

```jsx
// Digunakan untuk: Logout, Delete Task
<ConfirmDialog
  open={open}
  title="Delete task?"
  description="This task will be permanently deleted. This action cannot be undone."
  confirmLabel="Delete"
  confirmVariant="danger"
  onConfirm={handleDelete}
  onCancel={() setOpen(false)}
/>
```

Visual:
- Icon besar di atas (trash / logout icon) dalam circle background
- Judul bold, deskripsi muted
- Footer: [Cancel] [Confirm dengan warna danger/primary]

### 5.4 Form Dialog (Task & Auth)

Layout form dialog:
```
┌────────────────────────────────┐
│  Judul dialog          [×]    │
├────────────────────────────────┤
│  Label                         │
│  [Input field              ]  │
│                                │
│  Label                         │
│  [Input field              ]  │
│                                │
│  [Cancel]          [Save]      │
└────────────────────────────────┘
```

Untuk **Login Dialog:**
```
┌────────────────────────────────┐
│  Sign in to Plannr     [×]    │
├────────────────────────────────┤
│  [Logo + nama kecil]           │
│                                │
│  Email                         │
│  [email@example.com        ]  │
│                                │
│  Password                      │
│  [••••••••••             👁]  │
│                                │
│  [Sign in →              ]    │  ← Full width button
│                                │
│  Don't have an account?        │
│  [Create one]                  │
└────────────────────────────────┘
```

Untuk **Logout Confirm Dialog:**
```
┌────────────────────────────────┐
│  [  👋  ]                     │  ← Icon besar di tengah atas
│  Sign out?             [×]    │
│  You'll need to sign in again. │
│                                │
│  [Stay]           [Sign out]  │
└────────────────────────────────┘
```

---

## 6. Transition & Animation System

Setiap interaksi memiliki animasi yang membuat aplikasi terasa hidup namun tidak mengganggu.

### 6.1 Timing Functions

```css
:root {
  --ease-spring:  cubic-bezier(0.34, 1.56, 0.64, 1);  /* bounce sedikit */
  --ease-smooth:  cubic-bezier(0.4, 0, 0.2, 1);        /* material ease */
  --ease-out:     cubic-bezier(0, 0, 0.2, 1);           /* decelerate */
  --ease-in:      cubic-bezier(0.4, 0, 1, 1);           /* accelerate */

  --duration-fast:   100ms;
  --duration-normal: 200ms;
  --duration-slow:   300ms;
  --duration-page:   250ms;
}
```

### 6.2 Transition Per Elemen

| Elemen | Transition | Durasi | Easing |
|---|---|---|---|
| Button hover | bg, scale | 150ms | ease-smooth |
| Button click | scale 0.97 | 100ms | ease-in |
| Input focus | border, ring | 150ms | ease-smooth |
| Card hover | shadow, translateY | 200ms | ease-out |
| Sidebar expand/collapse | width, opacity | 300ms | ease-smooth |
| Sidebar drawer (mobile) | translateX | 300ms | ease-out |
| Backdrop | opacity | 200ms | ease-smooth |
| Dialog open | scale + opacity | 250ms | ease-spring |
| Dialog close | scale + opacity | 150ms | ease-in |
| Page transition | opacity + translateY | 250ms | ease-out |
| Toast in | translateX | 300ms | ease-spring |
| Toast out | opacity + translateX | 200ms | ease-in |
| Task card add | scale + opacity | 200ms | ease-spring |
| Task card delete | height + opacity | 250ms | ease-in |
| Status badge change | scale flash | 200ms | ease-spring |
| Skeleton loading | shimmer infinite | 1500ms | linear |

### 6.3 Page Transition

Gunakan React Router + wrapper komponen untuk page transition:

```jsx
// PageTransition.jsx
const pageVariants = {
  initial: { opacity: 0, y: 12 },
  enter:   { opacity: 1, y: 0 },
  exit:    { opacity: 0, y: -8 },
};

// Bisa pakai Framer Motion:
<AnimatePresence mode="wait">
  <motion.div
    key={location.pathname}
    variants={pageVariants}
    initial="initial"
    animate="enter"
    exit="exit"
    transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
  >
    {children}
  </motion.div>
</AnimatePresence>
```

Atau pakai CSS pure (tanpa library):
```css
/* Masuk */
@keyframes pageIn {
  from { opacity: 0; transform: translateY(12px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* Keluar */
@keyframes pageOut {
  from { opacity: 1; transform: translateY(0); }
  to   { opacity: 0; transform: translateY(-8px); }
}

.page-enter { animation: pageIn 250ms var(--ease-out) both; }
.page-exit  { animation: pageOut 150ms var(--ease-in) both; }
```

### 6.4 Dialog Animation

```css
/* Dialog masuk (Desktop - scale dari tengah) */
@keyframes dialogIn {
  from { opacity: 0; transform: translate(-50%, -50%) scale(0.95); }
  to   { opacity: 1; transform: translate(-50%, -50%) scale(1); }
}

/* Dialog masuk (Mobile - slide dari bawah) */
@keyframes sheetIn {
  from { opacity: 0; transform: translateY(100%); }
  to   { opacity: 1; transform: translateY(0); }
}

/* Dialog keluar */
@keyframes dialogOut {
  from { opacity: 1; transform: translate(-50%, -50%) scale(1); }
  to   { opacity: 0; transform: translate(-50%, -50%) scale(0.97); }
}

.dialog-enter { animation: dialogIn 250ms var(--ease-spring) both; }
.dialog-exit  { animation: dialogOut 150ms var(--ease-in) both; }

@media (max-width: 767px) {
  .dialog-enter { animation: sheetIn 300ms var(--ease-out) both; }
}
```

### 6.5 Sidebar Animation

```css
/* Width transition saat collapse/expand */
.sidebar {
  transition: width 300ms cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
}

/* Teks label di nav item */
.nav-label {
  transition: opacity 150ms ease, width 250ms ease;
  white-space: nowrap;
}
.sidebar-collapsed .nav-label {
  opacity: 0;
  width: 0;
}

/* Drawer (mobile) */
.sidebar-drawer {
  transition: transform 300ms cubic-bezier(0, 0, 0.2, 1);
}
.sidebar-drawer.closed {
  transform: translateX(-100%);
}
```

### 6.6 Task Card Animations

```css
/* Task baru ditambahkan — muncul dari atas */
@keyframes taskIn {
  from { opacity: 0; transform: scale(0.97) translateY(-8px); }
  to   { opacity: 1; transform: scale(1) translateY(0); }
}

/* Task dihapus — collapse tinggi */
@keyframes taskOut {
  from { opacity: 1; max-height: 200px; }
  to   { opacity: 0; max-height: 0; padding: 0; margin: 0; }
}

.task-card-enter { animation: taskIn 200ms var(--ease-spring) both; }
.task-card-exit  { animation: taskOut 250ms var(--ease-in) both; overflow: hidden; }
```

### 6.7 Toast Notification

```jsx
// Posisi: pojok kanan bawah (desktop), bawah tengah (mobile)
// Gunakan React Hot Toast atau Sonner

// Konfigurasi Sonner (direkomendasikan):
<Toaster
  position="bottom-right"
  toastOptions={{
    duration: 3000,
    style: {
      borderRadius: '10px',
      fontSize: '14px',
      fontFamily: 'Inter, system-ui, sans-serif',
    },
  }}
/>

// Pemanggilan:
toast.success('Task created!');
toast.error('Something went wrong.');
toast.loading('Saving...');
```

---

## 7. Halaman & Layout Detail

### 7.1 Login / Register Page

Halaman auth dibuat sebagai **full-page**, bukan dialog (khusus route `/login` dan `/register`).

```
┌─────────────────────────────────────┐
│                                     │
│         [Logo + Plannr]             │
│      Plan better. Do more.          │
│                                     │
│  ┌───────────────────────────────┐  │
│  │     Sign in to your account  │  │
│  │                               │  │
│  │  Email                        │  │
│  │  [                          ] │  │
│  │                               │  │
│  │  Password                     │  │
│  │  [                       👁 ] │  │
│  │                               │  │
│  │  [     Sign in →           ]  │  │
│  │                               │  │
│  │  Don't have an account?       │  │
│  │  Create one →                 │  │
│  └───────────────────────────────┘  │
│                                     │
└─────────────────────────────────────┘
```

Catatan:
- Background: `--color-bg` (#FAFAF9), bukan putih polos
- Card form: white, shadow-lg, border-radius: 20px
- Logo animate masuk dengan delay kecil sebelum form
- Transisi antara Login ↔ Register: fade + translateY

### 7.2 Dashboard Page

```
┌─ Sidebar ─┬───────────────────────────────────────┐
│           │  [Header: "Dashboard"  ] [+ New Task]  │
│  Logo     │                                        │
│  ─────    │  ┌──────┐ ┌──────┐ ┌──────┐           │
│  Dash.    │  │  12  │ │   5  │ │   2  │           │
│  Tasks    │  │Total │ │ Done │ │Overdu│           │
│  Upcoming │  └──────┘ └──────┘ └──────┘           │
│  ─────    │                                        │
│  Settings │  [Filter bar: Status | Priority | 🔍] │
│           │                                        │
│  ─────    │  ┌────────────────────────────────┐   │
│  [Avatar] │  │ Task card                       │   │
│  [Logout] │  └────────────────────────────────┘   │
│           │  ┌────────────────────────────────┐   │
│           │  │ Task card                       │   │
│           │  └────────────────────────────────┘   │
└───────────┴────────────────────────────────────────┘
```

Mobile layout (sidebar tersembunyi):
```
┌─────────────────────────────────┐
│ [☰] Plannr              [+ ]   │  ← Topbar
├─────────────────────────────────┤
│ ┌──────┐ ┌──────┐ ┌──────┐    │
│ │  12  │ │   5  │ │   2  │    │
│ └──────┘ └──────┘ └──────┘    │
│                                 │
│ [All] [Todo] [In Progress]      │  ← Filter chips scrollable
│                                 │
│ ┌───────────────────────────┐  │
│ │ Task card                  │  │
│ └───────────────────────────┘  │
└─────────────────────────────────┘
```

### 7.3 Sidebar Detail

```
┌─────────────────────┐
│  ┌──┐  Plannr   [<] │  ← Toggle button
│  └──┘               │
├─────────────────────┤
│  Layout             │
│  ▶ Dashboard        │  ← Active item (bg primary-light)
│    My Tasks         │
│    Upcoming         │
├─────────────────────┤
│  Preferences        │
│    Settings         │
├─────────────────────┤
│  [Avatar] Name      │
│           Logout →  │
└─────────────────────┘
```

Saat **collapsed** (desktop):
```
┌────┐
│ ⊞  │  ← Logo icon saja
├────┤
│ 📊 │  ← Hanya icon dengan tooltip on hover
│ ✓  │
│ 📅 │
├────┤
│ ⚙️ │
├────┤
│ 👤 │
└────┘
```

---

## 8. Responsive Utility Classes (Tailwind)

Shorthand yang sering dipakai di project ini:

```js
// tailwind.config.js — extend utilities
theme: {
  extend: {
    colors: {
      primary: {
        DEFAULT: '#7F77DD',
        hover:   '#6E65CC',
        light:   '#EEEDFE',
        dark:    '#534AB7',
        900:     '#26215C',
      },
      accent:  '#D85A30',
      success: '#1D9E75',
      warning: '#BA7517',
      danger:  '#E24B4A',
    },
    borderRadius: {
      xl:  '16px',
      '2xl': '20px',
    },
    boxShadow: {
      card: '0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
      'card-hover': '0 4px 12px rgba(0,0,0,0.08), 0 2px 4px rgba(0,0,0,0.04)',
      dialog: '0 20px 48px rgba(0,0,0,0.14)',
    },
    transitionTimingFunction: {
      spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
      smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
    },
  },
}
```

---

## 9. Package Rekomendasi untuk Animasi & UI

| Package | Kegunaan | Install |
|---|---|---|
| **Framer Motion** | Page transitions, mount/unmount animations | `npm i framer-motion` |
| **Sonner** | Toast notifications (modern, ringan) | `npm i sonner` |
| **Radix UI** | Dialog, Dropdown, Tooltip headless | `npm i @radix-ui/react-dialog` |
| **class-variance-authority** | Varian komponen (cva) | `npm i class-variance-authority` |
| **clsx + tailwind-merge** | Conditional class names | `npm i clsx tailwind-merge` |

```js
// utils/cn.js — wajib ada di project
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
```

---

## 10. Accessibility

- Semua dialog punya `aria-modal`, `role="dialog"`, dan focus trap
- Semua icon-only button punya `aria-label`
- Color contrast minimal 4.5:1 (WCAG AA)
- Keyboard navigable: Tab, Esc (tutup dialog), Enter (submit)
- Focus ring visible: `focus-visible:ring-2 focus-visible:ring-primary/50`
- Sidebar collapsed: tooltip muncul saat hover ikon (`title` atau Radix Tooltip)

---

## 11. Dark Mode (Future)

Dark mode tidak diimplementasi di versi pertama. Arsitektur CSS variable sudah siap untuk ditambahkan:

```css
/* Tinggal tambahkan ini di versi berikutnya */
@media (prefers-color-scheme: dark) {
  :root {
    --color-text-primary:   #F0EFED;
    --color-text-secondary: #A09E9B;
    --color-border:         #2E2D2B;
    --color-bg:             #1A1917;
    --color-surface:        #242320;
  }
}
```

---

*DESIGN.md — Plannr v1.0*  
*Plan better. Do more.*
