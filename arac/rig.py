import cv2,numpy as np,json,base64
from scipy import ndimage as nd
from scipy.sparse import csr_matrix
from scipy.sparse.csgraph import dijkstra
b64=lambda a:base64.b64encode(a.tobytes()).decode()
# kemik: ad, ebeveyn, ax,ay,bx,by, derinlik ; ad önekleri hareketi belirler
R={
'su0':dict(h=.95,goz=[(53,107,14,24),(136,105,15,24)],sil=[[(200,110),(235,110),(235,145),(200,145)]],b=[
 ('govde',-1,118,300,115,205,0),('bas',0,115,190,110,50,.1),('kuy1',0,185,268,232,225,-.15),('kuy2',2,232,225,262,170,-.15),('kolA',0,62,208,70,245,.15),('kolB',0,150,208,135,245,.15),('ayakA',0,78,278,50,297,.1),('ayakB',0,160,278,188,302,.1)]),
'su1':dict(h=1.15,goz=[(119,125,14,24)],b=[
 ('govde',-1,180,310,150,215,0),('bas',0,150,195,55,130,.1),('kuy1',0,245,275,300,250,-.1),('kuy2',2,300,250,336,195,-.15),('kuy3',3,336,190,350,120,-.15),('kolB',0,195,255,280,340,.25),('kolA',0,100,235,35,318,-.2),('yuzgec',1,175,125,215,130,.12)]),
'su2':dict(h=1.6,goz=[(116,181,14,11)],b=[
 ('govde',-1,205,420,170,300,0),('boyun',0,170,290,160,215,.05),('bas',1,165,200,55,205,.12),('kuy1',0,300,375,385,330,-.1),('kuy2',3,385,330,425,240,-.15),('kuy3',4,425,235,400,110,-.15),('kolB',0,205,315,370,462,.28),('kolA',0,112,300,25,445,-.2),('yelek',2,170,120,240,100,.1)]),
'su3':dict(h=1.95,goz=[(162,168,12,11)],sil=[[(262,60),(375,55),(375,118),(268,118)],[(0,270),(85,270),(98,335),(116,398),(84,404),(40,440),(0,440)],[(376,440),(445,395),(500,405),(610,270),(610,490),(376,490)][:0] or [(378,436),(448,414),(484,388),(520,350),(590,270),(610,270),(610,490),(420,490)]],b=[
 ('govde',-1,240,450,212,320,0),('boyun',0,212,310,235,200,.06),('bas',1,245,170,85,195,.14),('cene',2,200,195,130,258,.1),('kuy1',0,290,320,365,285,-.1),('kuy2',4,365,285,440,370,-.12),('kuy3',5,470,370,455,240,-.15),('kuy4',6,455,230,470,110,-.15),('kolB',0,250,340,400,468,.3),('kolA',0,145,385,45,446,-.2),('boynuzA',2,140,130,170,35,.1),('boynuzB',2,215,115,265,40,.12)]),
'ha0':dict(h=.95,goz=[(68,188,17,28),(150,189,20,28)],alev=1,b=[
 ('govde',-1,125,300,122,130,0),('alev1',0,122,95,165,68,0),('alev2',1,165,68,212,35,0),('kuy1',0,185,270,240,255,-.1),('kuy2',3,240,255,265,215,-.1),('kuy3',4,265,215,282,170,-.1)]),
'ha1':dict(h=1.25,goz=[(155,204,14,24),(230,203,16,24)],sil=[[(0,0),(60,0),(60,60),(0,60)]],alev=1,b=[
 ('govde',-1,200,345,200,275,0),('bas',0,200,262,196,90,.12),('alev1',1,205,85,235,50,.05),('alev2',2,235,50,325,30,.05),('kolA',0,150,257,80,275,.05),('elA',4,75,280,45,355,.08),('kolB',0,250,258,320,275,.05),('elB',6,320,280,360,355,.08),('kuy1',0,205,345,215,380,-.05),('kuy2',8,215,380,275,398,-.05),('orb1',-1,337,250,337,170,.1)]),
'ha2':dict(h=1.6,goz=[(174,136,16,20),(231,132,15,22)],sil=[[(0,100),(110,100),(110,232),(0,232)],[(355,60),(465,60),(465,172),(355,172)]],alev=1,b=[
 ('govde',-1,240,340,235,230,0),('bas',0,235,215,225,60,.12),('alev1',1,300,75,330,40,.05),('alev2',2,330,40,368,38,.05),('kolA',0,185,225,115,250,.1),('elA',4,110,255,35,320,.14),('kolB',0,320,200,385,235,.1),('elB',6,345,235,370,325,.2),('kuy1',0,245,345,275,390,-.05),('kuy2',8,275,390,350,390,-.05),('kuy3',9,350,390,440,348,-.05)]),
'ha3':dict(h=2.0,goz=[(238,128,12,10),(281,126,12,10)],alev=1,b=[
 ('govde',-1,250,350,250,190,0),('bas',0,255,165,255,30,.12),('kolA',0,195,235,140,300,.08),('elA',2,120,310,30,330,.12),('kolB',0,335,225,420,290,.08),('elB',4,435,300,515,315,.12),('kuy1',0,250,365,285,420,-.05),('kuy2',6,285,420,345,445,-.05),('kuy3',7,345,445,410,430,-.05),('orb1',-1,68,215,68,120,.15),('orb2',-1,150,140,150,80,-.2),('orb3',-1,408,120,412,30,-.2),('orb4',-1,488,225,490,100,.15)]),
}
out={};prev=[]
for n,r in R.items():
    im=cv2.imread(n+'_c.png',-1);h,w=im.shape[:2]
    for p in r.get('sil',[]):
        m=np.zeros((h,w),np.uint8);cv2.fillPoly(m,[np.array(p,np.int32)],255);im[...,3][m>0]=0
    al=im[...,3]
    l,c=nd.label(al>60);sz=np.bincount(l.ravel())
    for i in range(1,c+1):
        if sz[i]<600:al[nd.binary_dilation(l==i,iterations=3)&((l==i)|(l==0))]=0
    al[al<8]=0
    # kare doku: 512, kenarda pay
    ys,xs=np.where(al>0);pad=14;x0,x1,y0,y1=xs.min()-pad,xs.max()+pad,ys.min()-pad,ys.max()+pad
    S=max(x1-x0,y1-y0);ox=x0-(S-(x1-x0))//2;oy=y1-S
    sq=np.zeros((S,S,4),np.uint8)
    sx0,sy0=max(ox,0),max(oy,0);sx1,sy1=min(ox+S,w),min(oy+S,h);sq[sy0-oy:sy1-oy,sx0-ox:sx1-ox]=im[sy0:sy1,sx0:sx1]
    # renkleri saydam alana taşır (mip saçağı olmasın)
    idx=nd.distance_transform_edt(sq[...,3]<200,return_distances=False,return_indices=True);cc=sq[...,:3][idx[0],idx[1]];t=sq[...,3:]<30
    sq[...,:3]=np.where(t,cc,sq[...,:3])
    tx=cv2.resize(sq,(512,512),interpolation=cv2.INTER_AREA if S>512 else cv2.INTER_CUBIC);cv2.imwrite(n+'.webp',tx,[cv2.IMWRITE_WEBP_QUALITY,90])
    k=512/S;A=tx[...,3]>40;f=lambda x,y:((x-ox)*k,(y-oy)*k)
    st=10;gn=512//st+1;occ=nd.binary_dilation(A,iterations=9)
    vid={};V=[];T=[]
    def vv(i,j):
        if(i,j)not in vid:vid[i,j]=len(V);V.append((min(i*st,511),min(j*st,511)))
        return vid[i,j]
    for j in range(gn):
        for i in range(gn):
            if occ[j*st:min((j+1)*st+1,512),i*st:min((i+1)*st+1,512)].any():
                a,b,c_,d=vv(i,j),vv(i+1,j),vv(i,j+1),vv(i+1,j+1)
                T+=[(a,c_,b),(b,c_,d)] if (i+j)%2 else [(a,c_,d),(a,d,b)]
    V=np.array(V);T=np.array(T,np.uint16)
    # jeodezik uzaklık (4px ızgara), siluetin içinde
    q=4;g=nd.zoom(A.astype(float),1/q,order=1)>.35;G=g.shape[0];num=-np.ones(g.shape,int);num[g]=np.arange(g.sum());E=[]
    for dy,dx,c1 in((0,1,1),(1,0,1),(1,1,1.414),(1,-1,1.414)):
        ya=slice(0,G-dy);yb=slice(dy,G);xa=slice(max(0,-dx),G-max(0,dx));xb=slice(max(0,dx),G-max(0,-dx))
        p,r_=num[ya,xa],num[yb,xb];m=(p>=0)&(r_>=0);E+=[np.c_[p[m],r_[m],np.full(m.sum(),c1)]]
    E=np.vstack(E);N=g.sum();M=csr_matrix((E[:,2],(E[:,0].astype(int),E[:,1].astype(int))),(N,N))
    pts=np.argwhere(g);D=[]
    for(bn,pa,ax,ay,bx,by,z)in r['b']:
        p0,p1=np.array(f(ax,ay))/q,np.array(f(bx,by))/q;src=set()
        for t in np.linspace(0,1,24):
            c0=p0+(p1-p0)*t;d2=((pts-c0[::-1])**2).sum(1);i=d2.argmin()
            if d2[i]<9**2:src.add(int(i))
        D.append(dijkstra(M,directed=False,indices=sorted(src),min_only=True) if src else np.full(N,1e9))
    D=np.array(D);D[~np.isfinite(D)]=1e4
    orb=[i for i,b in enumerate(r['b']) if b[0].startswith('orb')]
    # köprü yoksa (kopuk parça) en yakın düz uzaklık
    vi=np.array([((pts-np.array([y,x])/q)**2).sum(1).argmin() for x,y in V]);dv=D[:,vi]
    wv=1/(dv+1.2)**(3.2);wv/=wv.sum(0);
    top=np.argsort(-wv,0)[:4];tw=np.take_along_axis(wv,top,0);tw/=tw.sum(0)
    edt=nd.distance_transform_edt(A);rel=np.sqrt(np.clip(edt/70,0,1))[V[:,1],V[:,0]]
    bz=np.array([b[6] for b in r['b']]);zz=rel*.16+(bz[top]*tw).sum(0)
    bones=[[b[0],b[1],*[round(v/512,4) for v in(*f(b[2],b[3]),*f(b[4],b[5]))]] for b in r['b']]
    ysA,xsA=np.where(A)
    out[n]=dict(h=r['h'],alev=r.get('alev',0),goz=[[round(v/512,4) for v in(*f(a,b),c*k,d*k)] for a,b,c,d in r['goz']],bb=[round(float(v)/512,4) for v in(xsA.min(),xsA.max(),ysA.min(),ysA.max())],
      k=bones,v=b64(V.astype(np.uint16)),z=b64((zz*200).clip(-127,127).astype(np.int8)),i=b64(top.T.astype(np.uint8)),w=b64((tw.T*255).round().astype(np.uint8)),t=b64(T))
    img=base64.b64encode(open(n+'.webp','rb').read()).decode();out[n]['img']='data:image/webp;base64,'+img
    print(n,S,len(V),len(T),len(img)//1024,'KB')
    vis=(tx[...,:3]*(tx[...,3:]/255.)+np.array([70,150,90])*(1-tx[...,3:]/255.)).astype(np.uint8).copy()
    ov=vis.copy();cols=[(80,80,255),(80,255,80),(255,120,80),(80,255,255),(255,80,255),(255,255,80),(200,200,200),(0,140,255),(140,0,255),(0,200,120),(255,0,120),(120,120,0),(0,0,160)]
    for(a,b,c_)in T:cv2.fillConvexPoly(ov,V[[a,b,c_]].astype(np.int32),cols[top[0,a]])
    vis=cv2.addWeighted(vis,.7,ov,.3,0)
    for b in bones:cv2.arrowedLine(vis,*[tuple(int(v*512) for v in b[i:i+2]) for i in(2,4)],(0,0,0),2)
    for e in out[n]['goz']:cv2.ellipse(vis,(int(e[0]*512),int(e[1]*512)),(int(e[2]*512),int(e[3]*512)),0,0,360,(255,255,255),2)
    prev.append(vis)
open('../js/resimveri.js','w').write('// Kesilmiş yaratık çizimleri, ağ ve kemik ağırlıkları (araçla üretildi, elle düzenleme)\nconst RESIM='+json.dumps(out,separators=(',',':'),ensure_ascii=False)+';\n')
cv2.imwrite('rig.png',np.vstack([np.hstack(prev[:4]),np.hstack(prev[4:])]))
