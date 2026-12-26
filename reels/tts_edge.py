import asyncio, json, os, sys
import edge_tts


async def synth(text: str, out_mp3: str, out_json: str, voice: str) -> None:
    kwargs = {"voice": voice, "rate": "+4%"}
    try:
        comm = edge_tts.Communicate(text, boundary="WordBoundary", **kwargs)
    except TypeError:
        comm = edge_tts.Communicate(text, **kwargs)

    boundaries = []
    with open(out_mp3, "wb") as fh:
        async for chunk in comm.stream():
            ctype = chunk.get("type")
            if ctype == "audio":
                fh.write(chunk["data"])
            elif ctype == "WordBoundary":
                t0 = float(chunk.get("offset", 0)) / 10_000_000.0
                dur = float(chunk.get("duration", 0)) / 10_000_000.0
                boundaries.append((str(chunk.get("text", "")), t0, t0 + max(0.08, dur)))

    n = len(text)
    st = [0.0] * n
    en = [0.0] * n

    if boundaries and n > 0:
        pos = 0
        for w, t0, t1 in boundaries:
            wl = w.strip()
            if not wl:
                continue
            idx = text.find(wl, pos)
            if idx < 0:
                idx = text.lower().find(wl.lower(), pos)
            if idx < 0:
                idx = min(pos, n - 1)
            end_idx = min(n, idx + len(wl))
            span = max(1, end_idx - idx)
            for k in range(idx, end_idx):
                frac0 = (k - idx) / span
                frac1 = (k + 1 - idx) / span
                st[k] = t0 + (t1 - t0) * frac0
                en[k] = t0 + (t1 - t0) * frac1
            pos = end_idx
        last_t = boundaries[-1][2]
        prev = 0.0
        for i in range(n):
            if en[i] <= 0.0:
                st[i] = prev
                en[i] = min(last_t, prev + 0.04)
            else:
                if st[i] < prev:
                    st[i] = prev
                if en[i] < st[i]:
                    en[i] = st[i] + 0.02
            prev = en[i]
    elif n > 0:
        total = max(5.0, n / 15.0)
        for i in range(n):
            st[i] = total * i / n
            en[i] = total * (i + 1) / n

    with open(out_json, "w", encoding="utf-8") as fh:
        json.dump(
            {
                "character_start_times_seconds": st,
                "character_end_times_seconds": en,
            },
            fh,
        )


def main():
    if len(sys.argv) < 4:
        sys.exit("Usage: tts_edge.py <text_file> <out_mp3> <out_align_json>")
    text = open(sys.argv[1], "r", encoding="utf-8").read()
    voice = os.environ.get("EDGE_VOICE") or "en-IN-NeerjaNeural"
    asyncio.run(synth(text, sys.argv[2], sys.argv[3], voice))


if __name__ == "__main__":
    main()
