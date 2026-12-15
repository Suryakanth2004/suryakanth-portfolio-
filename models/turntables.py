"""Run in Blender from dist, after rendering the high-resolution front views."""
import os,sys,math
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from trophies import *
out=os.environ.get('SPINS','/tmp/trophy-frames')
os.makedirs(out,exist_ok=True)
scene.render.resolution_y=scene.render.resolution_x=384
scene.render.image_settings.file_format='PNG'
scene.cycles.samples=9
for name,func,size,aim,a in models:
 b.ops.object.select_all(action='SELECT')
 b.ops.object.delete(use_global=False)
 func()
 studio(a,size,aim)
 for frame in range(32):
  path=os.path.join(out,name+'-%02d.png'%frame)
  if os.path.isfile(path):continue
  theta=a+tau*frame/32
  cam=scene.camera
  cam.location=(13*sin(theta),-13*cos(theta),aim+2.75)
  cam.rotation_euler=(Vector((0,0,aim))-cam.location).to_track_quat('-Z','Y').to_euler()
  scene.render.filepath=path
  b.ops.render.render(write_still=True)
