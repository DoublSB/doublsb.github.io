---
title: '[Asset 제작 일지] 대화 시스템 만들기 12 : 프리팹 작업'
summary: 어, 우선.
source: https://doublsb.tistory.com/91
category: 개발 일지
order: -75
properties:
  발행일: '2020-04-20'
  원문: https://doublsb.tistory.com/91
---

어, 우선. 애니메이션은 포기했다. 감각이 없었기 때문 (...)

어차피 State는 참조할 수 있게 되어 있으므로 에셋을 활용해서 유저가 만들 수 있을 것이다. 그렇고말고.

오늘은 별 건 아니고, 프리팹 작업을 했다.

![](https://blog.kakaocdn.net/dna/sgqQZ/btqDx6vng1I/AAAAAAAAAAAAAAAAAAAAAPu54fRX1yztoOi5QM04KHomkmvvBwhrYcZ0PMFIDpHC/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=tR%2FJuuV7s3ib0Vtz%2FIgU2gx48Ng%3D)

에셋을 사용하고 싶다면, 유저는 DialogAsset이라는 프리팹을 씬에 넣기만 하면 된다.

그 후, Character 프리팹을 DialogAsset/Characters 하위에 추가한다.

![](https://blog.kakaocdn.net/dna/rkVns/btqDx5iUii8/AAAAAAAAAAAAAAAAAAAAADLu8IC9fSfGe-hCe5Yj5DDzpMOT4psc-mmdAwNZwrPo/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=DqfNoBVKJ8WhcYZuYqrrrSbntKk%3D)

다음으로는 Character 스크립트를 수정하기만 하면 끝이다. ^O^

![](https://blog.kakaocdn.net/dna/bQw9cD/btqDxJAmUqJ/AAAAAAAAAAAAAAAAAAAAAGWKWmxCHdfBnpyMFR0p95wrzft6NwpdMwFH7jvZAeKe/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=%2BF2DkMxQHmkYJX%2BHjVZLkgRVmow%3D)

그리고 문제가 있어 조금 수정한 게 있다.

---

#1 Character 참조의 불편함

Character 프리팹은 DialogAsset/Characters 하위에 들어가는데,

이를 참조하기 위해서는 스크립트에서 Character 자료형을 선언해 참조한 다음, Show에서 할당해주어야 한다.

오우, 불편하고 바보같은 짓임에 틀림없다. 그래서 이렇게 바꾸었다.

![](https://blog.kakaocdn.net/dna/b204QD/btqDx6a3gch/AAAAAAAAAAAAAAAAAAAAADHZVMRyaEDOQTyVumCbLJUcWitb0CRot_sLeqP-j7eX/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=14bYNMb4A%2BGX25VyHjqg0fOfyWA%3D)

\_find\_character라는 메서드가 추가됐다. 이건 Characters 하위에 있는 아이들 중 해당하는 이름의 Character를 가지고 오는 메서드이다.

![](https://blog.kakaocdn.net/dna/rkVns/btqDx5iUii8/AAAAAAAAAAAAAAAAAAAAADLu8IC9fSfGe-hCe5Yj5DDzpMOT4psc-mmdAwNZwrPo/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=DqfNoBVKJ8WhcYZuYqrrrSbntKk%3D)
![](https://blog.kakaocdn.net/dna/bLYLyq/btqDxKeYmh2/AAAAAAAAAAAAAAAAAAAAAIDJD3BFqNpN71O8Dazq4_eIAd64kwNOCxigR3_xLex5/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=HCC8ZcRuPh7YGUgD8XjViaiV3S4%3D)

이에 따라 DialogData의 필드에도 Character string을 추가했다.

이제 DialogData는 온전히 '한 구문'을 실행할 수 있는 데이터 클래스가 되었다.

![](https://blog.kakaocdn.net/dna/qDXbp/btqDxtYQFZb/AAAAAAAAAAAAAAAAAAAAAK69UdTUhnhcB9kVb9Fckk6Y1IRyuZbdcoEYyuoTw6EY/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=4q8sDiehu8JbBhbTehJSV6H55Ow%3D)

테스트 스크립트도 이제 효율적인 방식으로 Dialog Data를 전달할 수 있게 되었다. 잘됐군, 잘됐어.

---

#2 Emotion의 기본값

여태까지 Emotion은 기본값이 없었다. 그러면 Show에서 emote 명령어를 수행하지 않을 경우 Image에 매핑해뒀던 스프라이트 상태를 그대로 유지한다는 소리인데.

![](https://blog.kakaocdn.net/dna/ddJBx6/btqDyOA03bU/AAAAAAAAAAAAAAAAAAAAAJBHz0pbHeIC37XF02yggfBnd6HTa_EP8dtPmyfiWE4T/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=7LeMpm2AawWP5069GKOBhQNYwDA%3D)

유저가 Image까지 건드리도록 하는 것은 굳이? 라는 생각이 들었다.

그래서 Emotion의 기본값으로 Normal을 추가하고, 삭제할 수 없게 만들었다.

![](https://blog.kakaocdn.net/dna/bF7ttZ/btqDyEFn0eP/AAAAAAAAAAAAAAAAAAAAAAQ9dpBby-2ltdALZx0wTc5Ynf_58i823OGZL9pdJOQO/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=DoCx5LcX%2Bc0%2Bfn2Cl2enycQXu6k%3D)

Show의 최초 실행 시, Emotion은 Normal로 시작되도록 했다.

![](https://blog.kakaocdn.net/dna/JSzsj/btqDxvJbled/AAAAAAAAAAAAAAAAAAAAANWtxXHvUdYTuIYeIAlQf3kEz-rHa6WrFnjoaxkT6Hvr/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=O9pGhjzpQB3rwFgglSp5H9rAKmU%3D)

---

내일은 정말로 영어공부를 하겠군. 사용 설명서를 작성하고, 에셋 스토어에 업로드를 해야 한다.

### [해당 커밋 보러가기](https://github.com/DoublSB/UnityDialogAsset/commit/386806b9f81ac56023fbe6551eb1fca99f8fce96)
