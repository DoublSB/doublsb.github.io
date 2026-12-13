---
title: '해치웠나(Did we get it) 제작일지 #02'
summary: 에디터 개발 진행중이다.
source: https://doublsb.tistory.com/98
category: 개발 일지
order: -79
properties:
  발행일: '2020-11-11'
  원문: https://doublsb.tistory.com/98
---

![](https://blog.kakaocdn.net/dna/b7c5WV/btqNcFoJtr2/AAAAAAAAAAAAAAAAAAAAAAwJq8n2PJyluNRmIj104gtLiSveNZGpRsBkhKiBKwQo/img.gif?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=mCtJBuD%2FbyeFRM%2Fj%2BVndpZDLBAU%3D)

에디터 개발 진행중이다.

위는 약식으로 테스트를 돌려 본 화면이고, 코드상에서는 에딧을 할 수 있도록 밑작업을 했다.

다만 현재 일일이 왼쪽 마우스로 타일을 클릭해야만 작동하는데, IPointerDown으로 진행했기 때문이다.

드래그해도 편집할 수 있도록 변경이 필요해 보인다.

타일의 높낮이를 설정하는 것도 필요한데, 이는 타일 변경과는 다른 방법으로 해야겠다.

게임에서 모딩을 지원하는 것이 아니기 때문에, 에디터는 나만 알아볼 수 있으면 될 듯 하다.

설-마 모딩을 지원할까. 그런 일은 일어나지 않았으면 좋겠다. 미래의 나.

코드 작업만 하면 실질적인 결과물은 많이 보여줄 수 없어서 아쉽다.

Private로 작업하니까 코드를 올릴 수 있는 것도 아니고.

---

배칭 문제가 Static으로 해결되는지 알고 싶어서 현재 타일들의 라이트맵을 구워 봤다.

결과를 보니, 이전에는 400대를 자랑하던 배칭이 79로 줄었다!

![](https://blog.kakaocdn.net/dna/bgByBD/btqNeIyLnTL/AAAAAAAAAAAAAAAAAAAAAHcIJYQ4GVrfYym5ohemr-0uAxvS1gWh1BNB16T9nKhI/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=BfIBo94BknI%2F1oACXP2EFP1ECNw%3D)

생각이 틀리지 않아서 다행이었다.

다만 색이 죽는 문제가 있는데, 이건 내일 해결해봐야 할 것 같다.

![](https://blog.kakaocdn.net/dna/IGL7w/btqNf6Mqk9O/AAAAAAAAAAAAAAAAAAAAACnpaBX6LXCxpPbIFz8SGutnR8OlgIqDyDiKc2xM44Kd/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=n6iEfsYIu21T0K96LJc7EMX9twg%3D)![](https://blog.kakaocdn.net/dna/3mJkB/btqNfriX8dH/AAAAAAAAAAAAAAAAAAAAAJe69K-Sb2fpB041lqNPFUWQG7xap89AbQ-8Kyo5pYGG/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=rNdBzubRTdENt%2BLTA5NnulD8w7U%3D)

라이트맵을 적용했더니 색이 죽었다
