"use client";

import { useState } from "react";

interface SharePhotoProps {
  /** Path of the original, full-resolution file under /public. */
  src: string;
  title: string;
  /** Pre-filled post text, without the link. */
  caption: string;
  /** Absolute URL of this photo on the recap page. */
  url: string;
}

/** Share, download and copy-caption actions for one photo. */
export function SharePhoto({ src, title, caption, url }: SharePhotoProps) {
  const [status, setStatus] = useState("");
  const text = `${caption}\n${url}`;
  const fileName = src.split("/").pop() ?? "thimphu-tech-meet.jpg";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false;
    }
  };

  const share = async () => {
    // Several apps drop the text when a file is attached, so copy it too.
    const copied = copy();
    try {
      const blob = await (await fetch(src)).blob();
      const files = [new File([blob], fileName, { type: blob.type })];
      if (navigator.canShare?.({ files })) {
        await navigator.share({ files, title, text });
      } else if (navigator.share) {
        await navigator.share({ title, text: caption, url });
      } else {
        setStatus(
          (await copied)
            ? "Caption copied. Download the photo and paste the caption with it."
            : "Sharing isn't supported here. Download the photo instead."
        );
        return;
      }
      setStatus((await copied) ? "Caption copied, in case your app left it out." : "");
    } catch (error) {
      if ((error as Error).name === "AbortError") return;
      setStatus("Couldn't share. Download the photo instead.");
    }
  };

  return (
    <div className="share">
      <div className="share-actions">
        <button type="button" className="btn small primary" onClick={share}>
          Share
        </button>
        <a className="btn small" href={src} download={fileName}>
          Download
        </a>
        <button
          type="button"
          className="btn small"
          onClick={async () =>
            setStatus((await copy()) ? "Caption and link copied." : "Couldn't copy the caption.")
          }
        >
          Copy caption
        </button>
      </div>
      <p className="share-status" role="status">
        {status}
      </p>
    </div>
  );
}
