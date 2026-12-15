# Changelog

All notable changes to **Voxel Globe** (`voxelglobe.tech`) are documented here.
This project follows [Semantic Versioning](https://semver.org/):
- **Patch (`v1.0.x`)**: Small fixes, styling tweaks, copy updates
- **Minor (`v1.x.0`)**: New features, landmarks, quests, or backend capabilities
- **Major (`vX.0.0`)**: Large architectural shifts or major milestones

## [1.1.0] - 2026-12-16
### Added
- Reddit-style **G/ Community Forums** across all 235 countries & territories plus `G/World` frontpage (Hot / New / Top sorting, 7 post flairs including `General`, scoped 3D landmark pinning, Join/Leave memberships, nested collapsible reply threads, and Fullscreen toggle).
- Auto-opening **Right-Side `G/<Country>` Drawer** when selecting any country on the 3D globe (with seamless handoff to 3D monument previews).
- **WebGL Render Pause** while full overlays are open (0% background GPU/CPU drain with instant resume).
- **Forum XP & Engagement System** with anti-spam daily caps, live XP toasts, Country Pioneer bonus (+40 XP), Best Answer selection (+60 XP), helpful voting (+2 XP), community join rewards (+10 XP), and daily check-ins.
- Unified **My Explorer Passport** & clickable public profiles with private **My Reward Log** + daily cap progress bars, **Mix-and-Match Voxel Avatar Studio** (with random starter avatars + Google photo toggle), searchable all-countries **Home Flag Picker**, and **First-Login Welcome Onboarding**.
- **Nice Share UI** with real shareable deep links (`/?g=<country>&post=<id>`), social share channels, and **15-minute time-limited editing** for own posts & replies.
- **3D Voxel Globe Boot Splash Screen**, shimmer loading skeletons, button spinners, and staggered card micro-animations.

## [1.0.0] - 2026-12-15
### Added
- Production launch on `https://voxelglobe.tech` (Ubuntu 24.04 VPS, Caddy auto-HTTPS, PostgreSQL 16, Node.js 22).
- Explorer Passport accounts with cloud-synced badges, quests, quizzes, XP ledger, live community feed, likes, and global leaderboard.
- Automated GitHub Actions CI/CD deploying `main` to production VPS.
- Synchronized semver versioning across frontend HUD badge, `/api/health`, `CHANGELOG.md`, and Git tags.
