# Предметы стола «Сегодня», вид сверху: прозрачные картинки с тенью, светлая и тёмная темы.
# python3 tools/scene/stol.py [предметы через запятую] [--n лучей] [--k точек на единицу] [--out папка]
import subprocess,argparse,os,numpy as np
from PIL import Image
srgb=lambda x:np.where(x<=.0031308,x*12.92,1.055*np.maximum(x,1e-9)**(1/2.4)-.055)
A=argparse.ArgumentParser();A.add_argument('s',nargs='?',default='clock,lamp,calendar,machine,journal,stack,book,note,pencil,desk');A.add_argument('--n',type=int,default=196);A.add_argument('--k',type=float,default=3);A.add_argument('--re',action='store_true',help='только пересобрать темы');A.add_argument('--out',default='kabinet/stol');a=A.parse_args()
H=os.path.dirname(os.path.abspath(__file__));T='/tmp/kabscene';os.makedirs(T,exist_ok=True);os.makedirs(a.out,exist_ok=True)
subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-fopenmp',H+'/trace.c','-o',T+'/trace','-lm'])
import json,re
src=open(H+'/model.js').read();SZ={m[0]:(int(m[1]),int(m[2])) for m in re.findall(r'^(\w+):\[\[(\d+),(\d+)\]',src,re.M)}
TH={'l':dict(d=(.60,.61,.63),k=(.66,.64,.60),s=.62,sc=(60,38,20)),'d':dict(d=(.15,.15,.155),k=(.86,.70,.50),s=.72,sc=(6,4,3))}
for s in a.s.split(','):
    w,h=SZ[s];k=a.k if s!='desk' else 1.5;W,Hh=round(w*k),round(h*k);m,o=f'{T}/t-{s}.bin',f'{T}/t-{s}.out'
    if not a.re:subprocess.check_call(['node',H+'/model.js','top:'+s,'0',str(W),str(Hh),m]);subprocess.check_call([T+'/trace',m,str(a.n),o])
    b=open(o,'rb').read();ky=np.frombuffer(b,'f4',1,8)[0];x=np.frombuffer(b,'f4',offset=12);S=W*Hh
    ob=x[:S*9].reshape(Hh,W,3,3);gd=x[S*9:S*18].reshape(Hh,W,3,3);cv=x[S*18:S*19].reshape(Hh,W,1)
    for t,q in TH.items():
        d,kk=np.array(q['d']),np.array(q['k']);c=ob[...,0,:]*d+ob[...,1,:]*kk;c=np.where(c>.7,.7+.3*(1-np.exp(-(c-.7)/.3)),c)
        L=np.array([.3,.5,.2]);sh=((gd[...,0,:]*d+gd[...,1,:]*kk)@L)/((d+kk*ky)@L);sh=sh/np.percentile(sh[cv[...,0]<.01],97) if s!='desk' else sh;al=np.clip(1-sh-.015,0,1)[...,None]*q['s']
        edge=np.minimum.reduce([np.arange(W)[None,:].repeat(Hh,0),np.arange(W)[::-1][None,:].repeat(Hh,0),np.arange(Hh)[:,None].repeat(W,1),np.arange(Hh)[::-1][:,None].repeat(W,1)])/(4*k)
        al=al*np.clip(edge,0,1)[...,None]
        A_=cv+(1-cv)*al;rgb=(srgb(np.clip(c,0,1))*cv+np.array(q['sc'])/255*(1-cv)*al)/np.maximum(A_,1e-4)
        n=np.random.default_rng(1).random((Hh,W,1))-.5
        im=np.concatenate([rgb*255+n*.9,A_*255+n*.9*(A_<.99)],-1).clip(0,255)+.5
        I=Image.fromarray(im.clip(0,255).astype('u1'),'RGBA')
        if s=='desk':I=I.convert('RGB')
        I.save(f'{a.out}/{s}-{t}.webp',quality=84 if s!='desk' else 70,method=6,alpha_quality=90)
