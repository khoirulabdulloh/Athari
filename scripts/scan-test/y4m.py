import sys
from PIL import Image
def make(src,dst,w=640,h=480,frames=40):
    im=Image.open(src).convert('RGB'); s=min(w,h)*0.9/max(im.size); im=im.resize((int(im.width*s),int(im.height*s)))
    bg=Image.new('RGB',(w,h),(235,235,235)); bg.paste(im,((w-im.width)//2,(h-im.height)//2))
    ycc=bg.convert('YCbCr'); Y,Cb,Cr=ycc.split()
    Cb=Cb.resize((w//2,h//2)); Cr=Cr.resize((w//2,h//2))
    frame=b'FRAME\n'+Y.tobytes()+Cb.tobytes()+Cr.tobytes()
    with open(dst,'wb') as f:
        f.write(f'YUV4MPEG2 W{w} H{h} F10:1 Ip A1:1 C420jpeg\n'.encode())
        for _ in range(frames): f.write(frame)
for n in sys.argv[1:]: make(n+'.png',n+'.y4m')
