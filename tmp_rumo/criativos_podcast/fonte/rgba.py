import sys,glob
from PIL import Image
from concurrent.futures import ProcessPoolExecutor
def f(p):
    im=Image.open(p)
    if im.mode!='RGBA': im.convert('RGBA').save(p,compress_level=1)
if __name__=='__main__':
    with ProcessPoolExecutor(4) as ex: list(ex.map(f,sorted(glob.glob(sys.argv[1]+'/*.png'))))
