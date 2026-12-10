"""Regenerate committed sample PDFs from the same content as the web previews.
Requires Python reportlab; this is authoring tooling, not a production dependency.
"""
import json
from pathlib import Path
from xml.sax.saxutils import escape
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
root=Path(__file__).resolve().parents[1]
styles=getSampleStyleSheet()
styles['Title'].textColor=HexColor('#0f5a8f')
styles['BodyText'].leading=15
for doc in json.loads((root/'shared/pilot-documents.json').read_text()):
 output=root/'client/public/samples'/f"{doc['id']}.pdf"
 flow=[Paragraph(escape('ChainSync | '+doc['title']),styles['Title']),Paragraph('ILLUSTRATIVE SAMPLE. Synthetic scenario. No validated customer results. Human review required.',styles['BodyText']),Spacer(1,20)]
 for title,body in doc['sections']:
  flow.extend([Paragraph(escape(title),styles['Heading2']),Paragraph(escape(body),styles['BodyText']),Spacer(1,10)])
 def footer(canvas,document):
  canvas.setFont('Helvetica',8);canvas.drawString(40,25,'ChainSync | Illustrative sample | Not an approved incident record');canvas.drawRightString(555,25,str(document.page))
 SimpleDocTemplate(str(output),pagesize=A4,rightMargin=42,leftMargin=42,topMargin=42,bottomMargin=45).build(flow,onFirstPage=footer,onLaterPages=footer)
 print(output.name)
