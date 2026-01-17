# 📁 Project File Structure & Overview

Dokumentasi lengkap struktur file dan directory project Undangan Digital.

---

## 📊 Project Statistics

- **Total Components**: 4
- **Total Pages**: 10
- **Total API Routes**: 8
- **Total Utilities**: 3 files (types, store, utils)
- **Documentation Files**: 7
- **Configuration Files**: 5

---

## 🗂️ Complete File Structure

```
undangan/
│
├── 📄 Configuration Files
│   ├── package.json              # Dependencies dan scripts
│   ├── tsconfig.json             # TypeScript configuration
│   ├── next.config.js            # Next.js configuration
│   ├── tailwind.config.ts        # Tailwind CSS configuration
│   ├── postcss.config.js         # PostCSS configuration
│   ├── .eslintrc.json            # ESLint rules
│   └── .env.local                # Environment variables
│
├── 📚 Documentation Files
│   ├── README.md                 # Main project documentation
│   ├── QUICKSTART.md             # Quick start guide
│   ├── INSTALLATION.md           # Installation guide
│   ├── DEVELOPMENT.md            # Development guide & checklist
│   ├── API.md                    # API documentation
│   ├── DATABASE.md               # Database schema documentation
│   ├── DEPLOYMENT.md             # Deployment & learning resources
│   └── PROJECT_SUMMARY.md        # Project summary (this file)
│
├── 📁 pages/                     # Next.js pages & routes
│   ├── _app.tsx                  # App wrapper (import globals.css)
│   ├── _document.tsx             # HTML document structure
│   ├── index.tsx                 # 🏠 Home page (landing page)
│   ├── create.tsx                # ✏️ Create invitation page
│   ├── editor.tsx                # 🎨 Invitation editor page
│   ├── dashboard.tsx             # 📊 Dashboard page
│   ├── templates.tsx             # 🎭 Template gallery page
│   ├── login.tsx                 # 🔐 Login page
│   ├── register.tsx              # 📝 Register page
│   │
│   ├── 📁 undangan/              # Dynamic route untuk undangan publik
│   │   └── [id].tsx              # 👁️ Public invitation page
│   │
│   └── 📁 api/                   # API routes
│       ├── 📁 auth/
│       │   ├── login.ts          # POST /api/auth/login
│       │   └── register.ts       # POST /api/auth/register
│       │
│       ├── 📁 invitations/
│       │   ├── index.ts          # GET/POST /api/invitations
│       │   └── [id].ts           # GET/PUT/DELETE /api/invitations/[id]
│       │
│       └── rsvp.ts               # POST /api/rsvp
│
├── 📁 components/                # Reusable React components
│   ├── Header.tsx                # Navigation header component
│   ├── Footer.tsx                # Page footer component
│   ├── InvitationCard.tsx        # Invitation card component
│   └── ShareModal.tsx            # Share modal component
│
├── 📁 lib/                       # Utility functions & store
│   ├── types.ts                  # TypeScript interfaces & types
│   ├── store.ts                  # Zustand store for state management
│   └── utils.ts                  # Helper functions & templates data
│
├── 📁 styles/                    # Global styles
│   └── globals.css               # Tailwind CSS + custom styles
│
├── 📁 public/                    # Static files
│   ├── favicon.ico               # Website favicon
│   └── (images, fonts, etc.)
│
├── 📁 models/                    # Database models (ready for mongoose)
│   └── (akan diisi saat backend integration)
│
└── 🛠️ Other Files
    └── .gitignore                # Git ignore rules
```

---

## 📄 File Details

### Configuration Files

| File                 | Purpose                                   |
| -------------------- | ----------------------------------------- |
| `package.json`       | Dependencies, scripts, project metadata   |
| `tsconfig.json`      | TypeScript compiler options               |
| `next.config.js`     | Next.js build configuration               |
| `tailwind.config.ts` | Tailwind CSS theme & plugins              |
| `postcss.config.js`  | PostCSS plugins configuration             |
| `.eslintrc.json`     | ESLint rules & extends                    |
| `.env.local`         | Environment variables (local development) |
| `.gitignore`         | Files to ignore in git                    |

### Pages (10 total)

#### Public Pages

| Page       | Route            | Purpose                            |
| ---------- | ---------------- | ---------------------------------- |
| Home       | `/`              | Landing page dengan fitur overview |
| Templates  | `/templates`     | Galeri template dengan filter      |
| Invitation | `/undangan/[id]` | Public undangan display + RSVP     |

#### User Pages

| Page      | Route        | Purpose                           |
| --------- | ------------ | --------------------------------- |
| Create    | `/create`    | Buat undangan baru                |
| Editor    | `/editor`    | Edit undangan dengan live preview |
| Dashboard | `/dashboard` | Manage semua undangan user        |

#### Auth Pages

| Page     | Route       | Purpose           |
| -------- | ----------- | ----------------- |
| Login    | `/login`    | User login        |
| Register | `/register` | User registration |

#### App Pages

| Page        | Route            | Purpose                    |
| ----------- | ---------------- | -------------------------- |
| App Wrapper | `/_app.tsx`      | Provider untuk seluruh app |
| Document    | `/_document.tsx` | HTML structure             |

### API Routes (8 total)

#### Authentication

| Route                | Method | Purpose           |
| -------------------- | ------ | ----------------- |
| `/api/auth/login`    | POST   | User login        |
| `/api/auth/register` | POST   | User registration |

#### Invitations

| Route                   | Method | Purpose                  |
| ----------------------- | ------ | ------------------------ |
| `/api/invitations`      | GET    | Get all user invitations |
| `/api/invitations`      | POST   | Create new invitation    |
| `/api/invitations/[id]` | GET    | Get specific invitation  |
| `/api/invitations/[id]` | PUT    | Update invitation        |
| `/api/invitations/[id]` | DELETE | Delete invitation        |

#### RSVP

| Route       | Method | Purpose              |
| ----------- | ------ | -------------------- |
| `/api/rsvp` | POST   | Submit RSVP response |

### Components (4 total)

| Component            | Props                                 | Purpose                       |
| -------------------- | ------------------------------------- | ----------------------------- |
| `Header.tsx`         | -                                     | Navigation & branding         |
| `Footer.tsx`         | -                                     | Footer dengan links           |
| `InvitationCard.tsx` | invitation, onEdit, onDelete, onShare | Card untuk display invitation |
| `ShareModal.tsx`     | isOpen, invitationId, onClose         | Modal untuk sharing           |

### Utilities

| File       | Exports                                                                     |
| ---------- | --------------------------------------------------------------------------- |
| `types.ts` | Invitation, Guest, RSVPResponse, User, Template interfaces                  |
| `store.ts` | useInvitationStore (Zustand hook)                                           |
| `utils.ts` | INVITATION_TEMPLATES, formatDate, formatTime, generateShareUrl, validations |

### Styles

| File          | Purpose                                    |
| ------------- | ------------------------------------------ |
| `globals.css` | Global Tailwind + custom component classes |

---

## 🔄 Dependencies Tree

```
next@14
  ├── react@18
  ├── react-dom@18
  └── typescript@5

tailwindcss@3
  ├── postcss@8
  └── autoprefixer@10

zustand@4
  └── (store management)

react-hot-toast@2
  └── (notifications)

uuid@9
  └── (ID generation)

axios@1
  └── (HTTP requests)

html2pdf@0
  └── (PDF export - optional)
```

---

## 📊 Lines of Code (LOC) Statistics

| Category      | Files  | Approx LOC |
| ------------- | ------ | ---------- |
| Components    | 4      | 800        |
| Pages         | 10     | 2,500      |
| API Routes    | 8      | 400        |
| Utilities     | 3      | 600        |
| Styles        | 1      | 100        |
| Configuration | 7      | 300        |
| **Total**     | **33** | **~4,700** |

---

## 🚀 How to Navigate the Project

### 1. **Getting Started**

- Read [QUICKSTART.md](./QUICKSTART.md)
- Read [INSTALLATION.md](./INSTALLATION.md)

### 2. **Understanding Structure**

- Check [pages/](./pages) untuk semua halaman
- Check [components/](./components) untuk reusable components
- Check [lib/](./lib) untuk utilities

### 3. **Development Workflow**

```
1. Read QUICKSTART.md
2. npm install
3. npm run dev
4. Explore pages di browser
5. Check DEVELOPMENT.md untuk next steps
```

### 4. **Backend Integration**

- Refer [DATABASE.md](./DATABASE.md) untuk schema
- Refer [API.md](./API.md) untuk endpoints
- Check [pages/api/](./pages/api) untuk route skeleton

### 5. **Deployment**

- Refer [DEPLOYMENT.md](./DEPLOYMENT.md)
- Follow deployment steps

---

## 📝 Documentation Hierarchy

```
README.md (Main overview)
    │
    ├─→ QUICKSTART.md (Get started quickly)
    ├─→ INSTALLATION.md (Installation steps)
    ├─→ DEVELOPMENT.md (Development guide)
    │
    ├─→ API.md (API documentation)
    ├─→ DATABASE.md (Database schema)
    │
    └─→ DEPLOYMENT.md (Deployment guide)
```

---

## 🎯 Common Development Tasks

### Find a Page

→ Check `/pages`

### Find a Component

→ Check `/components`

### Find a Utility Function

→ Check `/lib/utils.ts`

### Find TypeScript Types

→ Check `/lib/types.ts`

### Find State Management Logic

→ Check `/lib/store.ts`

### Find API Routes

→ Check `/pages/api`

### Find Global Styles

→ Check `/styles/globals.css`

### Find Environment Variables

→ Check `.env.local`

---

## 🔐 Security Note

**Protected Files** (should not be committed):

- `.env.local` - Contains secrets
- `node_modules/` - Dependencies
- `.next/` - Build cache

**Already in .gitignore**

---

## 📦 Package.json Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run start     # Start production server
npm run lint      # Run ESLint
```

---

## 🎓 Learning Path

### Beginner (Frontend Only)

1. Read QUICKSTART.md
2. Run `npm run dev`
3. Explore `/pages` dan `/components`
4. Modify styling in `styles/globals.css`
5. Add new pages

### Intermediate (Full Stack)

1. Understand `/pages/api` structure
2. Read API.md
3. Read DATABASE.md
4. Setup MongoDB
5. Implement API endpoints

### Advanced (Deployment & Scale)

1. Read DEPLOYMENT.md
2. Setup CI/CD pipeline
3. Configure monitoring
4. Implement caching
5. Optimize performance

---

## 💡 Tips

1. **TypeScript**: Gunakan strict mode, jangan `any`
2. **Components**: Keep components reusable dan small
3. **Styles**: Use Tailwind classes, avoid inline CSS
4. **Git**: Commit frequently dengan meaningful messages
5. **Testing**: Test di `localhost:3000` regularly
6. **Documentation**: Update docs saat menambah features

---

## 🤝 Contributing

Ketika menambah file baru:

1. Follow existing naming conventions
2. Add JSDoc comments
3. Update this documentation
4. Test locally
5. Commit dengan deskriptif

---

## 📞 Quick Reference

- **Main Site**: http://localhost:3000
- **Dashboard**: http://localhost:3000/dashboard
- **Create**: http://localhost:3000/create
- **Editor**: http://localhost:3000/editor
- **Templates**: http://localhost:3000/templates

---

**Generated**: January 17, 2026  
**Last Updated**: January 17, 2026  
**Status**: ✅ Complete MVP Structure
