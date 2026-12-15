"""Portfolio trophy illustrations. Run with Blender 4.3 in background mode."""
import bpy, math, os, sys
from math import sin,cos,pi,tau
from mathutils import Vector
b=bpy
b.ops.wm.read_factory_settings(use_empty=True)
scene=b.context.scene
scene.render.engine='CYCLES'
scene.render.film_transparent=True
scene.render.image_settings.color_mode='RGBA'
scene.render.image_settings.file_format='WEBP'
scene.render.image_settings.quality=92
scene.render.resolution_percentage=100
scene.cycles.samples=int(os.environ.get('SAMPLES',12))
scene.cycles.use_denoising=False
scene.cycles.max_bounces=4
scene.cycles.glossy_bounces=3
scene.cycles.transmission_bounces=4
scene.cycles.use_adaptive_sampling=True
scene.cycles.adaptive_threshold=.035
scene.cycles.sample_clamp_indirect=3
scene.view_settings.view_transform="AgX"
scene.view_settings.look="AgX - Medium High Contrast"
scene.view_settings.exposure=-.75
scene.render.use_persistent_data=True
world=b.data.worlds.new('Studio')
scene.world=world
world.use_nodes=True
n=world.node_tree.nodes
hdr=n.new('ShaderNodeTexEnvironment')
hdr.image=b.data.images.load(os.path.join(b.utils.system_resource('DATAFILES',path='studiolights/world') or '/usr/share/blender/datafiles/studiolights/world','studio.exr'))
world.node_tree.links.new(hdr.outputs[0],n['Background'].inputs[0])
n['Background'].inputs[1].default_value=.92
def mat(name,rgb,metal=0,rough=.25,coat=.25):
 m=b.data.materials.new(name);m.use_nodes=True
 p=m.node_tree.nodes.get("Principled BSDF")
 for key,val in [('Base Color',(*rgb,1)),('Metallic',metal),('Roughness',rough),('Coat Weight',coat),('Coat Roughness',.13)]:
  p.inputs[key].default_value=val
 return m
gold=mat("Gold",(1,.49,.066),.93,.185)
shine=mat("Champagne",(1,.69,.24),.94,.145)
brass=mat("Honey",(.78,.283,.021),.93,.26)
silver=mat("Silver",(.82,.88,1),.98,.15)
steel=mat('Steel',(.36,.41,.54),.91,.2)
chrome=mat('Chrome',(.71,.78,.9),1,.09)
blue=mat('Cobalt',(.003,.031,.87),.33,.23,.38)
azure=mat('Ultramarine',(.03,.13,.98),.5,.19,.44)
deep=mat('Navy',(.002,.006,.066),.39,.19)
onyx=mat('Obsidian',(.009,.012,.022),.45,.235,.32)
white=mat('Porcelain',(.9,.94,1),.15,.23)
copper=mat("Copper",(1,.245,.08),.92,.18)
def use(o,m,smooth=True,bevel=0):
 o.data.materials.append(m)
 if smooth and hasattr(o.data,'polygons'):
  for p in o.data.polygons:p.use_smooth=True
 if bevel:
  a=o.modifiers.new('Soft edge','BEVEL');a.width=bevel;a.segments=4;a.harden_normals=True
  o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
 return o
def cub(pos,dims,m,bevel=.025):
 b.ops.mesh.primitive_cube_add(location=pos)
 ob=b.context.object;ob.dimensions=dims
 b.ops.object.transform_apply(location=False,rotation=False,scale=True)
 return use(ob,m,False,bevel)
def cyl(z,r,h,m,bevel=.025,x=0,y=0,vertices=112):
 b.ops.mesh.primitive_cylinder_add(vertices=vertices,radius=r,depth=h,location=(x,y,z))
 return use(b.context.object,m,True,bevel)
def ball(pos,r,m,scale=(1,1,1)):
 b.ops.mesh.primitive_uv_sphere_add(segments=64,ring_count=32,radius=r,location=pos)
 b.context.object.scale=scale
 return use(b.context.object,m)
def ring(pos,r,t,m,rot=(0,0,0)):
 b.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=t,major_segments=128,minor_segments=16,location=pos,rotation=rot)
 return use(b.context.object,m)
def mesh(name,vs,fs,m,smooth=True,bevel=0):
 data=b.data.meshes.new(name);data.from_pydata(vs,[],fs);data.update()
 o=b.data.objects.new(name,data);scene.collection.objects.link(o)
 return use(o,m,smooth,bevel)
def lathe(profile,m,flutes=0):
 vs=[];fs=[];segs=192
 for j,(r,z) in enumerate(profile):
  for i in range(segs):
   t=tau*i/segs
   rad=r+(flutes*sin(24*t) if j>0 and j<len(profile)-1 else 0)
   vs.append((rad*cos(t),rad*sin(t),z))
   if j:
    v=(j-1)*segs+i;w=(j-1)*segs+(i+1)%segs
    fs.append((v,w,w+segs,v+segs))
 return mesh('Turned metal',vs,fs,m)
def curve(points,r,m,cyclic=False):
 c=b.data.curves.new("Profile",'CURVE');c.dimensions='3D';c.resolution_u=14;c.bevel_depth=r;c.bevel_resolution=4;c.use_fill_caps=True
 sp=c.splines.new('BEZIER');sp.bezier_points.add(len(points)-1)
 for p,loc in zip(sp.bezier_points,points):
  p.co=loc;p.handle_left_type='AUTO';p.handle_right_type='AUTO'
 sp.use_cyclic_u=cyclic
 ob=b.data.objects.new('Profile',c);scene.collection.objects.link(ob)
 return use(ob,m)
def plate(pts,y,thick,m,bevel=.024):
 n=len(pts)
 vs=[(x,yy,z) for yy in [y-thick/2,y+thick/2] for (x,z) in pts]
 fs=[tuple(range(n)),tuple(reversed(range(n,2*n)))]
 for i in range(n):
  j=(i+1)%n;fs.append((i,i+n,j+n,j))
 return mesh('Cut plate',vs,fs,m,False,bevel)
def star(x,y,z,r,m,points=5,inner=.48,th=.11):
 pts=[]
 for i in range(2*points):
  t=i*pi/points;rr=r*(inner if i%2 else 1)
  pts.append((x-rr*sin(t),z+rr*cos(t)))
 return plate(pts,y,th,m,min(.045,r*.095))
def stand(m=gold,accent=blue):
 cyl(.082,.90,.14,onyx,.045);cyl(.175,.92,.085,m,.018)
 cyl(.365,.867,.34,onyx,.047);cyl(.551,.811,.055,m,.01)
 cyl(.607,.784,.085,accent,.02);cyl(.66,.73,.04,m,.012)
 for i in [-1,0,1]:
  ob=star(0,-.87,.365,.109 if not i else .078,m,th=.035)
  ob.rotation_euler.z=i*.275
def cup():
 stand()
 lathe([(.01,.676),(.55,.676),(.56,.7),(.5,.78),(.37,.83),(.29,.93),(.22,1.08),(.20,1.21),(.24,1.30),(.33,1.41),(.54,1.55)],gold,.011)
 for r,z in [(.49,.78),(.22,1.18),(.31,1.386),(.41,1.452)]:ring((0,0,z),r,.035,shine)
 ball((0,0,1.06),.265,brass,(1,1,.51))
 ring((0,0,1.05),.258,.022,shine)
 lathe([(.01,1.42),(.30,1.42),(.48,1.47),(.644,1.56),(.8,1.68),(.95,1.85),(1.03,2.01),(1.09,2.17),(1.14,2.38),(1.18,2.61),(1.216,2.86),(1.261,3.06),(1.32,3.195),(1.334,3.255),(1.31,3.28),(1.23,3.28),(1.21,3.23),(1.15,3.05),(1.09,2.72),(.99,2.24),(.86,1.98),(.68,1.8),(.35,1.65),(.01,1.62)],gold)
 ring((0,0,3.286),1.316,.069,shine);ring((0,0,3.15),1.292,.025,brass)
 ring((0,0,3.08),1.266,.021,shine)
 for i in [-1,1]:
  curve([(i*x,0,z) for x,z in [(.87,1.82),(1.08,1.75),(1.53,1.98),(1.866,2.48),(1.90,2.885),(1.76,3.08),(1.495,3.08),(1.32,2.94),(1.196,2.925)]],.095,gold)
  curve([(i*x,0,z) for x,z in [(1.37,3),(1.56,3.095),(1.76,3.025),(1.8,2.86),(1.695,2.782)]],.043,shine)
  ball((i*1.675,0,2.79),.083,shine)
  ball((i*1.05,0,1.75),.134,shine)
  ball((i*1.216,0,2.935),.137,brass)
 for y,r,depth,m in [(-1.084,.543,.152,brass),(-1.17,.512,.068,shine),(-1.211,.467,.06,blue)]:
  ob=cyl(2.44,r,depth,m,.025,y=y);ob.rotation_euler.x=pi/2
 ring((0,-1.247,2.44),.434,.014,azure,(pi/2,0,0))
 star(0,-1.27,2.44,.389,shine,th=.09)
def light(pos,power,size,height,color=(1,1,1)):
 b.ops.object.light_add(type='AREA',location=pos)
 o=b.context.object;o.data.shape='RECTANGLE';o.data.energy=power;o.data.size=size;o.data.size_y=height;o.data.color=color
 o.rotation_euler=(Vector((0,0,1.9))-o.location).to_track_quat('-Z','Y').to_euler()
def studio(a,size,aim):
 light((-4,-4,6),710,3.8,5)
 light((4,-2,3),450,1.35,6,(.9,.92,1))
 light((0,2,6),850,4,1.4)
 light((-3,2,3),560,1,4,(.69,.82,1))
 light((.4,-4,1.1),110,1.2,.55)
 b.ops.object.camera_add(location=(13*sin(a),-13*cos(a),aim+2.75))
 cam=b.context.object;cam.rotation_euler=(Vector((0,0,aim))-cam.location).to_track_quat('-Z','Y').to_euler()
 cam.data.type='ORTHO';cam.data.ortho_scale=size;scene.camera=cam
def render(name,func,size,aim,a):
 b.ops.object.select_all(action='SELECT');b.ops.object.delete(use_global=False)
 func()
 studio(a,size,aim)
 scene.render.resolution_y=scene.render.resolution_x=int(os.environ.get('PX','720'))
 scene.render.filepath=os.path.join(os.environ.get('OUTPUT','/tmp/trophies'),name+'.webp')
 b.ops.render.render(write_still=True)
def polygon(r,z,edges=6,x=0):
 return [(x-r*sin(tau*i/edges),z+r*cos(tau*i/edges)) for i in range(edges)]
def wreath(m,center=2.08):
 for sign in (-1,1):
  pts=[(sign*1.14*sin(t),0,center-1.08*cos(t)) for t in (0,.35,.8,1.3,1.8,2.26)]
  curve(pts,.036,m)
  for i in range(8):
   t=.22+.242*i
   for side in (1,-1):
    x=sign*1.14*sin(t);z=center-1.08*cos(t)
    slope=t+side*.57
    dx=cos(slope)*sign*.222;dz=sin(slope)*.222
    obj=ball((x+dx,-.025,z+dz),1,m,(.09,.048,.267))
    obj.rotation_euler.y=sign*(pi/2-slope)
def presentation():
 stand(silver,blue)
 lathe([(.05,.67),(.49,.67),(.5,.7),(.38,.74),(.22,.94),(.135,1.21),(.17,1.57),(.42,1.86)],silver)
 wreath(silver,2.14)
 star(0,0,2.32,1.07,chrome,th=.31)
 star(0,-.175,2.32,.865,blue,th=.09)
 star(0,-.223,2.32,.63,azure,th=.043)
 star(0,-.25,2.32,.46,silver,th=.055)
def chip():
 stand(chrome,blue)
 cub((0,0,.85),(.87,.68,.5),chrome,.09)
 shape=polygon(1.43,2.24)
 plate(shape,0,.37,azure,.07)
 plate(polygon(1.32,2.24),-.137,.15,chrome,.038)
 plate(polygon(1.24,2.24),-.198,.12,deep,.032)
 for i in range(6):
  a=i*tau/6
  x,z=-.99*sin(a),2.24+.99*cos(a)
  ball((x,-.275,z),.061,silver)
 cub((0,-.34,2.24),(1.23,.22,1.23),silver,.105)
 cub((0,-.453,2.24),(.974,.12,.974),blue,.075)
 for i in range(-2,3):
  for k in (-1,1):
   cub((k*.715,-.306,2.24+i*.204),(.29,.1,.092),shine)
   cub((i*.204,-.306,2.24+k*.715),(.092,.1,.29),shine)
 star(0,-.536,2.24,.43,silver,4,.39)
def data():
 stand(copper,onyx)
 cyl(.76,.51,.18,brass);cyl(.95,.335,.32,onyx)
 ball((0,0,2.11),.566,brass)
 for i in range(3):
  a=i*tau/3
  ob=ring((0,0,2.11),1.27,.093,copper if i!=1 else shine)
  ob.rotation_euler=(.53,a,0)
  c=Vector((0,0,2.11))+ob.rotation_euler.to_matrix()@Vector((1.27,0,0))
  ball(c,.184,chrome)
def lightbulb():
 stand(shine,blue)
 lathe([(.01,.67),(.28,.67),(.33,.74),(.36,.82),(.39,1.13),(.425,1.28)],steel)
 for i in range(4):ring((0,0,.83+.124*i),.353+.016*i,.065,chrome)
 lathe([(.01,1.21),(.418,1.21),(.44,1.26),(.45,1.35),(.5,1.52),(.58,1.67),(.78,1.89),(.88,2.04),(.939,2.24),(.955,2.4),(.927,2.63),(.852,2.82),(.74,2.99),(.568,3.14),(.35,3.266),(.15,3.31),(.01,3.32)],gold)
 for i in range(-3,4):
  a=i*.623
  curve([(r*sin(a),0,2.4+r*cos(a)) for r in (1.14,1.416)],.071,shine)
 for s in [-1,1]:
  curve([(s*.15,-.43,1.34),(s*.19,-.68,1.81),(s*.39,-.895,2.33),(s*.24,-.979,2.53),(0,-.969,2.27)],.044,blue)
def academic():
 stand(gold,deep)
 lathe([(.01,.66),(.58,.66),(.44,.83),(.21,1.05),(.18,1.61),(.33,1.88)],gold)
 ring((0,0,1),.24,.065,shine)
 for i in range(4):
  cube=cub((0,0,1.28+i*.17),(1.65,1.32,.17),[blue,white,blue,shine][i],.045)
  cube.rotation_euler.z=.075*(i-1)
 cyl(2.13,.83,.56,deep,.08)
 ring((0,0,1.93),.803,.04,shine)
 for z,h,m in [(2.5,.14,brass),(2.575,.13,gold),(2.668,.072,blue)]:
  ob=cub((0,0,z),(2.31,2.31,h),m,.043);ob.rotation_euler.z=.69
 ball((0,0,2.73),.105,shine,(1,1,.6))
 curve([(0,0,2.76),(.52,-.18,2.77),(1.11,-.49,2.73),(1.28,-.52,2.47),(1.3,-.54,2.18)],.035,gold)
 ball((1.3,-.54,2.18),.093,shine)
 b.ops.mesh.primitive_cone_add(vertices=64,radius1=.13,radius2=.06,depth=.54,location=(1.3,-.54,1.896))
 use(b.context.object,shine,True,.02)
def prism():
 stand(silver,deep)
 for i in (-1,1):
  coords=[(0,.678),(i*.64,.678),(i*1.15,2.79),(i*.73,2.57),(i*.56,1.8)]
  plate(coords[::i],.06,.38,silver,.038)
 plate([(-.4,.67),(.4,.67),(.73,3.02),(0,3.72),(-.73,3.02)],0,.4,blue,.062)
 plate([(-.35,.69),(.12,.69),(.58,2.95),(0,3.55),(-.58,2.95)],-.18,.068,azure,.032)
 star(0,-.253,2.68,.69,chrome,4,.328)
 star(0,-.319,2.68,.46,white,4,.25,.043)
 star(-.34,-.236,1.928,.179,silver,4,.33,.08)
 star(.35,-.236,2.151,.167,silver,4,.33,.08)
models=[
 ("infinity",cup,4.36,1.68,.155),
 ("presentation",presentation,4.08,1.65,-.225),
 ("smart",chip,4.31,1.77,.316),
 ("challenge",data,3.98,1.59,-.275),
 ("idea",lightbulb,4.54,1.83,.167),
 ("graduate",academic,3.84,1.52,-.163),
 ("iste",prism,4.23,1.743,.294)
]
if __name__=="__main__":
 for model in models:
  if os.environ.get('ONLY',model[0])==model[0]:render(*model)
