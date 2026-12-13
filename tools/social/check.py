"""Check social previews without executing any client-side scripts."""
import hashlib
import json
import subprocess
from html.parser import HTMLParser
from pathlib import Path

DOMAIN = 'https://robbiecalvin.com/'

class Head(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = {}
        self.canonicals = []
        self.active = True

    def handle_starttag(self, tag, attrs):
        if not self.active:
            return
        attrs = dict(attrs)
        if tag == 'link' and attrs.get('rel') == 'canonical':
            self.canonicals.append(attrs['href'])
        if tag == 'meta':
            key = attrs.get('property') or attrs.get('name') or ''
            if key.startswith(('og:', 'twitter:')):
                assert key not in self.tags, ('Duplicate', key)
                self.tags[key] = attrs.get('content', '').strip()

    def handle_endtag(self, tag):
        if tag == 'head':
            self.active = False

def verify(path, source):
    head = Head()
    head.feed(source.partition('</head>')[0] + '</head>')
    meta = head.tags
    url = DOMAIN + path.removesuffix('index.html')
    assert [url] == head.canonicals == [meta['og:url']], path
    assert meta['twitter:card'] == 'summary_large_image'
    for key in ('title', 'description', 'image', 'image:alt'):
        assert meta['og:'+key] and meta['og:'+key] == meta['twitter:'+key], (path, key)
    assert meta['og:image:secure_url'] == meta['og:image']
    assert meta['og:image:type'] == 'image/jpeg'
    assert (meta['og:image:width'], meta['og:image:height']) == ('1200', '630')
    assert meta['og:image'].startswith(DOMAIN+'assets/social/')
    return meta

def main():
    from PIL import Image
    files = subprocess.check_output(['git','ls-files','--cached','--others','--exclude-standard','*index.html'],text=True).splitlines()
    images = set()
    for f in files:
        if Path(f).name != 'index.html' or any(p.startswith('.') or p=='node_modules' for p in Path(f).parts):
            continue
        path = Path(verify(f, Path(f).read_text())['og:image'].removeprefix(DOMAIN))
        with Image.open(path) as image:
            image.load()
            assert image.size == (1200,630) and image.format == 'JPEG'
            digest = hashlib.sha256(image.tobytes()).digest()
            assert digest not in images, f
            images.add(digest)
        assert path.stem.endswith(hashlib.sha256(path.read_bytes()).hexdigest()[:10]), f
    assert images
    print(f'Checked {len(images)} pages with unique decoded images.')

if __name__ == '__main__':
    main()
