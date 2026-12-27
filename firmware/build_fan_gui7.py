import hashlib, lzma, struct, sys, zlib
sys.path.insert(0, 'build')
from xz_squashfs_block import compress_squashfs_xz

def sha(b): return hashlib.sha256(b).hexdigest()

# v7 = v6 (v3 ADT7475 settings + fan poller) with a robust poller:
# writes to every candidate hwmon path (glob with multiple matches made
# the v5/v6 single redirect fail), clamps 92..160, and records
# "<pwm> <paths written>" to /flash/fan-status.txt on change.
# CRC32 header fields are BIG-endian (v5 bug fix carried over).
rootfs = bytearray(open('build/rootfs.sqfs.quiet3', 'rb').read())

FRAG_OFF = 13905316
FRAG_SIZE = 326840
GUI_SETUP_OFF = 488009
GUI_SETUP_SIZE = 4576

frag = bytearray(lzma.decompress(bytes(rootfs[FRAG_OFF:FRAG_OFF + FRAG_SIZE]),
                                 format=lzma.FORMAT_XZ))
orig_script = bytes(frag[GUI_SETUP_OFF:GUI_SETUP_OFF + GUI_SETUP_SIZE])
assert orig_script == open('work/rootfs/usr/bin/gui_setup.sh', 'rb').read()

poller = (b"f(){ [ -e /tmp/.f ]&&return;:>/tmp/.f;o=;while :;do "
          b"v=$(cat /flash/fan.txt 2>/dev/null);"
          b"case $v in ''|*[!0-9]*)v=100;;esac;"
          b"[ $v -lt 92 ]&&v=92;[ $v -gt 160 ]&&v=160;s=0;"
          b"for p in /sys/class/hwmon/hwmon*/pwm1_auto_point1_pwm "
          b"/sys/bus/i2c/devices/*/hwmon/hwmon*/pwm1_auto_point1_pwm;"
          b"do [ -e $p ]&&echo $v>$p 2>/dev/null&&s=$((s+1));done;"
          b"[ \"$v/$s\" != \"$o\" ]&&{ echo \"$v $s\">/flash/fan-status.txt;o=$v/$s;};"
          b"sleep 3;done; }\n")
print('poller len', len(poller))

lines = orig_script.split(b'\n')
# drop stock header comments (lines 1..5) and long comments to make room
drop = {1, 2, 3, 4, 5, 142, 148, 151, 156, 157, 158}  # 0-based
kept = [ln for i, ln in enumerate(lines) if i not in drop]
script = b'\n'.join([kept[0], poller.rstrip(b'\n')] + kept[1:])
# start poller where "# Start clean" was
assert b'# Start clean' in script
script = script.replace(b'# Start clean', b'f&\n# fan poll', 1)
print('script len before pad', len(script), 'target', GUI_SETUP_SIZE)
assert len(script) <= GUI_SETUP_SIZE
if len(script) < GUI_SETUP_SIZE:
    pad = GUI_SETUP_SIZE - len(script)
    # insert a comment line after the poller definition
    marker = poller.rstrip(b'\n') + b'\n'
    comment = b'#' + b' ' * (pad - 2) + b'\n' if pad >= 2 else b'\n' * pad
    assert len(comment) == pad
    script = script.replace(marker, marker + comment, 1)
assert len(script) == GUI_SETUP_SIZE
open('build/gui_setup.sh.v7', 'wb').write(script)

frag[GUI_SETUP_OFF:GUI_SETUP_OFF + GUI_SETUP_SIZE] = script
filters = [{'id': lzma.FILTER_LZMA2, 'dict_size': 1048576, 'lc': 3, 'lp': 0,
            'pb': 2, 'mode': lzma.MODE_NORMAL, 'mf': lzma.MF_BT3,
            'nice_len': 100, 'depth': 1000}]
new_frag = compress_squashfs_xz(bytes(frag), 1048576,
                                target_size=FRAG_SIZE, filters=filters)
assert len(new_frag) == FRAG_SIZE
assert lzma.decompress(new_frag, format=lzma.FORMAT_XZ) == bytes(frag)
rootfs[FRAG_OFF:FRAG_OFF + FRAG_SIZE] = new_frag
open('build/rootfs.sqfs.quiet7', 'wb').write(rootfs)
print('rootfs sha256', sha(rootfs), len(rootfs))

orig_rel = open('original/x510-5.5.1-2.11.rel', 'rb').read()
header = bytearray(orig_rel[:120])
kernel = orig_rel[120:120 + 2914288]
assert len(rootfs) == 25116672
rootfs_crc = zlib.crc32(bytes(rootfs)) & 0xffffffff
struct.pack_into('>I', header, 0x40, rootfs_crc)
struct.pack_into('>I', header, 0x14, 0)
header_crc = zlib.crc32(bytes(header)) & 0xffffffff
struct.pack_into('>I', header, 0x14, header_crc)
kernel_crc = zlib.crc32(kernel) & 0xffffffff
print('crc32 header %08x kernel %08x rootfs %08x' %
      (header_crc, kernel_crc, rootfs_crc))
rel = bytes(header) + kernel + bytes(rootfs)
assert len(rel) == 28031080
open('build/x510-5.5.1-2.11-fanquiet7.rel', 'wb').write(rel)
print('build/x510-5.5.1-2.11-fanquiet7.rel', len(rel), 'sha256', sha(rel),
      'md5', hashlib.md5(rel).hexdigest())
