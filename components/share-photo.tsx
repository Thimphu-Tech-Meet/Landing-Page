"use client";

import { useEffect, useRef, useState } from "react";

interface SharePhotoProps {
  /** Path of the original file under /public. */
  src: string;
  alt: string;
  title: string;
  venue?: string;
  /** Absolute URL of this photo's own page, so link previews show this photo. */
  url: string;
}

const ROLES = [
  { id: "attended", label: "I attended", opening: "I was at" },
  { id: "spoke", label: "I spoke", opening: "I spoke at" },
  { id: "demoed", label: "I demoed", opening: "I showed my work at" },
] as const;

function draft(opening: string, title: string, venue?: string) {
  const where = venue ? ` at ${venue}` : "";
  return `${opening} "${title}" with Thimphu Tech Meet${where}.\n\n#ThimphuTechMeet #Bhutan`;
}

/** One button per photo that opens a ready-to-post share panel. */
export function SharePhoto({ src, alt, title, venue, url }: SharePhotoProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [role, setRole] = useState<(typeof ROLES)[number]["id"]>("attended");
  const [text, setText] = useState(() => draft(ROLES[0].opening, title, venue));
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState("");
  const fileName = src.split("/").pop() ?? "thimphu-tech-meet.jpg";
  const full = `${text}\n\n${url}`;
  const enc = encodeURIComponent;

  // Loaded ahead of the tap: browsers only allow sharing right after one.
  const open = async () => {
    setStatus("");
    dialog.current?.showModal();
    if (file || !navigator.canShare) return;
    try {
      const blob = await (await fetch(src)).blob();
      const loaded = new File([blob], fileName, { type: blob.type });
      if (navigator.canShare({ files: [loaded] })) setFile(loaded);
    } catch {
      // The platform links below still work without the file.
    }
  };

  useEffect(() => setStatus(""), [text]);

  const copy = async (done: string) => {
    try {
      await navigator.clipboard.writeText(full);
      setStatus(done);
    } catch {
      setStatus("Couldn't copy. Select the text above and copy it.");
    }
  };

  const shareFile = async () => {
    if (!file) return;
    navigator.clipboard?.writeText(full).catch(() => {});
    try {
      await navigator.share({ files: [file], title, text: full });
    } catch (error) {
      if ((error as Error).name !== "AbortError") {
        setStatus("Couldn't open sharing. Save the photo and post it from your app.");
      }
    }
  };

  // LinkedIn and Facebook ignore pre-filled text, so it goes to the clipboard.
  const platforms = [
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`,
      paste: true,
    },
    { name: "X", href: `https://x.com/intent/post?text=${enc(text)}&url=${enc(url)}` },
    { name: "WhatsApp", href: `https://wa.me/?text=${enc(full)}` },
    {
      name: "Facebook",
      href: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`,
      paste: true,
    },
  ];

  return (
    <>
      <button type="button" className="btn primary share-open" onClick={open}>
        Post this photo →
      </button>

      <dialog
        ref={dialog}
        className="share-sheet"
        aria-label={`Share a photo from ${title}`}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="share-body">
          <div className="share-head">
            <b>Share your moment</b>
            <button type="button" onClick={() => dialog.current?.close()} aria-label="Close">
              ×
            </button>
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={alt} loading="lazy" />

          <div className="share-roles" role="group" aria-label="How were you there?">
            {ROLES.map((r) => (
              <button
                key={r.id}
                type="button"
                aria-pressed={role === r.id}
                onClick={() => {
                  setRole(r.id);
                  setText(draft(r.opening, title, venue));
                }}
              >
                {r.label}
              </button>
            ))}
          </div>

          <label>
            Your post (edit it however you like)
            <textarea rows={4} value={text} onChange={(e) => setText(e.target.value)} />
          </label>

          {file && (
            <button type="button" className="btn primary" onClick={shareFile}>
              Share the photo to Instagram and other apps
            </button>
          )}

          <div className="share-platforms">
            {platforms.map((p) => (
              <a
                key={p.name}
                className="btn"
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  if (p.paste) copy(`Text copied. Paste it into your ${p.name} post.`);
                }}
              >
                {p.name}
              </a>
            ))}
          </div>

          <p className="share-status" role="status">
            {status}
          </p>

          <div className="share-extra">
            <a href={src} download={fileName}>
              Save photo
            </a>
            <button type="button" onClick={() => copy("Text and link copied.")}>
              Copy text and link
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
