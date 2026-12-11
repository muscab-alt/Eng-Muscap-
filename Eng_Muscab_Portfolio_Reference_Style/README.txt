ENG MUSCAB PORTFOLIO — PHP / MYSQL + LIVE PUBLIC GITHUB PROJECTS
================================================================
DESIGN
- Dark navy / blue neon portfolio inspired by the supplied reference image.
- Eng Muscab branding and supplied portrait.
- About, Interests, Skills, Projects, Journey, Goals and Contact sections.

GITHUB PROJECTS
- Portfolio fetches https://api.github.com/users/muscab-alt/repos?per_page=100&sort=updated
- Only public repositories are displayed. Private repositories are excluded.
- Forks are excluded from the displayed project list.
- Repository name, description, language, stars, updated date and direct link are shown.
- Requires internet access in the visitor's browser. GitHub's public API may rate-limit anonymous requests.

RUN WITH XAMPP
1. Copy this folder to C:\xampp\htdocs\Eng_Muscab_Portfolio
2. Start Apache and MySQL in XAMPP.
3. Open http://localhost/phpmyadmin
4. Import database.sql (creates eng_muscab_portfolio and messages table).
5. Open http://localhost/Eng_Muscab_Portfolio/index.php
6. Contact form messages are saved in the MySQL messages table.

DATABASE
Edit config.php if your MySQL username/password differs from the XAMPP defaults.

PROFILE IMAGE
assets/muscab-profile.jpg

GITHUB PROFILE
https://github.com/muscab-alt

PAGE-LOAD ANIMATION
-------------------
A full-screen Eng Muscab intro loader is included. It fades away when the page has loaded, then the hero text and profile photo animate into view. The loader HTML is immediately after the opening <body> tag in index.php; its styles are at the bottom of style.css; its behavior is at the top of script.js.
