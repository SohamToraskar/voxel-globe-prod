# Changelog

All notable changes to **Voxel Globe** (`voxelglobe.tech`) are documented here.
This project follows [Semantic Versioning](https://semver.org/):
- **Patch (`v1.0.x`)**: Small fixes, styling tweaks, copy updates
- **Minor (`v1.x.0`)**: New features, landmarks, quests, or backend capabilities
- **Major (`vX.0.0`)**: Large architectural shifts or major milestones

## [1.0.0] - 2026-12-15
### Added
- Production launch on `https://voxelglobe.tech` (Ubuntu 24.04 VPS, Caddy auto-HTTPS, PostgreSQL 16, Node.js 22).
- Explorer Passport accounts with cloud-synced badges, quests, quizzes, XP ledger, live community feed, likes, and global leaderboard.
- Automated GitHub Actions CI/CD deploying `main` to production VPS.
- Synchronized semver versioning across frontend HUD badge, `/api/health`, `CHANGELOG.md`, and Git tags.
