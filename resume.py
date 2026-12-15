"""Rebuild the downloadable CV with ReportLab, fontTools and Node.js."""
from pathlib import Path
import json,subprocess,io
from fontTools.ttLib import TTFont
from reportlab.pdfbase import pdfmetrics as fm
from reportlab.pdfbase.ttfonts import TTFont as RLFont
from reportlab.pdfgen import canvas
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
d=Path(__file__).resolve().parent/'dist'
data=json.loads(subprocess.check_output(['node','-e',"""const fs=require('fs'),vm=require('vm');console.log(JSON.stringify(vm.runInNewContext(fs.readFileSync('projects.js','utf8')+';({projects,roles,schools})')))"""],cwd=d))
for name,file in [('D','DMSans_400Regular'),('B','DMSans_700Bold'),('H','Inter_700Bold'),('M','DMMono_400Regular')]:
 f=TTFont(d/'fonts'/(file+'.woff'));f.flavor=None;out=io.BytesIO();f.save(out);out.seek(0);fm.registerFont(RLFont(name,out))
w,h=A4
c=canvas.Canvas(str(d/'Suryakanth-R.pdf'),pagesize=A4)
c.setTitle('Suryakanth R | Web Developer & Electronics Engineer');c.setAuthor('Suryakanth R')
x=37;end=w-x;col=end-x;blue='#234ae4';ink='#141927';muted='#404957'
def line(txt,y,style='D',size=10.1,color=ink,left=x,right=False,link=None):
 c.setFont(style,size);c.setFillColor(HexColor(color));length=fm.stringWidth(txt,style,size)
 if right:left=end-length
 c.drawString(left,h-y,txt)
 if link:c.linkURL(link,(left,h-y-3,left+length,h-y+size),relative=0,thickness=0)
 return left+length
def rule(y):
 c.setStrokeColor(HexColor('#cdd4e1'));c.setLineWidth(.6);c.line(x,h-y,end,h-y)
def para(txt,y,left=x,size=10.2,step=13.4):
 for part in simpleSplit(txt,'D',size,end-left):
  line(part,y,'D',size,muted,left)
  y+=step
 return y
def section(title,y):
 line(title,y,'H',15.5,blue);rule(y+8);return y+26
def heading(n):
 line('Suryakanth R',52,'H',27)
 line('Web Developer & Electronics Engineer',50,'B',12.4,blue,right=True)
 line('Coimbatore, India',73,'D',9.6,muted)
 line('suryakanth1011@gmail.com',73,'D',9.6,blue,x+97,link='mailto:suryakanth1011@gmail.com')
 line('+91 90808 08376',73,'D',9.6,muted,x+244,link='tel:+919080808376')
 line('LinkedIn',73,'B',9.6,blue,end-93,link='https://www.linkedin.com/in/suryakanth-r-71b8541b9/')
 line('GitHub',73,'B',9.6,blue,right=True,link='https://github.com/Suryakanth2004')
 rule(85);rule(795)
 line('SURYAKANTH R',812,'M',8.6,muted)
 line(str(n)+' / 2',812,'M',8.6,muted,right=True)
heading(1)
y=para('Web developer and electronics engineer with 9+ freelance web projects. I lead web engineering at Volatus Aerospace and co-founded 3MENWORK. My work includes WordPress plugins, Shopify storefronts, React applications and embedded systems.',108,size=10.9,step=14.4)
y=section('Experience',y+15)
work=[
 'Lead a WordPress redesign with Elementor Pro and custom code as the sole web engineer. Manage three Shopify stores, from themes and catalogs to performance, security and testing. Introduced AI tools to reduce repetitive content work.',
 'Co-founded an MSME software venture with two engineering students. Manage client acquisition, scoping and delivery for responsive WordPress and React sites, including Little Diya Techno Preschool.',
 'Built WordPress and Shopify sites. Raised Google PageSpeed scores by 20–40 points per site through caching, compression and lazy loading. Restored a compromised site and strengthened access controls.',
 'Built reusable React components and connected JavaScript interfaces to REST APIs. Worked across UI implementation, testing and deployment for client applications.',
 'Launched custom sites with Elementor and the WordPress block editor. Integrated plugins, configured publishing workflows and handed sites over to clients.',
 'Helped install ESP32 motor controls and MQTT, LoRa and RF telemetry. Tested Wi-Fi starters, AMF genset systems and LED drivers, then trained operators on site.',
 'Diagnosed electrical faults in electric two-wheelers. Checked cell voltage differences, BMS balancing and BLDC controller faults. Assisted with CAD models for battery enclosures.']
for i,(r,copy) in enumerate(zip(data['roles'],work)):
 name=r['org']+(' (Future Motors Corporation)' if i==6 else '')
 a=line(name,y,'B',12)
 line(r.get('exact',r['date']),y,'M',9.2,blue,right=True)
 label=r['title']+'   /   '+r['mode']
 line(label,y+14,'B',9.8,ink)
 y=para(copy,y+29)+10
print('Roles finish',y)
y=section('Education',y+2)
for org,degree,date,grade in data['schools'][:2]:
 line(org,y,'B',10.5);line(date,y,'M',9.2,blue,right=True)
 line(degree+'   ·   '+grade,y+14,'D',10,muted);y+=36
print('Education finish',y)
c.showPage();heading(2)
y=section('Technical projects',115)
descriptions=[
 'Shipped a WordPress plugin using PHP, JavaScript and Gemini 2.5 Flash to generate descriptive filenames. Added batch processing, URL rewriting and one-click undo.',
 'Built a voice and text avatar with React, Python, Transformers and LLaMA 2. Ran experiments in Databricks. Placed first in milestone one of the Tredence Infinity AI National Hackathon 2025.',
 'Developing a retrieval-augmented memory system with vector embeddings, personal documents and audio. Exploring the ethics of voice cloning and digital legacies.',
 'Designed a Pega GenAI case management blueprint for intake, mood assessments, clinician alerts and SOS location sharing.',
 'Designed a multi-node ESP32 network using impact sensing, MQTT and LoRa signal strength for zone estimates when GPS is unavailable. Earned second place at BIT V-PRAYUKTI ’25.',
 'Integrated a TensorFlow CNN, Raspberry Pi and servo-driven sorting with a React Native app. Ranked 12th of 250+ teams in the SIH internal round. Indian patent application 202541093127.',
 'Mapped flex sensor readings to text and speech with Arduino, C++ and a live React interface. Prototype tests reached 96% accuracy with under 20 ms latency.',
 'Designed a navigation concept for challenging terrain. Team 10263 was shortlisted for the IROC-U 2025 qualification round of the ISRO Robotics Challenge.',
 'Built a Python repository for go-to-market pipeline automation.']
for p,desc in zip(data['projects'],descriptions):
 left=line(p['name'],y,'B',11.8)
 for repo in p.get('repos',[]):
  left=line('GitHub' if len(p['repos'])==1 else repo,y,'B',9,blue,left+12,link='https://github.com/Suryakanth2004/'+repo)
 line(p['date'],y,'M',9.1,muted,right=True)
 y=para(desc,y+15)+10
print('Projects finish',y)
y=section('Skills',y+5)
for name,skill in [('Web','HTML5, CSS3, JavaScript, React.js, Node.js, Express.js, REST APIs, WordPress plugin development, Elementor Pro, Shopify, responsive UI, security, malware recovery, PageSpeed and SEO.'),('AI & data','Python, LLMs, RAG pipelines, prompt engineering, Claude API, Gemini 2.5 Flash, Transformers, TensorFlow, CNNs, SQL, MongoDB and Databricks.'),('Electronics','Embedded C, C/C++, ESP32, Arduino, Raspberry Pi, RTOS, MQTT, LoRa SX1278, RF, UART, RS485, PCB design and testing, BMS, Xilinx, Vivado and MATLAB.'),('Languages','English, Tamil, Hindi and Kannada')]:
 line(name,y,'B',10.1)
 y=para(skill,y,x+72,size=10,step=13)+6
print('Skills finish',y)
line('Honors',y,'B',10.1);y=para('Best Outgoing Student, Sri Ramakrishna Polytechnic College and ISTE Best Student Award (2023).',y,x+72,size=10,step=13)+6
line('Certifications',y,'B',10.1);line('Core Java Certification and WordPress for Beginners',y,'D',10,muted,x+72)
c.showPage();c.save()
