// Трассировщик путей для входов кабинета. Свет раскладывается на три слоя: небо, окно, лампа, поэтому
// светлая и тёмная темы собираются из одного расчёта (build.py).
// gcc -O3 -march=native -ffast-math -fopenmp trace.c -o trace -lm ; trace <модель.bin> <лучей на точку> <слои.bin>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <math.h>
#include <stdint.h>
typedef struct{float x,y,z;}v3;
static inline v3 V(float x,float y,float z){v3 r={x,y,z};return r;}
static inline v3 add(v3 a,v3 b){return V(a.x+b.x,a.y+b.y,a.z+b.z);}
static inline v3 sub(v3 a,v3 b){return V(a.x-b.x,a.y-b.y,a.z-b.z);}
static inline v3 mul(v3 a,v3 b){return V(a.x*b.x,a.y*b.y,a.z*b.z);}
static inline v3 sc(v3 a,float s){return V(a.x*s,a.y*s,a.z*s);}
static inline float dot(v3 a,v3 b){return a.x*b.x+a.y*b.y+a.z*b.z;}
static inline v3 cross(v3 a,v3 b){return V(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x);}
static inline v3 nrm(v3 a){return sc(a,1/sqrtf(dot(a,a)+1e-20f));}
static inline v3 mix(v3 a,v3 b,float t){return add(sc(a,1-t),sc(b,t));}
static inline float cl(float x,float a,float b){return x<a?a:x>b?b:x;}
static inline float fr(float x){return x-floorf(x);}
typedef struct{uint32_t s;}rng;
static inline float rnd(rng*r){uint32_t x=r->s;r->s=x*747796405u+2891336453u;x=((x>>((x>>28)+4))^x)*277803737u;x=(x>>22)^x;return (x>>8)*(1.f/16777216.f);}
static uint32_t nv,nf,W,H;static int NG;static float*P,*vb;static uint32_t*ix;
typedef struct{v3 a,e1,e2;uint32_t id;}tri;static tri*T;
typedef struct{float lo[3],hi[3];int l,n;}node;static node*N;static int nn;
static void bb(node*n,int s,int c){for(int k=0;k<3;k++){n->lo[k]=1e9;n->hi[k]=-1e9;}for(int i=s;i<s+c;i++){v3 p[3]={T[i].a,add(T[i].a,T[i].e1),add(T[i].a,T[i].e2)};for(int j=0;j<3;j++){float*q=&p[j].x;for(int k=0;k<3;k++){if(q[k]<n->lo[k])n->lo[k]=q[k];if(q[k]>n->hi[k])n->hi[k]=q[k];}}}}
static inline float cen(tri*t,int k){float*a=&t->a.x,*b=&t->e1.x,*c=&t->e2.x;return a[k]+(b[k]+c[k])/3;}
static void split(int i,int s,int c){bb(&N[i],s,c);if(c<=4){N[i].l=s;N[i].n=c;return;}
  float best=1e30,bp=0;int bk=-1;for(int k=0;k<3;k++){float lo=1e9,hi=-1e9;for(int j=s;j<s+c;j++){float q=cen(&T[j],k);if(q<lo)lo=q;if(q>hi)hi=q;}if(hi-lo<1e-5)continue;
    node b[16];int cn[16]={0};for(int j=0;j<16;j++)for(int q=0;q<3;q++){b[j].lo[q]=1e9;b[j].hi[q]=-1e9;}
    for(int j=s;j<s+c;j++){int m=(int)((cen(&T[j],k)-lo)/(hi-lo)*15.99f);if(m>15)m=15;if(m<0)m=0;node t;bb(&t,j,1);cn[m]++;for(int q=0;q<3;q++){if(t.lo[q]<b[m].lo[q])b[m].lo[q]=t.lo[q];if(t.hi[q]>b[m].hi[q])b[m].hi[q]=t.hi[q];}}
    for(int m=1;m<16;m++){float A[2]={0,0};int C[2]={0,0};for(int h=0;h<2;h++){float l[3]={1e9,1e9,1e9},g[3]={-1e9,-1e9,-1e9};for(int j=h?m:0;j<(h?16:m);j++){if(!cn[j])continue;C[h]+=cn[j];for(int q=0;q<3;q++){if(b[j].lo[q]<l[q])l[q]=b[j].lo[q];if(b[j].hi[q]>g[q])g[q]=b[j].hi[q];}}if(C[h]){float x=g[0]-l[0],y=g[1]-l[1],z=g[2]-l[2];A[h]=x*y+y*z+z*x;}}
      if(!C[0]||!C[1])continue;float co=A[0]*C[0]+A[1]*C[1];if(co<best){best=co;bk=k;bp=lo+(hi-lo)*m/15.99f;}}}
  int m=s+c/2;if(bk>=0){int a=s,b=s+c-1;while(a<=b){if(cen(&T[a],bk)<bp)a++;else{tri t=T[a];T[a]=T[b];T[b]=t;b--;}}if(a>s&&a<s+c)m=a;}
  int l=nn;nn+=2;N[i].l=l;N[i].n=0;split(l,s,m-s);split(l+1,m,s+c-m);}
typedef struct{float t,u,v;int i;}hit;
static inline float slab(const node*n,v3 o,v3 iv,float tm){float a=(n->lo[0]-o.x)*iv.x,b=(n->hi[0]-o.x)*iv.x,lo=fminf(a,b),hi=fmaxf(a,b);a=(n->lo[1]-o.y)*iv.y;b=(n->hi[1]-o.y)*iv.y;lo=fmaxf(lo,fminf(a,b));hi=fminf(hi,fmaxf(a,b));a=(n->lo[2]-o.z)*iv.z;b=(n->hi[2]-o.z)*iv.z;lo=fmaxf(lo,fminf(a,b));hi=fminf(hi,fmaxf(a,b));return hi>=fmaxf(lo,0)&&lo<tm?fmaxf(lo,0):1e30f;}
static int trace(v3 o,v3 d,float tm,int any,hit*h){v3 iv=V(1/(fabsf(d.x)<1e-9f?1e-9f:d.x),1/(fabsf(d.y)<1e-9f?1e-9f:d.y),1/(fabsf(d.z)<1e-9f?1e-9f:d.z));int st[256],sp=0;h->t=tm;h->i=-1;if(slab(&N[0],o,iv,tm)>1e29f)return 0;st[sp++]=0;
  while(sp){const node*n=&N[st[--sp]];if(n->n){for(int i=n->l;i<n->l+n->n;i++){tri*t=&T[i];v3 p=cross(d,t->e2);float de=dot(t->e1,p);if(fabsf(de)<1e-12f)continue;float id=1/de;v3 s=sub(o,t->a);float u=dot(s,p)*id;if(u<0||u>1)continue;v3 q=cross(s,t->e1);float v=dot(d,q)*id;if(v<0||u+v>1)continue;float tt=dot(t->e2,q)*id;if(tt>1e-3f&&tt<h->t){
        if(any&&(vb[ix[t->id*3]*13+9]==5||vb[ix[t->id*3]*13+9]==12))continue;if(NG&&vb[ix[t->id*3]*13+9]==12)continue;h->t=tt;h->u=u;h->v=v;h->i=t->id;if(any)return 1;}}}
    else{float a=slab(&N[n->l],o,iv,h->t),b=slab(&N[n->l+1],o,iv,h->t);if(a<b){if(b<1e29f)st[sp++]=n->l+1;if(a<1e29f)st[sp++]=n->l;}else{if(a<1e29f)st[sp++]=n->l;if(b<1e29f)st[sp++]=n->l+1;}}}
  return h->i>=0;}
/* --- рисунок поверхностей --- */
static float h1(float x,float y,float z){x=fr(x*.3183f+.1f)*17;y=fr(y*.3183f+.1f)*17;z=fr(z*.3183f+.1f)*17;return fr(x*y*z*(x+y+z));}
static float ns(v3 p){float i=floorf(p.x),j=floorf(p.y),k=floorf(p.z),x=p.x-i,y=p.y-j,z=p.z-k;x=x*x*(3-2*x);y=y*y*(3-2*y);z=z*z*(3-2*z);float r=0;for(int c=0;c<8;c++)r+=h1(i+(c&1),j+((c>>1)&1),k+(c>>2))*((c&1)?x:1-x)*((c&2)?y:1-y)*((c&4)?z:1-z);return r;}
static inline float md(float x,float m){return x-m*floorf(x/m);}
static float lin(float x,float p,float w){x=md(x+p/2,p)-p/2;return fabsf(x)<w;}
typedef struct{v3 a;float gl,ro;int k;}mat;   // цвет, доля блеска, шероховатость
static float WG;
static mat surf(v3 a,int k,v3 q,v3 n){if(k==10){q=V(q.y,q.x,q.z*1.3f);k=3;}mat m={a,0,1,k};v3 ink=V(.05,.05,.06),br=V(.38,.17,.05);
  if(k==1){m.gl=.045;m.ro=.22;}else if(k==2){m.gl=1;m.ro=WG>0?.15f:.3f;}
  else if(k==3){float g=ns(V(q.x*.03+a.x*9,q.y*.5,q.z*.3)),f=sinf((q.z+g*9)*1.15f+q.y*1.3f)*.5f+.5f,t=ns(V(q.x*.25f,q.y*6,q.z*7));m.a=sc(a,.86f+.16f*f*t+.06f*g);m.a.z*=.97f+.05f*f;m.gl=.04;m.ro=.35;}
  else if(k==11){float g=ns(V(q.x*.006+a.x*40,q.z*.05,3)),t=ns(V(q.x*.02f,q.z*1.3f,7)),f=sinf((q.z+g*46)*.24f)*.5f+.5f;float w=ns(V(q.x*.035f+a.x*90,q.z*3.4f,11));w*=w;float b=ns(V(q.x*.011+a.x*50,q.z*.11f,21));m.a=sc(a,.86f+.13f*f*f+.16f*t-.34f*w*w*w+.16f*b);m.a.z*=.95f+.07f*f;m.gl=.13;m.ro=.045+.07f*w*w;}
  else if(k==12){m.gl=1;m.ro=.02;}else if(k==13){m.gl=.085;m.ro=.045;}else if(k==14){m.gl=.03;m.ro=.42;}
  else if(k==4){v3 s=nrm(q);float c=ns(add(sc(s,1.9f),V(5.2,5.2,5.2)))*.64f+ns(add(sc(s,4.4f),V(1.3,1.3,1.3)))*.25f+ns(sc(s,9.5f))*.11f;if(c>.53f&&fabsf(s.y)<.93f)m.a=V(.13,.13,.125);else{float la=asinf(cl(s.y,-1,1))*57.3f;if(lin(la,30,.5))m.a=sc(a,.72f);float lo=atan2f(s.z,s.x)*57.3f;if(lin(lo,30,.5/fmaxf(.2f,sqrtf(1-s.y*s.y))))m.a=sc(a,.72f);}m.gl=.045;m.ro=.16;}
  else if(k==6&&n.y>.35f){float x=q.x+7.3f,y=q.z+9.6f;if(x>0&&y>0&&x<14.6f&&y<19.2f){int r=y/1.6f,c=(int)floorf((x-4.6f)/1.25f);if(lin(y,1.6,.055)||(x>4.5f&&lin(x-4.6f,1.25,.055)))m.a=V(.42,.42,.42);
      float yy=md(y,1.6)-.8f,xx=md(x-4.6f,1.25)-.625f,e=h1(r+.3f,c+.7f,2.37f);if(c>=0&&c<7&&e>.55f&&fabsf(xx)<.34f&&fabsf(yy)<.42f)m.a=e>.95f?br:ink;
      if(x>.5f&&x<1.6f+2.4f*h1(r+.2f,3.1f,5.2f)&&fabsf(yy)<.24f)m.a=ink;}}
  else if(k==7&&n.y>.35f){if(fabsf(q.z)<8.9f&&lin(q.z,1.6,.05))m.a=V(.5,.52,.56);if(fabsf(q.x+5.2f)<.06f)m.a=V(.6,.36,.18);
    float y=q.z+9.6f;int r=(int)floorf(y/1.6f);if(r>=2&&r<7&&q.x>-4.6f){float en=r==6?0:5.4f-2.2f*h1(r+.5f,1.1f,1.3f);float z=md(y,1.6)-1.12f+.3f*sinf(q.x*6.1f+r)*sinf(q.x*1.37f+r*2.1f);if(q.x<en&&fabsf(z)<.11f&&h1(floorf(q.x/1.9f+r*.37f),r+.2f,4.4f)*0+fr(q.x/2.1f+r*.37f)>.14f)m.a=ink;}}
  else if(k==9&&n.z>.1f){float y=9.6f-q.y;int r=(int)floorf(y/1.5f);if(r>=0&&r<8){float s=r%4==0?-5.6f:-7.6f,e=r%4==3?1.5f*h1(r+.3f,2.2f,3.1f):7.6f;if(q.x>s&&q.x<e&&fabsf(md(y,1.5)-.75f)<.26f&&h1(floorf(q.x/.72f)+.31f,r+.4f,3.3f)>.17f)m.a=V(.11,.11,.11);}}
  else if(k==8){m.gl=.03;m.ro=.5;}
  return m;}
static v3 D_,Lp;static float R_,LR;
static v3 dirN(v3 n,float u,float v){float r=sqrtf(u),t=6.2831853f*v;v3 a=nrm(fabsf(n.y)<.9f?cross(n,V(0,1,0)):cross(n,V(1,0,0))),b=cross(n,a);return nrm(add(add(sc(a,r*cosf(t)),sc(b,r*sinf(t))),sc(n,sqrtf(fmaxf(0,1-u)))));}
static v3 cone(v3 d,float s,float u,float v){float r=sqrtf(u)*s,t=6.2831853f*v;v3 a=nrm(cross(d,V(0,1,.01f))),b=cross(d,a);return nrm(add(d,add(sc(a,r*cosf(t)),sc(b,r*sinf(t)))));}
#define KS .26f
static const float GA=.78f;
// направленный свет из окна и лампы в точке: f[0] окно, f[1] лампа
static void nee(v3 p,v3 n,rng*r,float*k,float*l){hit h;*k=*l=0;v3 d=cone(D_,KS,rnd(r),rnd(r));float c=dot(n,d);if(c>0&&!trace(p,d,1e6,1,&h))*k=c;
  v3 q=V(rnd(r)*2-1,rnd(r)*2-1,rnd(r)*2-1);q=sc(nrm(q),LR);q=add(Lp,q);d=sub(q,p);float m=dot(d,d),t=sqrtf(m);d=sc(d,1/t);c=dot(n,d);if(c>0&&!trace(p,d,t-.02f,1,&h))*l=c*R_*R_*(LR>4?.26f:.1f)/(m+4+LR*LR);}
static float room(v3 d){float s=.3f+.5f*cl(d.y*1.5f,0,1);if(d.z<-.05f){float x=d.x/-d.z,y=d.y/-d.z;if((x>-.13f&&x<.11f||x>-.46f&&x<-.22f)&&y>.7f&&y<1.42f){float a=fabsf(md(x+(x>-.2f?.13f:.46f),.12f)-.06f),b=fabsf(md(y-.7f,.24f)-.12f);if(a<.05f&&b<.105f)s+=6.f;}}else if(d.z>.05f){float x=d.x/d.z,y=d.y/d.z;if(x>-1.15f&&x<-.25f&&y>.35f&&y<1.5f&&fabsf(x+.7f)>.03f&&fabsf(y-.95f)>.03f)s+=5.f;}return s;}
typedef struct{v3 d,k,l;}lay;   // небо, окно, лампа
static void path(v3 o,v3 d,v3 thr,int dep,int spec,rng*r,lay*L){
  for(;dep<6;dep++){hit h;int g=0;trace(o,d,1e6,0,&h);if(d.y<-1e-5f&&WG!=1){float t=-o.y/d.y;if(t>1e-3f&&t<h.t){h.t=t;g=1;}}
    if(!g&&h.i<0){float s=spec?WG>0?room(d):.35f+.65f*cl(d.y*1.6f,0,1)+(d.y>.25f&&d.y<.75f&&fr(atan2f(d.z,d.x)/6.2832f+.6f)<.16f?1.2f:0):1;if(d.y>-.02f)L->d=add(L->d,sc(thr,s));if(spec){float c=dot(d,D_);if(c>.955f&&WG<1)L->k=add(L->k,sc(thr,4));}return;}
    v3 p=add(o,sc(d,h.t)),n;mat m;
    if(g){n=V(0,1,0);m.a=WG>0?V(.62f,.5f,.36f):V(GA,GA,GA);m.gl=0;m.k=0;}
    else{uint32_t*q=ix+h.i*3;float w=1-h.u-h.v;float b[13];for(int j=0;j<13;j++)b[j]=vb[q[0]*13+j]*w+vb[q[1]*13+j]*h.u+vb[q[2]*13+j]*h.v;n=nrm(V(b[3],b[4],b[5]));if(b[9]>4.5f&&b[9]<5.5f){if(spec)L->l=add(L->l,sc(thr,1.1f));return;}
      if(dot(n,d)>0){v3*e=(v3*)0;(void)e;n=sub(n,sc(d,1.02f*dot(n,d)));n=nrm(n);}m=surf(V(b[6],b[7],b[8]),(int)(b[9]+.5f),V(b[10],b[11],b[12]),n);}
    p=add(p,sc(n,.02f));
    float c=fmaxf(0,-dot(n,d)),F=m.gl>.5f?1:m.gl>0?m.gl+(1-m.gl)*powf(1-c,5)*.7f:0;
    float pick=1;if(!dep&&F>0&&F<1)pick=F;if(pick<1||(F>0&&rnd(r)<F)){v3 keep=sc(thr,1-pick),d0=d;thr=sc(thr,pick);v3 rf=sub(d,sc(n,2*dot(n,d)));float e=m.ro*m.ro*1.6f;v3 j=dirN(rf,rnd(r)*cl(e*2,0,1),rnd(r));if(dot(j,n)<=0)j=sub(j,sc(n,1.05f*dot(j,n)));d=nrm(j);o=p;if(m.gl>.5f){float w=powf(1-c,5);thr=mul(thr,mix(m.a,V(1,1,1),w*.6f));
        float k,l;nee(p,n,r,&k,&l);l=fminf(l,4);L->k=add(L->k,sc(thr,k*.22f));L->l=add(L->l,sc(thr,l*.22f));thr=sc(thr,.85f);}spec=1;if(pick<1){path(o,d,thr,1,1,r,L);thr=keep;d=d0;spec=0;}else continue;}
    thr=mul(thr,m.a);float k,l;nee(p,n,r,&k,&l);if(dep){l=fminf(l,WG>0?.9f:spec?1.2f:3);}L->k=add(L->k,sc(thr,k));L->l=add(L->l,sc(thr,l));
    if(dep>2){float q=fmaxf(thr.x,fmaxf(thr.y,thr.z));if(rnd(r)>q)return;thr=sc(thr,1/q);}
    d=dirN(n,rnd(r),rnd(r));o=p;spec=0;}}
static void blur(float*c,int nc,float*w,float*nr,float*al,float*dp,int it,float sg){size_t S=(size_t)W*H;float*o=malloc(S*nc*4);for(int s=0;s<it;s++){int st=1<<s;
  #pragma omp parallel for schedule(dynamic,8)
  for(int y=0;y<(int)H;y++)for(int x=0;x<(int)W;x++){size_t i=(size_t)y*W+x;float a[9]={0},t=0;if(w[i]<.01f){memcpy(o+i*nc,c+i*nc,nc*4);continue;}
    for(int v=-2;v<=2;v++)for(int u=-2;u<=2;u++){int X=x+u*st,Y=y+v*st;if(X<0||Y<0||X>=(int)W||Y>=(int)H)continue;size_t j=(size_t)Y*W+X;if(w[j]<.01f)continue;float k=(u?abs(u)==1?.25f:.0625f:.375f)*(v?abs(v)==1?.25f:.0625f:.375f);
      float e=0;if(nr){e+=(1-cl(nr[i*3]*nr[j*3]+nr[i*3+1]*nr[j*3+1]+nr[i*3+2]*nr[j*3+2],0,1))*90;for(int q=0;q<3;q++){float z=al[i*3+q]-al[j*3+q];e+=z*z*60;}e+=fabsf(dp[i]-dp[j])*3.f/(st+1);}
      float L=0,M=0;for(int q=0;q<nc;q++){L+=c[i*nc+q];M+=c[j*nc+q];}float z=(L-M)/(.05f*nc+fabsf(L)+fabsf(M));e+=z*z*sg*(1<<s);
      k*=expf(-e)*fminf(w[i],w[j]);for(int q=0;q<nc;q++)a[q]+=c[j*nc+q]*k;t+=k;}
    for(int q=0;q<nc;q++)o[i*nc+q]=t>0?a[q]/t:c[i*nc+q];}
  memcpy(c,o,S*nc*4);}free(o);}
int main(int ac,char**av){FILE*f=fopen(av[1],"rb");uint32_t h[4];if(fread(h,4,4,f)!=4)return 1;nv=h[0];nf=h[1];W=h[2];H=h[3];float p[27];P=p;if(fread(p,4,27,f)!=27)return 1;vb=malloc(nv*52);ix=malloc(nf*12);if(fread(vb,52,nv,f)!=nv||fread(ix,12,nf,f)!=nf)return 1;fclose(f);int spp=atoi(av[2]);
  T=malloc(nf*sizeof(tri));for(uint32_t i=0;i<nf;i++){v3 q[3];for(int j=0;j<3;j++)q[j]=V(vb[ix[i*3+j]*13],vb[ix[i*3+j]*13+1],vb[ix[i*3+j]*13+2]);T[i].a=q[0];T[i].e1=sub(q[1],q[0]);T[i].e2=sub(q[2],q[0]);T[i].id=i;}N=malloc(nf*2*sizeof(node));nn=1;split(0,0,nf);
  v3 E=V(p[0],p[1],p[2]),X=V(p[3],p[4],p[5]),Y=V(p[6],p[7],p[8]),Z=V(p[9],p[10],p[11]);float tf=p[12],k=p[13],ox=p[14],oy=p[15],as=p[16];D_=V(p[17],p[18],p[19]);Lp=V(p[20],p[21],p[22]);R_=p[23];LR=p[24];WG=p[25];NG=WG<1.5f;
  size_t S=(size_t)W*H;float*ob=calloc(S*9,4),*gd=calloc(S*9,4),*cv=calloc(S,4),*gw=calloc(S,4),*nr=calloc(S*3,4),*al=calloc(S*3,4),*dp=calloc(S,4),*em=calloc(S,4);
  #pragma omp parallel for schedule(dynamic,4)
  for(int y=0;y<(int)H;y++)for(int x=0;x<(int)W;x++){if(WG>1.5f)break;size_t i=(size_t)y*W+x;rng r={(uint32_t)(i*9781+y*6271+77)};int q=(int)sqrtf(spp);
    for(int s=0;s<q*q;s++){float jx=((s%q)+rnd(&r))/q,jy=((s/q)+rnd(&r))/q,nx=((x+jx)/W*2-1)*as,ny=1-(y+jy)/H*2;v3 d=nrm(add(Z,add(sc(X,(nx-ox)/k*tf),sc(Y,(ny-oy)/k*tf))));hit h;lay L;memset(&L,0,sizeof L);trace(E,d,1e6,0,&h);float t=d.y<0&&WG!=1?-E.y/d.y:1e9;
      float w=1.f/(q*q);int obj=h.i>=0&&h.t<t;
      if(!obj&&WG==1)continue;if(!obj){v3 pp=add(E,sc(d,t));pp.y=.02;float kk,ll;v3 n=V(0,1,0);nee(pp,n,&r,&kk,&ll);L.k=V(kk,kk,kk);L.l=V(ll,ll,ll);path(pp,dirN(n,rnd(&r),rnd(&r)),V(1,1,1),2,0,&r,&L);gw[i]+=w;float*g=gd+i*9,*c=&L.d.x;for(int j=0;j<9;j++)g[j]+=fminf(c[j],6)*w;}
      else if(vb[ix[h.i*3]*13+9]==15){for(int j=0;j<9;j++)gd[i*9+j]=-9;}
      else{uint32_t*a=ix+h.i*3;float ww=1-h.u-h.v,b[13];for(int j=0;j<13;j++)b[j]=vb[a[0]*13+j]*ww+vb[a[1]*13+j]*h.u+vb[a[2]*13+j]*h.v;v3 n=nrm(V(b[3],b[4],b[5]));if(dot(n,d)>0)n=sc(n,1);cv[i]+=w;dp[i]+=h.t*w;nr[i*3]+=n.x*w;nr[i*3+1]+=n.y*w;nr[i*3+2]+=n.z*w;
        float gw_=b[9]>4.5f&&b[9]<5.5f?LR>4?.22f+.6f*powf(fabsf(dot(n,d)),.8f):2.2f:0;
        mat m=surf(V(b[6],b[7],b[8]),(int)(b[9]+.5f),V(b[10],b[11],b[12]),n);al[i*3]+=m.a.x*w;al[i*3+1]+=m.a.y*w;al[i*3+2]+=m.a.z*w;if(gw_>0){L.l=V(gw_,gw_,gw_);v3 pp=add(add(E,sc(d,h.t)),sc(n,.05f));float kk,ll;nee(pp,n,&r,&kk,&ll);L.k=sc(m.a,kk);path(pp,dirN(n,rnd(&r),rnd(&r)),m.a,2,0,&r,&L);}else path(E,d,V(1,1,1),0,0,&r,&L);float*g=ob+i*9,*c=&L.d.x;for(int j=0;j<9;j++)g[j]+=fminf(c[j],8)*w;}}}
  if(WG>1.5f){   // только блик стекла: цвет не нужен, одна яркость
    #pragma omp parallel for schedule(dynamic,4)
    for(int y=0;y<(int)H;y++)for(int x=0;x<(int)W;x++){size_t i=(size_t)y*W+x;rng r={(uint32_t)(i*9781+y*6271+77)};int q=(int)sqrtf(spp);for(int s=0;s<q*q;s++){float jx=((s%q)+rnd(&r))/q,jy=((s/q)+rnd(&r))/q,nx=((x+jx)/W*2-1)*as,ny=1-(y+jy)/H*2;v3 d=nrm(add(Z,add(sc(X,(nx-ox)/k*tf),sc(Y,(ny-oy)/k*tf))));hit h;if(!trace(E,d,1e6,0,&h))continue;uint32_t*a=ix+h.i*3;if(vb[a[0]*13+9]!=12)continue;float ww=1-h.u-h.v;v3 n=nrm(V(vb[a[0]*13+3]*ww+vb[a[1]*13+3]*h.u+vb[a[2]*13+3]*h.v,vb[a[0]*13+4]*ww+vb[a[1]*13+4]*h.u+vb[a[2]*13+4]*h.v,vb[a[0]*13+5]*ww+vb[a[1]*13+5]*h.u+vb[a[2]*13+5]*h.v));float c=fabsf(dot(n,d)),F=.045f+.955f*powf(1-c,5);lay L;memset(&L,0,sizeof L);v3 o=add(add(E,sc(d,h.t)),sc(n,.05f));path(o,nrm(sub(d,sc(n,2*dot(n,d)))),V(F,F,F),1,1,&r,&L);float*g=ob+i*9,*cc=&L.d.x;for(int j=0;j<9;j++)g[j]+=fminf(cc[j],4)/(q*q);}}
    f=fopen(av[3],"wb");fwrite(&W,4,1,f);fwrite(&H,4,1,f);fwrite(&D_.y,4,1,f);fwrite(ob,4,S*9,f);fwrite(gd,4,S*9,f);fwrite(cv,4,S,f);fwrite(em,4,S,f);fclose(f);return 0;}
  #pragma omp parallel for
  for(size_t i=0;i<S;i++){if(cv[i]>0){for(int j=0;j<3;j++){nr[i*3+j]/=cv[i];al[i*3+j]/=cv[i];}dp[i]/=cv[i];for(int j=0;j<9;j++)ob[i*9+j]/=cv[i]*(al[i*3+j%3]+.02f);}if(gw[i]>0)for(int j=0;j<9;j++)gd[i*9+j]/=gw[i];}
  float*t=malloc(S*12);for(int l=0;l<3;l++){for(int o=0;o<2;o++){float*b=o?gd:ob;for(size_t i=0;i<S;i++)for(int j=0;j<3;j++)t[i*3+j]=b[i*9+l*3+j];blur(t,3,o?gw:cv,o?0:nr,al,dp,o?5:4,o?2:5);for(size_t i=0;i<S;i++)for(int j=0;j<3;j++)b[i*9+l*3+j]=t[i*3+j];}}
  for(size_t i=0;i<S;i++)for(int j=0;j<9;j++)ob[i*9+j]*=al[i*3+j%3]+.02f;
  f=fopen(av[3],"wb");fwrite(&W,4,1,f);fwrite(&H,4,1,f);fwrite(&D_.y,4,1,f);fwrite(ob,4,S*9,f);fwrite(gd,4,S*9,f);fwrite(cv,4,S,f);fwrite(em,4,S,f);fclose(f);return 0;}
