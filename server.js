const express    = require("express");
const path       = require("path");
const fs         = require("fs");
const session    = require("express-session");
const bcrypt     = require("bcrypt");
const rateLimit  = require("express-rate-limit");
const multer     = require("multer");

const app  = express();
const PORT = process.env.PORT || 3000;

const ADMIN_USER  = "nadensoliman14";
const ADMIN_HASH  = bcrypt.hashSync("HossamTamer14", 12);
const LINKS_FILE  = path.join(__dirname, "data", "links.json");
const MUSIC_FILE  = path.join(__dirname, "data", "music.json");
const MUSIC_DIR   = path.join(__dirname, "public", "music");

// ─── Init data folder ────────────────────────────────────────────────
if (!fs.existsSync(path.join(__dirname, "data"))) fs.mkdirSync(path.join(__dirname, "data"));
if (!fs.existsSync(MUSIC_DIR)) fs.mkdirSync(MUSIC_DIR, { recursive: true });

if (!fs.existsSync(LINKS_FILE)) {
  fs.writeFileSync(LINKS_FILE, JSON.stringify([
    { id: 1, label: "TikAlert Donation", url: "https://tikalert-eg.com/Nody",     color: "tikalert" },
    { id: 2, label: "Donation $",        url: "https://creators.sa/nodyp",         color: "donation" },
    { id: 3, label: "WhatsApp Channel",  url: "https://www.whatsapp.com/channel/0029Vb41mJVElagxEkpaqi47", color: "whatsapp" },
    { id: 4, label: "Discord",           url: "https://discord.gg/tjZBsBn9",       color: "discord"  },
    { id: 5, label: "TikTok",            url: "https://www.tiktok.com/@nodypc",    color: "tiktok"   }
  ], null, 2));
}

if (!fs.existsSync(MUSIC_FILE)) {
  fs.writeFileSync(MUSIC_FILE, JSON.stringify({
    active: "song1.mp3",
    songs: [
      { id: "song1.mp3", name: "Alec Benjamin - Let Me Down Slowly" },
      { id: "song2.mp3", name: "عبدالله بن شايق - قالت تذكر من معك" }
    ]
  }, null, 2));
}

// ─── Multer — رفع ملفات صوتية ────────────────────────────────────────
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, MUSIC_DIR),
  filename:    (req, file, cb) => {
    const safe = "song_" + Date.now() + ".mp3";
    cb(null, safe);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "audio/mpeg" || file.mimetype === "audio/mp3" || file.originalname.endsWith(".mp3")) {
      cb(null, true);
    } else {
      cb(new Error("MP3 only"));
    }
  }
});

// ─── Middleware ───────────────────────────────────────────────────────
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: "nodypc_$3cr3t_k3y_!2024#xZ",
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 1000 * 60 * 60 * 3, httpOnly: true, sameSite: "strict" }
}));
app.use(express.static(path.join(__dirname, "public")));

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  skipSuccessfulRequests: true
});

function auth(req, res, next) {
  if (req.session && req.session.admin) return next();
  res.redirect("/admin/login");
}

// ─── Admin Auth ───────────────────────────────────────────────────────
app.get("/admin/login", (req, res) => {
  if (req.session && req.session.admin) return res.redirect("/admin");
  res.sendFile(path.join(__dirname, "admin", "login.html"));
});

app.post("/admin/login", loginLimiter, async (req, res) => {
  await new Promise(r => setTimeout(r, 400));
  const userOk = req.body.username === ADMIN_USER;
  const passOk = await bcrypt.compare(req.body.password || "", ADMIN_HASH);
  if (userOk && passOk) {
    req.session.admin = true;
    return res.redirect("/admin");
  }
  res.redirect("/admin/login?error=1");
});

app.get("/admin/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/admin/login");
});

app.get("/admin", auth, (req, res) => {
  res.sendFile(path.join(__dirname, "admin", "dashboard.html"));
});

// ─── Links API ────────────────────────────────────────────────────────
app.get("/api/links", (req, res) => {
  res.json(JSON.parse(fs.readFileSync(LINKS_FILE)));
});

app.post("/api/links", auth, (req, res) => {
  const links = JSON.parse(fs.readFileSync(LINKS_FILE));
  links.push({ id: Date.now(), label: String(req.body.label||"").slice(0,100), url: String(req.body.url||"").slice(0,500), color: String(req.body.color||"default").slice(0,20) });
  fs.writeFileSync(LINKS_FILE, JSON.stringify(links, null, 2));
  res.json({ success: true });
});

app.put("/api/links/:id", auth, (req, res) => {
  let links = JSON.parse(fs.readFileSync(LINKS_FILE));
  links = links.map(l => l.id == req.params.id ? { ...l, label: String(req.body.label||l.label).slice(0,100), url: String(req.body.url||l.url).slice(0,500), color: String(req.body.color||l.color).slice(0,20) } : l);
  fs.writeFileSync(LINKS_FILE, JSON.stringify(links, null, 2));
  res.json({ success: true });
});

app.delete("/api/links/:id", auth, (req, res) => {
  let links = JSON.parse(fs.readFileSync(LINKS_FILE));
  links = links.filter(l => l.id != req.params.id);
  fs.writeFileSync(LINKS_FILE, JSON.stringify(links, null, 2));
  res.json({ success: true });
});

// ─── Music API ───────────────────────────────────────────────────────
app.get("/api/music", (req, res) => {
  res.json(JSON.parse(fs.readFileSync(MUSIC_FILE)));
});

app.post("/api/music/active", auth, (req, res) => {
  const music = JSON.parse(fs.readFileSync(MUSIC_FILE));
  const exists = music.songs.find(s => s.id === req.body.id);
  if (!exists) return res.status(404).json({ error: "not found" });
  music.active = req.body.id;
  fs.writeFileSync(MUSIC_FILE, JSON.stringify(music, null, 2));
  res.json({ success: true });
});

app.post("/api/music/upload", auth, upload.single("song"), (req, res) => {
  const music = JSON.parse(fs.readFileSync(MUSIC_FILE));
  const name  = String(req.body.name || req.file.originalname).slice(0, 100);
  music.songs.push({ id: req.file.filename, name });
  fs.writeFileSync(MUSIC_FILE, JSON.stringify(music, null, 2));
  res.json({ success: true, song: { id: req.file.filename, name } });
});

app.delete("/api/music/:id", auth, (req, res) => {
  const music  = JSON.parse(fs.readFileSync(MUSIC_FILE));
  const song   = music.songs.find(s => s.id === req.params.id);
  if (!song) return res.status(404).json({ error: "not found" });
  if (music.active === req.params.id) return res.status(400).json({ error: "cant_delete_active" });
  music.songs = music.songs.filter(s => s.id !== req.params.id);
  fs.writeFileSync(MUSIC_FILE, JSON.stringify(music, null, 2));
  const filePath = path.join(MUSIC_DIR, req.params.id);
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  res.json({ success: true });
});

// ─── Main ─────────────────────────────────────────────────────────────
app.get("/", (req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));

app.listen(PORT, () => {
  console.log(`✅ NodyPc → http://localhost:${PORT}`);
  console.log(`🔒 Admin  → http://localhost:${PORT}/admin`);
});
