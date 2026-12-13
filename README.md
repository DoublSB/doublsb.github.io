# Doublsb 포트폴리오

홈과 공용 상세 페이지은 GitHub Pages에서 그대로 열 수 있다.

## 글 추가와 수정

1. `content/projects`, `content/articles`, `content/personal`에서 비슷한 글을 복사하거나 수정한다. 폴더명과 파일 이름이 상세 URL의 id가 된다. 예를 들어 projects/coin-match.md는 item/index.html?id=projects/coin-match로 열린다.
2. 맨 위 YAML에 `title`, `summary`를 적고 아래에 Markdown으로 본문을 쓴다. 선택 값인 `order`는 작은 순서부터 표시한다. `cover`에는 사이트 루트 기준 이미지 경로를 쓰고, `properties`에는 상세에 표시할 속성명을 자유롭게 추가할 수 있다. `content/about.md`는 소개 페이지다.
3. 첫 실행 때 Python 가상환경을 만들고 `python -m pip install -r requirements.txt`로 필요한 패키지를 설치한다. 이후 `python build.py`를 실행하면 목록과 상세 페이지가 갱신된다.
4. Markdown, 추가한 이미지, 생성된 HTML과 item/entries.js를 함께 저장소에 반영한다. 공용 상세 페이지는 빌드가 갱신한 item/entries.js에서 URL에 해당하는 글을 읽는다.

본문의 이미지와 상대 링크는 생성되는 HTML 위치를 기준으로 한다. 예를 들어 프로젝트 글은 `![화면 설명](../media/파일.png)`로 이미지를 넣는다.

프로젝트는 회사별로 묶고 마지막 프로젝트 종료일이 최근인 소속부터 표시한다. 회사별 대표작은 `featured: true`인 작품을 우선하고, 같은 조건에서는 최근 종료일과 `order` 순으로 선택한다. 타임라인은 등록한 프로젝트의 시작일과 종료일을 기준으로 한다.
