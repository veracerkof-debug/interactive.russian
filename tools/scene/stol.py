# Картинки стола «Сегодня»: общий кадр без подвижных вещей, блик стекла и лист с тетрадями, стопкой, закладками.
# python3 tools/scene/stol.py [p,w — стол учителя, sp,sw — ученика, e,u — вход] [--n лучей] [--k точек на единицу] [--re: только собрать темы] [--out папка] [--only base]
import subprocess,argparse,os,json,numpy as np
from PIL import Image
A=argparse.ArgumentParser();A.add_argument('v',nargs='?',default='p,w,sp,sw,e,u');A.add_argument('--n',type=int,default=196);A.add_argument('--k',type=float,default=0);A.add_argument('--re',action='store_true');A.add_argument('--only',default='');A.add_argument('--it',default='');A.add_argument('--out',default='kabinet/stol');a=A.parse_args()
H=os.path.dirname(os.path.abspath(__file__));T='/tmp/kabscene';os.makedirs(T,exist_ok=True);os.makedirs(a.out,exist_ok=True)
srgb=lambda x:np.where(x<=.0031308,x*12.92,1.055*np.maximum(x,1e-9)**(1/2.4)-.055)
if not a.re:subprocess.check_call(['gcc','-O3','-march=native','-ffast-math','-fopenmp',H+'/trace.c','-o',T+'/trace','-lm'])
# свет: небо, окно, лампа
TH={'l':dict(d=(.43,.445,.475),k=(.95,.895,.79),l=(.0,.0,.0),s=.72,sc=(52,32,16)),
    'd':dict(d=(.125,.118,.115),k=(.10,.088,.072),l=(1.75,1.30,.86),s=.86,sc=(8,5,3))}
J=H+'/'+os.environ.get('SJ','stol.js');M_=json.loads(subprocess.check_output(['node','-e',"const S=require('"+J+"');console.log(JSON.stringify(Object.fromEntries(Object.keys(S.LAY).map(v=>[v,[S.LAY[v].k,S.SPR(v),S.LAY[v].each]]))))"]))
def go(v,w,k):
    m,o=f'{T}/{v}-{w}.bin',f'{T}/{v}-{w}.out'
    if not a.re:subprocess.check_call(['node',J,v,w,str(k),m],stdout=subprocess.DEVNULL);subprocess.check_call([T+'/trace',m,str(a.n),o])
    b=open(o,'rb').read();W,Hh=np.frombuffer(b,'u4',2);ky=np.frombuffer(b,'f4',1,8)[0];x=np.frombuffer(b,'f4',offset=12);S=int(W)*int(Hh)
    return x[:S*9].reshape(Hh,W,3,3),x[S*9:S*18].reshape(Hh,W,3,3),x[S*18:S*19].reshape(Hh,W,1),ky
def tone(c):return np.where(c>.62,.62+.38*(1-np.exp(-(c-.62)/.38)),c)
mixl=lambda b,q:sum(b[...,i,:]*np.array(q[t]) for i,t in enumerate('dkl'))
def calm(c):   # одиночные точки на рёбрах: не ярче и не темнее второго по силе соседа
    p=np.pad(c,((1,1),(1,1),(0,0)),'edge');h,w=c.shape[:2];n=np.sort(np.stack([p[1+y:h+1+y,1+x:w+1+x] for y in(-1,0,1) for x in(-1,0,1) if x or y]),0)
    return np.clip(c,n[1],n[6])
dith=lambda s:np.random.default_rng(1).random(s+(1,))-.5
for v in a.v.split(','):
    k=a.k or M_[v][0]
    if a.only in('','base'):
        ob,gd,cv,ky=go(v,'base',k)
        for t,q in TH.items():
            im=calm(calm(srgb(np.clip(tone(mixl(ob,q)),0,1))))*255+dith(ob.shape[:2])*.9
            Image.fromarray((im.clip(0,255)+.5).clip(0,255).astype('u1')).save(f'{a.out}/{v}-{t}.webp',quality=82,method=6)
    if a.only in('','no'):   # столешница на месте взятой вещи: края сходят на нет
        for w in json.loads(subprocess.check_output(['node','-e',"const S=require('"+J+"');console.log(JSON.stringify(S.NO?S.NO('"+v+"'):[]))"])):
            ob,gd,cv,ky=go(v,'no-'+w,k);hw=ob.shape[:2];yy,xx=np.mgrid[0:hw[0],0:hw[1]];ed=np.minimum.reduce([xx,hw[1]-1-xx,yy,hw[0]-1-yy])/(9*k)
            for t,q in TH.items():
                im=np.concatenate([calm(calm(srgb(np.clip(tone(mixl(ob,q)),0,1))))*255+dith(hw)*.9,(np.clip(ed,0,1)*255)[...,None]],-1)
                Image.fromarray((im.clip(0,255)+.5).clip(0,255).astype('u1'),'RGBA').save(f'{a.out}/{v}-no-{w}-{t}.webp',quality=82,method=6,alpha_quality=80)
    if a.only in('','spr'):
        EA=len(M_[v])>2 and M_[v][2];W_=[w for w in M_[v][1] if not a.it or w in a.it.split(',')];fr=([] if EA else [go(v,'glass',k)])+[go(v,w,k) for w in W_]
        for t,q in TH.items():
            ims=[]
            for i,(ob,gd,cv,ky) in enumerate(fr):
                hw=ob.shape[:2]
                if i==0 and not EA:   # блик: белый с прозрачностью по яркости
                    g=srgb(np.clip(mixl(ob,q)*1.5,0,1)).mean(-1,keepdims=True)*.8;ims.append(np.concatenate([np.full(hw+(3,),255.),g*255],-1));continue
                c=calm(srgb(np.clip(tone(mixl(ob,q)),0,1)));L=np.array([.3,.5,.2]);g=mixl(gd,q)@L;free=g[cv[...,0]<.01]
                # сколько света дошло бы без предмета: по краю кадра, плоскостью
                yy,xx=np.mgrid[0:hw[0],0:hw[1]];e=np.zeros(hw,bool);b=max(3,int(2*k));e[:b]=e[:,:b]=True;e&=(cv[...,0]<.01)&(g>=0)
                M=np.stack([np.ones(e.sum()),xx[e],yy[e]],1);cf=np.linalg.lstsq(M,g[e],rcond=None)[0];ref=np.maximum(cf[0]+cf[1]*xx+cf[2]*yy,1e-4)
                al=np.where(g<0,0,np.clip(1-g/ref-.02,0,1))*q['s'];ed=np.minimum.reduce([xx,hw[1]-1-xx,yy,hw[0]-1-yy])/(5*k);al=(al*np.clip(ed,0,1))[...,None]
                Aa=cv+(1-cv)*al;rgb=(c*cv+np.array(q['sc'])/255*(1-cv)*al)/np.maximum(Aa,1e-4);ims.append(np.concatenate([rgb*255,Aa*255],-1))
            if EA:   # рамки раскрытых предметов: каждая своим файлом
                for w,i in zip(W_,ims):
                    if w=='ds':   # голая столешница: фон для стопок тетрадей
                        im=calm(calm(srgb(np.clip(tone(mixl(fr[W_.index(w)][0],q)),0,1))))*255+dith(i.shape[:2])*.9;Image.fromarray((im.clip(0,255)+.5).clip(0,255).astype('u1')).save(f'{a.out}/{v}-{w}-{t}.webp',quality=80,method=6);continue
                    i[...,:3]+=dith(i.shape[:2])*.9;Image.fromarray((i.clip(0,255)+.5).clip(0,255).astype('u1'),'RGBA').save(f'{a.out}/{v}-{w}-{t}.webp',quality=84,method=6,alpha_quality=90)
                continue
            # лист: куски столбиком
            W=max(i.shape[1] for i in ims);Y=0;out=[]
            for i in ims:p=np.zeros((i.shape[0]+2,W,4));p[:i.shape[0],:i.shape[1]]=i;out.append(p)
            im=np.concatenate(out);im+=dith(im.shape[:2])*.9*(im[...,3:]>0)*(im[...,3:]<254)
            Image.fromarray((im.clip(0,255)+.5).clip(0,255).astype('u1'),'RGBA').save(f'{a.out}/{v}s-{t}.webp',quality=82,method=6,alpha_quality=88)
