import sys; import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *; import props, people
names=[n for n in dir(props) if n in "board desk chair notebook notebook_closed book pen bag window door clock lamp lamp_table sofa rug shelf frame plant table_round building_shop building tree fir bench streetlamp bus car cat dog bird fish mouse cup_tea juice bread milk water apple cheese skates comet atom cocoa salmon".split()]
o=rect(0,0,1000,700,'wall',0,0)
for i,n in enumerate(names):
    x=(i%8)*120+10;y=(i//8)*110+10
    o+=put(getattr(props,n),x,y,100)
# people row
ps=[dict(),dict(age='child',style='pony',top='pink',expr='surprise'),dict(age='elder',style='gray',hair='h_gray',beard='h_white',hat='doppi',outfit='chapan',expr='smile'),dict(outfit='atlas',style='long',skin=4,expr='question'),dict(pose='sit',expr='sad',style='bun',top='teal'),dict(age='teen',style='curly',skin=5,hair='h_black',expr='open',arms=('wave','down'))]
for i,k in enumerate(ps): o+=people.person(80+i*160,690,150 if k.get('pose')!='sit' else 170,**k)
open('/tmp/illustr-demo.svg','w').write(svg_file(o,'t','t',1000,700,False))
