# Praneeth Manisurya Polanki, portfolio

Live site: https://praneethsurya.github.io/portfolio_personal/

One page in plain HTML, CSS and JavaScript. No framework, no build step, no trackers.

## Files

| File | What it holds |
|---|---|
| `index.html` | All the text on the page, and the shapes of the pictures and charts |
| `css/site.css` | Colors, type and layout. The colors are at the top. |
| `js/site.js` | Menu, tabs, dashboard viewer and the small arrival animations |
| `assets/img/` | The portrait, the hills and mist, and the dashboard pictures |
| `assets/fonts/` | The typeface |

## Common changes

- **Resume:** save it as `assets/resume.pdf`. The Resume links appear by themselves once the file is there.
- **Target tools:** in the `work` section, each tool is an `<article>` with a title, a picture and a list: the problem, what I built, business impact, built with.
- **Skills:** the `skills` section is a plain list. Copy one `<li>` to add a tool.
- **Jobs and education:** each tab is a `<section>` near the end of `index.html`: `experience`, `education`. Copy one `<li>` to add an entry.
- **Certificates:** in the `certificates` section, copy one `<li>` into the right list. Use `<a href="...">` around the name if there is a public link, or `<b>` if there isn't.
- **New dashboard:** add `name.webp` (up to 1800 px wide) and `name-small.webp` (860 px wide) to `assets/img`, then copy one `<section>` inside `theatre`. The list on the left builds itself.
- **Photo:** `assets/img/portrait.webp` is a square picture with a see-through background. The sun behind it is drawn in `css/site.css`, under `.sun`.
- **Preview on your computer:** run `python -m http.server` in this folder and open http://localhost:8000.

## Where the figures come from

| On the page | Data | Working |
|---|---|---|
| 8 of the 15 people the model picked had left, against about 2 at random | [HR Employee Attrition.csv](https://github.com/PraneethSurya/hr_analytics) | The logistic regression in `Analysis.py`, trained on 1,176 rows. The 294 test rows are sorted by predicted risk, highest first: 8 of the top 15 have `Attrition = Yes`. In the whole test set it is 39 of 294, so 15 people picked at random would give about 2. |
| 58% of the lowest-paid quarter left with overtime, 17% without | [HR Employee Attrition.csv](https://github.com/PraneethSurya/hr_analytics) | Monthly income up to $2,911: 62 of 106 with overtime, 46 of 263 without |
| The customer slope, 47% in year one and 7% in year six | [Customer Churn.csv](https://github.com/PraneethSurya/Customer-Churn-Analysis) | Share with `Churn = Yes` for each month of `tenure`, 1 to 72. First year: 1,037 of 2,186. Sixth year: 93 of 1,407. |
| The November hills | [mysqlsampledatabase.sql](https://github.com/PraneethSurya/classic-models) | Sales per month in 2003 and 2004. November: $988,025 and $979,292. Next best month, October: $514,336 and $500,234. |
| Classic Deluxe outsells the weakest pizza five to one | [pizza_sales.csv](https://github.com/PraneethSurya/Domino_pizza) | 2,453 sold against 490 for the Brie Carre |
| Tier 3 locations bring in 39% of $1.2M | [BlinkIT Grocery Data.xlsx](https://github.com/PraneethSurya/blink-it) | $472,133 of $1,201,681 |
| Casualties fell 11.9%, about three in four on single carriageways | [accident_analysis.pbix](https://github.com/PraneethSurya/road_accident-Analysis) | 195.7K casualties in 2022, 145K of them on single carriageways |
| Four in five titles are movies, more than half from 2016 or later | [amazon_prime_titles.csv](https://github.com/PraneethSurya/Amazon_prime) | 7,814 and 5,039 of 9,668 titles |

These are all public practice datasets. The `work` section describes real tools built at Target, without brand names or real figures. The numbers inside its pictures (day 14, day 23, 33,040 and so on) are examples.

## Credits

Typefaces: [Anek](https://github.com/EkType/Anek) by Ek Type (Latin, Telugu, Devanagari and Kannada), under the SIL Open Font License (`assets/fonts/OFL.txt`).
