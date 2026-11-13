from PIL import Image, ImageDraw, ImageFilter
from pathlib import Path
import math, random, subprocess
W,H,FPS,SECONDS=960,540,10,6
frames=FPS*SECONDS
tmp=Path("/tmp/pyrai-frames"); tmp.mkdir(exist_ok=True)
for old in tmp.glob("frame-*.jpg"): old.unlink()
out=Path("/workspace/scratch/bb5df37ce567/dist/assets/hero-pyramid.mp4")
random.seed(29)
# Precompute a subtle deep-teal vertical gradient.
rows=[]
for y in range(H):
    k=y/H
    c=tuple(int(a+(b-a)*k) for a,b in zip((15,41,55),(47,91,87)))
    rows.append(bytes(c)*W)
base=Image.frombytes("RGB",(W,H),b"".join(rows))
particles=[(random.randrange(W),random.randrange(H),random.uniform(1,2.5),random.random()*math.tau,random.randrange(70,150)) for _ in range(55)]
for n in range(frames):
    t=n/frames
    im=base.copy().convert("RGBA")
    glow=Image.new("RGBA",(W,H),(0,0,0,0)); gd=ImageDraw.Draw(glow)
    cx=int(W*(.72+.025*math.sin(t*math.tau))); cy=int(H*(.27+.02*math.sin(t*math.tau+1)))
    for rad,alpha,col in [(190,18,(236,176,98)),(125,24,(222,169,101)),(65,34,(243,212,157))]:
        gd.ellipse((cx-rad,cy-rad,cx+rad,cy+rad),fill=(*col,alpha))
    im=Image.alpha_composite(im,glow.filter(ImageFilter.GaussianBlur(25)))
    d=ImageDraw.Draw(im,"RGBA")
    d.polygon([(0,368),(120,280),(260,350),(390,260),(530,350),(660,275),(815,365),(900,300),(960,335),(960,540),(0,540)],fill=(34,77,75,170))
    d.polygon([(0,405),(140,327),(280,398),(410,310),(555,398),(700,325),(850,410),(930,333),(960,358),(960,540),(0,540)],fill=(28,65,69,210))
    apex=(480+int(6*math.sin(t*math.tau)),165); left=(275,445); right=(690,445)
    d.polygon([left,apex,right],fill=(198,142,73,175),outline=(247,207,144,210))
    d.polygon([apex,(490,445),right],fill=(91,145,127,180),outline=(212,227,204,130))
    d.line([left,apex,right],fill=(255,227,175,195),width=2)
    for frac in [.28,.56,.8]:
        yy=int(445-(445-165)*frac); half=int(207*frac)
        d.line((480-half,yy,480+half,yy),fill=(245,224,190,55),width=1)
    for x,y,r,phase,a in particles:
        yy=(y-n*(.3+r*.6))%H; xx=int(x+11*math.sin(phase+t*math.tau))
        alpha=int(a*(.5+.5*math.sin(phase+t*math.tau)))
        d.ellipse((xx-r,yy-r,xx+r,yy+r),fill=(239,204,145,alpha))
    haze=Image.new("RGBA",(W,H),(0,0,0,0)); hd=ImageDraw.Draw(haze)
    yline=int(470+6*math.sin(t*math.tau)); hd.rectangle((0,yline,W,H),fill=(17,48,56,70))
    im=Image.alpha_composite(im,haze.filter(ImageFilter.GaussianBlur(18))).convert("RGB")
    im.save(tmp/f"frame-{n:04d}.jpg",quality=84,optimize=True)
subprocess.run(["ffmpeg","-y","-hide_banner","-loglevel","error","-framerate",str(FPS),"-i",str(tmp/"frame-%04d.jpg"),"-c:v","libx264","-pix_fmt","yuv420p","-crf","27","-movflags","+faststart","-an",str(out)],check=True)
print(f"{out} {out.stat().st_size} bytes")

