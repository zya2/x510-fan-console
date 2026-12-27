import hashlib, lzma, struct, sys, zlib
sys.path.insert(0,'build')
from xz_squashfs_block import compress_squashfs_xz

def sha(b): return hashlib.sha256(b).hexdigest()

# v3: x510L-28GT fan is ADT7475 automatic control, not the linear
# platformd curve (that function returns unless board id == 421
# IE510-28GSX). Patch the 28GT hwmon attribute definitions in .data:
# pwm1 auto_point1_pwm 128 -> 100, temp2 auto_point1_temp
# 65000 -> 55000, auto_point2_temp 75000 -> 70000.
# auto_point2_pwm stays 255.
patched=bytearray(open('build/platformd.orig','rb').read())
orig=bytes(patched)
patches=[
    (0x1a704,'00000080','00000064','pwm1 auto_point1_pwm 128 -> 100'),
    (0x1a748,'0000fde8','0000d6d8','temp2 auto_point1_temp 65000 -> 55000'),
    (0x1a74c,'000124f8','00011170','temp2 auto_point2_temp 75000 -> 70000'),
]
for off,o,n,desc in patches:
    actual=patched[off:off+4].hex()
    assert actual==o,(hex(off),actual,o)
    patched[off:off+4]=bytes.fromhex(n)
    print(hex(off),o,'->',n,desc)
diff=[i for i in range(len(patched)) if patched[i]!=orig[i]]
print('platformd diff bytes',[hex(i) for i in diff])
print('platformd sha256',sha(patched),len(patched))
open('build/platformd.quiet3','wb').write(patched)

pkg=bytearray(open('work/rootfs/pkg/network_x510_5.5.1.pkg','rb').read())
PLATFORMD_BLOCK_OFF=10532496
PLATFORMD_BLOCK_SIZE=34948
new_block=compress_squashfs_xz(
    bytes(patched[:131072]),131072,target_size=PLATFORMD_BLOCK_SIZE,
    filters=[{'id':lzma.FILTER_LZMA2,'dict_size':131072,'lc':3,'lp':0,
              'pb':2,'mode':lzma.MODE_NORMAL,'mf':lzma.MF_BT2,
              'nice_len':160,'depth':0}])
print('platformd xz block orig/new',PLATFORMD_BLOCK_SIZE,len(new_block))
assert lzma.decompress(new_block)==bytes(patched[:131072])
pkg[PLATFORMD_BLOCK_OFF:PLATFORMD_BLOCK_OFF+PLATFORMD_BLOCK_SIZE]=new_block
open('build/network_x510_5.5.1.pkg.quiet3','wb').write(pkg)
print('pkg sha256',sha(pkg),len(pkg))

rootfs=bytearray(open('work/rootfs.sqfs','rb').read())
FRAG_OFF=12482988
FRAG_SIZE=718984
frag_data=bytearray(lzma.decompress(bytes(rootfs[FRAG_OFF:FRAG_OFF+FRAG_SIZE])))
PKG_TAIL_OFF=10*1048576
pkg_tail=bytes(pkg[PKG_TAIL_OFF:])
orig_pkg=open('work/rootfs/pkg/network_x510_5.5.1.pkg','rb').read()
assert frag_data[:len(pkg_tail)]==orig_pkg[PKG_TAIL_OFF:]
frag_data[:len(pkg_tail)]=pkg_tail
new_frag=compress_squashfs_xz(
    bytes(frag_data),1048576,target_size=FRAG_SIZE,
    filters=[{'id':lzma.FILTER_LZMA2,'dict_size':1048576,'lc':3,'lp':0,
              'pb':2,'mode':lzma.MODE_NORMAL,'mf':lzma.MF_BT4,
              'nice_len':128,'depth':0}])
print('fragment7 xz orig/new',FRAG_SIZE,len(new_frag))
assert lzma.decompress(new_frag)==bytes(frag_data)
rootfs[FRAG_OFF:FRAG_OFF+FRAG_SIZE]=new_frag
open('build/rootfs.sqfs.quiet3','wb').write(rootfs)
print('rootfs sha256',sha(rootfs),len(rootfs))

rel=bytearray(open('original/x510-5.5.1-2.11.rel','rb').read())
ROOTFS_OFF=2914408
assert len(rel)==ROOTFS_OFF+len(rootfs)
rel[ROOTFS_OFF:]=rootfs
rootfs_crc=zlib.crc32(bytes(rootfs))&0xffffffff
struct.pack_into('>I',rel,0x40,rootfs_crc)
struct.pack_into('>I',rel,0x14,0)
header_crc=zlib.crc32(bytes(rel[:120]))&0xffffffff
struct.pack_into('>I',rel,0x14,header_crc)
kernel=bytes(rel[120:ROOTFS_OFF])
kernel_crc=zlib.crc32(kernel)&0xffffffff
print('crc32 header %08x kernel %08x rootfs %08x'%(header_crc,kernel_crc,rootfs_crc))
assert kernel_crc==struct.unpack_from('>I',rel,0x2c)[0]
out='build/x510-5.5.1-2.11-fanquiet3.rel'
open(out,'wb').write(rel)
print(out,len(rel),'sha256',sha(rel))
