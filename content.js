/* 사이트 내용 데이터. 팀 프로젝트(pado·ft·kc)는 캠프 PDF 형식(목표·설계·구현·결과)을 따릅니다. */
window.PORTFOLIO = {
 "projects": [
  {
   "id": "pado",
   "name": "PATHFINDER",
   "gameTitle": "PATHFINDER: Dead Sector",
   "category": "game",
   "kind": "TPS 멀티플레이 익스트랙션 슈팅",
   "tag": "최종 빌드",
   "poster": "assets/pado-ui-overview.webp",
   "media": [
    {
     "label": "시연 트레일러 · 1:10",
     "src": "assets/pathfinder-trailer.mp4",
     "poster": "assets/pathfinder-trailer.webp",
     "scope": "최종 빌드",
     "caption": "직접 플레이하며 촬영한 장면과 레벨 전경으로 구성한 70초 트레일러입니다. 장면 순서와 스나이퍼 조준에서 컷신으로 넘어가는 연출을 정했고, 전경 렌더링(Movie Render Queue)과 편집은 Claude, 음악은 Suno를 활용했습니다. 촬영할 때는 직접 만든 F10 단축키로 UI를 모두 숨겼습니다.",
     "links": [
      {
       "label": "YouTube에서 보기",
       "url": "https://youtu.be/KSTFS63dP8k"
      }
     ]
    },
    {
     "label": "정거장에서 출격하고 돌아오기",
     "src": "assets/pado-ui-overview/index.m3u8",
     "poster": "assets/pado-ui-feature.webp",
     "scope": "2026.11.24 플레이 빌드",
     "caption": "정거장에서 출격을 준비한 뒤 0:35에 레이드 HUD로 넘어갑니다. 1:33에는 탈출 후 정거장으로 돌아옵니다."
    }
   ],
   "mediaTitle": "시연 트레일러와 UI 시연",
   "uiEvolution": {
    "title": "화면별 UI 개편 전후",
    "body": "배치를 C++에서 언리얼 에디터로 옮기면서, 정거장에서는 정비와 출격 준비를 한곳에 모으고 전투 중에는 무기와 탄약이 먼저 보이게 했습니다.",
    "cases": [
     {
      "id": "station",
      "label": "정거장 홈",
      "title": "정비와 출격을 정거장 홈 한 곳에",
      "body": "초기에는 장비를 손보려면 대장장이에게 걸어가고, 출격하려면 다시 출격문까지 이동했습니다. 혼자서도 팀으로도 같은 메뉴에서 장비를 정리하고 목적지를 고를 수 있게 바꿨습니다.",
      "before": [
       {
        "option": "직접 걸어 다니던 정거장",
        "title": "제작하려면 대장장이에게 이동",
        "date": "10월 29일 · 초기 정거장",
        "image": "assets/pado-station-walkable.webp",
        "alt": "정거장 안에 인물 세 명이 서 있고 오른쪽 인물 위에 대장장이 이름표가 보인다.",
        "body": "플레이어가 오른쪽의 대장장이에게 다가가 말을 걸면 제작 화면이 열렸습니다."
       },
       {
        "option": "첫 메뉴 시안",
        "title": "처음 메뉴로 옮긴 정거장",
        "date": "11월 6일 · 첫 메뉴 구현",
        "image": "assets/pado-station-home-first.webp",
        "alt": "배관 앞 캐릭터를 중심으로 상단에는 홈·상인 탭이, 오른쪽 아래에는 원정대와 출격 준비 버튼이 보인다.",
        "body": "ARC Raiders를 참고한 첫 홈입니다. 직접 구현해 보니 참고작의 인상이 강해, 원형 게이트를 중심에 두고 출격 전에 확인할 정보를 다시 배치했습니다."
       }
      ],
      "after": {
       "title": "홈에서 정비하고 목적지를 선택",
       "date": "최종 빌드 · 12월",
       "image": "assets/pado-station-after.webp",
       "alt": "원형 게이트 왼쪽에 의뢰, 오른쪽에 원정대 준비 칸과 목적지 두 곳, 준비 버튼이 있는 정거장 홈",
       "body": "상단에서 홈과 상인을 오가고, 왼쪽에서 의뢰를, 오른쪽에서 원정대 준비 상태와 목적지를 봅니다."
      }
     },
     {
      "id": "destination",
      "label": "출격 지역 선택",
      "title": "별도 지도에서 고르던 목적지를 홈에서 선택",
      "body": "출격 준비 도중 열어야 했던 지역 선택 화면을 정거장 홈으로 옮겼습니다. 이제 팀원 준비 상태를 보면서 갈 수 있는 지역을 고릅니다.",
      "before": [
       {
        "title": "지역을 고르고 확인해야 했던 지도",
        "date": "11월 6일 · 실행 빌드",
        "image": "assets/pado-destination-before.webp",
        "alt": "왼쪽에 출격 지역 목록이, 오른쪽에 선택 지역의 정보와 확인 버튼이 표시된다.",
        "body": "별도 화면을 열어 지역 목록에서 목적지를 선택하고 확인했습니다."
       }
      ],
      "after": {
       "title": "준비 버튼 바로 위에서 목적지 선택",
       "date": "최종 빌드 · 12월",
       "image": "assets/pado-station-after.webp",
       "alt": "원정대 아래에 바스타티아와 카르카스 두 목적지가 있고 아래에 준비 버튼이 있다.",
       "body": "원정대 아래에서 목적지를 고르고, 바로 아래 준비 버튼으로 출격합니다."
      }
     },
     {
      "id": "shop",
      "label": "상점 구매",
      "title": "상품을 고를 때 상인과 구매 정보가 함께 보이도록",
      "body": "거래창에서 상품 목록이 넓게 펼쳐지면 상인과 구매 정보가 양옆으로 밀렸습니다. 상품은 세 열로 모으고 구매 정보를 넓혔습니다.",
      "before": [
       {
        "title": "작은 상품을 넓게 펼친 목록",
        "date": "11월 13일 · 개편 전 실행 화면",
        "image": "assets/pado-shop-before.webp",
        "alt": "상점 가운데에 작은 상품 여섯 열이 있고 오른쪽의 좁은 패널에 탄약 정보와 구매 버튼이 있다.",
        "body": "상품이 한 줄에 여섯 개씩 놓이고, 가격과 수량은 오른쪽의 좁은 칸에서 읽어야 했습니다."
       }
      ],
      "after": {
       "title": "세 열의 상품과 넓어진 구매 정보",
       "date": "최종 빌드 · 12월",
       "image": "assets/pado-shop-after.webp",
       "alt": "리비아 상인 앞에서 세 열의 상품 목록과 오른쪽의 샷건 성능, 총 구매 금액과 수량, 구매 확정 버튼이 보인다.",
       "body": "왼쪽에는 상인이, 가운데에는 세 열의 상품이, 오른쪽에는 성능과 총액·수량 조절이 함께 보입니다."
      }
     },
     {
      "id": "inventory",
      "label": "인벤토리 판매",
      "title": "창고를 정리하던 자리에서 바로 판매하기",
      "body": "레이드에서 가져온 물건을 정리하다 팔기로 마음먹으면 상인과 거래를 열어야 했습니다. 정거장 인벤토리에 판매를 연결해 정리하던 자리에서 수량과 받을 금액을 확인하도록 했습니다.",
      "before": [
       {
        "title": "상인 거래창에서 판매",
        "date": "10월 30일 · 거래 테스트",
        "image": "assets/pado-inventory-before.webp",
        "alt": "상인 거래창 왼쪽에서 창고의 붕대를 선택했고 오른쪽에 판매 수량과 총액이 표시된다.",
        "body": "상인과 거래를 시작한 뒤에야 왼쪽 창고에서 팔 물건을 고를 수 있었습니다."
       }
      ],
      "after": {
       "title": "정거장 인벤토리에서 바로 판매",
       "date": "최종 빌드 · 12월",
       "image": "assets/pado-inventory-direct-sale.webp",
       "alt": "창고에서 샷건 일반탄을 골라 판매 수량 20개와 판매 금액이 표시된 확인창이 열려 있다.",
       "body": "창고에서 물건을 골라 판매를 누르면 같은 화면 위에 수량과 금액 확인창이 열립니다."
      }
     },
     {
      "id": "item-info",
      "label": "아이템 정보",
      "title": "아이템을 가리키면 수치와 지금 할 수 있는 조작까지",
      "body": "같은 아이템이라도 창고·가방·현장 중 어디에 있는지에 따라 가능한 조작이 다릅니다. 아이템 설명에 핵심 수치와 함께 그 자리에서 가능한 조작을 표시했습니다.",
      "before": [
       {
        "title": "효과와 공통 메뉴 안내",
        "date": "11월 3일 · 인벤토리 위젯 검증",
        "image": "assets/pado-bandage-before.webp",
        "thumbnail": "assets/pado-bandage-before-detail.webp",
        "alt": "가방의 붕대 설명 아래에 공통 문구인 우클릭 아이템 메뉴가 표시된다.",
        "body": "붕대의 회복량과 사용 시간은 알 수 있지만, 어떤 조작이 가능한지는 메뉴를 열어야 했습니다."
       }
      ],
      "after": {
       "title": "수치 막대와 보관 위치별 조작 안내",
       "date": "최종 빌드 · 12월",
       "image": "assets/pado-tooltip-injector.webp",
       "alt": "창고의 대형 회복 주사 설명에 회복량 +80, 사용 속도 3.5초가 막대로, 수량과 총 무게가 표시되고 아래에 빠른 이동 · 가방 안내가 보인다.",
       "body": "회복량과 사용 속도를 막대로 비교할 수 있게 하고, 수량·무게와 함께 창고에서 가능한 조작(빠른 이동 · 가방)을 설명 아래에 적었습니다.",
       "thumbnail": "assets/pado-tooltip-injector-detail.webp"
      },
      "inPlay": {
       "src": "assets/pado-bandage-after.webp",
       "thumbnail": "assets/pado-bandage-after-detail.webp",
       "title": "현장에서 같은 붕대를 발견하면",
       "caption": "11월 24일 플레이 영상의 한 장면입니다. 쓰러진 적에게서 발견한 붕대에는 ‘가져오기’가 표시됩니다.",
       "alt": "쓰러진 적의 소지품에 있는 붕대에 포인터를 올리자 가져오기 안내가 보인다."
      }
     },
     {
      "id": "quest",
      "label": "의뢰",
      "title": "방금 받은 의뢰의 목표를 같은 목록에서 확인",
      "format": "68:55",
      "body": "예전에는 의뢰를 수락하자마자 다른 탭으로 옮겨 가서 목표를 다시 찾아야 했습니다. 새로 받을 의뢰와 이미 맡은 의뢰를 한 목록에 모았습니다. 개편 후 화면은 의뢰를 수락한 뒤의 모습입니다.",
      "before": [
       {
        "title": "수락 전과 진행 중을 다른 탭에 표시",
        "date": "11월 19일 · 위젯 검증",
        "image": "assets/pado-quest-before.webp",
        "alt": "왼쪽에 수락 가능, 진행 중, 완료 탭이 있고 오른쪽에는 선택한 의뢰의 목표와 보상이 있다.",
        "body": "의뢰를 받으면 ‘수락 가능’에서 ‘진행 중’ 탭으로 가야 했습니다."
       }
      ],
      "after": {
       "title": "현재 의뢰와 완료 기록으로 구분",
       "date": "최종 빌드 · 12월",
       "image": "assets/pado-quest-final.webp",
       "thumbnail": "assets/pado-quest-final-detail.webp",
       "alt": "의뢰 화면 왼쪽 탭이 현재와 완료 두 개이고, 진행 중인 의뢰의 목표에 0/2와 2개 부족이 표시된다.",
       "body": "‘현재’에 받을 의뢰와 진행 중인 의뢰가 함께 남습니다. 수락한 의뢰는 목표별 보유량과 부족한 수량, 제출할 수 없는 이유가 같은 자리에 보입니다."
      }
     },
     {
      "id": "craft",
      "label": "제작",
      "title": "물건을 고르면 필요한 재료가 먼저 보이도록",
      "format": "4:3",
      "body": "레시피 목록과 상세를 나누고, 무엇을 만들 수 있는지 재료 수량으로 바로 판단하게 했습니다.",
      "before": [
       {
        "title": "목록과 상세가 같은 명암",
        "date": "11월 7일 · 위젯 검증",
        "image": "assets/pado-craft-before.webp",
        "alt": "경량 조끼 레시피가 선택된 어두운 목록과 상세 패널, 파란 제작 버튼.",
        "body": "목록과 재료 수량이 어두운 패널 위에 놓여 있습니다."
       }
      ],
      "after": {
       "title": "필요 재료와 부족 여부를 상세에",
       "date": "최종 빌드 · 12월",
       "image": "assets/pado-craft-after.webp",
       "alt": "샷건 설계도를 고르자 오른쪽에 성능, 필요 재료의 보유/필요 수량, 재료가 부족하다는 안내가 보인다.",
       "body": "재료마다 보유/필요 수량을 보여 주고, 부족한 재료는 빨간 숫자와 안내 문구로 알려 줍니다."
      }
     },
     {
      "id": "research",
      "label": "연구·강화",
      "title": "올릴 능력과 현재 단계를 카드에서 바로 확인",
      "format": "68:55",
      "body": "무엇을 얼마나 올렸는지 비교할 수 있도록 연구 목록을 다시 배치했습니다. 두 장 모두 최대 체력을 고른 상태입니다.",
      "before": [
       {
        "title": "원을 따라 배치한 강화 항목",
        "date": "11월 23일 · 위젯 검증",
        "image": "assets/pado-research-before.webp",
        "alt": "강화 항목 여덟 개가 원을 따라 배치되고 오른쪽에 최대 체력의 단계와 효과가 보인다.",
        "body": "원 안에서 단계를 읽고 그 아래에서 능력 이름을 확인했습니다."
       }
      ],
      "after": {
       "title": "이름과 단계를 한 카드에",
       "date": "최종 빌드 · 12월",
       "image": "assets/pado-research-after.webp",
       "alt": "두 열의 카드마다 능력 이름과 현재 단계가 표시되고 오른쪽에는 최대 체력의 다음 효과와 강화 단계가 보인다.",
       "body": "목록에서 이름과 단계를 함께 읽고, 원하는 능력을 고르면 오른쪽에서 다음 효과와 필요한 재료를 확인합니다."
      }
     },
     {
      "id": "hud",
      "label": "레이드 HUD",
      "title": "전투 중에는 선택한 무기와 잔탄이 먼저 보이도록",
      "format": "2:1",
      "body": "초기 전투 화면은 무기를 들지 않았을 때도 빈 장비 칸이 눈에 띄었습니다. 빈 칸의 배경을 줄이고 선택한 무기 옆에 장전된 탄약과 예비 탄약을 모았습니다.",
      "before": [
       {
        "title": "빈 칸도 진한 패널로 표시",
        "date": "초기 빌드 · 우측 하단 확대",
        "image": "assets/pado-ui-early.webp",
        "thumbnail": "assets/pado-hud-slots-before.webp",
        "alt": "레이드 HUD 오른쪽 아래 여러 칸에 진한 배경이 깔리고 빈 장착 칸에도 글씨가 표시된다.",
        "body": "무기를 들지 않은 상태에서도 장비 칸이 진한 바탕으로 남고, 두 칸에 ‘빈 장착칸’이 표시됐습니다."
       }
      ],
      "after": {
       "title": "빈 칸은 윤곽으로, 잔탄은 무기 옆에",
       "date": "최종 빌드 · 12월 · 우측 하단 확대",
       "image": "assets/pado-hud-enemy.webp",
       "thumbnail": "assets/pado-hud-slots-final.webp",
       "alt": "오른쪽 아래 빈 칸은 윤곽만 있고 선택한 무기 옆에 잔탄 24와 예비탄 13이 표시된다.",
       "body": "빈 칸 너머로 바닥이 보이고, 선택한 무기 왼쪽에 장전된 24발과 예비탄 13발이 함께 표시됩니다."
      }
     },
     {
      "id": "map",
      "label": "현장 지도",
      "title": "지도를 가리던 패널은 접고, 구역 이름과 탈출구를 지도 위에",
      "body": "플레이 중 길을 찾으려고 지도를 열면 의뢰 목록과 범례가 지도를 가렸습니다. 의뢰와 범례는 필요할 때 펼치게 하고, 구역 이름과 탈출구는 지도 위에 직접 적었습니다.",
      "before": [
       {
        "title": "넓은 지도 위를 덮는 정보 패널",
        "date": "11월 13일 · 지도 위젯 검증",
        "image": "assets/pado-raid-map-before.webp",
        "alt": "도시 전체 지도 좌우를 펼쳐진 의뢰 목록과 지도 기호 설명이 덮고 있다.",
        "body": "왼쪽 의뢰 목록과 오른쪽 범례가 지도 일부를 가렸습니다."
       }
      ],
      "after": {
       "title": "구역 이름이 적힌 전체 지도에서 시작",
       "date": "최종 빌드 · 12월",
       "image": "assets/pado-raid-map-final.webp",
       "alt": "도시 전체 지도 위에 구역 이름과 탈출구 표식, 내 위치 화살표가 있고 의뢰와 범례는 접혀 있다.",
       "body": "레이드에서 처음 열면 탈출구가 모두 보이는 전체 지도가 뜨고, 다음부터는 닫을 때 보던 위치와 배율로 열립니다. ‘내 위치’를 누르면 내 화살표로 돌아옵니다."
      }
     },
     {
      "id": "settings",
      "label": "화면 설정",
      "title": "설명 패널이 차지하던 자리를 비워 목록을 중앙에",
      "body": "설정을 바꿀 때마다 오른쪽 절반을 설명에 쓰던 구성을 정리했습니다. 두 장은 같은 화면 모드 항목을 가리킨 모습입니다.",
      "before": [
       {
        "title": "오른쪽에 항상 열려 있는 설명",
        "date": "11월 17일 · 설정 위젯 검증",
        "image": "assets/pado-settings-before.webp",
        "alt": "왼쪽의 화면 모드 행이 선택되어 있고 오른쪽 큰 패널에는 해당 옵션의 설명이 적혀 있다.",
        "body": "한 항목의 짧은 설명을 읽기 위해 화면 오른쪽에 고정된 패널을 사용했습니다."
       }
      ],
      "after": {
       "title": "설정 목록에 집중하는 배치",
       "date": "11월 27일 · 설정 위젯 검증",
       "image": "assets/pado-settings-after.webp",
       "alt": "가운데 설정 목록에서 화면 모드 행이 강조되고 양옆은 비어 있다.",
       "body": "목록을 가운데 놓고 가리킨 행을 강조했습니다. 자세한 설명은 항목별 도움말로 옮겼습니다."
      }
     }
    ]
   },
   "homeRole": "팀장·PM · 전체 기획(개발 중반까지) · 게임 UI 전반과 전투 HUD 개발",
   "overview": "1~4명이 지하 정거장에서 다른 차원으로 출격해 도시의 생존에 필요한 물자를 회수하는 협동 슈팅 게임입니다.",
   "summary": "개발 중반까지 전체 기획을 맡았고, 이후 출격 준비부터 전투와 귀환까지 이어지는 게임 UI를 개발했습니다.",
   "headline": "출격 전 준비부터, 돌아온 뒤의 정리까지.",
   "role": "팀장·PM · 전체 기획(개발 중반까지) · 게임 UI 전반과 전투 HUD 개발",
   "number": "01",
   "intro": "1~4명이 정거장에서 다른 차원으로 출격해 물자를 회수하는 TPS 협동 익스트랙션 게임입니다. 기획·PM으로 시작해, 개발 중반부터 게임 UI 전반을 맡았습니다.",
   "cover": "assets/pado-ui-feature.webp",
   "period": "2026.10.01 – 2026.12.10",
   "team": "5명 · 개발자 캠프(전원 개발)",
   "env": "Unreal Engine 5.8 · C++ · UMG(MVVM)",
   "roles": [
    "팀장·PM, 개발 중반까지 전체 기획",
    "정거장·인벤토리·상점·제작·연구·의뢰 등 게임 UI 전반(중반에 넘겨받아 개편)",
    "레이드 HUD·지도·결과 화면과 갱신 비용 최적화",
    "의뢰 판정, 인벤토리 명령, 전리품 배치 규칙",
    "영상 모션캡처로 회복·투척 동작 제작",
    "튜토리얼 진행 시스템, 메인 메뉴 개편, 패키징 빌드 마감"
   ],
   "stats": [
    {
     "value": "11개 화면",
     "label": "UI 개편 전후",
     "href": "#ui-evolution"
    },
    {
     "value": "71~76%↓",
     "label": "HUD 갱신 CPU 시간",
     "href": "#trouble-hud"
    },
    {
     "value": "715 / 1,356",
     "label": "내 커밋 / 팀 전체 (병합 제외, 팀 내 최다)"
    }
   ],
   "architecture": {
    "title": "구조와 담당 범위",
    "notes": [
     {
      "title": "화면과 상태 분리",
      "problem": "인벤토리 화면 하나가 배치·입력·서버 요청과 응답 대기까지 맡아, 배치를 고치면 요청 처리까지 흔들렸습니다.",
      "solution": "UPDInventoryViewModel이 표시 자료와 요청을 맡고, 위젯 블루프린트는 그리기만 하도록 나눴습니다."
     },
     {
      "title": "판정은 한 곳에서",
      "problem": "의뢰 완료 여부를 상인 화면·지도·알림·서버 제출이 각자 계산해 화면마다 결과가 달랐습니다.",
      "solution": "PDQuestEvaluation 하나가 목표별 현재량과 제출 가능 여부를 만들고, 서버와 모든 화면이 같은 결과를 읽습니다."
     },
     {
      "title": "바뀐 값만 갱신",
      "problem": "레이드 HUD가 값이 그대로여도 매 프레임 위젯을 이름으로 찾고 같은 값을 다시 적용했습니다.",
      "solution": "위젯 참조를 한 번만 연결하고, 마지막 표시값과 다를 때만 반영합니다."
     },
     {
      "title": "디자인은 위젯 블루프린트에",
      "problem": "C++가 색과 크기를 덮어써 디자이너에서 고친 배치가 실행하면 되돌아갔습니다.",
      "solution": "공용 테마(PDUITheme)는 역할별 색만 제공하고, 배치와 연출 수치는 WBP가 갖도록 적용 순서를 정리했습니다."
     }
    ],
    "nodes": [
     {
      "id": "session",
      "col": 1,
      "row": 1,
      "cls": "Core/Session · Profile",
      "title": "세션 · 프로필",
      "desc": "방 생성·참가, 저장 슬롯, 프로필 동기화",
      "owner": "team"
     },
     {
      "id": "ui",
      "col": 2,
      "row": 1,
      "cls": "UPDInventoryViewModel 외",
      "title": "UI · 뷰모델",
      "desc": "정거장 홈, 인벤토리, 상점·제작·연구·의뢰, 지도, 설정",
      "owner": "me"
     },
     {
      "id": "inv",
      "col": 3,
      "row": 1,
      "cls": "UPDInventoryComponent",
      "title": "서버 인벤토리",
      "desc": "아이템 명령 검증과 반영. 버리기·일괄 보관·의뢰 거래 경로를 맡음",
      "owner": "part"
     },
     {
      "id": "raid",
      "col": 1,
      "row": 2,
      "cls": "APDRaidGameMode",
      "title": "출격 · 탈출 흐름",
      "desc": "목적지 동기화, 탈출 확정, 결과 정산과 정거장 귀환",
      "owner": "part"
     },
     {
      "id": "hud",
      "col": 2,
      "row": 2,
      "cls": "UPDRaidHUDWidget",
      "title": "레이드 HUD",
      "desc": "무기·탄약, 조준점, 피격 방향, 아군·적 표식, 관전",
      "owner": "me"
     },
     {
      "id": "quest",
      "col": 3,
      "row": 2,
      "cls": "PDQuestEvaluation",
      "title": "의뢰 판정",
      "desc": "목표 진행, 제출 가능 여부, 보상 공간, 거절 사유",
      "owner": "me"
     },
     {
      "id": "loot",
      "col": 1,
      "row": 3,
      "cls": "UPDLootPlacementComponent",
      "title": "전리품 배치",
      "desc": "상자 후보 지점 추첨, 구역별 총량 분배",
      "owner": "me"
     },
     {
      "id": "tutorial",
      "col": 2,
      "row": 3,
      "cls": "UPDTutorialSubsystem",
      "title": "튜토리얼",
      "desc": "첫 실행 판정, 무전 대사 표, 자막·키 안내·목표 마커",
      "owner": "me"
     },
     {
      "id": "combat",
      "col": 3,
      "row": 3,
      "cls": "Character · AbilitySystem · AI",
      "title": "캐릭터 · 전투 · AI",
      "desc": "이동·사격·어빌리티, 경비대·좀비·보스 행동",
      "owner": "team"
     }
    ],
    "edges": [
     {
      "from": "session",
      "to": "ui",
      "label": "프로필 · 방 정보"
     },
     {
      "from": "ui",
      "to": "inv",
      "label": "이동 요청 · 결과",
      "both": true
     },
     {
      "from": "inv",
      "to": "quest",
      "label": "제출 · 보상 거래"
     },
     {
      "from": "raid",
      "to": "hud",
      "label": "탈출 · 결과 상태"
     },
     {
      "from": "quest",
      "to": "hud",
      "label": "목표 · 알림"
     },
     {
      "from": "raid",
      "to": "loot",
      "label": "레이드 시작 시 배치"
     },
     {
      "from": "tutorial",
      "to": "hud",
      "label": "자막 · 키 안내"
     },
     {
      "from": "combat",
      "to": "quest",
      "label": "처치 이벤트"
     }
    ]
   },
   "features": [
    {
     "id": "inventory-mvvm",
     "title": "인벤토리의 상태와 요청을 뷰모델로 분리",
     "goal": "인벤토리 화면 하나가 배치, 입력, 서버 요청과 응답 대기까지 맡고 있어 배치만 고쳐도 요청 처리가 흔들렸습니다. UI 담당을 넘겨받은 뒤 화면을 계속 바꿔야 했기 때문에, 화면을 고쳐도 요청 흐름은 안전하게 유지되는 구조가 필요했습니다.",
     "design": "UPDInventoryViewModel이 표시 자료와 이동 요청을 맡고, 위젯은 뷰모델 값을 그리기만 합니다. 요청마다 ID를 붙여 대기 중에는 새 요청을 받지 않고, 리슨 서버 호스트처럼 SubmitCommand 도중에 응답이 먼저 와도 현재 요청의 결과만 처리합니다. 같은 구조를 NPC 가방·창고 패널에도 적용했습니다.",
     "result": "이후 11개 화면을 개편하는 동안 배치와 스타일을 여러 번 바꿨지만 서버 요청 흐름은 그대로 유지됐습니다. 요청 실패 시 화면을 되돌리는 경로도 뷰모델 한 곳에서 처리합니다.",
     "code": {
      "file": "PDInventoryViewModel.cpp",
      "source": "bool UPDInventoryViewModel::Submit(const FPDInventoryCommand& Command)\n{\n\tif (IsRequestPending())\n\t{\n\t\tShowStatus(PDInventoryUI::GetText(TEXT(\"Status.Pending\")));\n\t\treturn false;\n\t}\n\tSynchronousResults.Reset();\n\tint32 RequestId;\n\t{\n\t\tTGuardValue<bool> Submitting(bSubmitting, true);\n\t\tRequestId = Commands->SubmitCommand(Command);\n\t}\n\tPendingRequestId = RequestId;\n\t// 리슨 서버 호스트는 SubmitCommand 도중 응답할 수 있다.\n\t// 반환된 ID를 먼저 저장한 뒤 쌓인 응답을 처리한다.\n\tconst auto Completed = MoveTemp(SynchronousResults);\n\tfor (const auto& Result : Completed) HandleCommandCompleted(Result);\n\tPublishPending();\n\treturn true;\n}"
     },
     "summary": "화면을 여러 번 갈아엎어도 서버 요청 흐름은 그대로 유지되는 구조"
    },
    {
     "id": "inventory-commands",
     "title": "보관함이 달라도 같은 계획·검증·반영 경로로",
     "goal": "가방·장비·창고·상자·시체마다 버리기, 나누기, 장착 처리가 따로 구현되어 있어, 공간이 모자랄 때 일부만 옮겨지거나 물건이 사라질 수 있었습니다. 어느 보관함에서 실행해도 전부 되거나 전부 안 되게 만드는 것이 목표였습니다.",
     "design": "팀원이 만든 서버 인벤토리의 계획 후 반영 방식을 정거장 버리기와 창고·상자·시체 명령까지 넓혔습니다. 서버가 현재 상태의 사본(Plan)에 먼저 적용해 보고, 장비 안의 수납품과 넘친 물건까지 모두 들어갈 때만 인벤토리와 휴지통을 함께 반영(Commit)합니다. 요청에 담긴 기대 아이템 ID·수량이 다르면 오래된 요청으로 거절합니다. 의뢰 제출은 가방 → 창고 → 안전 주머니 순으로 소모하고, 보상 공간 미리보기와 실제 반영이 같은 계획을 씁니다.",
     "result": "공간 부족·오래된 요청·닫힌 보관함에서는 아무것도 바뀌지 않고 사유만 화면에 돌아옵니다. 정거장 버리기 경로를 포함한 기능 검사 170개가 통과했습니다.",
     "image": {
      "src": "assets/pado-inventory-direct-sale.webp",
      "alt": "창고와 장비·가방 두 패널로 나뉜 인벤토리 화면"
     },
     "code": {
      "file": "PDInventoryDiscard.cpp",
      "source": "// 요청이 본 아이템과 지금 아이템이 다르면 오래된 요청으로 거절\nif (!Source || Source->InstanceId != Command.ExpectedSourceId\n\t|| Source->Quantity != Command.ExpectedSourceQuantity)\n{\n\tResult.Status = EPDInventoryCommandStatus::Stale;\n\treturn Result;\n}\n\nFPDInventoryReplicatedState Plan = State;          // 사본에 먼저 적용\nResult.ContainerResult = From.TryRemove(Command.SourceSlot, Quantity, Removed);\n...\nResult.ContainerResult =\n\tPlanStationTrashItems(Discarded, Trash, TrashPlan, Command.TargetSlot);\nif (Result.ContainerResult != EPDItemContainerResult::Success)\n{\n\tResult.Status = EPDInventoryCommandStatus::StationTrashFull;\n\treturn Result;                                  // 아무것도 바뀌지 않음\n}\n// 전부 들어갈 때만 인벤토리와 휴지통을 함께 반영\nCommitState(MoveTemp(Plan), [&] { Trash->ServerCommitContainer(MoveTemp(TrashPlan)); });"
     },
     "summary": "어느 보관함에서 실행해도 전부 되거나 전부 안 되는 아이템 명령"
    },
    {
     "id": "raid-hud",
     "title": "레이드 HUD는 바뀐 값만 화면에 반영",
     "goal": "레이드 HUD가 값이 그대로여도 매 프레임 위젯을 이름으로 찾고 같은 텍스트·이미지를 다시 적용해, 전투 중 불필요한 갱신 비용이 쌓였습니다. 값이 바뀐 순간에만 화면을 갱신하는 것이 목표였습니다.",
     "design": "HUD를 편집 가능한 UMG 위젯으로 옮긴 뒤, 위젯 참조를 생성 시 한 번만 연결하고 마지막 표시값과 다를 때만 적용하도록 바꿨습니다. 전리품 안내 탐색은 초당 30회로 제한하고, 피격 방향 표시는 그리기 비용을 줄였습니다. 같은 HUD에 무기별 동적 조준점, 피격 방향, 기절한 아군의 방위·거리, 시야 안 적 표식을 더했습니다.",
     "result": "무기·탄약·탈출 표시 갱신 CPU 시간 중앙값이 71.2~76.2% 줄었습니다. 같은 장면을 변경 전후로 계측해 비교했습니다.",
     "image": {
      "src": "assets/pado-hud-hit.webp",
      "alt": "레이드 HUD에 피격 방향과 무기·탄약 표시가 보이는 화면"
     },
     "code": {
      "file": "PDRaidHUDEquipment.cpp",
      "source": "void ShowIfChanged(UWidget* Widget, bool bVisible)\n{\n\tconst auto Visibility = bVisible\n\t\t? ESlateVisibility::HitTestInvisible : ESlateVisibility::Collapsed;\n\tif (Widget && Widget->GetVisibility() != Visibility)\n\t\tWidget->SetVisibility(Visibility);\n}\n\nvoid SetCountIfChanged(UTextBlock* Widget, TOptional<int32>& Displayed, int32 Count)\n{\n\tif (!Widget || (Displayed.IsSet() && Displayed.GetValue() == Count)) return;\n\tSetTextIfChanged(Widget, FText::AsNumber(Count));\n\tDisplayed = Count;\n}"
     },
     "summary": "값이 바뀔 때만 갱신해 HUD 갱신 CPU 시간 71~76% 감소",
     "images": [
      {
       "src": "assets/pado-hud-final.webp",
       "alt": "무기를 들지 않은 레이드 HUD. 상단 방위, 상자 열기 안내, 지도와 플래시라이트 키 안내, 윤곽만 남은 빈 칸이 보인다."
      }
     ]
    },
    {
     "id": "station-flow",
     "title": "정거장 홈에서 정비와 출격을 한 화면에",
     "goal": "제작하려면 대장장이에게, 출격하려면 출격문까지 걸어가야 했고 팀원의 준비 상태도 알기 어려웠습니다. 정비부터 출격까지 한 화면에서 끝내는 것이 목표였습니다.",
     "design": "정거장을 메뉴형 홈으로 바꿔 상인·의뢰·목적지·원정대 준비 상태를 한 화면에 모았습니다. 메뉴로 NPC 서비스에 들어갈 때도 서버가 접근 가능 여부를 검증하고, 방장이 고른 목적지와 각자의 준비 상태는 서버 확정값을 받아 모든 참가자에게 같이 보입니다.",
     "result": "같은 화면에서 정비하고 출격합니다. 탈출은 서버가 확정한 뒤 결과 화면을 거쳐 정거장으로 돌아오며, 목적지 선택과 준비 동기화는 회귀 검사로 확인합니다.",
     "image": {
      "src": "assets/pado-station-after.webp",
      "alt": "원형 게이트 왼쪽에 의뢰, 오른쪽에 팀원 준비 상태와 목적지, 준비 버튼이 있는 정거장 홈"
     },
     "summary": "걸어 다니며 하던 정비와 출격을 메뉴형 홈 한 화면으로",
     "images": [
      {
       "src": "assets/pado-result-final.webp",
       "alt": "탈출 성공 결과 화면. 생존 시간과 처치 수, 가져온 물품, 정거장으로 복귀 버튼이 있다."
      }
     ]
    },
    {
     "id": "quest-eval",
     "title": "서버 제출과 모든 화면이 같은 의뢰 판정을 읽도록",
     "goal": "의뢰를 낼 수 있는지를 상인 버튼, NPC 이름표, 지도, 저널, 진행 알림, 서버 제출이 각자 계산했습니다. 화면에는 완료 가능으로 보이는데 서버가 거절하는 일이 생겨, 판정을 하나로 모아야 했습니다.",
     "design": "PDQuestEvaluation이 의뢰 하나의 목표별 현재량·요구량, 제출 가능 여부, 보상 공간, 불가 사유를 한 결과로 만듭니다. 서버 제출은 같은 판정에서 만든 거래를 그대로 반영하고, 거절 사유(QuestBlockReason)는 소유 클라이언트에 전달합니다. 보스 처치는 마지막 한 발과 상관없이 같은 레이드 파티 전원에게 인정되게 했습니다.",
     "result": "상인·지도·저널·알림이 같은 목표 배열을 읽어 화면마다 진행도가 어긋나지 않습니다. 공통 판정 도입 뒤 통합 회귀 검사 411개가 통과했습니다.",
     "code": {
      "file": "PDQuestEvaluation.h",
      "source": "/** 값 스냅샷만 담는다. UI, 저장, RPC, 인벤토리 포인터는 갖지 않는다. */\nstruct FPDQuestGoalProgress\n{\n\tFName Id;\n\tint32 Current = 0;\n\tint32 Required = 0;\n\tbool bKnown = false;\n\tbool bMet = false;\n};\n\nstruct FPDQuestEvaluation\n{\n\tbool bAccepted = false;\n\tbool bCompleted = false;\n\tbool bGoalsMet = false;\n\tbool bReadyToSubmit = false;   // 조건과 보상 공간이 모두 맞음\n\tbool bCanSubmit = false;       // 지금 열린 상인까지 고려\n\tEPDQuestBlockReason Reason = EPDQuestBlockReason::UnknownQuest;\n\tTArray<FPDQuestGoalProgress> Goals;        // 상인·지도·알림이 같은 배열을 읽음\n\tFPDInventoryServiceTransaction Submission; // 서버 제출이 그대로 반영\n};"
     },
     "summary": "서버와 상인·지도·알림이 같은 판정을 읽어 화면과 결과가 어긋나지 않게",
     "image": {
      "src": "assets/pado-quest-final.webp",
      "alt": "진행 중인 의뢰의 목표에 현재량 0/2와 부족 수량, 제출 불가 사유가 표시된 의뢰 화면"
     }
    },
    {
     "id": "ui-theme",
     "title": "공용 테마와 위젯 블루프린트가 주인인 디자인",
     "goal": "화면마다 색이 하드코딩되어 있고 C++가 크기와 연출 수치를 덮어써, 디자이너에서 고친 화면이 실행하면 되돌아갔습니다. 11개 화면을 한 사람이 빠르게 고치려면 디자인을 한 곳에서 바꿀 수 있어야 했습니다.",
     "design": "이전 UI 담당 팀원이 만든 공용 테마(PDUITheme)를 역할별 팔레트(기본 버튼, 밝은 면·어두운 면, 선택 테두리, HUD 슬롯)로 다시 정리하고 PDButtonBase와 CommonUI 스타일이 이를 읽게 했습니다. 배치·화면 배율·연출 수치는 위젯 블루프린트가 갖고, 코드는 지정이 없을 때만 공용 값을 씁니다. 진행 바(UPDProgressBar)와 키 안내(UPDKeyHintWidget)는 공용 부품으로 만들었습니다.",
     "result": "강조색을 줄인 무채색 테마로 바꿀 때 화면별 수정 없이 팔레트만 고쳤습니다. 호버 크기, 저해상도 메뉴, 공용 슬롯 색 연결은 UI 회귀 검사로 확인합니다.",
     "images": [
      {
       "src": "assets/pado-shop-after.webp",
       "alt": "무채색 테마가 적용된 상점 구매 화면"
      },
      {
       "src": "assets/pado-craft-after.webp",
       "alt": "같은 테마와 슬롯 부품을 쓰는 제작 화면"
      }
     ],
     "summary": "팔레트만 바꾸면 모든 화면이 함께 바뀌는 공용 테마"
    },
    {
     "id": "loot-points",
     "title": "레이드마다 달라지는 상자 위치와 지켜지는 총량",
     "goal": "상자가 고정 위치에 놓여 두 번째 판부터는 동선이 같아졌습니다. 위치와 내용물은 매번 달라지되, 지역 전체에 풀리는 물자 총량은 기획한 값에서 벗어나지 않게 해야 했습니다.",
     "design": "팀원이 만든 서버 상자 배치 컴포넌트를 넓혀, 레벨에 후보 지점 300여 개를 두고 인원별 개수(1~4인 110/140/170/200개)만큼 추첨합니다. 보장 지점을 먼저 넣고, 나머지는 섞은 뒤 최소 간격(4m)을 지키며 고릅니다. 내용물은 구역 총량을 무작위 묶음으로 나누고, 탄약은 탄창 용량의 배수로만 나눕니다. 지형과 겹치면 3~22cm 비켜 놓고 안 되면 예비 지점으로 바꿉니다.",
     "result": "바스타티아 1인 플레이에서 110개가 모두 생성됐고(12개 비켜 놓음, 막힌 3곳은 지점 교체), 1~4인 × 시드 32개 검사에서 재료 총량이 보존됐습니다.",
     "image": {
      "src": "assets/pado-loot-prompt.webp",
      "alt": "레이드 중 전리품 위치 표시와 상호작용 안내가 보이는 화면"
     },
     "code": {
      "file": "PDRaidLootDefinition.cpp",
      "source": "for (int32 I = 0; I < Locations.Num(); ++I)\n{\n\t// 보장 지점은 먼저 넣는다\n\tif (Guaranteed.IsValidIndex(I) && Guaranteed[I])\n\t{\n\t\tif (OutIndices.Num() < Count) OutIndices.Add(I);\n\t}\n\telse Rest.Add(I);\n}\nfor (int32 I = Rest.Num() - 1; I > 0; --I) Rest.Swap(I, Random.RandRange(0, I));\n\nconst double MinSq = FMath::Square(FMath::Max(0.0, MinSpacingCm));\nTArray<int32> Skipped;\nfor (const int32 Index : Rest)\n{\n\tif (OutIndices.Num() >= Count) break;\n\tconst bool bCrowded = MinSq > 0.0 && OutIndices.ContainsByPredicate(\n\t\t[&](const int32 Taken)\n\t\t{\n\t\t\treturn FVector::DistSquared(Locations[Taken], Locations[Index]) < MinSq;\n\t\t});\n\tif (bCrowded) Skipped.Add(Index); else OutIndices.Add(Index);\n}\n// 지점이 모자라면 간격 조건을 풀어 채운다\nfor (const int32 Index : Skipped)\n{\n\tif (OutIndices.Num() >= Count) break;\n\tOutIndices.Add(Index);\n}"
     },
     "summary": "후보 300여 곳에서 매 판 추첨하되 지역 물자 총량은 그대로"
    },
    {
     "id": "video-mocap",
     "title": "직접 찍은 영상으로 만든 회복·투척 동작",
     "goal": "수류탄은 갈고리 시전 동작을 임시로 빌려 쓰고 있었고, 회복 아이템은 쓰는 동안 아무 동작이 없었습니다. 팀에 애니메이터가 없어, 맞는 동작을 직접 만들어야 했습니다.",
     "design": "동작을 직접 연기해 촬영하고, 영상에서 추출한 모션을 플레이어 스켈레톤용 시퀀스와 몽타주로 만들었습니다(수류탄 견착·투척, 붕대, 회복 주사). 붕대는 손이 겹치고 뚫리는 문제가 계속 남아, 주사를 꽂는 동작으로 바꾸고 아이템도 회복 주사로 교체했습니다. 최종 빌드에는 수류탄과 회복 주사 두 가지가 들어갔습니다. 회복 주사는 상체 슬롯에만 재생해 걸으면서 써도 다리는 걷는 동작을 유지합니다. 팀원이 만든 시간 행동 어빌리티(PDGA_TimedAction)에 재생 규칙을 더해, 사용 시간이 연구로 줄어도 동작이 딱 한 번 재생되도록 재생률을 사용 시간에 맞추고, 서버 전용 행동이라 캐릭터의 애니메이션 상태로 모든 화면에 전달합니다. 다 쓴 주사기는 노티파이 구간에서 손 위치의 물리 사본으로 던집니다.",
     "result": "플레이해 보고 구간별로 다시 맞췄습니다. 수류탄은 손을 떠나는 순간을 0.767초에서 0.317초로 앞당겼고, 회복 주사는 바늘이 들어가는 순간(동작의 29% 지점)에 소리가 나도록 노티파이를 옮겼습니다.",
     "code": {
      "file": "PDGA_TimedAction.cpp",
      "source": "// 사용 시간(연구 보정 포함) 동안 몽타주가 딱 한 번 재생되게 한다.\n// 회복 시간이 줄면 동작도 같이 빨라져 완료 순간과 동작 끝이 맞는다.\nconst float PlayRate =\n\tMontage->GetPlayLength() / (Montage->RateScale * Duration);\nUseMontageToken = Character->PlayAnimationMontage(\n\tTEXT(\"TimedAction\"), Montage, PlayRate, bFullBody);\n\n// 시작 소리는 몽타주의 \"PD Use Sound\" 노티파이 위치(0~1)에 맞춰 낸다\nconst float StartSoundDelay =\n\tDuration * UPDAnimNotify_UseSound::FindFraction(UseMontage);"
     },
     "summary": "애니메이터 없이, 직접 연기한 영상으로 회복·투척 동작 제작",
     "videos": [
      {
       "src": "assets/mocap-grenade.mp4",
       "poster": "assets/mocap-grenade.webp",
       "alt": "수류탄 투척을 직접 연기한 영상과 게임 캐릭터에 적용한 결과 비교",
       "caption": "수류탄 견착과 투척. 왼쪽은 직접 촬영한 영상(얼굴과 배경은 가렸습니다), 오른쪽은 같은 동작을 게임 캐릭터에 적용한 결과입니다."
      },
      {
       "src": "assets/mocap-injector.mp4",
       "poster": "assets/mocap-injector.webp",
       "alt": "회복 주사 동작을 직접 연기한 영상과 게임 캐릭터에 적용한 결과 비교",
       "caption": "회복 주사 사용 동작"
      },
      {
       "src": "assets/mocap-bandage.mp4",
       "poster": "assets/mocap-bandage.webp",
       "alt": "붕대 감는 동작을 직접 연기한 영상과 게임 캐릭터에 적용한 결과 비교",
       "caption": "붕대 사용 동작(11월 제작). 손이 겹치고 뚫리는 문제로 회복 주사 동작으로 바꿔, 최종 빌드에는 쓰지 않습니다."
      }
     ]
    },
    {
     "id": "finishing",
     "title": "첫 실행부터 레이드까지 이어지는 튜토리얼과 메인 메뉴",
     "goal": "처음 실행한 사람이 설명 없이 조작을 배우고, 정거장을 거쳐 레이드까지 막힘없이 가야 했습니다. 대사와 음성은 마감 직전까지 바뀌기 때문에 레벨을 건드리지 않고 고칠 수 있어야 했습니다.",
     "design": "UPDTutorialSubsystem이 PC 설정에 완료 기록을 두고 첫 실행에만 튜토리얼 맵으로 보냅니다. 무전 대사는 DataTable 행(자막·음성·키 안내·다음 줄 조건)으로 관리하고 트리거는 대사 ID만 가집니다. 키 안내는 플레이어가 재설정한 키를 그대로 보여 주고, 창 열기·퀵슬롯 등록·아이템 사용 같은 조건이 채워지면 다음 줄로 넘어갑니다. 튜토리얼 맵과 컷신은 팀원이 만들었고, 저는 진행 시스템·대사·HUD와 트리거 배치를 맡았습니다. 메인 메뉴는 팀원이 만든 화면의 배경을 정거장 3D 장면으로 바꾸고 튜토리얼 다시 하기를 넣었습니다.",
     "result": "패키징 빌드에서 튜토리얼 → 메인 메뉴 → 정거장 → 레이드가 이어집니다. 첫 실행 판정은 조건별 자동 검사로 확인하고, ESC 메뉴의 건너뛰기와 쓰러졌을 때 처음부터 다시 시작하는 흐름을 넣었습니다.",
     "images": [
      {
       "src": "assets/pado-tutorial.webp",
       "alt": "튜토리얼에서 오퍼레이터 무전 자막과 키 안내, 목표 마커가 보이는 화면"
      },
      {
       "src": "assets/pado-main-menu.webp",
       "alt": "정거장 3D 장면을 배경으로 한 메인 메뉴"
      }
     ],
     "code": {
      "file": "PDTutorialLine.h",
      "source": "/** 이 줄을 언제 끝내고 다음 줄로 넘어가는가. */\nenum class EPDTutorialLineAdvance : uint8\n{\n\tTimed,             // 자막 시간이 지나면\n\tWindowOpened,      // 창(가방 등)이 열리면\n\tQuickslotAssigned, // 아이템이 퀵슬롯에 등록되면\n\tWindowClosed,      // 열린 창이 모두 닫히면\n\tItemUsed           // 아이템 수가 줄면(사용하면)\n};\n\n/**\n * 무전 대사 한 줄이다. 자막과 음성, 함께 띄울 키 안내를 묶는다.\n * 대사 DataTable의 행이며 행 이름이 대본 id(T01, T10a 등)다.\n * 트리거는 id만 가지므로 대본·음성을 바꿀 때 레벨을 건드리지 않는다.\n */"
     },
     "summary": "대본을 표로 관리해 레벨을 건드리지 않고 고치는 첫 실행 튜토리얼"
    }
   ],
   "planning": {
    "title": "기획 · PM",
    "body": "5인 개발자 팀에서 기획과 PM으로 시작했습니다. 큰 방향이 잡힌 뒤에는 세부 기획을 각 담당자가 정하거나 저와 논의해 정하도록 나눴습니다.",
    "items": [
     {
      "title": "돌아갈까, 더 들어갈까",
      "body": "바로 탈출하면 회수한 재료로 장비를 만들고, 더 들어가면 가방 속 물자까지 잃을 수 있게 설계했습니다."
     },
     {
      "title": "지역마다 다른 탐색",
      "body": "첫 지역은 경비대의 시야를 피하는 도시, 다음 지역은 총성이 좀비를 부르는 폐허로 기획했습니다."
     },
     {
      "title": "함께 쓰는 진행 규칙",
      "body": "보스를 함께 잡으면 마지막 한 발과 상관없이 파티원 모두에게 처치를 인정하도록 정했습니다."
     },
     {
      "title": "기획서는 함께 읽기",
      "body": "개별 기획서를 작업자와 함께 읽으며 이해를 맞추자 기획과 구현이 어긋나는 일이 줄었습니다."
     }
    ]
   },
   "troubleshooting": [
    {
     "id": "hud",
     "title": "레이드 HUD의 반복 갱신 비용",
     "metric": "71.2~76.2%",
     "metricLabel": "대상 HUD 갱신 CPU 시간 중앙값 감소",
     "problem": "교전 중 HUD가 값이 그대로여도 매 프레임 위젯을 이름으로 찾고, 같은 텍스트와 이미지를 다시 적용했습니다.",
     "cause": "갱신 구간별로 CPU 시간을 재 보니, 값 계산보다 같은 값을 위젯에 반복 적용하는 비용이 대부분이었습니다.",
     "fix": "위젯 참조를 한 번만 연결해 재사용하고, 마지막 표시값과 다를 때만 SetText·SetVisibility를 호출하도록 바꿨습니다.",
     "result": "무기·탄약·탈출 표시 구간의 CPU 시간 중앙값이 71.2~76.2%, HUD 전체로는 36~40% 줄었습니다.",
     "details": {
      "conditions": "2026.11.19 · 로컬 1인 레이드 PIE · Win64 DebugGame. 준비 180프레임 후 상황별 300프레임을 기록했습니다.",
      "caption": "프레임당 대상 CPU 시간 · µs · 변경 전 → 후",
      "head": [
       "상황",
       "중앙값",
       "P95"
      ],
      "rows": [
       [
        "무기 장착 대기",
        "498.85 → 118.55",
        "741.00 → 160.00"
       ],
       [
        "탄종 목록 탐색",
        "478.65 → 116.65",
        "734.20 → 163.30"
       ],
       [
        "탈출·무기 전환",
        "439.05 → 126.45",
        "558.40 → 173.90"
       ]
      ],
      "images": [
       {
        "src": "assets/pado-hud-performance.png",
        "label": "세 가지 상황의 HUD 갱신 CPU 비용 전후 비교"
       },
       {
        "src": "assets/pado-hud-weapon-swap.png",
        "label": "무기 슬롯 전환과 복귀 검사"
       },
       {
        "src": "assets/pado-hud-checks.png",
        "label": "탄종 선택과 탈출 진행률 검사"
       }
      ]
     }
    },
    {
     "id": "hitch",
     "title": "적을 처치할 때마다 게임이 멈춤",
     "metric": "멈춤 → 없음",
     "metricLabel": "체감으로 발견 · 에디터에서 확인",
     "problem": "적을 처치하는 순간마다 게임이 눈에 띄게 멈췄습니다. 플레이 중 체감으로 발견해 원인 조사를 시작했습니다. 조사 기록에는 1.7~3.5초로 남아 있지만 직접 계측한 값은 아닙니다.",
     "cause": "의뢰의 처치 목표 판정이 처치마다 대상 블루프린트 클래스를 LoadSynchronous()로 동기 로드했습니다.",
     "fix": "이미 메모리에 있는 클래스만 확인하는 Get()으로 바꿨습니다. 메모리에 없는 클래스는 맵에 살아 있는 적일 수 없으므로 판정 결과는 같습니다.",
     "result": "판정 결과는 같고, 에디터에서 처치 순간 멈춤이 사라진 것을 확인했습니다. 패키징 빌드에서 시간을 따로 재지는 않았습니다.",
     "code": {
      "file": "PDServiceQuestObjectives.cpp",
      "source": "- if (... || !Enemy.IsA(Target->ActorClass.LoadSynchronous()) || ...) continue;\n+ if (!Target || Target->Type != EPDQuestObjectiveType::Kill\n+     || Target->ActorClass.IsNull()) continue;\n+ // 처치마다 대상 BP를 동기 로드하면 1.7~3.5초 멈춘다.\n+ // 메모리에 없는 클래스는 맵에 살아 있는 적일 수 없어 판정이 같다.\n+ const UClass* TargetClass = Target->ActorClass.Get();\n+ if (!TargetClass || !Enemy.IsA(TargetClass)\n+     || (Target->bPlacedActorOnly && PlacedId != Id)) continue;"
     }
    },
    {
     "id": "profile-save",
     "title": "적을 처치할 때마다 프로필 전체를 저장",
     "metric": "40회 → 1회",
     "metricLabel": "처치 40회 기준 프로필 저장 횟수(자동 검사)",
     "problem": "연속 전투 중 화면 우측 상단의 저장 표시가 계속 떴고, 처치·방문마다 저장 RPC와 프로필 직렬화가 반복됐습니다.",
     "cause": "의뢰 진행이 바뀔 때마다 컨트롤러가 0.5초 타이머로 개인 프로필 전체의 체크포인트를 만들었고, 처치 이력도 진행 변경에 포함됐습니다.",
     "fix": "레이드 안에서는 진행을 서버 캐시에만 기록하고 자동 저장 타이머를 해제했습니다. 탈출·사망·나가기의 기존 체크포인트가 최신 진행을 함께 저장합니다.",
     "result": "탈출·사망 각각 처치 40회를 넣은 검사에서 추가 저장은 0건, 결과 저장 1건에 진행 40회가 보존됐습니다. 실제 전투 프레임 시간은 따로 재지 않았습니다.",
     "code": {
      "file": "PDPlayerController.cpp",
      "source": "+ if (GetWorld()->GetAuthGameMode<APDRaidGameMode>())\n+ {\n+ \t// 전투 중 진행은 서버 캐시에 둔다. 탈출·사망·나가기의 체크포인트가\n+ \t// 이미 함께 저장하므로, 처치 한 번이 프로필 전체를 직렬화하면 안 된다.\n+ \tbQuestProgressSavePending = false;\n+ \tGetWorldTimerManager().ClearTimer(QuestProgressSaveTimer);\n+ \treturn;\n+ }"
     }
    },
    {
     "id": "texture-memory",
     "title": "작은 아이콘이 차지하던 텍스처 메모리",
     "metric": "78 → 24 MiB",
     "metricLabel": "대상 UI 텍스처 18개의 상주 메모리",
     "problem": "정거장에서 텍스처 스트리밍 풀 초과 경고가 떴고, 화면에 작게 쓰는 아이콘이 큰 메모리를 차지하고 있었습니다.",
     "cause": "아이템 아이콘과 지역 이미지가 비압축 상태로 원본 해상도 그대로 상주했습니다.",
     "fix": "아이콘 14개와 지역 이미지 4개에 알파를 지원하는 BC7 압축을 적용하고, 무기가 아닌 아이콘은 최대 512px로 제한했습니다. 크게 보여 주는 무기 아이콘은 해상도를 유지했습니다.",
     "result": "ListTextures 기준 같은 18개 에셋의 상주량이 79,936KiB에서 24,640KiB로 54MiB 줄었습니다. 1920×1080에서 렌더 결과를 비교해 화질 차이가 없는지 확인했습니다."
    },
    {
     "id": "raid-result",
     "title": "시체를 털리면 결과 화면에서 손실이 사라짐",
     "problem": "쓰러진 뒤 다른 플레이어가 시체에서 장비를 가져가면, 레이드 결과의 잃은 물품 목록에 그 장비가 나오지 않았습니다.",
     "cause": "손실을 결과 화면을 만드는 시점의 시체 소지품으로 계산해, 그 전에 옮겨 간 물건은 집계에서 빠졌습니다.",
     "fix": "사망 직전의 인벤토리를 기록해 두고 그것을 기준으로 정산합니다. 같은 종류의 장비도 슬롯별 식별자와 장전 상태를 유지합니다.",
     "result": "시체에서 옮겨 간 장비도 결과에 남습니다. 시체 결과와 종료 화면 자동 검사를 추가해 통과했습니다."
    },
    {
     "id": "package",
     "title": "패키징 빌드에서 튜토리얼·메인 메뉴 누락",
     "problem": "에디터에선 되던 튜토리얼과 메인 메뉴가 빌드에서 열리지 않았습니다.",
     "cause": "패키징 설정에서 쿠킹 대상 맵 목록이 무시되어, 직접 참조되지 않는 튜토리얼·메인 메뉴 맵이 빌드에서 빠졌습니다.",
     "fix": "쿠킹 대상 맵 설정을 바로잡고, 의뢰 목표 레지스트리처럼 빌드에서만 빠지는 자료도 포함시켰습니다. 이후 패키징 빌드로 첫 실행부터 다시 확인했습니다.",
     "result": "튜토리얼 → 메인 메뉴 → 정거장 → 레이드가 빌드에서 이어집니다."
    }
   ],
   "learnings": [
    "다시 만드는 시간보다 먼저 맞추는 시간이 쌉니다. 기획서는 작업자와 함께 읽었습니다.",
    "같은 판정을 여러 곳에서 계산하면 반드시 어긋납니다. 판정은 한 곳에서 만들고 모두가 읽게 해야 합니다.",
    "여러 보관함을 바꾸는 명령은 먼저 계획하고, 전부 가능할 때만 한 번에 반영해야 물건이 사라지지 않습니다.",
    "성능은 느낌이 아니라 같은 조건의 숫자로 비교합니다. 재지 않은 것은 재지 않았다고 적습니다.",
    "디자인 값의 주인이 코드와 에셋 둘이면 고친 것이 되돌아갑니다. 주인을 하나로 정해야 합니다.",
    "에디터에서 되는 것과 빌드에서 되는 것은 다릅니다. 마감 전에는 패키징 빌드로 처음부터 확인합니다."
   ],
   "retrospective": "두 지역으로 마무리했습니다. 다음에는 직접 만들 수 있는 것, 외부 에셋으로 가능한 것, 이번 일정에 어려운 것을 초기에 나눠 끝까지 완성할 범위를 잡겠습니다.",
   "related": [
    "bastatia-furniture",
    "motion"
   ],
   "more": {
    "title": "그 밖에 맡은 작업",
    "body": "팀 커밋의 절반가량(병합 제외 1,356개 중 715개)을 맡으면서 UI 밖의 일도 함께 했습니다. 커밋 기록에서 확인되는 것만 추렸습니다.",
    "groups": [
     {
      "title": "레이드 화면",
      "items": [
       "레이드 지도에 팀원 위치, 구역 이름, 의뢰 지점 표시",
       "성공·사망 결과 카드와 귀환 물품 정산 화면",
       "사망 뒤 관전 화면의 대상·전환 조작 안내 표시",
       "무기별 동적 조준점, 숨 참기 게이지",
       "제공받은 엔딩 영상·크레딧의 재생 흐름 연결(배속, 건너뛰기, 메인 화면 복귀)"
      ]
     },
     {
      "title": "의뢰 · 경제 데이터",
      "items": [
       "바스타티아·카르카스 의뢰 구성과 NPC별 순서",
       "수락 시 아이템 지급, 레이드 설치 목표 지원",
       "상점·제작 해금 조건과 판매가 등 경제 수치 조정",
       "의뢰 상태를 바꾸는 개발용 콘솔 명령"
      ]
     },
     {
      "title": "레벨 · 배치",
      "items": [
       "정거장 터널과 NPC 구역 배치, 조명",
       "두 지역의 탈출구·적·시작 보급 배치",
       "반복 설비 인스턴싱으로 정거장 경량화",
       "레이드 지도 촬영과 좌표 보정"
      ]
     },
     {
      "title": "설정 · 입력",
      "items": [
       "팀원이 만든 설정 화면을 전체 화면 구성으로 개편, 키 변경 배치 정리",
       "키 변경 입력을 소유 플레이어와 활성 창으로 제한",
       "패키지 화면 비율 16:9 제한",
       "촬영용 UI 전체 숨김 키"
      ]
     },
     {
      "title": "사운드 · 애니메이션",
      "items": [
       "UI 상황별 효과음 연결과 청음·조정용 에디터 도구",
       "표면별 탄착음, 총성 감쇠 곡선",
       "동료 소생 시 무릎 꿇고 손을 뻗는 전신 동작(리타깃)과 재생률 연동"
      ]
     },
     {
      "title": "검증",
      "items": [
       "UI·인벤토리·의뢰·레이드 회귀 자동 검사 작성",
       "에디터와 패키징 빌드에서 각각 확인",
       "빌드에서만 나는 오류(Unity 빌드 충돌, 쿠킹 누락) 수정"
      ]
     }
    ]
   },
   "homeRoles": [
    "팀장·PM, 게임 UI 전반(11개 화면 개편)",
    "HUD 갱신 CPU 시간 71~76% 감소",
    "의뢰 판정·인벤토리 명령·전리품 배치 규칙"
   ]
  },
  {
   "id": "ft",
   "name": "ProjectFT",
   "gameTitle": "Mya cat",
   "category": "game",
   "kind": "3인칭 익스트랙션 · 마트 파밍·제작",
   "tag": "팀 프로젝트",
   "poster": "assets/ft-hub.webp",
   "gamePoster": "assets/ft-card.webp",
   "media": [
    {
     "label": "의뢰 확인과 제작 준비 · 57초",
     "src": "assets/ft-hub.mp4",
     "poster": "assets/ft-hub.webp",
     "scope": "내 담당 작업",
     "caption": "거점 컴퓨터에서 의뢰를 확인한 뒤, 제작 화면에서 야구 방망이에 필요한 재료를 보고 가방과 창고 사이에서 물건을 옮깁니다."
    },
    {
     "label": "마트 탐색과 귀환 · 6:57",
     "src": "assets/ft-play/index.m3u8",
     "poster": "assets/ft-play.webp",
     "scope": "팀 전체 플레이",
     "caption": "거점에서 장비를 챙겨 마트로 나갑니다. 탐색을 마친 고양이가 돌아와 상점과 창고를 다시 이용하는 흐름을 볼 수 있습니다.",
     "links": [
      {
       "label": "YouTube에서 보기",
       "url": "https://www.youtube.com/watch?v=UV3bW2WjFFc"
      }
     ]
    }
   ],
   "mediaTitle": "장보기 의뢰를 받고 마트에 다녀오기",
   "gameShots": {
    "title": "게임 한눈에 보기",
    "frames": [
     {
      "src": "assets/ft-shot-title.webp",
      "title": "시작 화면",
      "caption": "고양이가 마트에서 물건을 털어 오는 익스트랙션 게임입니다.",
      "alt": "마트 진열대 앞에 검은 고양이가 서 있고 오른쪽에 Mya Cat 로고와 새로 시작·이어하기 메뉴가 보인다."
     },
     {
      "src": "assets/ft-shot-shelf.webp",
      "title": "마트에서 물건 털기",
      "caption": "적을 피해 선반을 뒤지고, 의뢰 목표를 채운 뒤 마트에서 탈출합니다.",
      "alt": "고양이가 선반 앞에서 탐색 진행도 25% 창을 띄우고, 왼쪽에는 의뢰 목표, 오른쪽 멀리에는 적이 보인다."
     }
    ]
   },
   "visualStory": {
    "title": "의뢰에서 본 물건이 제작 재료가 되기까지",
    "frames": [
     {
      "src": "assets/ft-bat-quest.webp",
      "title": "메일로 받은 장보기 의뢰",
      "caption": "거점 컴퓨터에 야구 방망이를 만들 젓가락과 자이로볼을 하나씩 사 달라는 의뢰가 옵니다.",
      "alt": "거점 메일에서 젓가락 한 개와 자이로볼 한 개 구입을 목표로 제시하고, 보상 200코인과 수락 버튼을 보여준다."
     },
     {
      "src": "assets/ft-bat-recipe.webp",
      "title": "작업대에서 확인한 야구 방망이",
      "caption": "야구 방망이를 고르면 방금 의뢰에서 본 두 물건이 제작 재료로 나옵니다.",
      "alt": "야구 방망이의 레시피 상세에 젓가락 한 개와 자이로볼 한 개, 제작하기 버튼이 표시된다."
     },
     {
      "src": "assets/ft-bat-storage.webp",
      "title": "가방과 창고에 나뉜 재료",
      "caption": "자이로볼은 왼쪽 가방에, 젓가락은 오른쪽 창고에 있습니다. 이렇게 나뉘어 있어도 제작할 때는 두 곳의 수량을 합산하도록 했습니다.",
      "alt": "내 아이템 목록 아래에 자이로볼 한 개가, 창고의 두 번째 줄에 젓가락 한 개가 보인다."
     }
    ]
   },
   "homeRole": "거점 UI · 제작·거래 · 퀘스트 시스템",
   "overview": "고양이가 마트에서 물자를 모아 거점으로 돌아옵니다. 가져온 물자로 물건을 만들거나 거래하고, 의뢰를 해결하며 독립을 준비합니다.",
   "summary": "창고·제작·상점·퀘스트가 하나의 플레이 흐름으로 이어지게 했습니다.",
   "headline": "다음 플레이를 준비하는 허브.",
   "role": "거점 규칙 설계 · 데이터 연결 · 구현(AI 코딩 도구 활용)",
   "cardStory": "창고에 넣은 재료도 꺼내지 않고 제작과 의뢰에 쓸 수 있도록 거점의 규칙을 연결했습니다.",
   "number": "02",
   "intro": "검은 고양이가 마트에서 물건을 털고 보안요원을 피해 돌아오는 3인칭 익스트랙션 게임입니다. 플레이어는 거점에서 제작·의뢰·상점·창고로 다음 레이드를 준비합니다. 거점 기능 전체와 인벤토리 연동, 의뢰 시스템을 구현했습니다.",
   "cover": "assets/ft-shot-title.webp",
   "period": "2026.06 – 2026.07",
   "team": "6명 · 레벨 디자이너 1명, 개발 5명",
   "env": "Unreal Engine 5.7 · C++ · UMG(MVVM)",
   "roles": [
    "거점 터미널·상점·중고거래·의뢰 화면과 규칙",
    "창고·작업대와 인벤토리 연동, 아이템 이동",
    "이벤트 기반 의뢰 진행과 후속 해금, 팀 세이브에 넣는 의뢰 진행 스냅샷",
    "DataTable 기반 제작·의뢰 데이터 구성",
    "아이템 아이콘 자동 생성 에디터 도구"
   ],
   "stats": [
    {
     "value": "7개 기능",
     "label": "거점 시설·규칙·의뢰·도구",
     "href": "#features"
    },
    {
     "value": "23종 이벤트",
     "label": "의뢰 조건으로 쓰는 게임 이벤트",
     "href": "#feature-quest-events"
    },
    {
     "value": "에디터 도구",
     "label": "아이템 아이콘 자동 생성",
     "href": "#feature-icon-tool"
    }
   ],
   "architecture": {
    "title": "서비스 구조",
    "notes": [
     {
      "title": "터미널 중심 탭 UI 분리",
      "problem": "기능별 액터가 위젯 생성과 입력 모드를 직접 처리하면 UI 제어 로직이 분산됩니다.",
      "solution": "터미널이 입력과 메인 위젯을 관리하고, 패널은 탭으로 전환하도록 분리했습니다."
     },
     {
      "title": "인터페이스 기반 거점 상호작용",
      "problem": "작업대와 창고에 서로 다른 클릭·UI 진입 방식을 두면 확장 경로가 일관되지 않습니다.",
      "solution": "거점 시설이 모두 팀 공용 IFTInteractable을 구현해, 플레이어는 같은 방식으로 기능에 들어갑니다."
     },
     {
      "title": "규칙은 서브시스템에",
      "problem": "작업대·창고·게시판 액터마다 재료 검사와 차감 로직이 흩어져 있었습니다.",
      "solution": "제작·창고·상점·의뢰 규칙을 GameInstance 서브시스템으로 옮기고, 액터는 진입점만 맡습니다."
     },
     {
      "title": "DataTable 기반 제작·의뢰 데이터",
      "problem": "레시피와 의뢰 연결 정보를 코드에 고정하면 콘텐츠 추가 시 수정 범위가 커집니다.",
      "solution": "레시피와 의뢰 조건을 DataTable로 관리합니다. 표는 다른 사람이 만든 구글 시트 로더 플러그인을 가져와 시트에서 불러왔습니다."
     }
    ],
    "nodes": [
     {
      "id": "hub",
      "col": 1,
      "row": 1,
      "cls": "AFTHubTerminal",
      "title": "거점 시설",
      "desc": "터미널, 작업대, 창고, 레이드 입구",
      "owner": "me"
     },
     {
      "id": "ui",
      "col": 2,
      "row": 1,
      "cls": "UFTHubMainWidget",
      "title": "거점 UI · 뷰모델",
      "desc": "터미널 탭, 의뢰·상점·중고거래·창고·제작 화면",
      "owner": "me"
     },
     {
      "id": "inv",
      "col": 3,
      "row": 1,
      "cls": "UFTInventoryComponent",
      "title": "인벤토리 · 장비 · 상호작용",
      "desc": "가방, 장비, 상호작용, 신고 게이지 컴포넌트",
      "owner": "team"
     },
     {
      "id": "rule",
      "col": 1,
      "row": 2,
      "cls": "UFTCraftingSubsystem 외",
      "title": "거점 규칙",
      "desc": "제작, 창고 이동, 상점·중고거래 서브시스템",
      "owner": "me"
     },
     {
      "id": "quest",
      "col": 2,
      "row": 2,
      "cls": "UFTObjectiveSubsystem",
      "title": "의뢰",
      "desc": "수락·진행·완료, 후속 해금, 저장·복원",
      "owner": "me"
     },
     {
      "id": "item",
      "col": 3,
      "row": 2,
      "cls": "AFTItemActor",
      "title": "아이템 · 데이터",
      "desc": "아이템 액터와 아이템 데이터 에셋 정의",
      "owner": "team"
     },
     {
      "id": "tool",
      "col": 1,
      "row": 3,
      "cls": "ProjectFTEditor",
      "title": "에디터 도구",
      "desc": "아이템 아이콘 자동 생성",
      "owner": "me"
     },
     {
      "id": "raid",
      "col": 2,
      "row": 3,
      "cls": "Player · Security · NPC",
      "title": "마트 레이드",
      "desc": "플레이어, 보안요원·손님 AI, 마트 레벨",
      "owner": "team"
     }
    ],
    "edges": [
     {
      "from": "hub",
      "to": "ui",
      "label": "화면 열기"
     },
     {
      "from": "ui",
      "to": "inv",
      "label": "인벤토리 표시"
     },
     {
      "from": "hub",
      "to": "rule",
      "label": "제작 · 이동 요청"
     },
     {
      "from": "rule",
      "to": "quest",
      "label": "제작 · 구매 이벤트"
     },
     {
      "from": "inv",
      "to": "item",
      "label": "아이템 정보"
     },
     {
      "from": "tool",
      "to": "rule",
      "label": "레시피 · 의뢰 표"
     },
     {
      "from": "raid",
      "to": "quest",
      "label": "훔치기 · 신고 이벤트"
     }
    ],
    "foot": "커밋 기록 기준으로 구분했습니다. 의뢰 서브시스템은 팀원이 만든 빈 클래스에서 시작해 로직을 구현했고, 세이브 파일 저장과 게임 흐름은 팀원이 맡았습니다. 구현에는 AI 코딩 도구를 활용했고, 규칙 결정과 실제 동작 확인을 직접 맡았습니다."
   },
   "features": [
    {
     "id": "terminal",
     "title": "터미널 중심 탭형 거점 UI 통합",
     "goal": "플레이어가 거점에서 의뢰와 상점 기능을 한 화면에서 이용해야 했습니다. 처음에는 게시판과 상점 액터가 각각 위젯 생성과 입력 모드를 처리해, 화면을 추가할 때마다 UI 제어 로직이 액터로 퍼지는 구조였습니다.",
     "design": "게시판·상점에는 데이터와 거래 로직만 남기고, AFTHubTerminal과 UFTHubMainWidget이 입력 모드와 탭 전환을 담당하게 했습니다. 터미널에 접근하면 카메라가 모니터로 보간되고, 보간이 끝나기 전의 열기·닫기 입력은 무시합니다. 레이드에서 돌아오면 상점과 중고거래 목록을 갱신합니다.",
     "result": "플레이어는 터미널 하나에서 의뢰·상점·중고거래를 전환해 이용합니다. 후반에는 배치와 바인딩을 블루프린트로 옮겨, C++ 빌드 없이 화면을 다듬었습니다.",
     "images": [
      {
       "src": "assets/ft-terminal-desktop.webp",
       "alt": "거점 컴퓨터 바탕화면에 퀘스트, 상점, 중고거래 아이콘이 놓인 터미널 화면"
      },
      {
       "src": "assets/ft-terminal-shop.webp",
       "alt": "MEOW SHOP 구매 탭에서 젓가락을 선택해 가격과 수량, 구매 버튼이 보이는 화면"
      }
     ],
     "code": {
      "file": "FTHubTerminal.cpp",
      "source": "void AFTHubTerminal::OpenHubWidget(AActor* Interactor)\n{\n\t// 진입 또는 복귀 카메라 보간이 끝나기 전에는 열기·닫기 입력을 모두 무시한다.\n\tif (bIsCameraTransitionInProgress)\n\t{\n\t\treturn;\n\t}\n\tif (bIsInComputerUseMode)\n\t{\n\t\tCloseHubWidget();\n\t\treturn;\n\t}\n\n\tEnterComputerUseMode(Interactor);   // 입력 모드와 카메라는 터미널이 소유\n\tif (!bIsInComputerUseMode)\n\t{\n\t\treturn;\n\t}\n\tPendingInteractor = Interactor;\n\tGetWorld()->GetTimerManager().SetTimer(\n\t\tShowHubWidgetTimerHandle, this,\n\t\t&AFTHubTerminal::ShowHubWidgetAfterCameraBlend, CameraBlendTime, false);\n}"
     },
     "summary": "흩어진 UI 제어를 터미널 하나로 모은 탭형 거점 화면"
    },
    {
     "id": "quest-state",
     "title": "의뢰 수락·진행 상태 분리",
     "goal": "플레이어가 수락한 의뢰와 완료한 의뢰를 구분해 확인해야 했습니다. 처음에는 의뢰 상태가 수락 가능에서 완료로만 바뀌어, 진행 중인 의뢰를 따로 관리하거나 상태별 목록을 보여 줄 수 없었습니다.",
     "design": "EFTQuestStateType에 Active를 추가해 Locked → Available → Active → Completed로 나눴습니다. 상태별 집합(AvailableQuestIDs, ActiveQuestIDs, CompletedQuestIDs)을 두고 AcceptQuest, IsQuestActive, GetQuestListByState로 상태 전환과 목록 조회를 분리했습니다. 수락하는 순간 그 의뢰의 이벤트 진행을 0부터 세기 시작합니다.",
     "result": "플레이어는 수락 가능·진행 중·완료 탭에서 의뢰를 나눠 봅니다. 진행 중인 의뢰는 마트 안 HUD에도 목표로 표시됩니다.",
     "image": {
      "src": "assets/ft-bat-quest.webp",
      "alt": "거점 메일에서 젓가락과 자이로볼 구입 의뢰와 보상 200코인, 수락 버튼을 보여주는 화면"
     },
     "code": {
      "file": "FTObjectiveSubsystem.cpp",
      "source": "bool UFTObjectiveSubsystem::AcceptQuest(FName QuestID)\n{\n\tif (!AvailableQuestIDs.Contains(QuestID) || CompletedQuestIDs.Contains(QuestID))\n\t{\n\t\treturn false;\n\t}\n\tconst FTQuestStruct* Quest = FindQuestByID(QuestID);\n\tif (!Quest)\n\t{\n\t\treturn false;\n\t}\n\n\tAvailableQuestIDs.Remove(QuestID);\n\tActiveQuestIDs.Add(QuestID);\n\tActivateQuestProgress(*Quest);          // 이벤트 진행을 0부터 시작\n\tBroadcastQuestProgressChanged(QuestID); // 목록과 HUD 갱신\n\treturn true;\n}"
     },
     "summary": "수락 가능·진행 중·완료를 나눠 관리하는 의뢰 상태"
    },
    {
     "id": "quest-chain",
     "title": "DataTable 기반 의뢰 해금과 저장·복원",
     "goal": "플레이어가 의뢰를 완료하면 다음 목표를 순서대로 받아야 했습니다. 의뢰별 요구 아이템과 보상, 다음 의뢰의 연결 정보를 게임 데이터로 관리하고, 게임을 껐다 켜도 진행이 남아야 했습니다.",
     "design": "FTQuestStruct에 요구·보상 아이템과 NextQuestIDs, 해금할 상점 상품을 정의하고 DataTable로 관리했습니다. 완료 시 보상을 지급할 수 있는지 먼저 확인하고, 다음 ID를 UnlockQuest로 해금합니다. 상태 집합과 이벤트 진행 횟수는 스냅샷으로 만들어 팀원이 만든 세이브 시스템에 넘기고, 복원할 때 사라진 ID와 바뀐 조건 배열은 현재 데이터에 맞춰 보정합니다.",
     "result": "의뢰를 완료하면 다음 의뢰와 상점 상품이 열리고, 이어하기로 다시 접속하면 수락·진행 상태가 그대로 돌아옵니다.",
     "code": {
      "file": "FTObjectiveSubsystem.cpp",
      "source": "for (const FName& ShopItemID : Quest->UnlockedShopItemIDs)\n{\n\tShopSubsystem->UnlockShopItem(ShopItemID);\n}\n\nCompletedQuestIDs.Add(QuestID);\nAvailableQuestIDs.Remove(QuestID);\nActiveQuestIDs.Remove(QuestID);\n\nfor (const FName& NextQuestID : Quest->NextQuestIDs)\n{\n\tUnlockQuest(NextQuestID);\n}"
     },
     "summary": "표에 적은 연결대로 다음 의뢰가 열리고, 껐다 켜도 이어지는 진행"
    },
    {
     "id": "quest-events",
     "title": "게임 이벤트로 진행되는 의뢰 조건",
     "goal": "아이템을 가져오는 의뢰만으로는 반복 플레이가 단조로웠습니다. 매대를 부수거나, 신고당하지 않고 탈출하거나, 물건을 제작하는 것 같은 행동을 조건으로 쓰되, 의뢰가 늘어날 때마다 각 시스템 코드를 고치고 싶지 않았습니다.",
     "design": "의뢰 조건을 이벤트 태그·필요 횟수·아이템 필터로 정의했습니다(FFTQuestConditionStruct). UFTObjectiveSubsystem이 팀이 쓰던 GameplayMessage 채널 23종(제작·구매·훔치기·신고·체포·탈출 등)을 구독하고, 메시지가 오면 진행 중인 의뢰의 조건만 올립니다. 매 프레임 오는 게이지 변경 메시지는 일부러 구독하지 않았습니다.",
     "result": "새 의뢰는 표에 행을 추가하고 이벤트 태그만 고르면 됩니다. 제작·구매처럼 한 번에 여러 개를 얻는 행동은 수량만큼 진행됩니다.",
     "image": {
      "src": "assets/ft-shot-shelf.webp",
      "alt": "마트 선반을 뒤지는 고양이와 왼쪽의 의뢰 목표 표시"
     },
     "code": {
      "file": "FTObjectiveSubsystem.cpp",
      "source": "for (const FName& QuestID : ActiveQuestIDs)   // 진행 중인 의뢰만\n{\n\tconst FTQuestStruct* Quest = FindQuestByID(QuestID);\n\t...\n\tfor (int32 Index = 0; Index < Quest->EventConditions.Num(); ++Index)\n\t{\n\t\tconst FFTQuestConditionStruct& Condition = Quest->EventConditions[Index];\n\t\tif (!Condition.IsValid() || Condition.EventTag != EventTag)\n\t\t{\n\t\t\tcontinue;\n\t\t}\n\t\t// 아이템 필터가 있으면 해당 아이템 메시지만 반영\n\t\tif (!Condition.ItemID.IsNone() && Condition.ItemID != ItemID)\n\t\t{\n\t\t\tcontinue;\n\t\t}\n\t\tconst int32 Previous = ProgressValues[Index];\n\t\tProgressValues[Index] = FMath::Min(Previous + Count, Condition.RequiredCount);\n\t\tbProgressChanged |= ProgressValues[Index] != Previous;\n\t}\n\tif (bProgressChanged)\n\t{\n\t\tBroadcastQuestProgressChanged(QuestID);\n\t}\n}"
     },
     "summary": "게임 이벤트 23종을 조건으로 써서 코드 수정 없이 의뢰 추가"
    },
    {
     "id": "combined-craft",
     "title": "DataTable 기반 제작과 가방·창고 합산 소비",
     "goal": "플레이어가 거점에서 재료를 소비해 아이템을 제작해야 했습니다. 레시피를 코드에 고정하지 않고 아이템을 추가할 때 확장할 수 있어야 했고, 창고에 재료가 있어도 가방으로 옮겨야만 제작되는 번거로움을 없애야 했습니다.",
     "design": "FTCraftRecipeStruct를 DataTable 행으로 정의하고 UFTCraftingSubsystem이 읽습니다. 같은 재료가 여러 줄에 있어도 아이템별로 합친 뒤 가방과 창고 수량을 더해 검사합니다. 소비는 가방부터 하고 모자란 만큼 창고에서 꺼내며, 결과물 지급에 실패하면 재료를 되돌립니다.",
     "result": "레시피는 DataTable 행 추가만으로 늘어나고, 재료가 가방과 창고에 나뉘어 있어도 바로 제작합니다. 같은 합산 규칙을 의뢰 제출과 상점 판매에도 썼습니다.",
     "image": {
      "src": "assets/ft-bat-recipe.webp",
      "alt": "야구 방망이의 레시피 상세에 젓가락 한 개와 자이로볼 한 개, 제작하기 버튼이 표시된 화면"
     },
     "code": {
      "file": "FTCraftingSubsystem.cpp",
      "source": "TMap<FName, int32> RequiredCounts;\nfor (const FTCraftIngredientStruct& Ingredient : Recipe.RequiredItems)\n{\n\tif (Ingredient.ItemID.IsNone() || Ingredient.Count <= 0)\n\t{\n\t\treturn false;\n\t}\n\tRequiredCounts.FindOrAdd(Ingredient.ItemID) += Ingredient.Count;\n}\n\nfor (const TPair<FName, int32>& RequiredItem : RequiredCounts)\n{\n\tif (GetCombinedItemCount(PlayerInventory, StorageInventory,\n\t\tRequiredItem.Key) < RequiredItem.Value)\n\t{\n\t\treturn false;\n\t}\n}\nreturn true;"
     },
     "summary": "재료가 가방과 창고에 나뉘어 있어도 바로 제작"
    },
    {
     "id": "storage-move",
     "title": "실패하면 되돌리는 창고 이동",
     "goal": "가방과 창고 사이로 아이템을 옮길 때, 한쪽에는 추가됐는데 다른 쪽에서 빼는 데 실패하면 아이템이 복사되거나 사라질 수 있었습니다. 이동이 실패해도 수량이 어긋나지 않아야 했습니다.",
     "design": "UFTStorageSubsystem이 팀의 UFTInventoryComponent를 감싼 얇은 서비스 계층으로, 보관·꺼내기·합산·소모 규칙을 모읍니다. 받는 쪽에 먼저 추가하고, 보내는 쪽 제거가 실패하면 방금 추가한 것을 되돌립니다. 절반·전부 옮기기와 수량 나누기도 같은 함수를 씁니다. 인벤토리 컴포넌트 자체의 규칙은 바꾸지 않았습니다.",
     "result": "무게나 칸이 모자라 이동이 실패해도 양쪽 수량이 유지됩니다. AFTHubStorage 액터는 화면 진입점과 창고 보유만 맡게 됐습니다.",
     "image": {
      "src": "assets/ft-bat-storage.webp",
      "alt": "가방에 자이로볼 한 개, 창고에 젓가락 한 개가 나뉘어 있는 화면"
     },
     "code": {
      "file": "FTStorageSubsystem.cpp",
      "source": "if (SourceInventory->GetItemQuantity(ItemID) < Count)\n{\n\treturn false;\n}\nif (!AddStorageItem(StorageInventory, ItemID, Count))\n{\n\treturn false;\n}\n\n// 창고 추가 후 플레이어 제거가 실패하면, 방금 추가한 창고 아이템을 되돌린다.\nif (!SourceInventory->RemoveItem(ItemID, Count))\n{\n\tRemoveStorageItem(StorageInventory, ItemID, Count);\n\treturn false;\n}\nreturn true;"
     },
     "summary": "옮기다 실패해도 아이템이 복사되거나 사라지지 않는 창고"
    },
    {
     "id": "icon-tool",
     "title": "아이템 아이콘 자동 생성 에디터 도구",
     "goal": "여러 아이템 DataAsset에 맞는 아이콘을 일관된 방식으로 준비해야 했습니다. 아이템 메시를 아이콘으로 만들 때마다 구도와 조명을 손으로 맞추면 반복 작업이 늘고 에셋마다 표현이 달라졌습니다.",
     "design": "ProjectFTEditor 모듈에 UFTItemIconEditorLibrary를 만들었습니다. SceneCaptureComponent2D로 메시를 촬영하고, 카메라 거리·회전·FOV는 아이템 DataAsset 값으로 조절합니다. 메시만 따로 한 번 더 촬영해 배경을 투명하게 만들고, 결과 텍스처를 DataAsset에 자동 연결합니다.",
     "result": "아이템 DataAsset을 지정하면 아이콘 텍스처가 생성되어 연결됩니다. 이후 이 도구를 독립 플러그인으로 다시 만들어 다음 프로젝트에서도 썼습니다.",
     "image": {
      "src": "assets/icon-tool.webp",
      "alt": "아이템 아이콘 생성 도구에서 모델 목록과 투명 배경 미리보기가 보이는 에디터 화면"
     },
     "links": [
      {
       "label": "독립 플러그인으로 만든 아이콘 생성기 보기",
       "url": "?project=icons",
       "internal": true
      }
     ],
     "code": {
      "file": "FTItemIconEditorLibrary.cpp",
      "source": "USceneCaptureComponent2D* CaptureComponent =\n\tNewObject<USceneCaptureComponent2D>(PreviewActor, TEXT(\"IconPreviewCapture\"));\nPreviewActor->AddInstanceComponent(CaptureComponent);\nCaptureComponent->TextureTarget = RenderTarget;\nCaptureComponent->CaptureSource = SCS_FinalColorLDR;\n// 구도는 아이템 DataAsset의 값으로 조절한다\nCaptureComponent->FOVAngle = FMath::Clamp(ItemDataAsset->ItemData.IconFOV, 5.0f, 170.0f);\nCaptureComponent->bCaptureEveryFrame = false;\nCaptureComponent->SetWorldLocation(CameraLocation);\nCaptureComponent->SetWorldRotation(CameraRotation);\nCaptureComponent->RegisterComponent();\nCaptureComponent->CaptureScene();\n...\n// 메시만 다시 촬영해 투명 배경용 마스크를 만든다\nCaptureComponent->TextureTarget = MaskRenderTarget;\nCaptureComponent->PrimitiveRenderMode = ESceneCapturePrimitiveRenderMode::PRM_UseShowOnlyList;\nCaptureComponent->ShowOnlyComponent(MeshComponent);\nCaptureComponent->CaptureScene();"
     },
     "summary": "아이템을 지정하면 투명 배경 아이콘을 찍어 연결하는 에디터 도구"
    }
   ],
   "learnings": [
    "거점 UI는 입력 모드와 패널 전환의 소유권을 한 진입점에 모아야 합니다.",
    "여러 인벤토리를 사용하는 게임 규칙은 조건 검사와 실제 소비 순서를 함께 설계해야 합니다.",
    "아이템 이동은 한쪽 변경 실패 시 되돌리기를 수행해 수량 정합성을 보장해야 합니다.",
    "조건을 이벤트와 데이터로 표현하면, 콘텐츠가 늘어도 코드는 그대로 둘 수 있습니다.",
    "반복되는 에셋 제작은 조절값을 데이터로 노출한 에디터 도구로 자동화해야 합니다."
   ],
   "related": [
    "icons"
   ],
   "more": {
    "title": "그 밖에 맡은 작업",
    "groups": [
     {
      "title": "데이터 도구",
      "items": [
       "아이템 메시·아이콘 자동 임포트 스크립트",
       "상점 상품과 중고거래 글을 아이템 데이터에서 생성"
      ]
     },
     {
      "title": "거점 화면",
      "items": [
       "상점 구매·판매와 절반·전부 수량 버튼",
       "마트 선택 화면과 B마트 입장권",
       "메인 메뉴 화면 1차 구성과 이어하기 버튼(세이브와 게임 흐름은 팀원)",
       "아이템 타일을 공용 위젯으로 통일"
      ]
     },
     {
      "title": "구조 개선",
      "items": [
       "C++ 위젯의 조회·버튼 처리를 뷰모델과 블루프린트로 이전",
       "작업대·창고·게시판 로직을 서브시스템으로 이전",
       "거점 배경과 조명, 효과음"
      ]
     }
    ]
   },
   "homeRoles": [
    "거점 터미널·상점·창고·제작 화면과 규칙",
    "게임 이벤트 기반 의뢰 진행과 후속 해금",
    "아이템 아이콘 자동 생성 에디터 도구"
   ]
  },
  {
   "id": "kc",
   "name": "ProjectKC",
   "gameTitle": "후라이팬 갈기고 튀어",
   "category": "game",
   "kind": "탑다운 멀티플레이 요리 파티 게임",
   "tag": "팀 프로젝트",
   "poster": "assets/kc-custom.webp",
   "gamePoster": "assets/kc-card.webp",
   "media": [
    {
     "label": "두 플레이어의 로비 · 18초",
     "src": "assets/kc-custom.mp4",
     "poster": "assets/kc-custom.webp",
     "scope": "내 담당 작업",
     "caption": "왼쪽 플레이어가 눈과 앞치마를 꾸며 저장합니다. 저장 후에는 오른쪽 로비에서도 같은 빨간 캐릭터의 앞치마가 검게 바뀝니다.",
     "links": [
      {
       "label": "커스터마이징 시연 영상 (YouTube)",
       "url": "https://www.youtube.com/watch?v=wCSa-LrKmb4"
      }
     ]
    },
    {
     "label": "팀 대전 · 3:06",
     "src": "assets/kc-play/index.m3u8",
     "poster": "assets/kc-play.webp",
     "scope": "팀 전체 플레이",
     "caption": "여섯 캐릭터가 로비에서 준비를 마치고 경기장에 들어갑니다. 재료를 옮기며 상대를 방해하는 플레이부터 승패 화면까지 이어집니다.",
     "links": [
      {
       "label": "YouTube에서 보기",
       "url": "https://youtu.be/s1rsBfgDFWk"
      }
     ]
    }
   ],
   "mediaTitle": "로비에서 꾸민 캐릭터로 팀 대전까지",
   "gameShots": {
    "title": "게임 한눈에 보기",
    "frames": [
     {
      "src": "assets/kc-shot-arena.webp",
      "title": "요리 재료 쟁탈전",
      "caption": "두 팀이 경기장에서 재료를 모아 주문받은 요리를 완성합니다. 도구로 상대를 방해하거나 우리 팀을 돕고, 직접 공격할 수도 있습니다.",
      "alt": "원형 경기장 위에 토마토·당근·소 같은 재료와 캐릭터들이 있고, 위에 남은 시간과 0 대 0 점수가 보인다."
     },
     {
      "src": "assets/kc-shot-lobby.webp",
      "title": "꾸민 캐릭터로 모인 로비",
      "caption": "참가자 여섯 명이 저마다 꾸민 모습으로 준비를 마칩니다.",
      "alt": "빨간 팀과 파란 팀 캐릭터 여섯이 READY 표시와 함께 서 있다."
     },
     {
      "src": "assets/kc-shot-submit.webp",
      "title": "완성한 재료 제출",
      "caption": "재료를 냄비로 가져가 제출하면 왼쪽 주문 목록의 요리가 채워집니다.",
      "alt": "캐릭터가 오이를 들고 주황색 냄비 앞에 서 있고, 냄비 위에 E Submit 안내가 떠 있다."
     }
    ]
   },
   "visualStory": {
    "title": "내가 그린 앞치마가 다른 플레이어에게 보이기까지",
    "frames": [
     {
      "src": "assets/kc-paint-stars.webp",
      "title": "빨간 팀 플레이어의 편집 화면",
      "caption": "앞치마를 검게 칠하고 눈에 흰 별을 그립니다. 그림을 마치면 아래의 저장 버튼을 누릅니다.",
      "alt": "색상 팔레트 옆에 검은 앞치마를 두른 빨간 캐릭터가 보이고, 두 눈에 흰 별이 그려져 있다."
     },
     {
      "src": "assets/kc-lobby-before-save.webp",
      "title": "저장 전, 파란 팀에서 본 모습",
      "caption": "같은 순간 상대 플레이어의 로비에서는 빨간 캐릭터가 아직 흰 앞치마를 입고 있습니다.",
      "alt": "파란 팀 로비에서 257번 빨간 캐릭터와 258번 파란 캐릭터가 모두 흰 앞치마를 입고 서 있다."
     },
     {
      "src": "assets/kc-lobby-after-save.webp",
      "title": "저장 후, 같은 로비",
      "caption": "그림을 저장하자 파란 팀 화면에도 빨간 캐릭터의 검은 앞치마와 별 모양 눈이 나타납니다.",
      "alt": "같은 파란 팀 로비에서 257번 캐릭터의 앞치마는 검게 바뀌고 눈에는 흰 별이 보인다. 옆의 파란 캐릭터는 흰 앞치마를 입고 있다."
     }
    ]
   },
   "homeRole": "팀장 · 공동 기획 · 플레이어 조작과 전투 · 캐릭터 외형 공유",
   "overview": "로비에서 캐릭터의 눈과 앞치마를 직접 꾸미고 경기장에 들어갑니다. 경기장에서는 팀원과 재료를 모아 요리를 완성하고, 도구로 상대 팀을 방해하거나 우리 팀을 돕고 직접 공격할 수도 있습니다.",
   "summary": "팀장으로 공동 기획을 이끌고, 직접 그린 외형을 게임에 연결했습니다.",
   "headline": "함께 기획한 게임에서, 내가 그린 모습으로.",
   "role": "팀장 · 공동 기획 진행 · 커스터마이징 구현(AI 코딩 도구 활용)",
   "cardStory": "로비에서 직접 그린 눈과 앞치마가 다른 참가자의 화면과 경기장에도 보이도록 연결했습니다.",
   "number": "03",
   "intro": "2~6인 온라인 난투 요리 대전 게임입니다. 팀장으로 기획을 이끌고, 플레이어 조작과 로비에서 직접 그린 캐릭터 외형을 맡았습니다.",
   "cover": "assets/kc-shot-lobby.webp",
   "period": "2026.08 – 2026.09",
   "team": "6명 · 전원 개발",
   "env": "Unreal Engine 5.8 · C++ · Steam OSS",
   "roles": [
    "팀장, 공동 기획 진행",
    "플레이어 이동·조작·대시와 상호작용 서버 검증",
    "부위별 페인트 커스터마이징과 멀티플레이 동기화",
    "외형 저장·버전 호환과 렌더 타깃 메모리 최적화",
    "카메라 연출, 애니메이션·사운드 연결"
   ],
   "stats": [
    {
     "value": "16 → 4 MiB",
     "label": "캐릭터당 렌더 타깃 (해상도 기준 계산)",
     "href": "#trouble-rt-memory"
    },
    {
     "value": "재입장 · 이탈",
     "label": "외형 동기화 버그 수정",
     "href": "#trouble-reenter"
    },
    {
     "value": "2~6인",
     "label": "같은 외형을 로비와 경기장에",
     "href": "#video"
    }
   ],
   "architecture": {
    "title": "서비스 구조",
    "notes": [
     {
      "title": "입력은 서버가 다시 확인",
      "problem": "클라이언트가 보낸 회전값과 상호작용 대상을 그대로 믿으면 잘못된 값이나 닿지 않는 대상이 적용됩니다.",
      "solution": "회전은 범위와 빈도를, 상호작용은 거리·시야·인터페이스 구현 여부를 서버에서 다시 검증합니다."
     },
     {
      "title": "필요한 캐릭터만 렌더 타깃 생성",
      "problem": "그리지 않은 캐릭터와 서버까지 모두 페인트용 렌더 타깃을 만들었습니다.",
      "solution": "커스텀 외형이 있는 캐릭터만 만들고, 기본 외형으로 돌아가면 해제합니다."
     },
     {
      "title": "복제는 작게",
      "problem": "그림 데이터 전체를 복제하면 모든 참가자에게 계속 오갑니다.",
      "solution": "Revision·Hash만 복제하고, 필요한 쪽이 32KB 청크로 받아 캐시합니다."
     },
     {
      "title": "같은 그림은 같은 Hash",
      "problem": "재입장하면 액터 이름 번호가 바뀌어 같은 그림이 새 그림으로 처리됐습니다.",
      "solution": "저장·전송 전에 인스턴스 번호를 빼는 정규화를 넣었습니다."
     }
    ],
    "nodes": [
     {
      "id": "mode",
      "col": 1,
      "row": 1,
      "cls": "AKCGameMode",
      "title": "게임 규칙 · 진행",
      "desc": "게임 모드와 상태, 레벨 정보, 레시피 데이터 관리",
      "owner": "team"
     },
     {
      "id": "player",
      "col": 2,
      "row": 1,
      "cls": "AKCPlayerCharacter",
      "title": "플레이어 캐릭터",
      "desc": "이동, 마우스 방향 회전, 상호작용 판정, 카메라 연출",
      "owner": "me"
     },
     {
      "id": "custom",
      "col": 3,
      "row": 1,
      "cls": "UKCPlayerCustomizationComponent",
      "title": "외형 커스터마이징",
      "desc": "부위별 페인트 타깃 생성·해제, 외형 적용",
      "owner": "me"
     },
     {
      "id": "ui",
      "col": 1,
      "row": 2,
      "cls": "UKCUserWidget",
      "title": "UI · HUD",
      "desc": "위젯, 뷰모델, 옵션 설정, UI 스타일 관리",
      "owner": "team"
     },
     {
      "id": "ability",
      "col": 2,
      "row": 2,
      "cls": "UKCGA_PlayerDash",
      "title": "어빌리티 · 전투 행동",
      "desc": "대시와 스태미나는 직접 구현, 공격 어빌리티는 고착 수정",
      "owner": "part"
     },
     {
      "id": "sync",
      "col": 3,
      "row": 2,
      "cls": "UKCCustomizationSaveSubsystem",
      "title": "외형 저장 · 동기화",
      "desc": "SaveGame 저장, 버전 호환, 청크 업로드·다운로드",
      "owner": "part"
     },
     {
      "id": "lobby",
      "col": 3,
      "row": 3,
      "cls": "UKCSessionSubsystem",
      "title": "로비 · 세션",
      "desc": "로비 캐릭터와 컨트롤러, 세션, 친구 목록 처리",
      "owner": "team"
     }
    ],
    "edges": [
     {
      "from": "mode",
      "to": "player",
      "label": "스폰 · 팀 배정"
     },
     {
      "from": "player",
      "to": "custom",
      "label": "외형 적용"
     },
     {
      "from": "player",
      "to": "ability",
      "label": "대시 · 공격 입력"
     },
     {
      "from": "ability",
      "to": "ui",
      "label": "스태미나 표시"
     },
     {
      "from": "custom",
      "to": "sync",
      "label": "저장 · 전송"
     },
     {
      "from": "lobby",
      "to": "sync",
      "label": "로비에서 편집 · 표시"
     }
    ],
    "foot": "외형 저장·동기화 구조는 AI 코딩 도구(Codex)가 제안한 설계를 바탕으로 했고, 저는 최적화하며 동작을 확인하고 문제를 고쳤기 때문에 일부 구현으로 표시했습니다."
   },
   "features": [
    {
     "id": "facing",
     "title": "상대를 겨눈 채 피하는 조작과 회전 서버 검증",
     "goal": "난투 게임인데 이동 방향과 바라보는 방향이 묶여 있어, 피하면서 상대를 겨눌 수 없었습니다. 조작을 나누되, 클라이언트가 보내는 회전값이 잘못되거나 과도하게 몰려도 서버가 흔들리지 않아야 했습니다.",
     "design": "이동은 키보드, 회전은 마우스 방향으로 나누고 회전값은 서버 RPC로 보냅니다. 서버는 NaN·Inf와 -180°~180° 밖의 값을 거부하고, 수락 빈도를 최대 60Hz로 제한합니다. 지연으로 여러 요청이 한 틱에 몰리면 중간값은 버리고 최신 각도만 적용합니다. 마우스로 즉시 뒤돌아 겨누는 조작은 유지하도록 회전 속도 자체는 제한하지 않았습니다.",
     "result": "옆으로 피하면서 계속 겨눌 수 있고, 잘못되거나 과도한 회전 요청은 서버에서 걸러집니다.",
     "code": {
      "file": "KCPlayerCharacter.cpp",
      "source": "void AKCPlayerCharacter::ServerSetFacingYaw_Implementation(const float FacingYaw)\n{\n\tif (!IsValidFacingYaw(FacingYaw)) return;   // NaN·Inf·범위 밖 거부\n\n\tconst double Now = GetWorld()->GetTimeSeconds();\n\tconst double Elapsed = Now - LastServerFacingUpdateTimeSeconds;\n\tif (Elapsed >= MinimumServerFacingUpdateInterval)   // 1/60초\n\t{\n\t\tApplyAcceptedServerFacingYaw(FacingYaw, Now);\n\t\treturn;\n\t}\n\t// 같은 서버 틱에 몰린 RPC는 최신 방향 하나만 다음 슬롯에 적용\n\tPendingServerFacingYaw = FacingYaw;\n\tbHasPendingServerFacingYaw = true;\n\t...\n}"
     },
     "summary": "피하면서 겨누는 조작, 회전값은 서버가 범위와 빈도를 검증"
    },
    {
     "id": "interaction",
     "title": "태그 기반 상호작용 판정과 서버 재검증",
     "goal": "재료와 도구가 바닥에 빽빽하게 놓이는 게임이라, 원하는 물건을 정확히 집어야 했습니다. 처음에는 액터 위치 기준으로 대상을 골라 큰 물체의 가장자리에서는 집히지 않았고, 클라이언트가 고른 대상을 서버가 그대로 실행했습니다.",
     "design": "Interactable 컴포넌트 태그가 붙은 전방 대상만 후보로 삼고, 액터 위치가 아니라 가장 가까운 충돌 표면까지의 거리로 고릅니다. 시야 검사는 벽과 고정 장애물만 막고 주변의 다른 아이템은 무시합니다. 서버는 요청받은 대상의 거리·시야·인터페이스 구현 여부를 같은 함수로 다시 확인한 뒤 실행합니다. Interact 구현은 아이템 담당이 갖도록 중복 이벤트를 걷어 냈습니다.",
     "result": "아이템이 겹쳐 있어도 앞에 있는 것이 집히고, 닿지 않는 대상에 대한 요청은 서버에서 무시됩니다.",
     "image": {
      "src": "assets/kc-shot-submit.webp",
      "alt": "캐릭터가 오이를 들고 냄비 앞에 서 있고 E Submit 안내가 떠 있는 화면"
     },
     "code": {
      "file": "KCPlayerInteractionComponent.cpp",
      "source": "void UKCPlayerInteractionComponent::ServerTryInteract_Implementation(AActor* TargetActor)\n{\n\t// 클라이언트가 고른 대상을 서버 기준으로 다시 확인한다\n\tif (!FindInteractionComponent(TargetActor, bRequireLineOfSight))\n\t{\n\t\treturn;\n\t}\n\tIKCInteractableInterface::Execute_Interact(TargetActor, GetOwner());\n}\n\n// FindInteractionComponent: 태그·시야를 통과한 컴포넌트 중 가장 가까운 것\nfor (UPrimitiveComponent* Candidate : OverlappingTargetComponents)\n{\n\tif (!Candidate || Candidate->GetOwner() != TargetActor\n\t\t|| !IsValidInteractionComponent(Candidate, bCheckLineOfSight))\n\t{\n\t\tcontinue;\n\t}\n\tconst float DistanceSquared = FVector::DistSquared2D(\n\t\tGetOwner()->GetActorLocation(), Candidate->Bounds.Origin);\n\t...\n}"
     },
     "summary": "겹쳐 놓인 물건 중 앞의 것을 집고, 서버가 거리와 시야를 재확인"
    },
    {
     "id": "dash-camera",
     "title": "스태미나 대시와 마우스 방향 카메라",
     "goal": "도망치고 쫓는 재미가 있어야 했지만, 대시를 무한히 쓸 수 있으면 난투가 단조로워집니다. 또 탑다운 고정 카메라에서는 마우스를 겨눈 방향의 상대가 화면 밖에 있는 일이 잦았습니다.",
     "design": "대시를 GAS 어빌리티로 만들고 비용과 쿨다운을 GameplayEffect로 걸어 스태미나와 연동했습니다. 스태미나는 시간이 지나면 다시 찹니다. 카메라는 마우스 방향으로 살짝 먼저 움직이게 했습니다(중앙 데드존 80, 최대 220, 보간 속도 7.5). 로컬 플레이어에게만 적용하고, 대시와 피격에는 짧은 카메라 반응을 더했습니다.",
     "result": "대시는 스태미나가 있을 때만 쓰는 선택지가 됐고, 겨눈 방향이 화면에 더 넓게 보입니다. 대시 비용과 쿨다운은 자동 검사로 확인합니다.",
     "image": {
      "src": "assets/kc-shot-arena.webp",
      "alt": "원형 경기장 위에 재료와 캐릭터들이 있고 남은 시간과 점수가 보이는 화면"
     },
     "code": {
      "file": "KCPlayerCharacter.cpp",
      "source": "// 마우스가 중앙 데드존을 벗어난 만큼만, 최대 거리까지 카메라를 먼저 보낸다\nif (CursorDistance > CameraLookAheadDeadZone &&\n\tCameraLookAheadStrength > 0.0f &&\n\tCameraLookAheadMaxDistance > 0.0f)\n{\n\tconst float LookAheadDistance = FMath::Min(\n\t\t(CursorDistance - CameraLookAheadDeadZone) * CameraLookAheadStrength,\n\t\tCameraLookAheadMaxDistance);\n\tDesiredOffset = FlatOffset.GetSafeNormal2D() * LookAheadDistance;\n}\nCurrentCameraLookAheadOffset = FMath::VInterpTo(\n\tCurrentCameraLookAheadOffset, DesiredOffset,\n\tDeltaSeconds, CameraLookAheadInterpSpeed);"
     },
     "summary": "스태미나를 쓰는 대시와, 겨눈 쪽을 먼저 보여 주는 카메라"
    },
    {
     "id": "runtime-paint",
     "title": "부위를 골라 직접 그리는 캐릭터 커스터마이징",
     "goal": "여섯 명이 같은 캐릭터를 쓰기 때문에 난투 중에 서로를 한눈에 알아보기 어려웠습니다. 정해진 스킨을 고르는 대신, 로비에서 자기 캐릭터에 직접 그리게 하고 싶었습니다.",
     "design": "마켓플레이스의 런타임 메시 페인팅 플러그인을 가져와 눈·앞치마·모자 부위에 페인트 타깃을 연결했습니다. 로비에서 캐릭터를 돌려 보며 색상 팔레트로 칠합니다. 기본 외형인 캐릭터와 데디케이티드 서버에서는 렌더 타깃을 만들지 않고, 편집을 시작하거나 커스텀 외형을 받을 때만 생성합니다.",
     "result": "로비에서 그린 외형이 경기장 캐릭터에 그대로 적용됩니다. 그리지 않은 캐릭터는 렌더 타깃 메모리를 쓰지 않습니다.",
     "image": {
      "src": "assets/kc-paint-stars.webp",
      "alt": "검은 앞치마와 흰 별 눈을 그린 빨간 캐릭터와 색상 팔레트"
     },
     "code": {
      "file": "KCPlayerCustomizationComponent.cpp",
      "source": "bool UKCPlayerCustomizationComponent::CreateRuntimeAppearance()\n{\n\tif (IsRuntimeAppearanceReady()) return true;\n\tif (GetNetMode() == NM_DedicatedServer || !CreateRuntimeVisuals())\n\t{\n\t\treturn false;\n\t}\n\tRuntimePaintTarget = NewObject<URuntimeMeshPaintTargetComponent>(\n\t\tGetOwner(), TEXT(\"PaintTarget_PlayerCustomization\"));\n\tRuntimePaintTarget->RuntimeRenderTargetWidth =\n\t\tKCCustomizationNetwork::ExpectedRenderTargetSize;   // 256\n\tRuntimePaintTarget->RuntimeRenderTargetHeight =\n\t\tKCCustomizationNetwork::ExpectedRenderTargetSize;\n\tRuntimePaintTarget->RuntimeRenderTargetFormat = RTF_RGBA16f;\n\tRuntimePaintTarget->bReplicateRuntimePaint = false;\n\t...\n}"
     },
     "links": [
      {
       "label": "커스터마이징 시연 영상 (YouTube)",
       "url": "https://www.youtube.com/watch?v=wCSa-LrKmb4"
      }
     ],
     "summary": "로비에서 눈·앞치마·모자에 직접 그리는 커스터마이징"
    },
    {
     "id": "save-version",
     "title": "외형 해상도 전환과 저장 버전 호환",
     "goal": "페인트 렌더 타깃을 512에서 256으로 줄이면서, 이전 해상도로 저장된 데이터와 네트워크로 전달되는 데이터가 섞이는 문제를 다뤄야 했습니다. 해상도를 낮춰도 그림이 뭉개지지 않는지도 먼저 확인해야 했습니다.",
     "design": "먼저 콘솔 변수(kc.Customization.PreviewRenderTargetSize)로 256 크기를 로컬 미리보기 전용 A/B 모드로 시험했고, 이 모드에서는 저장과 업로드를 막았습니다. 비교 뒤 256을 정식 크기로 바꾸면서 SaveGame에 저장 버전과 스키마 버전을 함께 기록했습니다. 규격이 맞지 않는 로컬 저장은 없는 것으로 처리해 기본 외형으로 시작하고, 다음 저장 때 정상 데이터로 덮어씁니다.",
     "result": "256 해상도가 정식 크기가 되었고, 이전 버전 저장 데이터는 오류 없이 기본 외형으로 초기화됩니다. 저장·네트워크 자동 검사로 확인했습니다.",
     "code": {
      "file": "KCCustomizationSaveSubsystem.cpp",
      "source": "bool IsCurrentSaveData(const UKCCustomizationSaveGame* SaveData)\n{\n\treturn SaveData &&\n\t\tSaveData->SaveVersion == UKCCustomizationSaveGame::CurrentSaveVersion &&\n\t\tSaveData->TargetSchemaVersion ==\n\t\t\tUKCCustomizationSaveGame::CurrentTargetSchemaVersion;\n}\n\nbool IsObsoleteSaveData(const UKCCustomizationSaveGame* SaveData)\n{\n\treturn SaveData &&\n\t\tSaveData->SaveVersion < UKCCustomizationSaveGame::CurrentSaveVersion &&\n\t\tSaveData->TargetSchemaVersion <\n\t\t\tUKCCustomizationSaveGame::CurrentTargetSchemaVersion;\n}"
     },
     "summary": "해상도를 512에서 256으로 낮추면서 옛 저장 데이터와 섞이지 않게"
    },
    {
     "id": "chunk-sync",
     "title": "외형 멀티플레이 동기화 최적화",
     "goal": "저장한 그림이 다른 참가자의 로비와 경기장에서도 똑같이 보여야 했습니다. 그림 데이터는 한 번에 보내기에는 크고, 여섯 명이 서로의 외형을 받아야 합니다.",
     "design": "구조(Revision·Hash 복제 + 32KB 청크와 ACK 전송)는 Codex 제안을 바탕으로 했습니다. 저는 그 위에서 단계별로 최적화했습니다. 전체 복사를 MoveTemp 이동으로 바꾸고, 서버 다운로드는 수신자마다 버퍼를 복제하지 않고 PlayerState의 검증된 데이터를 참조합니다. PlayerState 교체와 심리스 트래블 때 임시 버퍼와 캐시를 정리하고, 편집 기록은 16개·16MiB로 상한을 뒀습니다.",
     "result": "저장하면 다른 참가자 화면에도 같은 외형이 나타나는 것을 멀티플레이 테스트에서 확인했습니다. 앞 청크의 ACK를 받은 뒤 다음 청크를 보내 ReliableBufferOverflow가 나지 않게 했습니다. 청크 크기나 순서가 맞지 않는 업로드는 서버가 중단시킵니다.",
     "image": {
      "src": "assets/kc-lobby-after-save.webp",
      "alt": "파란 팀 로비에서 빨간 캐릭터의 검은 앞치마와 별 모양 눈이 보이는 화면"
     },
     "code": {
      "file": "KCCustomizationNetworkComponent.cpp",
      "source": "void UKCCustomizationNetworkComponent::ServerUploadCustomizationChunk_Implementation(\n\tconst int32 UploadId, const int32 ChunkIndex, const TArray<uint8>& ChunkBytes)\n{\n\tif (ActiveCustomizationUpload.UploadId != UploadId ||\n\t\tActiveCustomizationUpload.NextChunkIndex != ChunkIndex ||\n\t\tChunkBytes.IsEmpty() ||\n\t\tChunkBytes.Num() > KCCustomizationNetwork::ChunkSizeBytes ||\n\t\tActiveCustomizationUpload.Bytes.Num() + ChunkBytes.Num() >\n\t\t\tActiveCustomizationUpload.ExpectedBytes)\n\t{\n\t\tActiveCustomizationUpload.Reset();\n\t\tClientFinishCustomizationUpload(UploadId, false);\n\t\treturn;\n\t}\n\tActiveCustomizationUpload.Bytes.Append(ChunkBytes);\n\t++ActiveCustomizationUpload.NextChunkIndex;\n\tClientRequestCustomizationUploadChunk(   // 다음 조각 요청(ACK)\n\t\tUploadId, ActiveCustomizationUpload.NextChunkIndex);\n}"
     },
     "summary": "큰 그림 데이터를 버퍼 초과 없이 나눠 주고받는 동기화"
    }
   ],
   "troubleshooting": [
    {
     "id": "attack-stuck",
     "title": "대시와 공격을 빠르게 누르면 공격이 먹통",
     "problem": "멀티플레이 테스트에서 대시와 공격을 빠르게 입력하면 공격이 나가지 않았고, 이후 공격 입력이 계속 무시됐습니다. 후라이팬을 버렸다가 다시 주워야 복구됐습니다.",
     "cause": "공격 몽타주가 블렌드아웃된 뒤 대시 몽타주에 끊기면 완료·중단 콜백이 모두 오지 않는 구간이 있어, 공격 어빌리티가 서버에서 활성 상태로 남았습니다. 대시 중 공격을 막는 공통 태그도 없었습니다.",
     "fix": "공격 어빌리티에 공통 태그 Ability.Attack을 붙이고 대시가 이 태그를 차단하게 했습니다. 클라이언트도 예측 재생 전에 차단 여부를 확인합니다. 블렌드아웃 뒤에 끊겨도 중단 콜백이 오게 하고, 대시는 루트 모션 종료와 몽타주 종료 중 먼저 오는 쪽에서 끝나도록 했습니다.",
     "result": "대시 중에는 공격이 시작되지 않고, 연타해도 공격 어빌리티가 고착되지 않습니다.",
     "code": {
      "file": "KCGA_PlayerDash.cpp · KCAbilitySystemComponent.cpp",
      "source": "// 대시가 활성인 동안 공격 어빌리티를 GAS에서 차단\nActivationOwnedTags.AddTag(TAG_KC_State_Dashing);\nBlockAbilitiesWithTag.AddTag(TAG_KC_Ability_Attack);\n\n// 클라이언트가 공격 몽타주를 먼저 예측 재생해 대시를 끊지 않도록 확인\nconst FGameplayTagContainer* AbilityTags = Spec && Spec->Ability\n\t? &Spec->Ability->GetAssetTags()\n\t: nullptr;\nif (AbilityTags && AbilityTags->HasTag(TAG_KC_Ability_Attack) &&\n\tAreAbilityTagsBlocked(*AbilityTags))\n{\n\treturn false;\n}"
     }
    },
    {
     "id": "rt-memory",
     "title": "캐릭터마다 16 MiB를 쓰던 렌더 타깃",
     "metric": "약 16 → 4 MiB",
     "metricLabel": "캐릭터당 페인트 렌더 타깃 · 해상도 기준 계산값",
     "problem": "꾸민 플레이어가 여럿 모이면 렉이 걸리거나 튕기는 일이 있었습니다. 당시 수치를 재지는 않았고, 메모리를 쓰는 곳부터 살폈습니다.",
     "cause": "그리지 않은 캐릭터, 빈 로비 슬롯, 데디케이티드 서버에도 512×512 RGBA16f 렌더 타깃을 만들었습니다.",
     "fix": "커스텀 외형을 적용하거나 편집을 시작할 때만 생성하고, 기본 외형으로 돌아가면 해제합니다. 이어서 콘솔 변수로 256 크기를 A/B 비교한 뒤 정식 크기로 바꿨습니다.",
     "result": "해상도 기준 계산으로 캐릭터당 약 16 → 4 MiB. 프로파일러 실측은 하지 않았습니다."
    },
    {
     "id": "reenter",
     "title": "재입장하면 같은 그림을 새 그림으로 인식",
     "problem": "로비에 다시 들어온 뒤 저장한 외형을 올리면 업로드가 실패했습니다.",
     "cause": "그림 데이터에 들어가는 액터 이름 끝의 인스턴스 번호(_C_0, _C_1)가 재입장마다 바뀌어, 같은 그림인데 Hash가 달라졌습니다.",
     "fix": "저장·전송 전에 인스턴스 번호를 빼는 정규화를 넣고, 기존 저장에 쌓인 중복도 정리했습니다.",
     "result": "번호가 바뀌어도 같은 그림으로 인식하며, 정규화 테스트를 추가했습니다."
    },
    {
     "id": "release",
     "title": "로비 표시 캐릭터가 사라질 때 받던 외형이 유실",
     "problem": "로비에서 받던 외형이 경기 시작 뒤 캐릭터에 적용되지 않아, 같은 외형 데이터를 처음부터 다시 받아야 했습니다.",
     "cause": "로비 표시용 액터가 먼저 사라지면 ForgetCustomizationData가 캐시와 전송 상태를 모두 지웠습니다.",
     "fix": "ReleaseCustomizationTarget을 추가해 해당 컴포넌트가 등록한 적용 대상만 분리하고, 수신 중인 다운로드는 끝까지 받아 캐시에 남기도록 했습니다. bPresentationBinding 플래그로 비소유 로비 캐릭터의 수명주기 콜백이 명시적 로비 바인딩을 지우지 못하게 막았습니다.",
     "result": "로비 표시 액터가 사라져도, 같은 PlayerState를 이어서 표시할 Pawn이 캐시와 진행 중인 다운로드를 재사용합니다.",
     "code": {
      "file": "KCCustomizationNetworkComponent.cpp",
      "source": "PendingCustomizationTargets.Remove(TargetPlayerState);\n\n// 수신 중인 데이터는 끝까지 받아 캐시에 남깁니다. 로비 표시 액터가\n// 먼저 사라져도 이어서 생성된 플레이어 Pawn이 같은 데이터를 재사용합니다.\nif (ActiveCustomizationRequestPlayerState.Get() == TargetPlayerState)\n{\n\treturn;\n}\n\n// 아직 시작하지 않은 요청은 적용 대상이 없으므로 다음 바인딩 때 다시 요청합니다.\nPendingCustomizationRevisions.Remove(TargetPlayerState);\nTryStartNextCustomizationDownload();"
     }
    }
   ],
   "planning": {
    "title": "팀장 · 공동 기획",
    "body": "참고 게임 조사와 투표를 진행하고, 후보마다 반복할 행동과 첫 버전 기능을 비교해 대전 규칙을 정했습니다.",
    "images": [
     {
      "src": "assets/kc-planning-board.webp",
      "label": "팀에서 비교한 기획안과 최소 구현 범위"
     },
     {
      "src": "assets/kc-research-vote.webp",
      "label": "참고 게임 투표와 기획 회의 기록"
     }
    ]
   },
   "learnings": [
    "클라이언트 입력은 서버에서 범위와 빈도, 대상까지 다시 검증합니다.",
    "어빌리티는 시작보다 끝이 어렵습니다. 끊기는 모든 경로에서 종료가 보장되는지 봐야 합니다.",
    "큰 데이터는 바뀌었다는 사실만 복제하고, 필요한 쪽이 받아 가게 합니다.",
    "실행마다 바뀌는 값은 정규화해야 같은 데이터로 인식됩니다.",
    "메모리는 줄이기 전에 누가 필요한지부터 봅니다. 재지 않은 수치는 계산값이라고 적습니다."
   ],
   "more": {
    "title": "그 밖에 맡은 작업",
    "groups": [
     {
      "title": "플레이어",
      "items": [
       "캡슐형 캐릭터 구성과 팀 ID에 따른 머터리얼 변경",
       "도구 타격·피격·아이템 드는 애니메이션 연결",
       "감정표현 순차 재생, 대시 뒤 경직 조정"
      ]
     },
     {
      "title": "로비 · 커스터마이징",
      "items": [
       "로비 커스터마이징 화면 배치와 편집 흐름",
       "편집 중 닉네임 위젯 가리기, 슬롯 이동 방어",
       "패키징 빌드에서만 나는 커스터마이징 오류 수정"
      ]
     },
     {
      "title": "사운드 · 도구",
      "items": [
       "대시 효과음과 거리 감쇠, 전투 BGM과 결과 효과음",
       "아이템 아이콘 생성기 플러그인 도입",
       "대시·커스터마이징 저장·네트워크 자동 검사 작성"
      ]
     }
    ]
   },
   "homeRoles": [
    "팀장, 플레이어 조작과 서버 입력 검증",
    "직접 그리는 캐릭터 커스터마이징",
    "외형 멀티플레이 동기화 최적화"
   ]
  },
  {
   "id": "bastatia-furniture",
   "name": "PATHFINDER 바스타티아 가구",
   "category": "asset",
   "kind": "환경 에셋",
   "tag": "Blender MCP",
   "parent": "pado",
   "headline": "바스타티아의 오래된 집에 놓일 가구는 침대 한 종에서 시작했습니다. 언리얼로 옮기자 천 이불이 반짝여, 같은 침대를 두 화면에 놓고 재질을 다시 맞췄습니다.",
   "summary": "침대의 목재와 천을 기준으로 가구 36종을 만들고, 언리얼에서 재질과 충돌을 검수했습니다.",
   "role": "외형·규격 결정 · AI 제작 진행 · Unreal 검수",
   "poster": "assets/bastatia-bed.webp",
   "mediaTitle": "바스타티아 가구의 재질과 규격",
   "media": [
    {
     "label": "재질 수정 전후",
     "image": "assets/bastatia-bed-material.webp",
     "scope": "Unreal 검수 화면",
     "caption": "왼쪽에서는 천 이불이 코팅한 것처럼 반짝입니다. 표면 굴곡을 표현하는 노멀맵이 거칠기 입력에 연결된 것을 찾아 원래의 거칠기 텍스처로 바꿨습니다. 오른쪽은 수정한 이불을 같은 각도에서 본 모습입니다."
    },
    {
     "label": "기준이 된 침대",
     "image": "assets/bastatia-bed.webp",
     "scope": "Blender 렌더",
     "caption": "침대 프레임의 닳은 모서리와 눌린 이불 주름이 보이는 제작 원본입니다."
    },
    {
     "label": "가구 세트 36종",
     "image": "assets/bastatia-furniture-set.webp",
     "scope": "가구 목록과 모델 사양",
     "caption": "침대, 책장, 주방·공방 가구 36종의 렌더와 크기, 삼각형 수, 텍스처 해상도를 모았습니다."
    }
   ],
   "sections": [
    {
     "title": "손이 자주 닿는 곳에 남긴 흔적",
     "body": "침대와 나란히 놓으니 새로 만든 가구는 도장이 너무 깨끗했습니다. 손잡이 둘레와 모서리에는 벗겨진 자국을, 싱크대 배수구 주변에는 물때를 더했습니다."
    },
    {
     "title": "게임 안에서 쓸 수 있는 가구로",
     "body": "침대 원본은 삼각형 188,690개였고, 게임용 모델은 30,446개로 줄였습니다. 언리얼 검수 레벨에서는 가구 36종의 충돌을 점검하고 문을 연 자리와 다리 사이 등 빈 공간 10곳이 막히지 않는지 확인했습니다."
    }
   ]
  },
  {
   "id": "icons",
   "number": "02",
   "name": "아이템 아이콘 생성기",
   "category": "tool",
   "kind": "Unreal Editor 플러그인",
   "parent": "ft",
   "headline": "아이템마다 카메라와 조명을 맞추고 이미지를 저장하던 반복 작업을 줄이기 위해 만들었습니다.",
   "summary": "여러 아이템을 같은 설정으로 촬영하고 구도가 맞지 않는 것만 보정하는 Unreal Editor 도구입니다.",
   "role": "도구 기획 · 촬영 기준 결정 · 에디터 플러그인 구현(AI 코딩 도구 활용)",
   "poster": "assets/icon-tool.webp",
   "coverVideo": "assets/icon-tool.mp4",
   "visualStory": {
    "title": "여섯 모델에 같은 설정을 쓰고, 부채만 다시 맞추기",
    "frames": [
     {
      "src": "assets/icon-batch-list.webp",
      "title": "여섯 모델을 한 목록에",
      "caption": "출력 크기와 투명 배경을 한 번 정하면 목록에 담은 여섯 모델에 함께 적용됩니다.",
      "alt": "모델 여섯 개가 체크된 목록과 선택한 빨간 모델의 투명 배경 미리보기"
     },
     {
      "src": "assets/icon-fan-framing.webp",
      "title": "부채 하나의 각도 보정",
      "caption": "미리보기에서 부채만 돌려 손잡이와 부챗살이 함께 보이는 구도를 잡았습니다.",
      "alt": "손잡이가 왼쪽을 향하고 둥근 부채 면이 온전히 보이는 아이콘 미리보기"
     }
    ]
   },
   "mediaTitle": "아이템 아이콘 일괄 촬영 시연",
   "media": [
    {
     "label": "여러 모델 불러오기",
     "src": "assets/icon-tool.mp4",
     "poster": "assets/icon-tool.webp",
     "caption": "에디터에서 모델 여섯 개를 함께 불러옵니다. 목록에서 항목을 고르면 오른쪽에 투명 배경의 아이콘이 뜹니다."
    },
    {
     "label": "부채 구도 보정",
     "src": "assets/icon-result.mp4",
     "poster": "assets/icon-result.webp",
     "caption": "부채 하나를 돌려 보며 손잡이와 부챗살이 함께 보이는 각도를 고릅니다."
    }
   ],
   "sections": [
    {
     "title": "한 장씩 촬영하던 아이콘을 한꺼번에 저장하기",
     "body": "여러 아이템에 공통 조명과 출력 크기를 한 번에 적용합니다. 구도가 어색한 아이템만 미리보기에서 각도나 위치를 고친 뒤 ‘전체 생성’을 누르면 아이콘이 차례로 저장됩니다.",
     "links": [
      {
       "url": "https://think95592.tistory.com/106",
       "label": "촬영·저장 방식 개발 기록"
      }
     ],
     "code": {
      "file": "ItemIconBatchJob.cpp",
      "url": "https://github.com/wns96096-ui/UE-Item-Icon-Generator/blob/main/Source/ItemIconGeneratorEditor/Private/ItemIconBatchJob.cpp",
      "note": "아이콘 한 장을 만들 때마다 에셋 컴파일을 기다리면 수가 늘수록 느려집니다. 일괄 작업은 시작할 때 한 번만 컴파일을 끝내고, 에디터 티커에서 한 틱에 아이템 하나씩 처리해 생성 중에도 에디터가 멈추지 않고 취소할 수 있게 했습니다.",
      "source": "void UItemIconBatchJob::PrepareBatch()\n{\n\tfor (int32 ItemIndex = 0; ItemIndex < BatchRequest.Items.Num(); ++ItemIndex)\n\t{\n\t\tLoadedMeshes[ItemIndex] = BatchRequest.Items[ItemIndex].StaticMesh.LoadSynchronous();\n\t}\n\n\t// A batch pays the asset/material compilation cost once instead of once per icon.\n\tFAssetCompilingManager::Get().FinishAllCompilation();\n\tProgress.State = EItemIconBatchState::Running;\n\tBroadcastProgress();\n}\n\nbool UItemIconBatchJob::Tick(float DeltaTime)\n{\n\tif (bCancellationRequested)\n\t{\n\t\tMarkRemainingCancelled();\n\t\tFinishBatch(true, false);\n\t\treturn false;\n\t}\n\tif (Progress.State == EItemIconBatchState::Preparing) { PrepareBatch(); return IsRunning(); }\n\tif (Progress.State == EItemIconBatchState::Running)   { ProcessNextItem(); return IsRunning(); }\n\treturn false;\n}"
     }
    },
    {
     "title": "다른 게임에서도 같은 도구 쓰기",
     "body": "처음에는 Mya cat의 아이템 데이터에 맞춰 만든 기능이었습니다. 다른 게임에서도 쓸 수 있도록 3D 모델을 아이콘으로 만드는 부분을 플러그인으로 분리했습니다. 생성한 이미지를 어느 아이템에 연결할지는 각 게임에서 정합니다. 언리얼 5.7에서 빌드했고, 5.8에서는 플러그인만 따로 패키징했습니다.",
     "links": [
      {
       "url": "https://github.com/wns96096-ui/UE-Item-Icon-Generator",
       "label": "GitHub에서 플러그인 보기"
      }
     ],
     "code": {
      "file": "ItemIconPreviewRenderer.cpp",
      "url": "https://github.com/wns96096-ui/UE-Item-Icon-Generator/blob/main/Source/ItemIconGeneratorEditor/Private/ItemIconPreviewRenderer.cpp",
      "note": "다른 프로젝트의 모델은 피벗이 모델 중심에 있다는 보장이 없습니다. 카메라가 에셋의 피벗 대신 실제로 그려지는 범위(Bounds)의 중심을 보도록 해, 피벗이 치우친 모델도 돌렸을 때 화면 가운데에 남게 했습니다.",
      "source": "const FBoxSphereBounds Bounds = MeshComponent->Bounds;\n// Frame the rendered geometry rather than the imported asset pivot. This keeps\n// off-center meshes visually anchored while they are rotated in the preview.\nconst FVector TargetLocation = Bounds.Origin + Settings.CameraTargetOffset;\nconst float Radius = FMath::Max(Bounds.SphereRadius, 10.0f);\nconst float CameraDistance = Radius * FMath::Max(Settings.CameraDistanceMultiplier, 0.01f);\nconst FRotator CameraOrbitRotation(\n\tFMath::Clamp(Settings.CameraPitch, -89.0f, 89.0f), Settings.CameraYaw, 0.0f);\nconst FVector CameraLocation = TargetLocation - CameraOrbitRotation.Vector() * CameraDistance;"
     }
    }
   ]
  },
  {
   "id": "motion",
   "name": "캐릭터 모션 제작 실험",
   "category": "experiment",
   "kind": "PATHFINDER 애니메이션",
   "parent": "pado",
   "headline": "캐릭터가 제자리에서 왼팔에 붕대를 감도록 했는데, 처음 생성한 동작에서는 손이 팔을 비껴갔습니다. 오른손의 경로를 다시 잡고 실제 플레이어의 대기 자세로 이어지는지 시험했습니다.",
   "summary": "손이 팔을 비껴가는 붕대 동작을 보정하고, 수류탄 투척은 생성 시안과 기존 모션캡처로 각각 시험했습니다.",
   "role": "애니메이션 생성 · 자세 보정 · 다른 캐릭터 뼈대로 동작 옮기기",
   "poster": "assets/motion-generation.webp",
   "coverVideo": "assets/motion-generation.mp4",
   "visualStory": {
    "title": "붕대를 감고 대기 자세로 돌아오기까지",
    "frames": [
     {
      "src": "assets/motion-bandage-lift.webp",
      "title": "왼팔을 들어 올리기",
      "caption": "두 팔을 몸 앞으로 모아 오른손이 왼팔에 닿을 위치를 잡습니다.",
      "alt": "왼팔을 굽혀 올리고 오른손을 그쪽으로 뻗는 캐릭터"
     },
     {
      "src": "assets/motion-bandage-wrap.webp",
      "title": "왼팔을 감싸는 중간 자세",
      "caption": "처음에 오른손이 왼팔을 비껴갔던 구간입니다. 보정한 동작에서는 오른손이 팔 아래쪽을 돌아 나옵니다.",
      "alt": "왼팔을 가슴 앞에 두고 오른손으로 팔 아래쪽을 감싸는 캐릭터"
     },
     {
      "src": "assets/motion-bandage-lower.webp",
      "title": "다시 대기 자세로",
      "caption": "붕대를 감은 뒤 양손을 내려 원래의 대기 자세로 이어지는지 확인했습니다.",
      "alt": "양손을 몸 옆으로 내린 동작 끝의 캐릭터"
     }
    ]
   },
   "mediaTitle": "붕대와 투척 모션을 에디터에서 비교하기",
   "media": [
    {
     "label": "보정한 붕대 동작",
     "src": "assets/motion-generation.mp4",
     "poster": "assets/motion-generation.webp",
     "scope": "Unreal Engine 5.9 · Kimodo v1.2",
     "caption": "같은 5초 동작을 두 거리에서 촬영했습니다. 왼쪽에서는 발이 제자리에 남는지, 오른쪽에서는 오른손이 왼팔을 감싸는지 볼 수 있습니다.",
     "links": [
      {
       "label": "환경 설정과 모델 접근",
       "url": "https://think95592.tistory.com/126"
      },
      {
       "label": "Kimodo v1.2 사용 후기",
       "url": "https://think95592.tistory.com/127"
      }
     ],
     "rejected": [
      {
       "label": "수류탄 투척 생성 시안 1",
       "src": "assets/motion-rejected-1.mp4",
       "poster": "assets/motion-rejected-1.webp"
      },
      {
       "label": "수류탄 투척 생성 시안 2",
       "src": "assets/motion-rejected-2.mp4",
       "poster": "assets/motion-rejected-2.webp"
      }
     ]
    },
    {
     "label": "기존 투척 모션 비교",
     "src": "assets/motion-capture-comparison.mp4",
     "poster": "assets/motion-capture-comparison.jpg",
     "caption": "왼쪽은 원래 캐릭터(메타휴먼)의 투척 동작, 가운데는 다른 캐릭터(SOMA)의 뼈대로 옮긴 동작, 오른쪽은 원래 뼈대로 되돌린 동작입니다. 같은 순간에 팔을 올린 높이와 몸통 자세를 비교할 수 있습니다."
    }
   ],
   "sections": [
    {
     "title": "손이 팔을 감싸도록",
     "body": "첫 시도에는 시작과 끝의 대기 자세만 지정했습니다. 두 번째에는 중간 동작을 포함해 일곱 자세를 직접 잡아 다시 생성하고, 오른손이 왼팔을 도는 경로와 손가락의 쥐는 모양, 발의 위치를 보정했습니다."
    },
    {
     "title": "투척 동작을 확보하는 두 가지 방법",
     "body": "수류탄을 던지는 동작도 두 가지 시안으로 생성해 에디터에서 살펴봤고, 둘 다 게임 적용을 보류했습니다. 별도로 기존 모션캡처를 재사용할 때 자세가 어디서 달라지는지 보려고 다른 캐릭터 뼈대로 옮겼다가 원래 뼈대로 되돌려 비교했습니다."
    }
   ]
  }
 ]
};
