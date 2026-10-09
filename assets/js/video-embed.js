// Click-to-load video embeds (see layouts/_default/_markup/render-link.html).
// Nothing from YouTube/Facebook is loaded until the visitor clicks play.

// Group consecutive reels into one row, so they sit next to each other instead
// of one below another. Reel links on adjacent lines end up in one paragraph,
// separated by blank lines in separate ones; both cases are handled.
document.addEventListener("DOMContentLoaded", () => {
    const isReelParagraph = p => p?.tagName === "P"
        && p.children.length > 0
        && [...p.childNodes].every(node =>
            (node.nodeType === Node.TEXT_NODE && !node.textContent.trim())
            || node.tagName === "BR"
            || node.classList?.contains("video-embed--vertical"));

    document.querySelectorAll("p").forEach(p => {
        if (!p.isConnected || !isReelParagraph(p) || isReelParagraph(p.previousElementSibling)) {
            return;
        }

        const paragraphs = [p];
        let next = p.nextElementSibling;
        while (isReelParagraph(next)) {
            paragraphs.push(next);
            next = next.nextElementSibling;
        }

        const reels = paragraphs.flatMap(paragraph => [...paragraph.querySelectorAll(":scope > .video-embed--vertical")]);
        if (reels.length < 2) {
            return;
        }

        const row = document.createElement("div");
        row.className = "video-row";
        p.before(row);
        row.append(...reels);
        paragraphs.forEach(paragraph => paragraph.remove());
    });
});

document.addEventListener("click", event => {
    const link = event.target.closest("a.video-embed[data-embed-src]");

    if (!link) {
        return;
    }

    event.preventDefault();

    const iframe = document.createElement("iframe");
    iframe.src = link.dataset.embedSrc;
    iframe.title = link.getAttribute("aria-label");
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen; clipboard-write";
    iframe.allowFullscreen = true;

    // An iframe can't live inside a link, so swap the link for a plain frame.
    const frame = document.createElement("span");
    frame.className = link.className;
    frame.appendChild(iframe);
    link.replaceWith(frame);
});
