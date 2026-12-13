"""Generate standalone portfolio pages from content/**/*.md."""
from calendar import monthrange
import json
import re
from datetime import datetime
from html import escape, unescape
from pathlib import Path
from string import Template
from urllib.parse import parse_qs, quote, urlsplit

import markdown
import yaml

ROOT = Path(__file__).resolve().parent
LAYOUT = Template((ROOT / "templates/page.html").read_text())
GROUPS = {
    "projects": ("Project", "프로젝트"),
    "articles": ("Article", "아티클"),
    "personal": ("Personal", "개인 작업"),
}


def read_post(path):
    _, header, body = path.read_text().split("---\n", 2)
    return yaml.safe_load(header), markdown.markdown(body, extensions=["extra", "sane_lists"])


def write_page(path, title, main, root="", extras=""):
    path.parent.mkdir(exist_ok=True)
    home = "" if path == ROOT / "index.html" else root + "index.html"
    links = "".join(f'<a href="{home}#{group}">{heading}</a>' for group, (heading, _) in GROUPS.items())
    links += f'<a href="{home}#about">Me</a>'
    path.write_text(LAYOUT.substitute(title=escape(title), main=main, root=root, extras=extras, section_links=links))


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
                  if post.get("cover") else "")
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
    month_only = " – " in period

    def label(date):
        month = f"{date.year}년 {date.month}월"
        return month if month_only else f"{month} {date.day}일"

    last = "진행 중" if period.endswith("진행 중") else label(end)
    return (f'<span class="period-date"><small>시작</small><span>{label(start)}</span></span>'
            f'<span class="period-date"><small>종료</small><span>{last}</span></span>'
            f'<span class="period-date period-total"><small>총 기간</small><span>{format_months(rounded_months((end - start).days + 1))}</span></span>')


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
        if key == "프로젝트 기간" and properties.get("상태"):
            status = escape(str(properties["상태"]))
            label = (f'<span class="period-label">{label}<span class="status-chip" '
                     f'data-status="{status}">{status}</span></span>')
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
        if cover:
            heading = f'<img class="entry-header-image" src="{cover}" alt="">' + heading
            # Older imports also put the cover in a standalone body paragraph.
            body = re.sub(r'<p>\s*<img\b[^>]* src="' + re.escape(cover) + r'"[^>]*>\s*</p>', '', body, count=1)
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


def article_tabs(by_year):
    tabs, panels = [], []
    for index, (year, rows) in enumerate(by_year.items()):
        selected = index == 0
        tab = f"year-tab-{index}"
        panel = f"year-panel-{index}"
        tabs.append(f'<button role="tab" id="{tab}" aria-controls="{panel}" '
                    f'aria-selected="{str(selected).lower()}" tabindex="{0 if selected else -1}">{year}</button>')
        hidden = "" if selected else " hidden"
        panels.append(f'<div role="tabpanel" id="{panel}" aria-labelledby="{tab}"{hidden}>'
                      f'<ul class="article-list">{"".join(rows)}</ul></div>')
    return ('<div class="article-browser"><div role="tablist" aria-label="작성 연도">'
            + "".join(tabs) + "</div>" + "".join(panels) + "</div>")


def build():
    preview_script = '<script src="project-preview.js"></script>'
    sections = []
    entries = {}
    for group, (heading, label) in GROUPS.items():
        items = []
        companies = {}
        by_year = {}
        posts = [(path, *read_post(path)) for path in (ROOT / "content" / group).glob("*.md")]
        posts.sort(key=lambda item: (item[1].get("order", 0), item[0].stem))
        if group == "articles":
            posts.sort(key=lambda item: article_date(item[1]), reverse=True)
        for path, post, body in posts:
            key = f"{group}/{path.stem}"
            entries[key] = {"title": post["title"], "html": detail_content(post, body, "", "../", detail_media(post, body))}
            title = escape(post["title"])
            summary = escape(post.get("summary", ""))
            url = "item/index.html?id=" + quote(key)
            if group == "articles":
                row = f'<li><a href="{url}"><span>{title}</span><small>{summary}</small></a></li>'
                year = article_date(post).year
                by_year.setdefault(year if year > 1 else "날짜 미상", []).append(row)
                continue
            cover = post.get("cover")
            cover_html = f'<img src="{asset(cover, "")}" alt="" loading="lazy">' if cover else ""
            preview = project_preview(post, body)
            contents = f'<div class="project-cover">{cover_html}<h3>{title}</h3><span class="preview-description">{summary}</span></div>'
            if group == "projects":
                props = post.get("properties", {})
                start, end = project_dates(post)
                company = props.get("회사명") or "소속 미기재"
                companies.setdefault(company, []).append((start, end, post.get("featured", False), post.get("order", 0), url, contents, preview, props.get("프로젝트 기간", "")))
            else:
                items.append(f'<a class="project-work" href="{url}"{preview}>{contents}</a>')
        if group == "articles":
            listing = article_tabs(by_year)
            archive = "".join(f'<h2>{year}</h2><ul class="article-list">{"".join(rows)}</ul>' for year, rows in by_year.items())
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
    write_page(ROOT / "item/index.html", "Doublsb", '<main class="entry item-detail"><noscript>글을 보려면 JavaScript를 켜 주세요.</noscript></main>',
               "../", '<script src="entries.js"></script><script src="item.js"></script>')
    (ROOT / "item/entries.js").write_text("const entries = " + json.dumps(entries, ensure_ascii=False, indent=2) + ";\n")


if __name__ == "__main__":
    build()
