import json, os, re, subprocess, tempfile, shutil

ROOT = "/Users/macbookprom1/Side work/Pretlok"
OUT_MP3 = os.path.join(ROOT, "assets", "PRETLOK-Audio-Story.mp3")

# Extract structured chapters & dialogue directly from comic-50-hinglish.js using Node
js_extract = r'''
const fs = require("fs");
const vm = require("vm");
const ctx = { window: { PRETLOK_PAGES: [], PRETLOK_CHAPTERS: [] }, console };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(process.argv[1] + "/js/folklore-data.js", "utf8"), ctx);
vm.runInContext(fs.readFileSync(process.argv[1] + "/js/comic-50-hinglish.js", "utf8"), ctx);

const lines = [];
lines.push({ voice: "Lekha", rate: 162, pause: 0.9, text: "PRETLOK. The Seven Realms of the Dead. 50 Page Hinglish Audio Story." });
for (const ch of ctx.window.PRETLOK_CHAPTERS) {
  if (ch.id === "front") continue;
  lines.push({ voice: "Daniel", rate: 155, pause: 0.8, text: `Chapter ${parseInt(ch.num, 10)}. ${ch.title.replace(/[“”"]/g, "")}.` });
  const pgs = ctx.window.PRETLOK_PAGES.filter(p => p.chapter === ch.id);
  for (const pg of pgs) {
    if (!pg.panels) continue;
    for (const pan of pg.panels) {
      if (pan.narr) {
        const clean = pan.narr.replace(/^CHAPTER \d+:[^•]+•\s*/i, "").replace(/•/g, ". ").replace(/[“”]/g, "").trim();
        if (clean) lines.push({ voice: "Lekha", rate: 168, pause: 0.45, text: clean });
      }
      if (pan.say) {
        for (const b of pan.say) {
          const who = (b.who || "").toLowerCase();
          let voice = "Aman", rate = 182;
          if (who.includes("nancy") || who.includes("rashmika") || who.includes("dadi") || who.includes("meera") || who.includes("bachchi")) {
            voice = "Samantha"; rate = 180;
          } else if (who.includes("kabir") || who.includes("impostor") || who.includes("awaaz") || who.includes("voice")) {
            voice = who.includes("impostor") || who.includes("voice") ? "Daniel" : "Lekha";
            rate = who.includes("impostor") ? 148 : 176;
          } else if (who.includes("vetaal") || who.includes("brahma") || who.includes("chieftain")) {
            voice = "Daniel"; rate = 152;
          } else if (who.includes("harry")) {
            voice = "Aman"; rate = 198;
          }
          const txt = b.text.replace(/[“”"]/g, "").replace(/\(.*?\)/g, "").replace(/\*/g, "").trim();
          const spoken = b.who ? `${b.who}: ${txt}` : txt;
          if (txt) lines.push({ voice, rate, pause: 0.4, text: spoken });
        }
      }
    }
  }
  lines.push({ voice: "Lekha", rate: 165, pause: 1.0, text: "" });
}
process.stdout.write(JSON.stringify(lines));
'''

res = subprocess.run(["node", "-e", js_extract, ROOT], capture_output=True, text=True, check=True)
segments = json.loads(res.stdout)
print(f"Prepared {len(segments)} spoken segments.")

tmp = tempfile.mkdtemp(prefix="pretlok_audio_")
try:
    concat_entries = []
    silence_cache = {}
    for i, seg in enumerate(segments):
        if seg["text"]:
            aiff = os.path.join(tmp, f"s_{i:04d}.aiff")
            subprocess.run(
                ["say", "-v", seg["voice"], "-r", str(seg["rate"]), "-o", aiff, seg["text"]],
                check=True
            )
            wav = os.path.join(tmp, f"s_{i:04d}.wav")
            subprocess.run(
                ["ffmpeg", "-y", "-loglevel", "error", "-i", aiff, "-ar", "22050", "-ac", "1", wav],
                check=True
            )
            concat_entries.append(wav)
        p = round(seg.get("pause", 0.35), 2)
        if p > 0:
            if p not in silence_cache:
                sil = os.path.join(tmp, f"sil_{str(p).replace('.', '_')}.wav")
                subprocess.run(
                    ["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=22050:cl=mono", "-t", str(p), sil],
                    check=True
                )
                silence_cache[p] = sil
            concat_entries.append(silence_cache[p])

    list_file = os.path.join(tmp, "concat.txt")
    with open(list_file, "w") as f:
        for path in concat_entries:
            f.write(f"file '{path}'\n")

    voice_wav = os.path.join(tmp, "voice_all.wav")
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", list_file, "-c", "copy", voice_wav],
        check=True
    )

    # Probe duration for subtle dark ambient drone bed
    dur_out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", voice_wav],
        text=True
    ).strip()
    dur = float(dur_out)
    print(f"Total voice duration: {dur:.1f}s ({dur/60:.1f} min)")

    # Mix voice with a very subtle low gothic ambient drone so it feels like a real audio drama!
    subprocess.run([
        "ffmpeg", "-y", "-loglevel", "error",
        "-i", voice_wav,
        "-f", "lavfi", "-i", f"sine=frequency=55:duration={dur:.2f}",
        "-f", "lavfi", "-i", f"sine=frequency=82.4:duration={dur:.2f}",
        "-filter_complex",
        "[1:a]volume=0.025[d1];[2:a]volume=0.015[d2];[d1][d2]amix=inputs=2:duration=shortest,lowpass=f=220[bg];[0:a]volume=1.0[v];[v][bg]amix=inputs=2:duration=first:dropout_transition=2,loudnorm=I=-16:TP=-1.5:LRA=11[out]",
        "-map", "[out]", "-b:a", "96k", "-ar", "22050", "-ac", "1",
        OUT_MP3
    ], check=True)
    size_mb = os.path.getsize(OUT_MP3) / (1024 * 1024)
    print(f"SUCCESS: {OUT_MP3} ({size_mb:.2f} MB, {dur/60:.1f} min)")
finally:
    shutil.rmtree(tmp, ignore_errors=True)
