"""Validate the static site without contacting external services."""

import re
import subprocess
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
from xml.etree import ElementTree

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / "atom" / "dist"


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids = set()
        self.references = set()
        self.headings = 0
        self.titles = 0
        self.description = ""
        self.errors = []
        self.feed(path.read_text(encoding="utf-8"))
        self.close()
        if self.headings != 1 or self.titles != 1 or not self.description.strip():
            self.errors.append("expected one h1, one title and a meta description")

    def handle_starttag(self, tag, attributes):
        attrs = dict(attributes)
        if tag == "h1":
            self.headings += 1
        elif tag == "title":
            self.titles += 1
        elif tag == "meta" and attrs.get("name") == "description":
            self.description = attrs.get("content", "")
        elif tag == "img" and "alt" not in attrs:
            self.errors.append(f"missing alt text on {attrs.get('src')}")
        if "id" in attrs:
            if attrs["id"] in self.ids:
                self.errors.append(f"duplicate id {attrs['id']}")
            self.ids.add(attrs["id"])
        for attr in ("href", "src"):
            if attr in attrs:
                self.references.add(attrs[attr])
        for target in attrs.get("aria-controls", "").split():
            self.references.add("#" + target)


def main():
    pages = {path: Page(path) for path in DIST.glob("*.html")}
    if DIST / "index.html" not in pages:
        raise SystemExit("Missing homepage. Run npm run build first.")

    errors = []
    references = {}
    for path, page in pages.items():
        errors.extend(f"{path.name}: {error}" for error in page.errors)
        references[path] = page.references
    for path in DIST.glob("*.css"):
        css = path.read_text(encoding="utf-8")
        references[path] = re.findall(r"""url\(['"]?([^'")]+)""", css)

    for path, links in references.items():
        for link in sorted(links):
            url = urlsplit(link)
            if url.scheme or url.netloc:
                continue
            target = (path.parent / unquote(url.path)).resolve() if url.path else path
            if DIST not in target.parents or not target.is_file():
                errors.append(f"{path.name}: missing local file {link}")
            elif url.fragment and target in pages and unquote(url.fragment) not in pages[target].ids:
                errors.append(f"{path.name}: missing fragment {link}")

    for path in [*DIST.rglob("*.svg"), ROOT / "docs" / "atom-banner.svg"]:
        try:
            ElementTree.parse(path)
        except ElementTree.ParseError as error:
            errors.append(f"{path.name}: {error}")
    for path in DIST.glob("*.js"):
        subprocess.run(["node", "--check", path], check=True)

    if errors:
        raise SystemExit("\n".join(sorted(errors)))
    print(f"Checked {len(pages)} pages, local links, assets and browser scripts.")


if __name__ == "__main__":
    main()
