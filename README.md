# Ski Resort Study: Epic vs. Ikon

Which ski pass gives you more mountain? This project compares all **114 resorts** on the 2024-25 **Epic** and **Ikon**
passes across 11 countries: snowfall, season length, vertical drop, trails, and three seasons of opening and closing dates.

**Live site:** https://mmatysgleason.github.io/ski-resort-study/

| | Visualization | Technique | What you can do |
|---|---|---|---|
| 1 | [Epic vs. Ikon at a Glance](https://mmatysgleason.github.io/ski-resort-study/viz1-bars/) | Hand-written **SVG** (no library) | Switch between 6 measures; animated bars; hover/keyboard tooltips; table view |
| 2 | [The Ski Season, Day by Day](https://mmatysgleason.github.io/ski-resort-study/viz2-calendar/) | **Canvas API** + `requestAnimationFrame` | Play/pause or scrub a season; dots sized by snowfall; live "resorts open" line chart; hover any dot |
| 3 | [Which Pass Is for Me?](https://mmatysgleason.github.io/ski-resort-study/viz3-pass-picker/) | **D3.js v7** | Sliders for snowfall, season and vertical; location filter; quick picks; live verdict, scatter plot and sortable list |

## Key findings
- Ikon resorts average **223 in** of snow a year vs. **157 in** for Epic, and stay open **146 days** vs. **125**.
- Colorado is an even split: 6 Epic and 6 Ikon resorts. Epic's have more vertical; Ikon's get slightly more snow and longer seasons.
- Southern Hemisphere (Australia, NZ) seasons got shorter every year from 2021-22 to 2023-24.

## Data and cleaning
Source: RummageLabs, [“Epic and Ikon Ski Resorts 2024-2025”](https://huggingface.co/datasets/RummageLabs/2024_epic_ikon_ski_resorts), Hugging Face, **CC-BY-4.0**.

The data was cleaned in Excel ([`excel/Ski_Resort_Study.xlsx`](excel/Ski_Resort_Study.xlsx)). A z-score outlier heat map
flagged five data-entry errors, which were blanked and logged:

| Resort | Problem |
|---|---|
| Brandywine | 7,979 skiable acres (neighbor on the same website lists 79) |
| Mt. Brighton, MI | Snowfall figures copied from Brighton, Utah |
| Aspen Snowmass | 673 acres for 366 trails |
| Liberty Mountain | 100 trails on 100 acres |

The cleaned data used by the site is [`data/resorts.csv`](data/resorts.csv).

## Project structure
```
index.html              landing page
data/resorts.csv        cleaned data (114 resorts)
assets/style.css        shared styles
assets/data.js          tiny CSV loader used by Viz 1 and 2 (no libraries)
assets/vendor/          D3.js v7 (ISC license)
viz1-bars/              SVG metric-switch bar chart
viz2-calendar/          Canvas animated season calendar
viz3-pass-picker/       D3 "Which pass is for me?" tool
excel/                  Excel workbook (Tables, PivotTables, heat maps)
```

## Run locally
The pages load the CSV with `fetch`, so open them through a local server, not by double-clicking:
```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```
(or use the **Live Server** extension in VS Code)

## Tools
HTML, CSS, JavaScript (ES modules), SVG, Canvas API, D3.js v7, Excel (Tables, PivotTables, conditional formatting), GitHub Pages.

---
Max Matys-Gleason · CU Boulder, Information Science
