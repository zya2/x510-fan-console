import lzma, struct, zlib

def vli_encode(n):
    out=bytearray()
    while True:
        b=n & 0x7f
        n >>= 7
        if n:
            out.append(b | 0x80)
        else:
            out.append(b)
            return bytes(out)

def vli_decode(data, pos):
    result=0; shift=0
    while True:
        b=data[pos]; pos+=1
        result |= (b & 0x7f) << shift
        shift += 7
        if not (b & 0x80):
            return result, pos

def compress_squashfs_xz(data, dict_size, target_size=None, filters=None):
    """Compress like mksquashfs: XZ, CRC32 check, LZMA2 preset 6,
    block header carrying compressed/uncompressed sizes.
    If target_size is given and the stream is smaller, pad the XZ
    block header (standard header padding) to reach it exactly."""
    if filters is None:
        filters=[{'id':lzma.FILTER_LZMA2,'preset':6,'dict_size':dict_size}]
    stream=lzma.compress(
        data, format=lzma.FORMAT_XZ, check=lzma.CHECK_CRC32,
        filters=filters)
    out=add_size_header(stream, len(data))
    if target_size is not None:
        assert len(out)<=target_size, (len(out),target_size)
        pad=target_size-len(out)
        assert pad%4==0
        if pad:
            out=add_size_header(stream, len(data), extra_header_padding=pad)
        assert len(out)==target_size
    return out

def add_size_header(stream, uncompressed_size, extra_header_padding=0):
    assert stream[:6]==b'\xfd7zXZ\x00'
    block_header_size=(stream[12]+1)*4
    assert stream[13]==0x00, 'expected no size fields in python block header'
    assert stream[14]==0x21 and stream[15]==0x01  # LZMA2 filter, 1 prop byte
    dict_prop=stream[16]
    # footer: crc32(4) backward_size(4) flags(2) magic(2)
    assert stream[-2:]==b'YZ'
    backward_size=struct.unpack_from('<I',stream,len(stream)-8)[0]
    index_size=(backward_size+1)*4
    index_start=len(stream)-12-index_size
    # index: 00, num_records, unpadded VLI, uncompressed VLI, pad, crc32
    assert stream[index_start]==0x00
    num_records,pos=vli_decode(stream,index_start+1)
    assert num_records==1
    unpadded,pos=vli_decode(stream,pos)
    uncomp,pos=vli_decode(stream,pos)
    assert uncomp==uncompressed_size, (uncomp,uncompressed_size)
    data_size=unpadded-block_header_size-4  # minus CRC32 check
    block_start=12
    data_start=block_start+block_header_size
    compressed_data=stream[data_start:data_start+data_size]
    # layout: block header, compressed data, padding, CRC32 check
    padding_len=(index_start-4)-(data_start+data_size)
    assert padding_len>=0 and stream[data_start+data_size:index_start-4]==b'\x00'*padding_len
    check=stream[index_start-4:index_start]
    # new 16-byte block header with size fields, like mksquashfs
    header=bytearray()
    header_size=16+extra_header_padding
    assert header_size%4==0 and header_size//4-1<=255
    header.append(header_size//4-1)
    header.append(0xc0)  # compressed + uncompressed size present, 1 filter
    header+=vli_encode(data_size)
    header+=vli_encode(uncompressed_size)
    header+=bytes([0x21,0x01,dict_prop])
    while len(header)<header_size-4:
        header.append(0x00)
    assert len(header)==header_size-4, len(header)
    header+=struct.pack('<I',zlib.crc32(bytes(header))&0xffffffff)
    new_unpadded=len(header)+data_size+4
    new_padding=(-(len(header)+data_size))%4
    # index
    index=bytearray([0x00,0x01])
    index+=vli_encode(new_unpadded)
    index+=vli_encode(uncompressed_size)
    while len(index)%4:
        index.append(0x00)
    index+=struct.pack('<I',zlib.crc32(bytes(index))&0xffffffff)
    # footer
    flags=stream[-4:-2]
    footer_body=struct.pack('<I',len(index)//4-1)+flags
    footer=struct.pack('<I',zlib.crc32(footer_body)&0xffffffff)+footer_body+b'YZ'
    out=(stream[:12]+bytes(header)+compressed_data+b'\x00'*new_padding
         +check+bytes(index)+footer)
    # verify round-trip
    assert lzma.decompress(out,format=lzma.FORMAT_XZ)
    return out
