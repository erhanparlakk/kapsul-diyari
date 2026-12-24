import cv2,numpy as np
from scipy import ndimage as nd
# kutular 4x piksel: su.png (y0=5*4), hayalet.png
B={'su0':('su',(195,150,490,475)),'su1':('su',(725,110,1150,475)),'su2':('su',(1345,0,1810,486)),'su3':('su',(1990,0,2600,490)),
'ha0':('hayalet',(180,130,490,460)),'ha1':('hayalet',(720,50,1115,475)),'ha2':('hayalet',(1335,40,1800,475)),'ha3':('hayalet',(2010,10,2560,485))}
THR={'su3':34,'ha2':30,'ha3':34,'ha0':60}
outs=[]
for n,(s,(x0,y0,x1,y1)) in B.items():
    im=cv2.imread(s+'.png').astype(np.float32);full=im
    a=im[y0:y1,x0:x1];h,w=a.shape[:2]
    lum=a.min(2);light=lum>205
    k=np.ones((1,1));num=np.stack([cv2.GaussianBlur(a[...,c]*light,(0,0),30) for c in range(3)],2);den=cv2.GaussianBlur(light.astype(np.float32),(0,0),30)[...,None]+1e-3
    bg=num/den
    d=np.sqrt(((a-bg)**2).sum(2));t=THR.get(n,40)
    near=d<t
    lab,c=nd.label(near)
    edge=set(np.unique(np.r_[lab[0],lab[-1],lab[:,0],lab[:,-1]]))-{0}
    big=np.bincount(lab.ravel());m=np.isin(lab,list(edge))
    print(n,(w,h),[(i,int(big[i]),tuple(int(q) for q in nd.center_of_mass(lab==i))[::-1]) for i in range(1,c+1) if i not in edge and big[i]>150])
    np.save(n+'_d.npy',d);fg=~m
    fg=nd.binary_opening(fg,iterations=1)
    l2,c2=nd.label(fg);sz=np.bincount(l2.ravel());fg=np.isin(l2,[i for i in range(1,c2+1) if sz[i]>250])
    # yumuşak kenar + renk ayrıştırma
    al=cv2.GaussianBlur(nd.binary_erosion(fg,iterations=1).astype(np.float32),(0,0),1.1)
    core=nd.binary_erosion(fg,iterations=3);idx=nd.distance_transform_edt(~core,return_distances=False,return_indices=True)
    col=a.copy();edge_=~core;src=a[idx[0],idx[1]]
    dark=(a.sum(2)<src.sum(2));use=edge_&~dark;col[use]=src[use]; col[~fg]=src[~fg]
    o=np.dstack([col,al*255]).clip(0,255).astype(np.uint8);cv2.imwrite(n+'_c.png',o)
    chk=np.array([60,170,90],np.float32);v=col*al[...,None]+chk*(1-al[...,None]);outs.append(cv2.copyMakeBorder(v.astype(np.uint8),0,500-h,0,620-w,cv2.BORDER_CONSTANT,value=(60,60,60)))
cv2.imwrite('sheet.png',np.vstack([np.hstack(outs[:4]),np.hstack(outs[4:])]))
