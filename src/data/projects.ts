// Curated projects shown as featured cards (keep in step with the resume and CV; edit freely)
import type { ImageMetadata } from "astro";
import type { CuratedProject } from "../lib/types";
import dtsDocumentIntake from "../assets/screenshots/DTS/Document Intake.png";
import dtsGuestSubmission from "../assets/screenshots/DTS/Guest Submission.png";
import canvasIliganHomepage from "../assets/screenshots/CanvasIligan/homepage.png";
import canvasIliganSearchResults from "../assets/screenshots/CanvasIligan/search_results.png";
import rspDashboard from "../assets/screenshots/RSP/dashboard.png";
import rspDeliberation from "../assets/screenshots/RSP/Step 2_ Deliberation.png";
import animeTrackerHomepage from "../assets/screenshots/AnimeTracker/homepage.png";
import animeTrackerDashboard from "../assets/screenshots/AnimeTracker/dashboard.png";
import animeTrackerSearch from "../assets/screenshots/AnimeTracker/search.png";
import bitTorrentWindow from "../assets/screenshots/BitTorrent/window_screenshot.png";
import pounceDashboard from "../assets/screenshots/Pounce/dashboard.png";
import pounceLogIn from "../assets/screenshots/Pounce/Log in.png";

// Featured projects, in display order. Screenshots live in src/assets/screenshots/ and are imported above.
export const curatedProjects: CuratedProject[] = [
    {
        slug: "dts-prototype",
        title: "Document Tracking System (DTS)",
        summary: "Thesis prototype for DepEd Iligan, where I am lead developer on a team of three. It tracks physical documents by QR code across 15 departments and signs every step into a SHA-256 hash chain with Ed25519 keys, so an edit made directly in the database is detected and the document is frozen. Administrators get turnaround statistics, PDF and Excel reports, backups and a daily integrity check. First built in Laravel 12, then rewritten in plain PHP 8.3 and MySQL 8, with database transactions, row locking and a background worker.",
        stack: ["PHP 8.3", "MySQL 8", "JavaScript", "Tailwind CSS", "SHA-256", "Ed25519", "Nginx", "PHPUnit"],
        screenshots: [
            dtsDocumentIntake,
            dtsGuestSubmission,
        ],
        visibility: "public",
        repo: "MirkoLouis/DTS-Prototype",
    },
    {
        slug: "canvasiligan-ver3",
        title: "CanvasIligan",
        summary: "Semantic product search for local stores in Iligan City. A Python Flask service generates sentence-transformer embeddings and serves Faiss vector search with tiered keyword boosting, so results match the meaning of a query rather than its exact words. It sits behind a Node.js/Express API hardened with a Content Security Policy, tiered rate limiting and restricted CORS.",
        stack: ["Node.js", "Express", "Python", "Flask", "Faiss", "MySQL"],
        screenshots: [
            canvasIliganHomepage,
            canvasIliganSearchResults,
        ],
        visibility: "public",
        repo: "MirkoLouis/CanvasIligan-Ver3",
    },
    {
        slug: "recruitment-selection-process",
        title: "Recruitment Selection Process",
        summary: "Web system that digitizes DepEd Iligan's paper-based recruitment and selection process, built with a partner during my internship. Staff manage applicants, vacancies and evaluations through each step, generate notices and send them by email, and export reports to Excel. Applicants use a separate portal to apply, submit requirements and check their status. Staff sign-in uses JWT.",
        stack: ["Node.js", "Express", "MySQL", "JWT", "Handlebars", "Bootstrap"],
        screenshots: [
            rspDashboard,
            rspDeliberation,
        ],
        visibility: "public",
        repo: "MirkoLouis/Recruitment-Selection-Process",
    },
    {
        slug: "meerkos-anime-tracker",
        title: "Meerko's Anime Tracker",
        summary: "Anime tracking web application with JWT authentication, structured in MVC with service and middleware layers. Python scripts seed more than 15,000 records from the Jikan API, and custom MySQL indexes keep sorting and filtering fast at that volume.",
        stack: ["Node.js", "Express", "Handlebars", "MySQL", "JWT", "Python"],
        screenshots: [
            animeTrackerHomepage,
            animeTrackerDashboard,
            animeTrackerSearch,
        ],
        visibility: "public",
        repo: "MirkoLouis/Meerko-s-Anime-Tracker",
    },
    {
        slug: "meerko-bittorrent-client",
        title: "Meerko BitTorrent Client",
        summary: "Lightweight BitTorrent client built on libtorrent, with both a command-line and a graphical interface. It supports SOCKS5 proxies and stops seeding automatically at a 1.0 share ratio.",
        stack: ["Python", "libtorrent", "CLI", "GUI", "SOCKS5"],
        screenshots: [
            bitTorrentWindow,
        ],
        // Portrait window: show its top part when cropped
        objectPosition: "top",
        visibility: "public",
        repo: "MirkoLouis/Meerko-Bittorent-Client",
    },
    {
        slug: "pounce",
        title: "Pounce",
        summary: "Campus marketplace for student gigs, built as a proof of concept. Students post small jobs and other students claim them, which opens an end-to-end encrypted chat, so the database stores only encrypted messages. Gig updates and online status appear live over WebSockets, with Redis alongside MongoDB.",
        stack: ["React", "Node.js", "Express", "MongoDB", "Redis", "Socket.IO", "Tailwind CSS"],
        screenshots: [
            pounceDashboard,
            pounceLogIn,
        ],
        visibility: "public",
        repo: "MirkoLouis/Pounce",
    },
];

// Extra images shown only in the scrolling screenshot background, never on a card
export const showcaseScreenshots: ImageMetadata[] = [];
