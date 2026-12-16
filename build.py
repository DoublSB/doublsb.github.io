"""Generate standalone portfolio pages from content/**/*.md."""
from calendar import monthrange
import filecmp
import hashlib
import json
import re
from datetime import datetime
from html import escape, unescape
from pathlib import Path
from string import Template
from urllib.parse import parse_qs, quote, urlsplit

import markdown
from markdown.extensions.toc import TocExtension, slugify_unicode
from markdown.treeprocessors import Treeprocessor
import yaml

ROOT = Path(__file__).resolve().parent
LAYOUT = Template((ROOT / "templates/page.html").read_text())
GROUPS = {
    "projects": ("Project", "프로젝트"),
    "articles": ("Article", "아티클"),
    "personal": ("Personal", "개인 작업"),
}


class ArticleHeadings(Treeprocessor):
    def run(self, root):
        # Imported posts use empty headings for spacing and headings for commit links.
        for heading in root.iter():
            if not re.fullmatch(r"h[1-6]", heading.tag):
                continue
            text = "".join(heading.itertext()).strip()
            if not text or (len(heading) == 1 and heading[0].tag == "a"
                            and text == "".join(heading[0].itertext()).strip()):
                heading.tag = "p"


def read_post(path):
    _, header, body = path.read_text().split("---\n", 2)
    extensions = ["extra", "sane_lists"]
    article = path.parent.name == "articles"
    marker = "[TOC]" in body.splitlines()
    if article or marker:
        extensions.append(TocExtension(title="목차", slugify=slugify_unicode))
    md = markdown.Markdown(extensions=extensions)
    if article:
        md.treeprocessors.register(ArticleHeadings(md), "article_headings", 6)
    rendered = md.convert(body)
    if article and not marker and md.toc_tokens:
        rendered = md.toc + rendered
    return yaml.safe_load(header), rendered


def write_page(path, title, main, root="", extras=""):
    path.parent.mkdir(exist_ok=True)
    home = "" if path == ROOT / "index.html" else root + "index.html"
    links = "".join(f'<a href="{home}#{group}">{heading}</a>' for group, (heading, _) in GROUPS.items())
    links += f'<a href="{home}#about">Me</a>'
    css_version = hashlib.sha256((ROOT / "portfolio.css").read_bytes()).hexdigest()[:10]
    path.write_text(LAYOUT.substitute(css_version=css_version, title=escape(title), main=main, root=root, extras=extras, section_links=links))


def asset(url, root):
    return escape(root + url if url.startswith("media/") else url)


def youtube_video(body):
    for href in re.findall(r'<a href="([^"]+)">영상 보기</a>', body):
        url = urlsplit(unescape(href))
        parts = url.path.strip("/").split("/")
        if url.hostname == "youtu.be":
            video_id = parts[0]
        elif url.hostname in {"youtube.com", "www.youtube.com", "m.youtube.com"}:
            if parts[0] in {"embed", "shorts", "live"} and len(parts) == 2:
                video_id = parts[1]
            else:
                video_id = parse_qs(url.query).get("v", [""])[0]
        else:
            continue
        if re.fullmatch(r"[A-Za-z0-9_-]{11}", video_id):
            start = parse_qs(url.query).get("start", [""])[0]
            offset = f"?start={start}" if start.isdecimal() else ""
            return f"https://www.youtube.com/embed/{video_id}{offset}"
    return ""


def project_preview(post, body):
    if post.get("card_gif"):
        return f' data-gif="{asset(post["card_gif"], "")}"'
    video = post.get("steam_preview") or youtube_video(body)
    if video:
        preview = post.get("preview_gif")
        if not preview:
            match = re.search(r'<img\b[^>]* src="\.\./(media/[^"]+\.gif)"', body)
            preview = match.group(1) if match else ""
        poster = f' data-loading-gif="{escape(preview)}"' if preview and not post.get("steam_preview") else ""
        return f' data-video="{escape(video)}"{poster}'
    return "".join(f' data-{key}="{escape(post[field])}"' for key, field in
                   [("gif", "preview_gif"), ("video", "preview_video")] if post.get(field))


def detail_media(post, body):
    title = escape(post["title"])
    movie = post.get("steam_preview") or post.get("preview_video")
    if movie:
        poster = asset(post["cover"], "../") if post.get("cover") else ""
        return f'<video class="entry-media" controls autoplay muted playsinline preload="auto" poster="{poster}" src="{asset(movie, "../")}" aria-label="{title} 트레일러"></video>'
    youtube = youtube_video(body)
    if youtube:
        poster = (f'<img class="entry-poster" src="{asset(post["cover"], "../")}" alt="" fetchpriority="high">'
                  if post.get("cover") and not post["cover"].lower().endswith(".gif") else "")
        return f'<div class="entry-video">{poster}<iframe class="entry-media" data-youtube="{escape(youtube)}" title="{title} 영상" allow="autoplay; encrypted-media; fullscreen" allowfullscreen></iframe></div>'
    gif = post.get("preview_gif") or post.get("cover", "")
    if gif.lower().endswith(".gif"):
        return f'<img class="entry-media" src="{asset(gif, "../")}" alt="{title} 미리보기">'
    return ""


def project_period_html(post):
    period = post["properties"]["프로젝트 기간"]
    start, end = project_dates(post)
    if start == datetime.min:
        return escape(period)
    date_format = "%Y.%m" if " – " in period else "%Y.%m.%d"
    last = "진행 중" if period.endswith("진행 중") else end.strftime(date_format)
    return f'<span class="period-date">{start.strftime(date_format)} ~ {last}</span>'


def same_image(left, right):
    if left == right:
        return True
    # Imported GIFs can have different filenames for identical bytes.
    if not all(re.fullmatch(r"\.\./media/[^/\\]+\.gif", src, re.I) for src in (left, right)):
        return False
    paths = [ROOT / "item" / unescape(src) for src in (left, right)]
    return all(path.is_file() for path in paths) and filecmp.cmp(*paths, shallow=False)


def detail_content(post, body, back, root, media=""):
    title = escape(post["title"])
    summary = escape(post.get("summary", ""))
    rows = []
    properties = post.get("properties", {})
    for key, value in properties.items():
        if key in {"생성일", "상태"}:
            continue
        text = project_period_html(post) if key == "프로젝트 기간" else escape(str(value))
        if text.startswith(("https://", "http://")):
            text = f'<a href="{text}">{text}</a>'
        label = escape(key)
        if key == "프로젝트 기간":
            status = escape(str(properties.get("상태", "")))
            chip = f'<span class="status-chip" data-status="{status}">{status}</span>' if status else ""
            start, end = project_dates(post)
            duration = ""
            if start != datetime.min:
                elapsed = format_months(rounded_months((end - start).days + 1))
                duration = f'<strong class="period-duration">{elapsed}</strong>'
            label = f'<span class="period-label">{label}{chip}{duration}</span>'
        rows.append(f"<dt>{label}</dt><dd>{text}</dd>")
    metadata = "<dl>" + "".join(rows) + "</dl>" if rows else ""
    heading = f'<h1>{title}</h1>'
    if summary:
        heading += f'<p>{summary}</p>'
    cover = asset(post["cover"], root) if post.get("cover") else ""
    image = ""
    if root == "../":
        if metadata:
            metadata = f'<details open><summary>상세 정보</summary>{metadata}</details>'
        preview = re.match(r'<img class="entry-media" src="([^"]+)"', media)
        shown = [preview.group(1)] if preview else []
        if cover and not any(same_image(cover, src) for src in shown):
            heading = f'<img class="entry-header-image" src="{cover}" alt="">' + heading
            shown.append(cover)
        if shown:
            body = re.sub(
                r'<p>\s*<img\b[^>]* src="([^"]+)"[^>]*>\s*</p>',
                lambda m: "" if any(same_image(m[1], src) for src in shown) else m[0],
                body,
            )
        heading = f'<div class="entry-properties">{heading}{metadata}</div>'
    else:
        heading += metadata
        if cover and cover not in body:
            image = f'<img class="cover" src="{cover}" alt="">'
    return f'{back}{media}{heading}{image}<div class="body">{body}</div>'



def article_date(post):
    properties = post.get("properties", {})
    if properties.get("발행일"):
        return datetime.fromisoformat(str(properties["발행일"]))
    if properties.get("생성일"):
        return datetime.strptime(properties["생성일"], "%b %d, %Y %I:%M %p")
    return datetime.min


def grid(items, style):
    if not items:
        return ""
    return f'<div class="work-grid {style}">{"".join(items)}</div>'


def project_dates(post):
    text = post.get("properties", {}).get("프로젝트 기간", "")
    try:
        if " – " in text:
            first, last = text.split(" – ")
            start = datetime.strptime(first, "%Y.%m")
            end = datetime.today() if last == "진행 중" else datetime.strptime(last, "%Y.%m")
            if last != "진행 중":
                end = end.replace(day=monthrange(end.year, end.month)[1])
            return start, end
        start, end = (datetime.strptime(part, "%B %d, %Y") for part in text.split(" → "))
        if start <= end:
            return start, end
    except ValueError:
        pass
    return datetime.min, datetime.min


def personal_date(post):
    _, end = project_dates(post)
    if end != datetime.min:
        return end
    props = post.get("properties", {})
    # Some short projects only specify a month or an approximate range.
    period = props.get("프로젝트 기간") or props.get("제작 시기", "")
    months = re.findall(r"\b\d{4}\.(?:0[1-9]|1[0-2])\b", str(period))
    return datetime.strptime(months[-1], "%Y.%m") if months else datetime.min


def rounded_months(days):
    return max(1, int(days / 30.44 + 0.5))


def format_months(total):
    years, months = divmod(total, 12)
    return " ".join(part for part in (f"{years}년" if years else "", f"{months}개월" if months else "") if part)


def project_timeline(companies):
    groups = []
    for company, records in sorted(companies.items(), key=lambda item: max(r[1] for r in item[1]), reverse=True):
        records.sort(key=lambda r: (not r[2], -r[1].toordinal(), r[3]))
        dates = [(r[0], r[1]) for r in records if r[0] != datetime.min]
        plot = duration = year = ""
        if dates:
            first = min(start for start, end in dates)
            last = max(end for start, end in dates)
            days = (last - first).days + 1
            year = str(last.year)
            elapsed = format_months(rounded_months(days))
            duration = (f'<span>{first:%Y.%m} – {last:%Y.%m}</span> '
                        f'<strong title="등록된 프로젝트의 첫 시작일부터 마지막 종료일까지">{elapsed}</strong>')
            plot = ('<div class="plot" aria-hidden="true"><div class="readout"><span></span><span></span></div>'
                    '<div class="rail"><i></i><span class="duration-badge"></span></div></div>')
        cards = []
        for start, end, featured, _, url, contents, preview, period in records:
            timing = ""
            if start != datetime.min:
                length = (end - start).days + 1
                elapsed = format_months(rounded_months(length))
                end_format = "%m" if start.year == end.year else "%Y.%m"
                first_label = start.strftime("%Y.%m.%d")
                last_label = end.strftime("%Y.%m.%d")
                short_end = end.strftime(end_format)
                if " – " in period:
                    first_label, last_label = period.split(" – ")
                    if last_label == "진행 중":
                        short_end = last_label
                contents += f'<small class="project-period">{start:%Y.%m}–{short_end} · {elapsed}</small>'
                timing = (f' data-start="{first_label}" data-end="{last_label}"'
                          f' data-offset="{(start - first).days / days:.6%}" data-length="{length / days:.6%}"'
                          f' data-duration="{elapsed}"')
            style = "project-work featured-work" if featured else "project-work"
            cards.append(f'<a class="{style}" href="{url}"{preview}{timing}>{contents}</a>')
        groups.append(f'<div class="company-row"><div class="timeline-panel"><div class="dates"><b>{year}</b><h2>{escape(company)}</h2><small>{duration}</small></div>{plot}</div><div class="works">{"".join(cards)}</div></div>')
    return '<div class="company-timeline">' + "".join(groups) + '</div>'


def article_years(by_year):
    groups = (
        f'<div class="article-year"><h3>{year}</h3><ul class="article-list">{"".join(rows)}</ul></div>'
        for year, rows in by_year.items()
    )
    return '<div class="article-years">' + "".join(groups) + '</div>'


def build():
    preview_version = hashlib.sha256((ROOT / "project-preview.js").read_bytes()).hexdigest()[:10]
    preview_script = f'<script src="project-preview.js?v={preview_version}"></script>'
    sections = []
    entries = {}
    posts_by_group = {
        group: [(path, *read_post(path)) for path in (ROOT / "content" / group).glob("*.md")]
        for group in GROUPS
    }
    linked_articles = {
        slug
        for group in ("projects", "personal")
        for _, post, _ in posts_by_group[group]
        for slug in post.get("related_articles", {})
    }
    for group, (heading, label) in GROUPS.items():
        items = []
        companies = {}
        by_year = {}
        posts = posts_by_group[group]
        posts.sort(key=lambda item: (item[1].get("order", 0), item[0].stem))
        if group == "articles":
            posts.sort(key=lambda item: article_date(item[1]), reverse=True)
        elif group == "personal":
            posts.sort(key=lambda item: personal_date(item[1]), reverse=True)
        for path, post, body in posts:
            key = f"{group}/{path.stem}"
            entries[key] = {"title": post["title"], "html": detail_content(post, body, "", "../", detail_media(post, body))}
            if post.get("related_articles"):
                entries[key]["related"] = post["related_articles"]
            if post.get("unlisted"):
                continue
            title = escape(post["title"])
            summary = escape(post.get("summary", ""))
            url = "item/index.html?id=" + quote(key)
            if group == "articles":
                if path.stem in linked_articles:
                    continue
                row = f'<li><a href="{url}"><span>{title}</span><small>{summary}</small></a></li>'
                year = article_date(post).year
                by_year.setdefault(year if year > 1 else "날짜 미상", []).append(row)
                continue
            cover = post.get("cover")
            cover_html = f'<img src="{asset(cover, "")}" alt="" loading="lazy">' if cover else ""
            preview = project_preview(post, body)
            contents = f'<div class="project-cover">{cover_html}<h3>{title}</h3><span class="preview-description">{summary}</span></div>'
            if count := len(post.get("related_articles", {})):
                contents += (
                    '<span class="article-count"><svg width="15" height="15" viewBox="0 0 20 20" '
                    'fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">'
                    '<rect x="4" y="2" width="12" height="16" rx="2"/>'
                    f'<path d="M7 6h6M7 10h6M7 14h4"/></svg>아티클 {count}편</span>'
                )
            if group == "projects":
                props = post.get("properties", {})
                start, end = project_dates(post)
                company = props.get("회사명") or "소속 미기재"
                companies.setdefault(company, []).append((start, end, post.get("featured", False), post.get("order", 0), url, contents, preview, props.get("프로젝트 기간", "")))
            else:
                items.append(f'<a class="project-work" href="{url}"{preview}>{contents}</a>')
        if group == "articles":
            listing = archive = article_years(by_year)
        elif group == "projects":
            listing = project_timeline(companies)
            archive = listing
        else:
            listing = f'<div class="personal-grid">{"".join(items)}</div>'
            archive = grid(items, "regular")
        subtitle = label
        sections.append(f'<section id="{group}"><aside><div class="section-heading"><h2>{heading}</h2><small>{subtitle}</small></div></aside>{listing}</section>')
        main = f'<main class="archive"><a href="index.html#{group}">← 홈</a><h1>{label} 전체</h1>{archive}</main>'
        if group != "projects":
            write_page(ROOT / f"{group}.html", label + " — Doublsb", main, extras=preview_script if group == "personal" else "")
    post, body = read_post(ROOT / "content/about.md")
    about_view = f'<main id="about" class="profile" hidden>{body}</main>'
    home = '<main id="portfolio">' + "\n".join(sections) + '</main>' + about_view
    write_page(ROOT / "index.html", "Doublsb — Portfolio", home, extras=preview_script + (ROOT / "templates/gallery.html").read_text())
    write_page(ROOT / "about.html", post["title"] + " — Doublsb", f'<main class="profile">{body}</main>')
    for key, entry in entries.items():
        for slug in entry.get("related", {}):
            if f"articles/{slug}" not in entries:
                raise ValueError(f"{key}: missing article {slug}")
    payload = "const entries = " + json.dumps(entries, ensure_ascii=False, indent=2) + ";\n"
    (ROOT / "item/entries.js").write_text(payload)
    entries_version = hashlib.sha256(payload.encode()).hexdigest()[:10]
    write_page(ROOT / "item/index.html", "Doublsb", '<main class="entry item-detail"><noscript>글을 보려면 JavaScript를 켜 주세요.</noscript></main>',
               "../", f'<script src="entries.js?v={entries_version}"></script><script src="item.js"></script><script src="../article-en.js"></script>')


if __name__ == "__main__":
    build()
