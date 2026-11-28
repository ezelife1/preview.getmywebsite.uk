"""Run once before publishing: python3 configure-domain.py your-domain.co.uk"""
import re,sys
from pathlib import Path
from xml.etree.ElementTree import Element,SubElement,ElementTree
if len(sys.argv)!=2 or not re.fullmatch(r'(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?\.)+[a-zA-Z]{2,63}',sys.argv[1]):
    raise SystemExit('Supply the final website hostname, without https:// or a path.')
root=Path(__file__).resolve().parent
domain=sys.argv[1].lower()
base='https://'+domain
sitemap=Element('urlset',xmlns='http://www.sitemaps.org/schemas/sitemap/0.9')
for p in sorted(root.glob('*.html')):
    url=base+'/' + ('' if p.name=='index.html' else p.name)
    s=p.read_text()
    s=re.sub(r'<link rel="canonical"[^>]*>|<meta property="og:url"[^>]*>','',s)
    s=re.sub(r'(<meta (?:property="og:image"|name="twitter:image") content=")[^"]+',rf'\g<1>{base}/assets/drives-social.jpg',s)
    p.write_text(s.replace('</head>',f'<link rel="canonical" href="{url}"><meta property="og:url" content="{url}"></head>'))
    SubElement(SubElement(sitemap,'url'),'loc').text=url
ElementTree(sitemap).write(root/'sitemap.xml',encoding='utf-8',xml_declaration=True)
(root/'robots.txt').write_text(f'User-agent: *\nAllow: /\nSitemap: {base}/sitemap.xml\n')
(root/'CNAME').write_text(domain+'\n')
