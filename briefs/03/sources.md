# 가구 순자산 불평등 시계열

가구 순자산은 가구의 자산에서 부채를 뺀 값이다. d1_pct~d10_pct는 순자산으로 정렬한 가구 10분위별 점유율(%)이다. 지니계수는 가구원 수로 균등화하지 않은 가구 순자산 기준이다. 원표의 반올림 단위를 보존해 분위별 점유율 합계는 100%와 소폭 다를 수 있다.

- A · 2006년 가계자산조사. 5월 말 기준. [공표 자료](https://eiec.kdi.re.kr/policy/materialView.do?num=86478), [점유율](https://news.sbs.co.kr/news/endPage.do?news_id=N1000228207), [지니계수](https://www.nabo.go.kr/board/file/down.do?fid=11679#page=35).
- B · 2010년 가계금융조사. 2월 말 기준. [점유율](https://mods.go.kr/board.es?act=view&bid=215&list_no=244662&mid=a10301040300), [지니계수](https://www.nabo.go.kr/board/file/down.do?fid=11679#page=35).
- C · 2011년 가계금융조사. 3월 말 기준. [2012년 가계금융복지조사 결과의 전년 비교표](https://mods.go.kr/boardDownload.es?bid=215&list_no=269308&seq=8#page=12).
- D · 2012~2024년 가계금융복지조사. 3월 말 기준. [국회입법조사처 《한국사회 불평등의 현주소》 표 IV-13](https://www.nars.go.kr/report/view.do?brdSeq=48629&cmsCode=CM0073). 2012년 상위 10% 점유율은 이 표와 2012년 최초 보도자료에서 46.2%이며, [2021년 통계포커스](https://www.kostat.go.kr/boardDownload.es?bid=11918&list_no=403236&seq=1#page=2)에는 46.1%로 수록됐다. CSV에는 전자를 사용했다.
- E · 2025~2026년 가계금융복지조사. 3월 말 기준. [2026년 가계금융복지조사 결과 표 1-3](https://www.bok.or.kr/portal/bbs/B0000501/view.do?menuNo=201264&nttId=11067396). 2025년에는 같은 표의 전년 비교값을 사용했다.

연속 시계열은 2012~2026년이다. 2010~2011년은 전신 조사로 표시하며, 2006년은 별도 조사 관측점이다. 2007~2009년은 보간하지 않았다. 2006년과 2010년의 빈 분위별 점유율은 이 파일의 수록 범위 밖이다.
