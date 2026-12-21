import json, hashlib, subprocess, re, soundfile as sf, numpy as np
from kokoro_onnx import Kokoro
k = Kokoro("kokoro-v1.0.onnx", "voices-v1.0.bin")
ph = json.load(open("phrases.json")); m = {}
for t in ph:
    f = hashlib.md5(t.encode()).hexdigest()[:10]
    spoken = t.replace('"', '').replace(' ...', '…').replace('...', '…')
    s, sr = k.create(spoken, voice="af_heart", speed=1.0, lang="en-us")
    s = np.concatenate([s, np.zeros(int(sr*0.15), dtype=s.dtype)])
    sf.write("tmp.wav", s, sr)
    subprocess.run(["ffmpeg","-y","-loglevel","error","-i","tmp.wav","-ac","1","-b:a","56k",f"out/{f}.mp3"], check=True)
    m[t] = f
json.dump(m, open("map.json","w"), ensure_ascii=False)
print(len(m))
