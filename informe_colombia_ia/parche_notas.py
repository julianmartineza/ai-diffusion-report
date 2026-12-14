"""Quita el footnoteRef que la librería docx inserta dentro de los separadores de notas al pie."""
import re, sys, zipfile, shutil, tempfile
ruta = sys.argv[1]
tmp = tempfile.mktemp(suffix=".docx")
with zipfile.ZipFile(ruta) as zin, zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as zout:
    for item in zin.infolist():
        data = zin.read(item.filename)
        if item.filename in ("word/footnotes.xml", "word/endnotes.xml"):
            x = data.decode("utf-8")
            ref = r'<w:r><w:rPr><w:rStyle w:val="(?:Footnote|Endnote)Reference"/></w:rPr><w:(?:footnote|endnote)Ref/></w:r>'
            x = re.sub(r'(<w:(?:footnote|endnote) w:type="(?:separator|continuationSeparator)"[^>]*>.*?</w:(?:footnote|endnote)>)',
                       lambda m: re.sub(ref, "", m.group(1)), x, flags=re.S)
            data = x.encode("utf-8")
        zout.writestr(item, data)
shutil.move(tmp, ruta)
print("parche de notas aplicado")
