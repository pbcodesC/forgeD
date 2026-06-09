import { NavLink, Route, Routes, Link, useParams } from 'react-router-dom';
import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Download,
  FileImage,
  FileOutput,
  FileStack,
  FileText,
  Layers3,
  ShieldCheck,
  Smartphone,
  Stamp,
  UploadCloud,
  Zap,
  RotateCw,
  Scissors,
  Archive,
} from 'lucide-react';

const tools = [
  { id: 'image-to-pdf', name: 'Image to PDF', blurb: 'Turn images into a portable PDF in a few clicks.', icon: FileImage },
  { id: 'pdf-to-word', name: 'PDF to Word', blurb: 'Export editable Word content without the usual hassle.', icon: FileText },
  { id: 'word-to-pdf', name: 'Word to PDF', blurb: 'Convert DOCX files into a clean, shareable document.', icon: FileOutput },
  { id: 'compress-pdf', name: 'Compress PDF', blurb: 'Trim file size while preserving presentation quality.', icon: Archive },
  { id: 'compress-image', name: 'Compress Image', blurb: 'Optimize image assets for fast sharing and storage.', icon: Layers3 },
  { id: 'merge-pdf', name: 'Merge PDF', blurb: 'Blend multiple pages into one polished PDF.', icon: FileStack },
  { id: 'split-pdf', name: 'Split PDF', blurb: 'Break a PDF into purposeful sections with ease.', icon: Scissors },
  { id: 'rotate-pdf', name: 'Rotate PDF', blurb: 'Correct page orientation in one simple step.', icon: RotateCw },
  { id: 'watermark-pdf', name: 'Watermark PDF', blurb: 'Apply a signature, mark, or brand to any file.', icon: Stamp },
];

const featureList = [
  [Zap, 'Fast Processing', 'Built for speed with a polished workflow and instant feedback.'],
  [ShieldCheck, 'Secure Files', 'A simple and trusted experience for everyday document work.'],
  [Download, 'Easy Downloads', 'Upload, convert, and download with minimal friction.'],
  [Smartphone, 'Mobile Friendly', 'Responsive layouts that feel sharp on any screen size.'],
];

function HomePage() {
  return (
    <main className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      <motion.section initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: 'easeOut' }} className="grid gap-8 rounded-[32px] border border-[rgba(193,154,107,0.15)] bg-[linear-gradient(135deg,#181818_0%,#121212_100%)] p-8 shadow-[0_18px_60px_rgba(0,0,0,0.45)] md:grid-cols-[1.1fr_0.9fr] md:p-10">
        <div className="space-y-6">
          <motion.span initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.05 }} className="inline-flex rounded-full border border-[rgba(193,154,107,0.18)] bg-[#141414] px-3 py-1 text-xs uppercase tracking-[0.25em] text-[#D4A373]">FAST  SIMPLE  RELIABLE</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.08 }} className="max-w-xl text-4xl font-semibold tracking-tight text-[#F5F5F5] md:text-6xl">Modern Document Tools</motion.h1>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.12 }} className="max-w-xl text-lg text-[#B0B0B0]">Convert, compress and organize files in seconds.</motion.p>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: 0.16 }} className="flex flex-wrap gap-3 pt-2">
            <motion.a whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} transition={{ type: 'spring', stiffness: 280, damping: 18 }} href="#tools" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#8B5E3C] px-5 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(139,94,60,0.35)] transition hover:bg-[#A06E4A]">Get Started <ArrowRight size={16} /></motion.a>
          </motion.div>
        </div>

        <motion.aside initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.35, delay: 0.18 }} className="rounded-[28px] border border-[rgba(193,154,107,0.18)] bg-[linear-gradient(145deg,#1F1F1F_0%,#151515_100%)] p-6 shadow-[0_16px_40px_rgba(0,0,0,0.35)]">
          <p className="text-xs uppercase tracking-[0.3em] text-[#D4A373]">ForgeD</p>
          <h2 className="mt-3 text-2xl font-semibold text-[#F5F5F5]">Convert, compress and organize documents effortlessly.</h2>
          <ul className="mt-6 space-y-4 text-sm text-[#B0B0B0]">
            <li className="rounded-2xl border border-[rgba(193,154,107,0.12)] bg-[#141414] p-4">Simple upload flow with instant conversion feedback.</li>
            <li className="rounded-2xl border border-[rgba(193,154,107,0.12)] bg-[#141414] p-4">Premium visual design built for trust and clarity.</li>
            <li className="rounded-2xl border border-[rgba(193,154,107,0.12)] bg-[#141414] p-4">Clean utility layout for a fast, professional experience.</li>
          </ul>
        </motion.aside>
      </motion.section>

      <section id="tools" className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-[#D4A373]">Tools</p>
            <h2 className="text-2xl font-semibold text-[#F5F5F5]">Launch a utility in one click</h2>
          </div>
          <Link to="/tools" className="text-sm font-semibold text-[#C19A6B] hover:text-[#F5F5F5]">View all tools →</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {tools.map((tool, index) => (
            <motion.div key={tool.id} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.25, delay: index * 0.04 }} whileHover={{ y: -4, borderColor: 'rgba(166,124,82,0.45)', boxShadow: '0 18px 40px rgba(0,0,0,0.42)' }} className="h-56 rounded-[28px] border border-[rgba(193,154,107,0.14)] bg-[#141414] p-5 shadow-[0_18px_60px_rgba(0,0,0,0.35)] transition duration-250">
              <Link to={`/tool/${tool.id}`} className="group block h-full">
              <div className="flex items-center justify-between gap-4">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#8B5E3C_0%,#C19A6B_100%)] text-[#0F0F0F] shadow-[0_10px_20px_rgba(139,94,60,0.25)]"><tool.icon size={18} /></span>
                <span className="text-xs uppercase tracking-[0.25em] text-[#C19A6B]">Tool</span>
              </div>
              <h3 className="mt-5 text-xl font-semibold text-[#F5F5F5]">{tool.name}</h3>
              <p className="mt-3 text-sm text-[#B0B0B0]">{tool.blurb}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#C19A6B] transition group-hover:text-[#F5F5F5]">Launch Tool <ArrowRight size={15} /></span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {featureList.map(([Icon, title, text], index) => (
          <motion.article initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.25, delay: index * 0.03 }} whileHover={{ y: -4, borderColor: 'rgba(166,124,82,0.45)' }} key={title} className="rounded-[28px] border border-[rgba(193,154,107,0.14)] bg-[#141414] p-6 shadow-[0_18px_60px_rgba(0,0,0,0.35)] transition duration-250 hover:bg-[#1A1A1A]">
            <div className="text-[#C19A6B]"><Icon size={22} /></div>
            <h3 className="mt-4 text-xl font-semibold text-[#F5F5F5]">{title}</h3>
            <p className="mt-3 text-sm text-[#B0B0B0]">{text}</p>
          </motion.article>
        ))}
      </section>
    </main>
  );
}

function ToolsPage() {
  return (
    <main className="space-y-8 animate-[fadeIn_0.45s_ease-out]">
      <motion.section initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.25 }} className="rounded-[32px] border border-[rgba(193,154,107,0.15)] bg-[#141414] p-8 shadow-[0_18px_60px_rgba(0,0,0,0.35)]">
        <p className="text-xs uppercase tracking-[0.3em] text-[#C19A6B]">All tools</p>
        <h1 className="mt-2 text-3xl font-semibold text-[#F5F5F5]">Everything you need, grouped cleanly</h1>
        <p className="mt-3 max-w-2xl text-[#B0B0B0]">Pick any utility and continue straight to the upload workspace without any dashboard clutter.</p>
      </motion.section>
      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {tools.map((tool, index) => (
          <motion.div key={tool.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.25, delay: index * 0.04 }} whileHover={{ y: -4, borderColor: 'rgba(166,124,82,0.45)', boxShadow: '0 18px 40px rgba(0,0,0,0.42)' }} className="h-52 rounded-[28px] border border-[rgba(193,154,107,0.14)] bg-[#141414] p-5 shadow-[0_18px_60px_rgba(0,0,0,0.35)] transition duration-250">
            <Link to={`/tool/${tool.id}`} className="block h-full">
            <div className="text-[#C19A6B]"><tool.icon size={18} /></div>
            <h3 className="mt-4 text-xl font-semibold text-[#F5F5F5]">{tool.name}</h3>
            <p className="mt-3 text-sm text-[#B0B0B0]">{tool.blurb}</p>
            </Link>
          </motion.div>
        ))}
      </section>
    </main>
  );
}

function AboutPage() {
  return (
    <main className="rounded-[32px] border border-[rgba(193,154,107,0.15)] bg-[#181818] p-8 shadow-[0_18px_60px_rgba(0,0,0,0.35)] animate-[fadeIn_0.45s_ease-out]">
      <p className="text-xs uppercase tracking-[0.3em] text-[#C19A6B]">About</p>
      <h1 className="mt-2 text-3xl font-semibold text-[#F5F5F5]">A premium document utility, built for clarity</h1>
      <p className="mt-4 max-w-3xl text-[#B0B0B0]">ForgeD is designed to feel like a polished startup product: minimal, reliable, and easy to trust. The interface focuses on the essentials — upload, convert, download — without unnecessary complexity.</p>
    </main>
  );
}

function ContactPage() {
  return (
    <main className="rounded-[32px] border border-[rgba(193,154,107,0.15)] bg-[#181818] p-8 shadow-[0_18px_60px_rgba(0,0,0,0.35)] animate-[fadeIn_0.45s_ease-out]">
      <p className="text-xs uppercase tracking-[0.3em] text-[#C19A6B]">Contact</p>
      <h1 className="mt-2 text-3xl font-semibold text-[#F5F5F5]">Need a hand or feedback?</h1>
      <p className="mt-4 text-[#B0B0B0]">Contact the ForgeD team at hello@forged.example for product questions, improvements, and collaboration ideas.</p>
    </main>
  );
}

function ToolPage({ toolId }) {
  const tool = useMemo(() => tools.find((item) => item.id === toolId) || tools[0], [toolId]);
  const [fileName, setFileName] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');
  const [downloadName, setDownloadName] = useState('converted.pdf');

  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    setSelectedFile(file);
    setFileName(file?.name || '');
    setReady(false);
    setErrorMessage('');
    setProgress(0);
    setDownloadUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return '';
    });
  };

  const handleConvert = async () => {
    if (!selectedFile) {
      setErrorMessage('Please choose an image before converting.');
      return;
    }

    if (tool.id !== 'image-to-pdf') {
      setErrorMessage('This demo currently connects the real conversion flow to Image to PDF only.');
      return;
    }

    setLoading(true);
    setReady(false);
    setErrorMessage('');
    setProgress(0);

    const interval = setInterval(() => {
      setProgress((prev) => (prev >= 90 ? 90 : prev + 10));
    }, 140);

    try {
      const formData = new FormData();
      formData.append('file', selectedFile);

      const response = await fetch('http://localhost:8000/api/image-to-pdf', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const text = await response.text();
        throw new Error(text || 'Conversion failed. Please try another image.');
      }

      const blob = await response.blob();
      const disposition = response.headers.get('content-disposition') || '';
      const match = disposition.match(/filename="?([^";]+)"?/i);
      const filename = match ? decodeURIComponent(match[1]) : 'converted.pdf';

      if (downloadUrl) URL.revokeObjectURL(downloadUrl);

      setDownloadUrl(URL.createObjectURL(blob));
      setDownloadName(filename);
      setProgress(100);
      setReady(true);
    } catch (error) {
      setReady(false);
      setErrorMessage(error.message || 'Conversion failed. Please try again.');
      setProgress(0);
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  const handleDownloadResult = () => {
    if (!downloadUrl) return;

    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = downloadName;
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <main className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] animate-[fadeIn_0.45s_ease-out]">
      <section className="rounded-[32px] border border-[rgba(193,154,107,0.15)] bg-[#181818] p-8 shadow-[0_18px_60px_rgba(0,0,0,0.35)]">
        <p className="text-xs uppercase tracking-[0.3em] text-[#C19A6B]">Tool workspace</p>
        <h1 className="mt-2 text-3xl font-semibold text-[#F5F5F5]">{tool.name}</h1>
        <p className="mt-3 text-[#B0B0B0]">Upload an image, convert it with the FastAPI backend, and download the generated PDF.</p>
        <div className="mt-6 rounded-[28px] border border-dashed border-[rgba(193,154,107,0.2)] bg-[#141414] p-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#8B5E3C_0%,#C19A6B_100%)] text-[#0F0F0F] shadow-[0_10px_25px_rgba(139,94,60,0.25)]"><UploadCloud size={22} /></div>
          <p className="mt-4 text-sm text-[#B0B0B0]">Drag & drop your file here or browse from your device.</p>
          <p className="mt-2 text-lg font-semibold text-[#F5F5F5]">{fileName || 'No file selected yet'}</p>
          <label className="mt-4 inline-flex cursor-pointer rounded-full bg-[#8B5E3C] px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(139,94,60,0.35)] hover:bg-[#A06E4A]">
            Browse File
            <input type="file" accept="image/png,image/jpeg,image/jpg" className="hidden" onChange={handleFileChange} />
          </label>
        </div>
      </section>

      <section className="rounded-[32px] border border-[rgba(193,154,107,0.15)] bg-[#181818] p-8 shadow-[0_18px_60px_rgba(0,0,0,0.35)]">
        <h2 className="text-xl font-semibold text-[#F5F5F5]">Convert and download</h2>
        <p className="mt-2 text-sm text-[#B0B0B0]">This workflow now calls the FastAPI backend for real Image to PDF conversion.</p>
        <div className="mt-6 rounded-[28px] border border-[rgba(193,154,107,0.14)] bg-[#141414] p-5">
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }} onClick={handleConvert} className="w-full rounded-2xl bg-[#8B5E3C] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(139,94,60,0.35)] transition hover:bg-[#A06E4A] disabled:cursor-not-allowed disabled:bg-[#3A2C21]" disabled={!selectedFile || loading}>{loading ? 'Converting…' : 'Convert'}</motion.button>
          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between text-sm text-[#B0B0B0]">
              <span>Progress</span>
              <span>{progress}%</span>
            </div>
            <div className="h-2 rounded-full bg-[#242424]">
              <div className="h-2 rounded-full bg-[linear-gradient(90deg,#8B5E3C_0%,#C19A6B_100%)] transition-all" style={{ width: `${progress}%` }} />
            </div>
          </div>
          {errorMessage ? <p className="mt-4 text-sm text-[#F5C6C6]">{errorMessage}</p> : null}
          <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} transition={{ type: 'spring', stiffness: 260, damping: 18 }} onClick={handleDownloadResult} disabled={!ready || !downloadUrl} className="mt-5 w-full rounded-2xl border border-[rgba(193,154,107,0.18)] bg-transparent px-4 py-3 text-sm font-semibold text-[#F5F5F5] transition hover:border-[#C19A6B] hover:text-[#C19A6B] disabled:cursor-not-allowed disabled:text-[#7A7A7A]">Download Result</motion.button>
        </div>
      </section>
    </main>
  );
}

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAFAFA]">
      <header className="sticky top-0 z-10 border-b border-[rgba(193,154,107,0.12)] bg-[#0B0B0B]/90 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-3 text-lg font-semibold">
            <LogoMark />
            <span className="text-[#FAFAFA]">ForgeD</span>
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            <NavItem to="/" label="Home" />
            <NavItem to="/tools" label="Tools" />
            <NavItem to="/about" label="About" />
            <NavItem to="/contact" label="Contact" />
          </div>

          <div className="flex items-center gap-3">
            <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.98 }} transition={{ type: 'spring', stiffness: 280, damping: 18 }} onClick={() => setMobileOpen((prev) => !prev)} className="rounded-full border border-[rgba(193,154,107,0.18)] bg-[#141414] px-3 py-2 text-sm font-semibold text-[#FAFAFA] md:hidden">Menu</motion.button>
          </div>
        </nav>
        {mobileOpen && (
          <div className="border-t border-[rgba(193,154,107,0.12)] bg-[#121212] p-4 md:hidden">
            <div className="flex flex-col gap-3">
              <NavLink to="/" onClick={() => setMobileOpen(false)} className="text-sm text-[#F5F5F5]">Home</NavLink>
              <NavLink to="/tools" onClick={() => setMobileOpen(false)} className="text-sm text-[#F5F5F5]">Tools</NavLink>
              <NavLink to="/about" onClick={() => setMobileOpen(false)} className="text-sm text-[#F5F5F5]">About</NavLink>
              <NavLink to="/contact" onClick={() => setMobileOpen(false)} className="text-sm text-[#F5F5F5]">Contact</NavLink>
            </div>
          </div>
        )}
      </header>

      <div className="mx-auto flex min-h-[calc(100vh-180px)] w-full max-w-7xl flex-col px-4 py-8 md:px-6 lg:px-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/tool/:toolId" element={<ToolPageWrapper />} />
        </Routes>
      </div>

      <footer className="border-t border-[rgba(193,154,107,0.12)] bg-[#0B0B0B]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-6 text-sm text-[#B0B0B0] md:flex-row md:items-center md:justify-between md:px-6 lg:px-8">
          <div>
            <p className="text-lg font-semibold text-[#F5F5F5]">ForgeD</p>
            <p>© 2026 ForgeD. All rights reserved.</p>
          </div>
          <div className="flex items-center gap-4">
            <a href="/tools" className="hover:text-[#F5F5F5]">Tools</a>
            <a href="/about" className="hover:text-[#F5F5F5]">About</a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-[#F5F5F5]">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function NavItem({ to, label }) {
  return (
    <NavLink to={to} className={({ isActive }) => `relative text-sm font-medium ${isActive ? 'text-[#C19A6B]' : 'text-[#A3A3A3] hover:text-[#FAFAFA]'}`}>
      {({ isActive }) => (
        <span className="relative inline-flex items-center px-1 py-1">
          {label}
          <motion.span
            layout
            initial={false}
            animate={{ opacity: isActive ? 1 : 0, scaleX: isActive ? 1 : 0.8 }}
            whileHover={{ opacity: 1, scaleX: 1 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute left-0 right-0 -bottom-1 h-px rounded-full bg-[#A67C52]"
          />
        </span>
      )}
    </NavLink>
  );
}

function LogoMark() {
  return (
    <motion.img
      src="/forged-mark.svg"
      alt="ForgeD logo"
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 280, damping: 18 }}
      className="h-10 w-10 shrink-0"
    />
  );
}

function ToolPageWrapper() {
  const { toolId } = useParams();
  return <ToolPage toolId={toolId} />;
}
