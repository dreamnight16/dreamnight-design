from PIL import Image
im=Image.open('F:/项目/设计规范/DNDL2-R5/shots/r5-motif-shot.png')
im.crop((70,100,210,180)).resize((560,320)).save('F:/项目/设计规范/DNDL2-R5/shots/crop-shot-spark.png')
im2=Image.open('F:/项目/设计规范/DNDL2-R5/shots/r5-motif-dream.png')
im2.crop((120,80,260,140)).resize((560,240)).save('F:/项目/设计规范/DNDL2-R5/shots/crop-dream-star.png')
