# Картинки для входов кабинета: модель (model.js) → свет (trace.c) → светлая и тёмная темы.
# чистовой кадр:  python3 tools/scene/build.py abs --n 256 --w 900
# кадры поворота: python3 tools/scene/build.py abs --n 81 --w 640 --turn=-15,-12,-9,-6,-3,3,6,9,12,15
import sys,subprocess,argparse,os,numpy as np
from PIL import Image
A=argparse.ArgumentParser();A.add_argument('s',nargs='?',default='abs');A.add_argument('--n',type=int,default=100);A.add_argument('--w',type=int,default=880);A.add_argument('--turn',default='0');A.add_argument('--out',default='kabinet/scene');A.add_argument('--png',action='store_true');a=A.parse_args()
H=os.path.dirname(os.path.abspath(__file__));T='/tmp/kabscene';os.makedirs(T,exist_ok=True);os.makedirs(a.out,exist_ok=True)
subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-fopenmp',H+'/trace.c','-o',T+'/trace','-lm'])
h=round(a.w/1.12)
lin=lambda c:np.where(np.array(c)/255<=.04045,np.array(c)/255/12.92,((np.array(c)/255+.055)/1.055)**2.4)
srgb=lambda x:np.where(x<=.0031308,x*12.92,1.055*np.maximum(x,1e-9)**(1/2.4)-.055)
# свет: небо, окно, лампа; k — сила тени на полу, g — отсвет лампы на полу
TH={'light':dict(bg=(255,255,255),d=(.60,.62,.65),k=(.66,.635,.59),l=(.42,.27,.13),s=.8,g=.0,e=(1,.95,.82)),
    'dark':dict(bg=(17,17,18),d=(.105,.112,.13),k=(.07,.075,.09),l=(2.3,1.45,.76),s=.85,g=.16,e=(1,.95,.84))}
for q in ('light','dark'):TH[q+'-off']=dict(TH[q],l=(0,0,0))   # лампа погашена
def comp(f,t):
    b=open(f,'rb').read();W,Hh=np.frombuffer(b,'u4',2);ky=np.frombuffer(b,'f4',1,8)[0];x=np.frombuffer(b,'f4',offset=12);S=W*Hh
    ob=x[:S*9].reshape(Hh,W,3,3);gd=x[S*9:S*18].reshape(Hh,W,3,3);cv=x[S*18:S*19].reshape(Hh,W,1);em=x[S*19:S*20].reshape(Hh,W,1)
    d,k,l=[np.array(t[q]) for q in 'dkl'];bg=lin(t['bg'])
    o=ob[...,0,:]*d+ob[...,1,:]*k+ob[...,2,:]*l
    o=np.where(o>.6,.6+.4*(1-np.exp(-(o-.6)/.4)),o)          # мягкий верх, чтобы светлое не выгорало
    o=o*(1-em)+np.array(t['e'])*em
    lum=np.array([.3,.5,.2]);sh=((gd[...,0,:]*d+gd[...,1,:]*k)@lum)/((d+k*ky)@lum);sh=np.clip(sh/np.percentile(sh[cv[...,0]<.01],96),0,1)[...,None]
    u=(np.arange(W)+.5)/W;v=(np.arange(Hh)+.5)/Hh;sm=lambda z:(lambda q:q*q*(3-2*q))(np.clip(z,0,1))
    e=(sm(np.minimum(u,1-u)/.16)[None,:]*sm(np.minimum(v/.2,(1-v)/.12))[:,None])[...,None]
    g=bg*(1-t['s']*(1-sh)*e)+gd[...,2,:]*l*t['g']*(sm(np.minimum(u,1-u)/.3)[None,:]*sm(np.minimum(v,1-v)/.3)[:,None])[...,None]
    im=srgb(np.clip(o,0,1))*cv+srgb(np.clip(g,0,1))*(1-cv)
    n=np.random.default_rng(1).random(im.shape[:2])[...,None]-.5
    return Image.fromarray((np.clip(im*255+n*.9*(1-(im>.998)),0,255)+.5).clip(0,255).astype('u1'))
if __name__=='__main__':
    for s in a.s:
        for r in a.turn.split(','):
            m,o=f'{T}/{s}{r}.bin',f'{T}/{s}{r}.out'
            subprocess.check_call(['node',H+'/model.js',s,r,str(a.w),str(h),m]);subprocess.check_call([T+'/trace',m,str(a.n),o])
            for t in TH:
                if r!='0' and 'off' in t:continue
                im=comp(o,TH[t]);n=f'{a.out}/{s}-{t}'+('' if r=='0' else '-m'+r[1:] if r[0]=='-' else '-p'+r)
                im.save(n+'.png') if a.png else im.save(n+'.webp',quality=84 if r=='0' else 74,method=6)
