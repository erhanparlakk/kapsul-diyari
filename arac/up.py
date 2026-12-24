import zipfile,pickle,numpy as np,collections,io,sys,onnx
from onnx import helper as H,numpy_helper as N,TensorProto as T
from PIL import Image
z=zipfile.ZipFile('RealESRGAN_x4plus_anime_6B.pth');root=z.namelist()[0].split('/')[0]
class St: pass
def rebuild(s,off,size,stride,*a):
    n=int(np.prod(size));return s[off:off+n].reshape(size).copy()
class U(pickle.Unpickler):
    def find_class(s,m,n):
        if n=='OrderedDict':return collections.OrderedDict
        if n=='_rebuild_tensor_v2':return rebuild
        if n=='FloatStorage':return np.float32
        if n=='HalfStorage':return np.float16
        raise Exception(m+n)
    def persistent_load(s,p):return np.frombuffer(z.read(f'{root}/data/{p[2]}'),p[1]).astype(np.float32)
sd=U(io.BytesIO(z.read(root+'/data.pkl'))).load();sd=sd.get('params_ema',sd)
nodes=[];init=[];c=[0]
def nn(op,i,**k):
    c[0]+=1;o=f't{c[0]}';nodes.append(H.make_node(op,i,[o],**k));return o
def const(a):
    c[0]+=1;o=f'k{c[0]}';init.append(N.from_array(np.array(a,np.float32),o));return o
def conv(x,n):
    for q in('weight','bias'):init.append(N.from_array(sd[f'{n}.{q}'],f'{n}.{q}'))
    return nn('Conv',[x,f'{n}.weight',f'{n}.bias'],pads=[1]*4)
lr=lambda x:nn('LeakyRelu',[x],alpha=.2);k2=const(.2)
f=conv('x','conv_first');b=f
for i in range(6):
    r=b
    for d in(1,2,3):
        p=f'body.{i}.rdb{d}.';L=[r]
        for q in range(1,5):L.append(lr(conv(L[0] if q==1 else nn('Concat',L,axis=1),p+f'conv{q}')))
        r=nn('Add',[r,nn('Mul',[conv(nn('Concat',L,axis=1),p+'conv5'),k2])])
    b=nn('Add',[b,nn('Mul',[r,k2])])
f=nn('Add',[f,conv(b,'conv_body')]);sc=const([1,1,2,2])
for q in('conv_up1','conv_up2'):f=lr(conv(nn('Resize',[f,'',sc],mode='nearest',coordinate_transformation_mode='asymmetric',nearest_mode='floor'),q))
o=conv(lr(conv(f,'conv_hr')),'conv_last');nodes[-1].output[0]='y'
g=H.make_graph(nodes,'g',[H.make_tensor_value_info('x',T.FLOAT,[1,3,None,None])],[H.make_tensor_value_info('y',T.FLOAT,None)],init)
m=H.make_model(g,opset_imports=[H.make_opsetid('',13)]);m.ir_version=8;onnx.save(m,'up.onnx')
import onnxruntime as ort;S=ort.InferenceSession('up.onnx')
im=Image.open(sys.argv[1]).convert('RGB')
for n,box in{'su':(672,5,1344,129),'hayalet':(672,380,1344,503)}.items():
    a=np.asarray(im.crop(box),np.float32)/255;H_,W=a.shape[:2];out=np.zeros((H_*4,W*4,3))
    for x in range(0,W,168):
        x0=max(0,x-16);x1=min(W,x+184);y=S.run(None,{'x':a[:,x0:x1].transpose(2,0,1)[None]})[0][0].transpose(1,2,0)
        out[:,x*4:min(W,x+168)*4]=y[:,(x-x0)*4:(x-x0)*4+(min(W,x+168)-x)*4]
    Image.fromarray((out.clip(0,1)*255).round().astype('uint8')).save(n+'.png')
