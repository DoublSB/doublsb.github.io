---
title: Please One More Block 데이터 분석 보고서 (OOI 2025)
summary: 이 글은 실험게임 페스티벌인 Out of Index 2025에서 전시한 'Please One More Block'의 데이터 분석 보고서이다.거창하게
  제목을…
source: https://doublsb.tistory.com/183
category: 개발 일지
order: -97
properties:
  발행일: '2025-12-14'
  원문: https://doublsb.tistory.com/183
---

이 글은 실험게임 페스티벌인 Out of Index 2025에서 전시한 'Please One More Block'의 데이터 분석 보고서이다.  
거창하게 제목을 짓긴 했지만, 그렇게 무거운 건 아니다. 그냥 전시 기간 동안에 사람들이 어떤 경향을 가지고 행동했는지 알아보는 것에 가깝다.  
   
개발 후기는 [다른 글](https://doublsb.tistory.com/184)에서 다루도록 한다 :P

---

## 목차

1. 이 게임에서 하고 싶었던 것들  
2. 단순 데이터의 나열  
3. 자세한 분석  
4. 주관적 분석

---

## 이 게임에서 하고 싶었던 것들

<https://youtu.be/EKaxyUVq9Gk?si=seb057i_8qzrDEWS>

[원본 콘텐츠 보기](https://www.youtube.com/embed/EKaxyUVq9Gk)

Please One More Block은 '타인과 영향을 주고받는 게임'으로 기획되었다.  
플레이어는 타인에게 자신의 행동이 영향을 줄 것을 예측할 수 있고, 그에 따라 평가를 받을 것을 예상할 수 있다.  
또한 플레이어는 스스로 요청해서 다른 사람의 영향을 받을 것을 선택할 수 있다.  
이것을 직관적인 게임으로 표현하기 위해 플랫포머 장르를, 그리고 블록 놓기를 선택했다.

---

## 단순 데이터의 나열

이번 전시 기간동안 얻은 순수 데이터를 정리하면 다음과 같다.

#### 총 통계

![](https://blog.kakaocdn.net/dna/XzJBv/dJMcafrBvsF/AAAAAAAAAAAAAAAAAAAAAIn5DmoGeuKfQqQCszskQfoTu1SwAkFJEQIv_uGUFHEr/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=HZ1SjFMXZL8MB4x6fU60RP2mlo4%3D)![](https://blog.kakaocdn.net/dna/dq9K2G/dJMcahiExzw/AAAAAAAAAAAAAAAAAAAAACBQyTR6aIX1lpXeUA3JGEk7X4hPDi282o1nMaUXOUth/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=Y1wqMXyRGyPbtkqXnD7gGb61Pbs%3D)

#### 블록 별 좋아요 / 싫어요 개수 순위

![](https://blog.kakaocdn.net/dna/bnvw1U/dJMcajtXa66/AAAAAAAAAAAAAAAAAAAAAMfxgj2XFAWRCI1oFnz1A_4aiyxrNzv8pu9OxzxztlRr/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=wjJFzPqLxazVe6mejPI1pRcDMnc%3D)![](https://blog.kakaocdn.net/dna/9aO2c/dJMcafSF55K/AAAAAAAAAAAAAAAAAAAAAKQpZ8qW6dxLebW0GzEO_juBV0safABkVWD3X-JDcgLa/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=iHxmF%2FIvkH7LhQk1i%2BrDil5Cw5Y%3D)

#### 

#### 블록 별 제작 개수 / 호출 수 순위

![](https://blog.kakaocdn.net/dna/clS4UG/dJMcagjJZ2g/AAAAAAAAAAAAAAAAAAAAAKmnTTJUmywhfdfeRnJTx8y3cpVLudi2e2hL6f8sVZq6/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=CWH1zs5lFOZIhReHJOh7kEjBMvE%3D)![](https://blog.kakaocdn.net/dna/cdWf3v/dJMcahiExEB/AAAAAAAAAAAAAAAAAAAAADoNcNnB5_fNjHret1740sM_tNuZsX04hn_0kZhFJuqo/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=pspRQE9ykbgh%2Fy%2F4LBa0Qib9neU%3D)

#### 블록 별 반응 수 / 반응 비율 순위

![](https://blog.kakaocdn.net/dna/WRFlY/dJMcacazDgu/AAAAAAAAAAAAAAAAAAAAAFk1adkNDZ4NSLQCOvgNaRc_GeG-hqxiR6kID1iObZSY/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=hkHCPiL3zhbQHN5i2m7AMQ6W80E%3D)![](https://blog.kakaocdn.net/dna/c38L00/dJMcahCWPVs/AAAAAAAAAAAAAAAAAAAAAJOvIYYtP2tWp1Sgb-iEyG26Xc2BncIPFPT5NR_eqiNU/img.png?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=vtGQFjV9fuHJAaQWAVdXOlPMKwI%3D)

#### 좋아요 1위 ~ 10위까지의 블록들

![](https://blog.kakaocdn.net/dna/cGztm4/dJMcafrBvzE/AAAAAAAAAAAAAAAAAAAAACacafLrfvfhGInvxwjhwqQANIVZg0XHvTG2xbModCDO/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=3mVR5gsHFz%2FXWCw8E0CfCYHuPoc%3D)![](https://blog.kakaocdn.net/dna/2g4gq/dJMcaiu3rUY/AAAAAAAAAAAAAAAAAAAAACbBe9I3tv6Bw2tZP1p2rqe65KW8zKWE37PeqSCf_34d/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=U91odXBtwzX9vMDASLW7t6sAEqY%3D)



![](https://blog.kakaocdn.net/dna/cVk6LW/dJMcaaw38Oa/AAAAAAAAAAAAAAAAAAAAAITuQWGxf4e4smdz80GTHXPj9gBXFhA_JA_bdsUdCPc2/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=FLkHSKqCm9P%2FASvp1KuUEqpWLa0%3D)![](https://blog.kakaocdn.net/dna/bmIMHo/dJMcagjJZ32/AAAAAAAAAAAAAAAAAAAAAMrrE0G_2JeTbQ3rCbbYTHrJwa6NsTc53PgEXEB_eAux/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=hQfE4pKVLEhCZOpJuhS1gozEUpw%3D)



![](https://blog.kakaocdn.net/dna/n1WiT/dJMcai9EE77/AAAAAAAAAAAAAAAAAAAAACay8FCynQ30kMKoCqHuYIIvhZ50-nYrlSuNW2XuAOxM/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=OsbJfr7PVmMOGYax2n0WwApm6Es%3D)![](https://blog.kakaocdn.net/dna/F7mi6/dJMcadHhAw4/AAAAAAAAAAAAAAAAAAAAAOou67WBO8b_U4F9L1VHlCS-T3b8TqThDWRdWKqw78OA/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=YHuw%2BqZ7x%2FmpPQSZ44%2BP0BvG%2BfY%3D)



![](https://blog.kakaocdn.net/dna/tHHjW/dJMcabvYlPk/AAAAAAAAAAAAAAAAAAAAACnC1Q4BTEs6hBeT2sfMjqw0yVSpLvkq1qJLIm_Y4twW/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=pgn0r7k6C3Df5Arj6bwSkdwm4Y8%3D)![](https://blog.kakaocdn.net/dna/baGZbK/dJMcabvYlPm/AAAAAAAAAAAAAAAAAAAAADqmxm86OufgWMLQBD6JgeDrgVeYMG40zSSkEb6AE9bX/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=kbFnK5EzMK9SJ2EHpCymfsxzN2w%3D)



![](https://blog.kakaocdn.net/dna/bITt5R/dJMcadAvbK6/AAAAAAAAAAAAAAAAAAAAAI2jRsVHjoKvdMJVnvq8Og02aLGReKDsec_kFGE3uTFb/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=YbyxdSQlHb%2Fk9WGsSJOpvQfn6ak%3D)![](https://blog.kakaocdn.net/dna/SteUW/dJMcafZrde7/AAAAAAAAAAAAAAAAAAAAAHiHzqc0IrGUVTCxxxsASV2BEvTjZ9U_Geb1a-n8tsIi/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=UQyjeFD2X9FQvoDw1LUgR4DAr3E%3D)

#### 싫어요 1위 ~ 10위까지의 블록들

![](https://blog.kakaocdn.net/dna/cAfgFX/dJMcaaX8thH/AAAAAAAAAAAAAAAAAAAAAPpiRrCFOuXbtlR3aTo40HS4nN0bZdeNma57n_GQBoo8/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=tpLr4vlNn6AY74ezsj5T4jCxnNg%3D)![](https://blog.kakaocdn.net/dna/t2Cvs/dJMcagjJZ36/AAAAAAAAAAAAAAAAAAAAAD_kO7VBV3k0yehpLnKjhSDGrg0secoiPgA1NultJQ-u/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=%2FD81jpLD81VnBLL4FTjkchFQ3a0%3D)



![](https://blog.kakaocdn.net/dna/dJPcMw/dJMcaiojSh0/AAAAAAAAAAAAAAAAAAAAAFvyQUc2Xd8PFluMxgt7kjGY8mDoa6ofiE9Bfl3L6Qlf/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=zfm%2BRk8DgOFuSTeZp9VGdWl51xI%3D)![](https://blog.kakaocdn.net/dna/dx12lh/dJMcah31oWH/AAAAAAAAAAAAAAAAAAAAAITgyPMF39lASfh5Xj_Nr0aG2wpRicyIideJefr2R8Se/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=sZf%2B1pH6SmYl33ul01af%2Bd5gt2A%3D)



![](https://blog.kakaocdn.net/dna/xuxr3/dJMcahbSJRf/AAAAAAAAAAAAAAAAAAAAAPkoBWqNKui-xuj-w5GaKlnC1GGWj25xUZacXZSx2j96/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=nzSkbwQn4tkgpQI%2ByDIRJLpJPQQ%3D)![](https://blog.kakaocdn.net/dna/bit3V2/dJMcafLUfOG/AAAAAAAAAAAAAAAAAAAAADz-DqPHtiLOUfVRQ5EJkOzvGBrj9OEiJO3w9jDmwVSj/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=RXs7QODdinf2mgX7GFB4b7kNIDA%3D)



![](https://blog.kakaocdn.net/dna/W5cxr/dJMcaf6cYQ0/AAAAAAAAAAAAAAAAAAAAAM0evucfomSw103_kQuh0W5EXndIux7lp7xxDRxkuJMG/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=GYV4EBLgMDNmZbOtxfnVImGqSSE%3D)![](https://blog.kakaocdn.net/dna/cgtExd/dJMcajtXbb7/AAAAAAAAAAAAAAAAAAAAAICRKQGzN9r5TyAlwXj8QwBW9GSI-Ndn4IqQdh69zRmF/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=9Psq4RoMbx0xjylWZTva96G%2FKIE%3D)



![](https://blog.kakaocdn.net/dna/bxPqdv/dJMcagxg6iB/AAAAAAAAAAAAAAAAAAAAAF65KpwcN9ZRGnP4WV3XtOCTalmlqS7dLzxwJn3leETP/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=sOjO3TpZh%2BYNVArBSvqyoU3%2FdS0%3D)![](https://blog.kakaocdn.net/dna/tHWIW/dJMcaacK8J6/AAAAAAAAAAAAAAAAAAAAAAG1C8aTxVdaQ-DSoMV9Qa9o6CPFxuTHPj-GrneOGydm/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=bcW2AiIfcTL8ZZdrf3qUeSNw6SU%3D)

#### 개인적으로 재밌었던 블록들

![](https://blog.kakaocdn.net/dna/bHlMpj/dJMcaiBOCDn/AAAAAAAAAAAAAAAAAAAAAJjqQ4rjm3Wxvhpf1Xt8fXrURg0-iEdSsbMGxqXh_-MA/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=kch9f9yXNPCGGtHYCz1mbTJrvjw%3D)![](https://blog.kakaocdn.net/dna/deP76t/dJMcadHhAyR/AAAAAAAAAAAAAAAAAAAAAFCZAq8oxwPbj7FncU0_iXM0wErOGPlKnm3F7xG0l4fR/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=cKjnpMl24msC%2B6K76RSreuODBMA%3D)



![](https://blog.kakaocdn.net/dna/cKXvXl/dJMcadHhAyT/AAAAAAAAAAAAAAAAAAAAAG3TwcowialQbp_aZQxoDjUG01eiR473Kj8GL_eWGqz9/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=K%2BEP5pjTPjx2M6FVF95XsdYkWQ0%3D)![](https://blog.kakaocdn.net/dna/dC0yXk/dJMcagD3ZcK/AAAAAAAAAAAAAAAAAAAAAAW0j4p_2fDsqLxgj9PHNmhcKyae7IpyWOPxSG_0gvQp/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=mdIY8mbS8WZgHUOp8aTr3JE%2F%2BKY%3D)



![](https://blog.kakaocdn.net/dna/bTf5pO/dJMcadtKfkg/AAAAAAAAAAAAAAAAAAAAAJwmxiT64WL6WSOwOrrl1EB1-IOKqABxmg33IkJrE_uW/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=dO41F%2FuPrE0nJpJGin9CNaDLrzY%3D)![](https://blog.kakaocdn.net/dna/ls0Ec/dJMcahwbIfO/AAAAAAAAAAAAAAAAAAAAAO53eFhoirkVv93kiHmBY6MvjJz4qccnLhs37_EHAsRj/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=kz8aY1iUrOCKQYiNMRySV3WJ638%3D)



![](https://blog.kakaocdn.net/dna/DXMLJ/dJMcahwbIgx/AAAAAAAAAAAAAAAAAAAAADlwkVnlrfQ8aILOiGsD4dWDb7LLqdxq97bjalqAKaKk/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=JxPDsoXloUbIvwRXJ%2FVIRGYdkRk%3D)![](https://blog.kakaocdn.net/dna/wbKXU/dJMcahwbIgO/AAAAAAAAAAAAAAAAAAAAAJvXHOXrqA-tid4nqmN39UbrrWIZYrOgXWjMUqqOce_-/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=uuDuRaoc7FPMJYZP4BF8H8D%2FhVo%3D)



![](https://blog.kakaocdn.net/dna/PRl2O/dJMcaiIACSE/AAAAAAAAAAAAAAAAAAAAANnj1DcrJywHaL8_Rpyj0nsxihietrE9yJ9yaTVxa46e/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=Z27UnrM0LrFlVK%2BRyn8N5k8mOF8%3D)![](https://blog.kakaocdn.net/dna/12Sm5/dJMcafE8PCv/AAAAAAAAAAAAAAAAAAAAAHbfQP2mF2TbATSPwp4DuNHe3_mKnfFXZydnQuGHYvq6/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=MXUg0DykxvQGpAIt2f51FU7xFpQ%3D)



![](https://blog.kakaocdn.net/dna/cnTQkA/dJMcaiaNf1w/AAAAAAAAAAAAAAAAAAAAAGemqAt9P24_KyCPqLkj2EY0AnUgMgqBPGszmHo3Tuwf/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=HyAcbKp%2BTCxTw7jU2TpF9DLDz9I%3D)![](https://blog.kakaocdn.net/dna/sOROO/dJMcac2FPcO/AAAAAAAAAAAAAAAAAAAAAB9BQeQnqtRxC5H5SRDAcpEDghMvKCM0MuPJLrcE0d4N/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=xBnh6Ij54ojgAXGeudIPV1pjWaw%3D)



![](https://blog.kakaocdn.net/dna/O9aCm/dJMcad1zxaI/AAAAAAAAAAAAAAAAAAAAAK9AchRAiY_8j1zEKvhDLAAb4cTWUYFf63pGl3FVKMBz/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=lQjPdIluEsMNTnrhr6TRHBUXcO4%3D)![](https://blog.kakaocdn.net/dna/Yfatd/dJMcai9EFdd/AAAAAAAAAAAAAAAAAAAAANRdK9SRg5g4DNn17NgiCgGtghUisvxfeIg-IPNtSLyP/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=2JUA9uyzi2jCWvxnH6%2F4tdWiNzM%3D)



![](https://blog.kakaocdn.net/dna/ciTZel/dJMcaa4TAsl/AAAAAAAAAAAAAAAAAAAAAC6jAsZ-_mJZT9_6RjJdu2PdT7L7LX8ehUzEz-1LCMus/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=xrMjnHf7wExb7OXKPuND5KLeuHo%3D)![](https://blog.kakaocdn.net/dna/c6kx4c/dJMcahwbIiP/AAAAAAAAAAAAAAAAAAAAAJ8CEe0J97PM0snYevLjhQs7MP4gkvIDzOII2m52yrhY/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=mVQ7r%2BPvNXA1tYuVXJqMILS70zU%3D)



![](https://blog.kakaocdn.net/dna/0d0OI/dJMcabvYlUs/AAAAAAAAAAAAAAAAAAAAAKADOU5s34xAfKGqsRjZxcbPv0MiVRpb4RNf753bzqC-/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=pgidQ35HmzECc6NsaB5SkapUt4Q%3D)![](https://blog.kakaocdn.net/dna/RGJ1b/dJMcaihzaAx/AAAAAAAAAAAAAAAAAAAAAHM7xvsOK4pftfLvnqu60zp53vNqBfyDPHIPc-AwVjk6/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=7kL7hNiH2o100ztCIMGso9Q85mc%3D)



![](https://blog.kakaocdn.net/dna/bgXmIF/dJMcajgpZdL/AAAAAAAAAAAAAAAAAAAAAOaKTdPDl14k49O9_mr6yOqYqYK2LXH0Q1PpFQKvnJ5D/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=g7Vy7PCBIf90vhFHMwQu69JwNR4%3D)![](https://blog.kakaocdn.net/dna/FJjcz/dJMcaajwGgt/AAAAAAAAAAAAAAAAAAAAAMddwBjd8uuDzu9DsTGYoD0jSJtjxNwIVUGOoAB4R_LS/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=ZEA7tabL%2Bg%2BVDvB3yKH7967kQHQ%3D)



![](https://blog.kakaocdn.net/dna/o2FBh/dJMcahXgTYh/AAAAAAAAAAAAAAAAAAAAAOIxfwwwNKeyV0vvRNmYDpMNW14D0Fa9u48xqn5qgea6/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=C3%2BHXfv9%2BAYDqjkssllL40RelKc%3D)![](https://blog.kakaocdn.net/dna/Brs3y/dJMcahXgTYA/AAAAAAAAAAAAAAAAAAAAAA2BE4gfbArDbvpVmNDMRplwz6hW_cIycOqSIpooyJpr/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=9hwghrLhE2%2Bc4aAkziN0DxVL8uw%3D)



![](https://blog.kakaocdn.net/dna/pas77/dJMcahQulKA/AAAAAAAAAAAAAAAAAAAAAAokXXCI_ygaPOygQdoTHhIBw2pMYKJwWG1Wf45CqXNB/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=KHviS65%2F2TqcpIxFZPyXQtJBGPw%3D)![](https://blog.kakaocdn.net/dna/rGjG9/dJMcad1zxco/AAAAAAAAAAAAAAAAAAAAAPq1v4KmmI1PkqnfoxQ5LOVd3SCvD8HZ6qtNagIeJXGD/img.jpg?credential=yqXZFxpELC7KVnFOS48ylbz2pIh7yKj8&expires=1796050799&allow_ip=&allow_referer=&signature=dvvt65otgFFfYavTohl4SgmM5zk%3D)

---

## 자세한 분석

위의 데이터들을 정리하면, 2025 Out of Index 참여자에게서 아래의 경향성을 얻어낼 수 있다.

- 블록들의 개수 대비 좋아요 비율은 17.5%이다.
- 블록들의 개수 대비 싫어요 비율은 10%이다.
- 사람들은 평균 6.5개의 블록을 만들었다.
- 사람들은 평균 14.6번의 도움 요청을 했다.
- 게임 중 마주칠 수 있는 사악한 블록의 비율은 15%이다.
- 사람들은 좋아요/싫어요를 평균 1.7번 정도 눌렀다.
- 35%정도의 사람들만이 유의미한 코멘트를 작성한다. (빈 코멘트/미리 정해진 코멘트/3글자 이내가 아닌 것들)
- 유의미한 코멘트의 개수 대비 좋아요 비율은 19%, 싫어요 비율은 12%로, 일반 블록들보다 2%정도 높다.
- 사람들은 좋아요를 대부분 자신을 직접적으로 도와주는 치트급 블록에 준다.
- 사람들은 싫어요를 대부분 자신을 직접적으로 공격하는 블록에 준다.
- 사악한 블록들에게도 좋아요가 10개나 된다.
- 무적 블록의 싫어요가 10개나 된다.
- 점프 블록은 좋아요/싫어요가 고루 분포하는 양면적인 블록이다.
- 사람들은 주로 치트급 블록을 만들었다.
- 사람들은 주로 치트급 블록을 마주했지만, 전시장에서 사람들은 사악한 블록들을 더 많이 기억했다.
- 사람들은 칼날 블록에 20%만큼 좋아요/싫어요로 반응했다. (1위)
- 사람들은 무적 블록에 11%만큼 좋아요/싫어요로 반응했다. (10위)
- 리스폰 지점에 대부분의 블록들이 만들어졌다.
- 컨트롤이 어려운 지점에 좋은 블록들이 주로 만들어졌다.
- 도착 지점에 사악한 블록들이 주로 만들어졌다.

---

## 주관적 분석

#### 평가 액션은 적다

Out of Index 2025는 비버락스와 함께한 특별관에서 열렸다.  
적극적으로 실험에 참여하려는 유저와 그저 재밌는 게임을 즐기려는 유저로 반반이었다고 생각된다.  
이런 특수 상황에도 불구하고 적극적인 액션을 하는 유저가 많지 않다는 것에 놀랐다.  
   
2일차 오전까지 나는 UX로 인해 양질의 좋아요/싫어요 데이터를 모으지 못했다고 생각했다. 그러나 문제가 해결되고 나서도 사람들은 평가 액션에 소극적이었다. 3일차에 강제로 좋아요/싫어요를 유도했을 때에도 스킵 기능을 찾는 유저들이 많았다.

- 유저 당 만든 평균 블록 6.5개
- 유저 당 도움 요청 평균 14.6번
- 유저 중 유의미한 코멘트를 작성한 비율 35%
- 유저 당 평균 평가 액션 1.7개
- 유의미한 코멘트는 평가 유인이 2% 정도 더 높음

이 수치는 다소 충격으로 다가왔다. 유의미한 코멘트 비율까지는 기획한 대로 흘러갔는데, 정작 인당 평균 평가 액션은 1.7개였다.  
사람들은 자기 표현에 비해서, 타인에 대한 직접적 평가는 소극적으로 하고 있었다.  
   
유의미하고 재미있는 코멘트는 블록 평가의 큰 요인이 될 것이라는 예상도 그닥 들어맞지 않았다.  
해당 블록들에 대한 평가 액션은 2% 정도 밖에 증가하지 않았기 때문이었다.  
 

#### 협력과 배신의 구간

컨트롤이 어려운 구간에서는 사악한 블록은 거의 없고 도움 블록만 가득하다는 것,   
그리고 시작 부근과 성공 직전에 대부분의 사악한 블록들이 몰려 있다는 것도 흥미로웠다.  
   
어쩐지 실제 사회에서 이런 양상을 자주 본 것 같기도 하다.  
진짜 주관적인 생각으로 이 데이터를 평가하자면, 시작할 때 어려움에 절망하지 말고 마무리 직전에 정신을 바짝 차려야겠다는 생각이 든다 (?)  
 

#### 좋은 것보다 나쁜 것에 더 반응하는 사람들

인간이 부정성 편향을 가지고 있다는 것은 유명한 사실이다. 생존을 위한 본능적인 사고라나 뭐라나.  
이 게임에서도 그것이 증명되었다. 데이터로 봤을 때, 사람들은 사악한 블록에 5 ~ 10% 정도 더 평가 액션을 했다.  
전시장에서는 "남에게 복수할 수 있어서 좋네요" "사람들이 참 사악하네요" 등의 반응을 주로 들었다.  
정작 데이터로는 사악한 블록은 15%의 확률로 마주칠 수 있었는데 말이다. 게다가 도움 요청을 누르면 대부분 무적 블록이 나오고.  
 

#### 대포 블록의 알 수 없는 매력

전시 내내 골머리를 앓았던 것이 대포 블록이다.  
첫날에는 왼쪽/오른쪽 키가 아닌 위/아래 키 조작에만 반응해서 가이드를 해야 했고, 나머지 날에는 대포 발사 후 이동 키를 눌렀을 때 더 날아가지 않고 떨어지게 해 두어서 사람들이 조작하는 데 어려워하는 것을 지켜봤었다.  
그러나 이게 웬걸, 사람들은 이 블록을 사실은 좋아했던 것이다. 제작 순위 3위, 반응 수 2위, 반응 비율 중위권의 아주 핫한 블록이었지 뭔가.  
  
심지어는 전시 내내 사람들은 대포 블록 조작에 고통받으면서도, 심지어는 대포 발사가 더 느릴 수 있는 상황에도 불구하고 번번이 대포로 달려가 날아갔다. 어째서?!

#### 왜 사과하면서 사악한 블록을 만드는건데

코멘트들을 하나씩 보면서 재밌었던 건, 나쁜 블록을 배치해놓고 사과하는 경우가 생각보다 많았다는 것이다.  
물론 블록을 무작위 세 개중에 고르도록 되어 있기에, 나쁜 블록을 반드시 만들어야 하는 경우도 있을 수 있다.  
하지만 그 블록들은 반드시 누군가를 방해할 수 있는 위치에 있었다. 그렇다면 왜 사과하는 것인가. 재밌군.

#### 전시 중에 본 재미있는 플레이

1. 사실 이거 건축 게임이에요  
첫날에는 죽을 때마다 블록 생성을 생성할 때 제한이 없었다. 어떤 플레이어는 어려운 맵을 마주쳤을 때 죽으면서 한 칸씩 계단을 만들어 클리어하는 광기를 보였다.  
  
2. 친구끼리 사이좋게 공격해요  
A와 B는 친구. A가 먼저 게임을 플레이해서 사악한 블록들을 만들었다. 재미있는 스크린샷에 있는 '깨시좋아너무좋아'가 A의 작품이었다. 끝난 뒤에 B가 곧바로 이어서 플레이하다가 A의 블록에 화려하게 사망했다.  
  
3. 스스로 불러온 재앙을 즐기는 편  
죽고 나서 블록을 배치할 때, 그게 자기 맵에도 그대로 배치된다는 걸 모르던 뉴비 플레이어는 자기 블록에 화려하게 사망하고 말았다. 모두가 즐겁게 웃었다.  
  
4. 맵이 망가졌어  
도움 버튼을 미친듯이 누르고 다니는 플레이어 유형이 있었다. 맵이 구제불능 상태가 되었고 부활하자마자 사악한 블록에 당해 죽는 무한 루프가 되어 버렸다. 리셋 버튼을 추천해드렸다.

#### 전시장의 특수성

전시라서 그런 것이겠지만, 욕설 등의 '진짜 나쁜 블록'을 만드는 경우는 없었다.  
이 게임을 집에서 플레이한다면 재미도가 급감할 것이라고 예상하고 있다. 출시 때에는 익명일테니 비속어 필터를 달아야겠군...  
오히려 좋아요/싫어요는 집에서 플레이하면 누르지 않을까 싶다. 등 뒤에서 지켜보고 있으면 평가를 못하게 되는 것일지도.

---

## 데이터 분석 후기

전시 2일차에 OOI 주최측과 앉아서 인터뷰를 진행했었을 때 하셨던 말이 기억난다.  
이 환경이 '한국'이고, 'Out of Index 2025 관람객'의 특성이기 때문에 소셜 액션이 적지 않았을까, 라는 말이었다.  
그걸 다른 전시에서 증명할 수 있는 기회가 있으면 좋을 것 같다.  
   
양질의 데이터를 못 얻었다고 생각했는데, 막상 정리해보니 좋아요/싫어요를 제외하고는 분석할 게 많아서 즐거웠던 것 같다.  
플레이어 대부분도 재미있게 느꼈으니 게임성도 잡았고, 분석도 무난하게 했으니 이번 전시는 성공이라고 할 수 있겠다.  
   
다음에도 재미있는 기획으로 두마리 토끼를 다 잡아보도록 하자. :D
