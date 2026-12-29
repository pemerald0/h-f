"""Generate offline Natural Earth map atlas and inspectable static orthographic views.
Usage: python src/build-trade-map.py path/to/ne_110m_admin_0_countries.geojson
Map data: Natural Earth 1:110m admin-0 countries (public domain).
"""
import json, math, sys
from pathlib import Path
from PIL import Image, ImageDraw
import numpy as np
root=Path(__file__).resolve().parents[1]
out=root/'assets/maps'
out.mkdir(exist_ok=True)
data=json.load(open(sys.argv[1]))
w,h=2048,1024
im=Image.new('RGB',(w,h),(22,49,71))
draw=ImageDraw.Draw(im)
def p(a): return ((a[0]+180)/360*(w-1),(90-a[1])/180*(h-1))
for x in range(0,360,30):
    draw.line((x*w/360,0,x*w/360,h),fill=(34,65,84),width=1)
for y in range(15,180,15): draw.line((0,y*h/180,w,y*h/180),fill=(35,64,83),width=1)
active={'IRN','TUR','RUS'}
for feature in data['features']:
    geom=feature['geometry']; polys=geom['coordinates'] if geom['type']=='MultiPolygon' else [geom['coordinates']]
    selected=feature['properties']['ADM0_A3'] in active
    for polygon in polys:
        if not polygon: continue
        outer=[p(a) for a in polygon[0]]
        draw.polygon(outer,fill=(178,148,90) if selected else (74,103,116),outline=(241,214,158) if selected else (108,133,141),width=1)
        for hole in polygon[1:]: draw.polygon([p(a) for a in hole],fill=(22,49,71),outline=(108,133,141),width=1)
im.save(out/'world-map.webp',quality=92)
tex=np.asarray(im)
# Same geographic projection as Three.js. Static render is the functional fallback.
def orthographic(lat0,lon0,name):
    n=680; yy,xx=np.mgrid[0:n,0:n]
    x=(xx-(n-1)/2)/(n*.445); y=((n-1)/2-yy)/(n*.445)
    r2=x*x+y*y; z=np.sqrt(np.clip(1-r2,0,1))
    lat0,lon0=np.radians([lat0,lon0]);
    lat=np.arcsin(np.clip(y*np.cos(lat0)+z*np.sin(lat0),-1,1))
    lon=lon0+np.arctan2(x,z*np.cos(lat0)-y*np.sin(lat0))
    u=((np.degrees(lon)+180)%360/360*(w-1)).astype(int)
    v=((90-np.degrees(lat))/180*(h-1)).astype(int).clip(0,h-1)
    rgb=tex[v,u].astype(float)
    light=np.clip(.67+.42*(z*.75-y*.1-x*.32),.58,1.14)
    rgb=(rgb*light[:,:,None]).clip(0,255).astype(np.uint8)
    alpha=np.clip((1-np.sqrt(r2))*n*.445,0,1)*255
    arr=np.dstack([rgb,alpha.astype(np.uint8)])
    pic=Image.fromarray(arr,'RGBA'); d=ImageDraw.Draw(pic)
    for code,(latd,lond) in {'iran':(35.84,50.94),'turkiye':(39.0,35.0),'russia':(56.0,55.0)}.items():
        la,lo=np.radians([latd,lond]); dl=lo-lon0
        cx=np.cos(la)*np.sin(dl); cy=np.cos(lat0)*np.sin(la)-np.sin(lat0)*np.cos(la)*np.cos(dl)
        front=np.sin(lat0)*np.sin(la)+np.cos(lat0)*np.cos(la)*np.cos(dl)
        if front<=0: continue
        sx=(n-1)/2+cx*n*.445; sy=(n-1)/2-cy*n*.445
        size=13 if code==name else 9
        d.ellipse((sx-size,sy-size,sx+size,sy+size),outline=(255,224,164,255),width=2)
        d.ellipse((sx-4,sy-4,sx+4,sy+4),fill=(255,242,205,255))
    pic.save(out/f'globe-{name}.webp',quality=92)
for key,lat,lon in [('overview',39,52),('iran',35.84,50.94),('turkiye',39,35),('russia',56,55)]: orthographic(lat,lon,key)
