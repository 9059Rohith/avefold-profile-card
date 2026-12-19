"""Captioned screenshot walkthrough; not a continuous interaction recording."""
from pathlib import Path
import textwrap
from PIL import Image, ImageDraw, ImageFont
import imageio_ffmpeg
import numpy as np

root = Path(__file__).resolve().parents[1]
out = root / 'demo'
out.mkdir(exist_ok=True)
shot = Image.open(root / 'qa' / 'desktop-light.png').convert('RGB')
def font(size, bold=False):
    return ImageFont.truetype('C:/Windows/Fonts/'+('segoeuib.ttf' if bold else 'segoeui.ttf'), size)
scenes = [
 ('A little personality.', 'A clear professional identity, three skills, and a practical way to connect.', None, '01 / THE PROFILE'),
 ('Your theme. Remembered.', 'Light and dark themes. Saved preferences survive reloads when storage is available.', (1450,20,1760,180), '02 / PERSISTENT THEMES'),
 ('Save the connection.', 'Save contact creates a real vCard with name, role, email, location, and profile links.', (620,650,1560,950), '03 / CONTACT DOWNLOAD'),
 ('A fallback that helps.', 'Copy email handles browser permission failures with a labelled manual-copy dialog.', (860,680,1510,920), '04 / RELIABLE ACTIONS'),
 ('Small by design.', '19.7 KB of application code. No framework, remote fonts, images, stylesheets, or API calls.', None, '05 / ZERO DEPENDENCIES'),
 ('Built. Checked. Shared.', '12 behavior tests passed. Layouts checked at 320, 375, 768, and 1200 pixels.', None, '06 / VERIFIED RESULTS'),
]
W,H,FPS=1280,720,24
writer=imageio_ffmpeg.write_frames(str(out/'demo.mp4'),(W,H),fps=FPS,codec='libx264',pix_fmt_out='yuv420p',output_params=['-crf','22','-preset','veryfast','-movflags','+faststart'])
writer.send(None)
for number,(title,body,crop,label) in enumerate(scenes):
    im=Image.new('RGB',(W,H),'#0d2d26'); d=ImageDraw.Draw(im)
    d.text((50,42),'ROHITH / PROFILE',font=font(22,True),fill='#b6d7cc')
    d.text((50,143),label,font=font(15,True),fill='#8bb9a7')
    y=190
    for line in textwrap.wrap(title,17):
        d.text((48,y),line,font=font(44,True),fill='white'); y+=56
    y+=25
    for line in textwrap.wrap(body,30):
        d.text((50,y),line,font=font(23),fill='#d2e1db'); y+=33
    d.text((50,620),'Built with OpenAI Codex',font=font(19),fill='#b6d7cc')
    d.text((50,650),'Browser capture + captions',font=font(15),fill='#8bb9a7')
    area=shot.copy(); area.thumbnail((780,530),Image.Resampling.LANCZOS)
    d.rounded_rectangle((450,100,1240,640),18,fill='#eff3f1')
    im.paste(area,(450+(790-area.width)//2,100+(540-area.height)//2))
    if crop:
        inset=shot.crop(crop); inset.thumbnail((690,230),Image.Resampling.LANCZOS)
        x=500+(690-inset.width)//2; yy=365
        d.rounded_rectangle((x-8,yy-8,x+inset.width+8,yy+inset.height+8),12,fill='#b5d4c7',outline='white',width=2)
        im.paste(inset,(x,yy))
    if number==0: im.save(out/'poster.jpg',quality=90)
    for frame in range(5*FPS):
        current=im.copy(); draw=ImageDraw.Draw(current)
        draw.rectangle((0,H-6,int(W*((number*5+frame/FPS)/30)),H),fill='#9acdb7')
        writer.send(np.asarray(current).tobytes())
writer.close()
print('Rendered: 30 seconds, 1280x720, 24 fps, H.264')
