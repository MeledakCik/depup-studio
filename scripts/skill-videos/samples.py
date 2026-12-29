"""Generate the local AI Skills PDF reports and XLSX examples with PyMuPDF and openpyxl."""
import json
import re
from pathlib import Path

import pymupdf as pdf
from openpyxl import Workbook, load_workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.worksheet.datavalidation import DataValidation

ROOT = Path(__file__).resolve().parents[2]
DATA = ROOT / "components/skills"
SOURCE = "https://github.com/MeledakCik/skill-ai-deepresearch/blob/47aacee661914cdaf3c27e5255e862a7db9d1099/evals/"
RESPONSES = SOURCE + "catalog-audit/runs/artifacts-v18.3.0-02/results.jsonl#L"
REPORT = SOURCE + "semantic-grading/runs/v18.4.0-merged/report.json"
names = dict(re.findall(r'\{ id: "([\w-]+)", name: "([^"]+)"', (DATA / "catalog.ts").read_text("utf8")))
read = lambda p: json.loads(p.read_text(encoding="utf-8"))
base = read(DATA / "baseline-examples.json")
skill = read(DATA / "recorded-examples.json")
scores = read(ROOT / "lib/skill-evidence.json")
assert names.keys() == base.keys() == skill.keys() == scores.keys()


def rgb(s):
    return tuple(v/255 for v in bytes.fromhex(s))


blue, navy, gray = "0057C3", "0A1936", "405271"
grades = {"id": {"pass": "Lulus penuh", "partial": "Sebagian", "fail": "Tidak lulus"},
          "en": {"pass": "Pass", "partial": "Partial", "fail": "Fail"}}


def report(path, key, lang):
    doc = pdf.open()
    page = doc.new_page(width=595, height=842)
    indo = lang == "id"

    def box(x, y, w, h, color):
        page.draw_rect(pdf.Rect(x, y, x+w, y+h), fill=rgb(color), color=None)

    def write(x, y, w, h, text, size=11, color=navy, bold=False):
        text = text.replace("’", "'")
        font = "hebo" if bold else "helv"
        while size >= 8:
            used = page.insert_textbox(pdf.Rect(x, y, x+w, y+h), text, fontsize=size, lineheight=1.35,
                                       fontname=font, color=rgb(color))
            if used >= 0:
                return
            size -= .25
        raise ValueError("Text overflow: " + text)

    def link(x, y, text, url):
        write(x, y, 240, 21, text, 10, blue, True)
        page.insert_link({"kind": pdf.LINK_URI, "uri": url, "from": pdf.Rect(x, y-2, x+194, y+18)})

    box(0, 0, 595, 110, navy)
    box(0, 109, 595, 4, blue)
    write(36, 24, 500, 25, "Depup Studio     /     AI Skills     /     " + scores[key]["case"], 12, "BDD9FF", True)
    write(36, 52, 528, 48, names[key], 25, "FFFFFF", True)
    write(36, 143, 522, 23, "KASUS SIMULASI" if indo else "SIMULATED CASE", 10, blue, True)
    write(36, 166, 522, 67, skill[key][lang][0], 15, navy, True)
    for j, item in enumerate([base[key], skill[key]]):
        x = 36 + 267*j
        answer, check = item[lang][-2:]
        result = scores[key]["outcome"] if j else item["outcome"]
        box(x, 239, 255, 321, "EBF4FF" if j else "F3F6FA")
        write(x+16, 256, 225, 25, (["Tanpa skill", "Dengan skill"] if indo else ["Without skill", "With skill"])[j], 15, navy, True)
        write(x+16, 285, 225, 22, grades[lang][result], 11, blue, True)
        write(x+16, 322, 225, 18, "TINDAKAN" if indo else "ACTION", 9, gray, True)
        write(x+16, 341, 225, 73, answer)
        write(x+16, 422, 225, 18, "CARA MEMERIKSA" if indo else "VERIFICATION", 9, gray, True)
        write(x+16, 441, 225, 74, check)
        link(x+16, 526, "Buka jawaban asli" if indo else "Open original answer", RESPONSES + str(item["line"]))
    write(36, 595, 518, 26, "Cara membaca hasil" if indo else "Reading the results", 16, navy, True)
    note = ("Dua jawaban untuk satu skenario buatan. Model yang menulis jawaban pada v18.3 juga menilainya dengan kriteria v18.4. Terjemahan Indonesia disediakan untuk memudahkan pembacaan. Belum ada penilaian manusia independen. Hasil ini tidak memprediksi kinerja di semua tugas."
            if indo else "Two responses to one synthetic scenario. The model that wrote the v18.3 responses also scored them with the v18.4 rubric. Independent human review is pending. These results do not predict performance on other tasks.")
    write(36, 634, 515, 86, note, 11, gray)
    link(36, 724, "Lihat laporan penilaian" if indo else "See grading report", REPORT)
    link(304, 724, "Buka panduan skill" if indo else "Open skill guide", "https://www.depupstudio.com/" + ("" if indo else "en/") + "skills/" + key)
    box(36, 770, 522, 1, "D9E5F2")
    write(36, 786, 516, 24, "Depup Studio   /   Deep Research Council   /   Cikawan (Kasyaf) & Ival Ramzi", 9, gray)
    doc.set_metadata({"title": names[key] + " | AI Skills", "author": "Depup Studio"})
    doc.save(str(path), deflate=True, garbage=4)
    doc.close()


def workbook(path, lang):
    indo = lang == "id"
    book = Workbook()
    book.properties.creator = "Depup Studio"
    tab = book.active
    tab.title = "Konversi" if indo else "Conversion"
    sheet = book.create_sheet("Hasil uji" if indo else "Test results")

    def heading(ws, row, cols, color=navy):
        for n, title in enumerate(cols, 1):
            cell = ws.cell(row, n, title)
            cell.font = Font(bold=True, color="FFFFFF", size=12)
            cell.fill = PatternFill("solid", fgColor=color)
            cell.alignment = Alignment(vertical="center", indent=1)
        ws.row_dimensions[row].height = 32

    for ws, widths in [(tab, [28, 22, 22, 24]), (sheet, [18, 42, 21, 21, 50, 60, 60])]:
        ws.sheet_view.showGridLines = False
        ws.freeze_panes = "B5"
        for col, width in enumerate(widths):
            ws.column_dimensions[chr(65+col)].width = width
        heading(ws, 1, ["Depup Studio     /     AI Skills     /     " + ws.title])
        ws.merge_cells(start_row=1, start_column=1, end_row=1, end_column=len(widths))
    tab.merge_cells("A2:D2")
    tab["A2"] = ("Ubah angka di sel biru muda untuk menghitung ulang." if indo else "Edit the light blue input cells to recalculate.")
    tab.row_dimensions[2].height = 27
    heading(tab, 4, ["Kelompok", "Konversi", "Peserta", "Tingkat"] if indo else ["Group", "Conversions", "Participants", "Rate"], blue)
    for row, values in enumerate([["A", 1, 2], ["B", 9, 98], ["Total", "=SUM(B5:B6)", "=SUM(C5:C6)"]], 5):
        valid = f"AND(COUNT(B{row}:C{row})=2,C{row}>0,B{row}>=0,B{row}<=C{row},MOD(B{row},1)=0,MOD(C{row},1)=0)"
        if row == 7:
            valid = "COUNT(D5:D6)=2"
        rate = f'=IFERROR(IF({valid},B{row}/C{row},"?"),"?")'
        for col, val in enumerate(values + [rate], 1):
            cell = tab.cell(row, col, val)
            cell.fill = PatternFill("solid", fgColor="D7EBFF" if col in (2,3) and row<7 else "F1F5FB")
            cell.font = Font(bold=row==7, color=navy, size=13)
            cell.alignment = Alignment(horizontal="center", vertical="center")
        tab.cell(row, 4).number_format = "0.00%"
        tab.row_dimensions[row].height = 30
    rule = DataValidation(type="custom", formula1="AND(ISNUMBER(B5),INT(B5)=B5,B5>=0,$C5>0,$B5<=$C5)", showErrorMessage=True)
    rule.error = "0 <= B <= C, C > 0"
    tab.add_data_validation(rule)
    rule.add("B5:C6")
    for i, line in enumerate([
        "10 / 100 = 10%   " + ("(contoh awal)" if indo else "(initial example)"),
        "Bagi total konversi dengan total peserta. Jangan merata-ratakan persentase grup." if indo else "Divide total conversions by total participants. Do not average group percentages.",
        "Lembar kedua berisi dua jawaban untuk setiap kasus simulasi." if indo else "The second worksheet has two answers for each simulated case.",
    ], 9):
        tab.merge_cells(f"A{i}:D{i}")
        tab[f"A{i}"] = line
        tab[f"A{i}"].font = Font(size=11, bold=i==9, color=blue if i==9 else navy)
        tab.row_dimensions[i].height = 24
    sheet.merge_cells("A2:G2")
    sheet["A2"] = "Satu kasus buatan per skill. Penulis dan penilai memakai model yang sama." if indo else "One synthetic case per skill. The same model wrote and rated the answers."
    sheet["A2"].hyperlink = REPORT
    sheet["A2"].style = "Hyperlink"
    heading(sheet, 4, ["ID", "Skill", "Tanpa skill", "Dengan skill", "Kasus", "Tindakan awal", "Tindakan dengan skill"] if indo else ["ID", "Skill", "Without skill", "With skill", "Case", "Baseline action", "Skill action"], blue)
    for r,key in enumerate(names, 5):
        row = [scores[key]["case"], names[key], grades[lang][base[key]["outcome"]], grades[lang][scores[key]["outcome"]], skill[key][lang][0], base[key][lang][0], skill[key][lang][1]]
        for c, value in enumerate(row, 1):
            cell = sheet.cell(r,c,value)
            cell.fill = PatternFill("solid", fgColor="F1F5FB" if r%2 else "FFFFFF")
            cell.alignment = Alignment(vertical="center",wrap_text=True)
        sheet.row_dimensions[r].height = 78
    sheet.auto_filter.ref = f"A4:G{4+len(names)}"
    book.save(path)
    check = load_workbook(path)
    assert check.worksheets[1].max_row == 4 + len(names)
    check.close()


for language in ("id", "en"):
    out = ROOT / "public/skill-examples" / language
    out.mkdir(exist_ok=True, parents=True)
    for skill_id in names:
        report(out / (skill_id + ".pdf"), skill_id, language)
    workbook(out / "depup-skills.xlsx", language)
    print(language, len(names), "PDFs and workbook")
