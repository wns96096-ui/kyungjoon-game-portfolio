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
    "body": "개발 중반에 게임 UI를 인계받았을 때는 화면 배치도 C++에서 정하고 있었습니다. 배치를 언리얼 에디터에서 직접 고칠 수 있게 옮기면서, 정거장에서는 장비 정비와 출격 준비를 한곳에 모으고 전투 중에는 현재 무기와 남은 탄약을 먼저 볼 수 있게 했습니다.",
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
       "date": "11월 24일 · 정거장 홈",
       "image": "assets/pado-station-after.webp",
       "alt": "원형 게이트 왼쪽에는 의뢰, 오른쪽에는 팀원의 준비 상태와 갈 수 있는 지역, 준비 버튼이 보인다.",
       "body": "상단 메뉴에서 상인을 만나고 왼쪽에서 의뢰를 확인합니다. 오른쪽에서는 목적지를 고르고 어느 팀원이 출격 준비를 마쳤는지 봅니다."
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
       "date": "11월 24일 · 정거장 홈",
       "image": "assets/pado-station-after.webp",
       "alt": "원정대 아래에 선택된 지역과 잠긴 지역이 나란히 표시되고 아래에 준비 버튼이 있다.",
       "body": "원정대 아래에서 선택한 지역과 잠긴 지역을 구분하고, 준비 버튼으로 장비 점검을 이어갑니다."
      }
     },
     {
      "id": "shop",
      "label": "상점 구매",
      "title": "상품을 고를 때 상인과 구매 정보가 함께 보이도록",
      "body": "거래창에서 상품 목록이 넓게 펼쳐지면 상인의 모습과 구매 정보가 양옆으로 밀렸습니다. 같은 상인에게 같은 탄약을 고른 화면으로 배치를 비교했습니다.",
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
       "date": "11월 13일 · 개편 후 실행 화면",
       "image": "assets/pado-shop-after.webp",
       "alt": "같은 탄약을 선택한 화면에서 상인 앞 공간이 넓어지고 가운데 세 열의 상품과 오른쪽 구매 정보가 보인다.",
       "body": "상품 목록을 세 열로 모으고 카드를 넓혔습니다. 왼쪽에는 상인이, 오른쪽에는 총액과 수량 조절이 함께 보입니다."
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
       "date": "11월 11일 · 실행 화면",
       "image": "assets/pado-inventory-direct-sale.webp",
       "alt": "창고와 장비 칸 위에 선택한 물건의 판매 수량과 금액을 보여주는 확인창이 열려 있다.",
       "body": "이제 창고에서 물건을 고르면 같은 화면 위에 확인창이 열립니다. 수량과 금액을 확인하고 판매하면 바로 창고 정리를 이어갈 수 있습니다."
      }
     },
     {
      "id": "item-info",
      "label": "아이템 정보",
      "title": "붕대를 가리키면 지금 할 수 있는 조작까지",
      "body": "같은 붕대라도 가방에 있으면 사용하고, 현장에서 찾았으면 가져옵니다. 아이템 설명에 보관 위치와 그 자리에서 가능한 조작을 함께 표시했습니다.",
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
       "title": "보관 위치에 맞춘 조작 안내",
       "date": "11월 30일 · 같은 붕대 위젯 검증",
       "image": "assets/pado-tooltip-bag.webp",
       "alt": "가방의 붕대 설명에서 사용, 나누기, 퀵슬롯 번호 변경을 안내한다.",
       "body": "가방에 있는 붕대의 설명 아래에 사용·나누기 등 가능한 동작을 바로 적었습니다."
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
      "body": "예전에는 의뢰를 수락하자마자 다른 탭으로 옮겨 가서 목표를 다시 찾아야 했습니다. 새로 받을 의뢰와 이미 맡은 의뢰를 한 목록에 모았습니다. 두 화면은 같은 의뢰를 받기 직전입니다.",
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
       "date": "11월 30일 · 위젯 검증",
       "image": "assets/pado-quest-after.webp",
       "alt": "같은 의뢰 화면 왼쪽의 탭이 현재와 완료 두 개로 정리돼 있다.",
       "body": "‘현재’에 받을 의뢰와 진행 중인 의뢰가 함께 남습니다. 끝낸 의뢰만 ‘완료’에서 확인합니다."
      }
     },
     {
      "id": "craft",
      "label": "제작",
      "title": "물건을 고르면 필요한 재료가 먼저 보이도록",
      "format": "4:3",
      "body": "같은 경량 조끼를 선택한 두 화면입니다. 레시피 목록과 상세의 명암을 나누고, 재료를 확인한 뒤 누를 제작 버튼에 강조색을 줬습니다.",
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
       "title": "상세 패널과 제작 버튼을 구분",
       "date": "11월 27일 · 위젯 검증",
       "image": "assets/pado-craft-after.webp",
       "alt": "같은 경량 조끼 레시피와 재료 수량이 밝은 패널에 있고, 아래에 주황색 제작 버튼이 있다.",
       "body": "수량은 밝은 상세 패널에서 비교하고 아래의 주황색 버튼으로 제작합니다."
      }
     },
     {
      "id": "research",
      "label": "연구·강화",
      "title": "올릴 능력과 현재 단계를 카드에서 바로 확인",
      "format": "68:55",
      "body": "캐릭터 능력을 강화할 때 무엇을 얼마나 올렸는지 비교할 수 있도록 연구 목록을 다시 배치했습니다. 두 장 모두 최대 체력을 한 단계 올린 상태입니다.",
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
       "date": "11월 30일 · 위젯 검증",
       "image": "assets/pado-research-after.webp",
       "alt": "두 열의 카드마다 능력 이름과 현재 단계가 표시되고 오른쪽에는 최대 체력의 다음 효과가 보인다.",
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
       "date": "11월 24일 · 우측 하단 확대",
       "image": "assets/pado-ui-current.webp",
       "thumbnail": "assets/pado-hud-slots-after.webp",
       "alt": "오른쪽 아래 빈 칸은 반투명하며 선택한 무기 옆에 잔탄 12와 예비탄 66이 표시된다.",
       "body": "빈 칸 너머로 바닥이 보이고, 선택한 권총 왼쪽에 장전된 12발과 예비탄 66발이 함께 표시됩니다."
      }
     },
     {
      "id": "map",
      "label": "현장 지도",
      "title": "지도를 열면 내 위치 주변부터 보이도록",
      "body": "플레이 중 길을 찾으려고 지도를 열면 전체 지역과 여러 정보가 한꺼번에 보였습니다. 열자마자 주변 골목을 볼 수 있게 하고, 의뢰와 기호 설명은 필요할 때 펼치도록 했습니다.",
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
       "title": "주변부터 보고 전체 지도로 전환",
       "date": "11월 27일 · 지도 위젯 검증",
       "image": "assets/pado-raid-map-after.webp",
       "alt": "가까운 골목과 건물 배치가 보이고 위쪽에는 접힌 의뢰와 범례, 아래에는 내 위치와 전체 지도 버튼이 있다.",
       "body": "내 주변을 먼저 보고, 더 넓은 길을 찾을 때 ‘전체 지도’를 누릅니다."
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
   "intro": "1~4명이 지하 정거장에서 다른 차원으로 출격해 도시에 필요한 물자를 회수하는 TPS 협동 익스트랙션 게임입니다. 5인 개발자 팀에서 기획·PM으로 시작했고, 개발 중반 UI 담당 팀원의 공백을 이어받아 정거장부터 레이드 HUD, 튜토리얼과 메인 메뉴까지 게임 UI 전반을 완성했습니다.",
   "cover": "assets/pado-ui-feature.webp",
   "period": "2026.10.01 – 2026.12.10",
   "team": "5명 · 개발자 캠프(전원 개발)",
   "env": "Unreal Engine 5.8 · C++ · UMG(MVVM)",
   "roles": [
    "팀장·PM, 개발 중반까지 전체 기획",
    "정거장·인벤토리·상점·제작·의뢰·지도 등 게임 UI 전반",
    "레이드 HUD 개발과 HUD 갱신 비용 최적화",
    "튜토리얼·메인 메뉴와 패키징 빌드 마감"
   ],
   "stats": [
    {
     "value": "11개 화면",
     "label": "UI 개편 전후 비교",
     "href": "#ui-evolution"
    },
    {
     "value": "71~76%↓",
     "label": "HUD 갱신 CPU 시간(중앙값)",
     "href": "#trouble-hud"
    },
    {
     "value": "1.7~3.5초 → 0",
     "label": "처치 순간 멈춤 제거",
     "href": "#trouble-hitch"
    },
    {
     "value": "843 / 1,762",
     "label": "내 커밋 / 팀 전체 (팀 최다)"
    }
   ],
   "architecture": {
    "title": "게임 구조와 담당 범위",
    "notes": [
     {
      "title": "화면 배치는 위젯, 상태와 요청은 뷰모델",
      "problem": "인벤토리 화면 하나가 배치·입력·서버 요청·응답 대기까지 모두 맡아, 배치를 고치면 요청 처리까지 흔들렸습니다.",
      "solution": "상태와 서버 요청은 뷰모델로 옮기고, 위젯은 받은 값을 그리는 일만 하도록 나눴습니다."
     },
     {
      "title": "HUD는 값이 바뀔 때만 갱신",
      "problem": "레이드 HUD가 매 프레임 위젯을 이름으로 찾고 같은 값을 다시 적용했습니다.",
      "solution": "위젯 참조를 한 번만 찾고, 표시값이 달라질 때만 화면에 반영합니다."
     },
     {
      "title": "서버가 확정한 뒤 화면 전환",
      "problem": "탈출·준비 상태를 클라이언트가 먼저 바꾸면 팀원 화면과 어긋났습니다.",
      "solution": "탈출과 목적지는 서버가 확정한 상태를 받아 화면을 바꾸도록 연결했습니다."
     }
    ],
    "nodes": [
     {
      "cls": "UPDInventoryViewModel 외",
      "title": "UI · 뷰모델",
      "desc": "정거장 홈, 인벤토리, 상점·제작·연구·의뢰, 지도, 설정",
      "owner": "me"
     },
     {
      "cls": "UPDRaidHUDWidget",
      "title": "레이드 HUD",
      "desc": "무기·탄약, 조준점, 피격 방향, 아군·탈출 표시",
      "owner": "me"
     },
     {
      "cls": "Core/Raid",
      "title": "출격 · 탈출 흐름",
      "desc": "목적지 동기화, 탈출 확정과 정거장 귀환",
      "owner": "me"
     },
     {
      "cls": "Tutorial",
      "title": "튜토리얼",
      "desc": "무전 대사, 자막·키 안내, 목표 마커, 전용 적",
      "owner": "me"
     },
     {
      "cls": "UPDServiceComponent",
      "title": "NPC 서비스 · 의뢰 판정",
      "desc": "상인 거래, 의뢰 진행과 처치 집계",
      "owner": "part"
     },
     {
      "cls": "Character",
      "title": "캐릭터 · 이동",
      "desc": "플레이어 캐릭터, 파쿠르, 상호작용",
      "owner": "part"
     },
     {
      "cls": "AbilitySystem",
      "title": "전투 · GAS",
      "desc": "사격, 어빌리티, 능력치, 타기팅",
      "owner": "team"
     },
     {
      "cls": "Inventory / Item",
      "title": "아이템 · 인벤토리 규칙",
      "desc": "서버 인벤토리 명령, 아이템 데이터",
      "owner": "team"
     },
     {
      "cls": "AI",
      "title": "AI · 보스",
      "desc": "경비대, 좀비, 보스 행동",
      "owner": "team"
     },
     {
      "cls": "Core/Session",
      "title": "세션 · 프로필",
      "desc": "방 생성·참가, 게임 흐름, 저장",
      "owner": "team"
     }
    ]
   },
   "features": [
    {
     "id": "inventory-mvvm",
     "title": "인벤토리의 상태와 요청을 뷰모델로 분리했습니다",
     "goal": "가방에서 창고로 물건을 옮기면 서버에 요청을 보내고 응답을 기다려야 합니다. 인벤토리 화면이 배치와 입력뿐 아니라 이동 요청, 응답 대기, 수량창 상태까지 함께 관리하고 있어, UI를 다듬다 배치를 바꾸면 요청 처리까지 영향을 받을 수 있었습니다.",
     "design": "UPDInventoryViewModel을 만들어 표시 자료, 선택·검색·페이지, 이동 요청과 응답 대기를 옮겼습니다. 요청마다 ID를 붙이고, 리슨 서버의 호스트처럼 요청을 보내는 도중 응답이 먼저 도착해도 현재 요청의 응답만 처리하도록 했습니다. 기존 위젯 배치는 그대로 두고 상태 문구만 바인딩했습니다.",
     "result": "화면 위젯은 받은 값을 그리는 일만 맡아, 이후 11개 화면을 개편하는 동안 배치를 바꿔도 서버 요청 흐름은 그대로 유지됐습니다.",
     "image": {
      "src": "assets/pado-inventory-direct-sale.webp",
      "alt": "정거장 인벤토리에서 판매 수량과 금액을 확인하는 창"
     },
     "code": {
      "file": "PDInventoryViewModel.cpp",
      "source": "bool UPDInventoryViewModel::Submit(const FPDInventoryCommand& Command)\n{\n\tif (IsRequestPending())\n\t{\n\t\tShowStatus(PDInventoryUI::GetText(TEXT(\"Status.Pending\")));\n\t\treturn false;\n\t}\n\tSynchronousResults.Reset();\n\tint32 RequestId;\n\t{\n\t\tTGuardValue<bool> Submitting(bSubmitting, true);\n\t\tRequestId = Commands->SubmitCommand(Command);\n\t}\n\tPendingRequestId = RequestId;\n\t// 리슨 서버 호스트는 SubmitCommand 도중 응답할 수 있다.\n\t// 반환된 ID를 먼저 저장한 뒤 쌓인 응답을 처리한다.\n\tconst auto Completed = MoveTemp(SynchronousResults);\n\tfor (const auto& Result : Completed) HandleCommandCompleted(Result);\n\tPublishPending();\n\treturn true;\n}"
     }
    },
    {
     "id": "raid-hud",
     "title": "레이드 HUD가 바뀐 값만 화면에 반영하도록 바꿨습니다",
     "goal": "전투 중에는 선택한 무기와 남은 탄약, 탈출 진행 상태가 바로 보여야 합니다. 하지만 HUD는 값이 그대로여도 매 프레임 위젯을 이름으로 찾고 같은 텍스트와 이미지를 다시 적용하고 있었습니다.",
     "design": "HUD가 만들어질 때 위젯 참조를 한 번 연결하고, 수량·가시성·텍스트·이미지마다 마지막으로 표시한 값과 비교해 달라질 때만 적용하는 함수를 두었습니다. 바닥의 전리품 안내는 대상·가림 탐색을 초당 30회로 제한하고, 탐색 사이에는 저장한 기준점으로 위치만 따라가게 했습니다.",
     "result": "무기·탄약·탈출 표시 갱신의 CPU 시간 중앙값이 71.2~76.2% 줄었습니다. 같은 조건의 300프레임을 비교했고, 레이드 HUD 자동화 검사를 통과했습니다.",
     "image": {
      "src": "assets/pado-ui-current.webp",
      "alt": "레이드 HUD 오른쪽 아래에 선택한 무기와 잔탄 12, 예비탄 66이 표시된 화면"
     },
     "code": {
      "file": "PDRaidHUDEquipment.cpp",
      "source": "void ShowIfChanged(UWidget* Widget, bool bVisible)\n{\n\tconst auto Visibility = bVisible\n\t\t? ESlateVisibility::HitTestInvisible : ESlateVisibility::Collapsed;\n\tif (Widget && Widget->GetVisibility() != Visibility)\n\t\tWidget->SetVisibility(Visibility);\n}\n\nvoid SetCountIfChanged(UTextBlock* Widget, TOptional<int32>& Displayed, int32 Count)\n{\n\tif (!Widget || (Displayed.IsSet() && Displayed.GetValue() == Count)) return;\n\tSetTextIfChanged(Widget, FText::AsNumber(Count));\n\tDisplayed = Count;\n}"
     },
     "images": [
      {
       "src": "assets/pado-loot-prompt.webp",
       "alt": "바닥의 상자에 가까이 가자 E 열기 안내가 뜬 화면"
      }
     ]
    },
    {
     "id": "station-flow",
     "title": "정거장 홈에서 정비와 출격을 한 흐름으로 묶었습니다",
     "goal": "초기 정거장은 제작하려면 대장장이에게, 출격하려면 출격문까지 걸어가야 했습니다. 팀원이 각자 다른 곳에 있으면 누가 준비됐는지, 어디로 가는지도 알기 어려웠습니다.",
     "design": "정거장을 메뉴형 홈으로 바꿔 상단 탭에서 상인·제작·연구를, 왼쪽에서 의뢰를, 오른쪽에서 목적지와 팀원 준비 상태를 보게 했습니다. 방장이 목적지를 고르면 모두에게 같은 지역을 표시하고, 준비 후 목적지가 바뀌면 준비가 풀린다고 미리 알립니다.",
     "result": "혼자서도 팀으로도 같은 화면에서 장비를 정리하고 출격합니다. 탈출은 서버가 확정한 뒤 정거장으로 돌아오고, 결과 화면은 위젯 블루프린트로 분리해 C++ 재빌드 없이 고칠 수 있습니다.",
     "image": {
      "src": "assets/pado-station-after.webp",
      "alt": "원형 게이트 왼쪽에 의뢰, 오른쪽에 팀원 준비 상태와 목적지, 준비 버튼이 있는 정거장 홈"
     }
    },
    {
     "id": "finishing",
     "title": "첫 실행부터 레이드까지 끊기지 않게 마감했습니다",
     "goal": "기능이 각자 완성돼도 처음 실행한 사람이 조작을 배우고 정거장을 거쳐 레이드까지 자연스럽게 이어져야 게임이 됩니다.",
     "design": "첫 실행 시 튜토리얼로 들어가 오퍼레이터 무전 12줄과 자막, 키 안내, 목표 마커로 조작을 익히게 했습니다. 메인 메뉴 배경은 정거장 3D 장면으로 바꿨습니다. 레이드 HUD에는 카메라 기준 피격 방향, 시야 안 적과 공격자 표식, 무기별 조준점, 기절한 아군의 방향과 거리를 더했습니다.",
     "result": "패키징 빌드에서 튜토리얼·메인 메뉴 맵이 빠지던 문제까지 고쳐, 첫 실행부터 레이드까지 빌드에서 이어집니다. 화면마다 달랐던 색은 공용 팔레트와 공용 위젯으로 통일했습니다.",
     "images": [
      {
       "src": "assets/pado-tutorial.webp",
       "alt": "튜토리얼에서 오퍼레이터 무전 자막과 걷기·앉기 키 안내가 함께 보이는 화면"
      },
      {
       "src": "assets/pado-main-menu.webp",
       "alt": "정거장의 원형 게이트를 배경으로 한 PATHFINDER 메인 메뉴"
      },
      {
       "src": "assets/pado-hud-hit.webp",
       "alt": "피격 순간 화면 가장자리가 붉어지고 조준점 근처에 피격 방향이 표시된 레이드 HUD"
      },
      {
       "src": "assets/pado-hud-enemy.webp",
       "alt": "시야 안의 적 위에 주황색 표식이 뜬 레이드 전투 화면"
      }
     ]
    }
   ],
   "planning": {
    "title": "기획 · PM",
    "body": "전원이 개발자인 5인 팀에서 처음에는 기획과 PM을 맡았습니다. 개발 중반 UI 담당 팀원이 입원하면서 UI를 이어받았고, 큰 방향이 잡힌 뒤에는 각 파트의 세부 기획을 담당 팀원이 직접 정하거나 저와 논의해 정하도록 나눴습니다.",
    "items": [
     {
      "title": "지금 돌아갈까, 한 곳만 더 둘러볼까",
      "body": "필요한 부품을 찾은 순간에도 선택이 남게 했습니다. 바로 탈출하면 회수한 재료로 장비를 만들 수 있고, 더 깊이 들어가면 가방 속 물자까지 잃을 수 있습니다. 일반 탐색과 보스전의 예상 수확과 탄약·치료비를 비교해 보상을 정했습니다."
     },
     {
      "title": "다음 지역에서 달라지는 탐색",
      "body": "첫 지역은 경비대의 시야를 피해 물자를 모으는 도시, 다음 지역은 총성이 좀비를 끌어들이는 폐허로 기획했습니다. 지역 보스를 쓰러뜨리면 다음 지역으로 넘어갑니다."
     },
     {
      "title": "팀이 함께 쓸 진행 기준",
      "body": "보스를 함께 잡았다면 마지막 한 발을 누가 쐈든 그 지역의 파티원 모두에게 처치를 인정합니다. 공통 기획서에 규칙을 적고, 담당별 문서에는 처치 확인부터 의뢰 완료와 기록 저장까지 각 파트가 주고받을 정보를 정리했습니다."
     },
     {
      "title": "기획서는 작업자와 함께 읽기",
      "body": "구현 속도를 개별 기획서 검토가 따라가지 못해 다시 만드는 일이 생겼습니다. 메인 문서는 취합용으로 두고 개별 문서를 작업자와 함께 읽으며 이해한 내용을 맞추자, 기획과 구현이 어긋나는 일이 줄었습니다."
     }
    ]
   },
   "troubleshooting": [
    {
     "id": "hud",
     "title": "레이드 HUD의 반복 갱신 비용",
     "metric": "71.2~76.2%",
     "metricLabel": "대상 HUD 갱신 CPU 시간 중앙값 감소",
     "problem": "탄약이나 탈출 상태가 그대로여도 HUD가 매 프레임 위젯을 찾고 표시값을 다시 만들었습니다.",
     "cause": "갱신 경로를 위젯 검색, 표시값 생성, 화면 적용으로 나눠 측정하니 같은 값을 반복 적용하는 비용이 대부분이었습니다.",
     "fix": "위젯 참조를 재사용하고 값이 달라질 때만 갱신합니다. HUD가 다시 만들어지면 저장한 참조와 표시값을 초기화합니다.",
     "result": "같은 조건에서 무기 전환, 탄종 선택, 탈출 표시를 비교했습니다. HUD 전체 갱신 중앙값도 36~40% 줄었습니다.",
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
     "title": "적을 처치할 때마다 1.7~3.5초 멈춤",
     "metric": "1.7~3.5초 → 0",
     "metricLabel": "처치 순간 멈춤",
     "problem": "레이드에서 적을 처치하는 순간마다 게임이 1.7~3.5초씩 멈췄습니다.",
     "cause": "의뢰의 처치 판정이 처치 대상 표의 모든 행을 돌며 대상 블루프린트를 LoadSynchronous()로 동기 로드하고 있었습니다.",
     "fix": "메모리에 없는 클래스는 맵에 살아 있는 적일 수 없으므로, 이미 로드된 클래스만 확인하는 Get()으로 바꿨습니다.",
     "result": "판정 결과는 그대로 두고 처치 순간의 멈춤을 없앴습니다. 멈춤의 원인은 무거운 연산보다 ‘언제 무엇을 로드하느냐’에 있었습니다.",
     "code": {
      "file": "PDServiceQuestObjectives.cpp",
      "source": "- if (... || !Enemy.IsA(Target->ActorClass.LoadSynchronous()) || ...) continue;\n+ if (!Target || Target->Type != EPDQuestObjectiveType::Kill\n+     || Target->ActorClass.IsNull()) continue;\n+ // 처치마다 대상 BP를 동기 로드하면 1.7~3.5초 멈춘다.\n+ // 메모리에 없는 클래스는 맵에 살아 있는 적일 수 없어 판정이 같다.\n+ const UClass* TargetClass = Target->ActorClass.Get();\n+ if (!TargetClass || !Enemy.IsA(TargetClass)\n+     || (Target->bPlacedActorOnly && PlacedId != Id)) continue;"
     }
    },
    {
     "id": "package",
     "title": "패키징 빌드에서 튜토리얼과 메인 메뉴를 찾지 못함",
     "problem": "에디터에서는 정상이던 튜토리얼과 메인 메뉴가 패키징한 빌드에서는 열리지 않았습니다.",
     "cause": "쿠킹할 맵 목록 설정이 무시되어 두 맵이 빌드에 포함되지 않았습니다.",
     "fix": "패키징 설정의 쿠킹 대상 맵을 바로잡고, 빌드에서 첫 실행부터 레이드까지 직접 이어서 확인했습니다.",
     "result": "최종 빌드에서 튜토리얼 → 메인 메뉴 → 정거장 → 레이드가 끊기지 않고 이어집니다."
    }
   ],
   "learnings": [
    "다시 만드는 시간보다 먼저 맞추는 시간이 쌉니다. 기획서는 넘기고 끝내지 않고 작업자와 함께 읽어야 합니다.",
    "일정 문제는 사람보다 확인 구조의 문제로 봐야 합니다. 결과물로 확인하는 중간 점검을 촘촘히 잡겠습니다.",
    "UI는 강조색을 줄이고, 처음 봐야 할 정보가 처음 보이는지, HUD가 전투를 가리지 않는지부터 확인합니다.",
    "성능은 느낌 대신 같은 조건의 숫자로 비교합니다. 멈춤의 원인은 연산보다 로드 시점에 있는 경우가 많았습니다."
   ],
   "retrospective": "PATHFINDER는 두 지역으로 마무리했습니다. 새 지역에 무엇을 담을지는 구체적으로 그렸지만, 지역 하나를 완성하는 데 드는 시간과 비용은 막연하게 잡았습니다. 다음에는 팀이 직접 만들 수 있는 것, 외부 에셋으로 가능한 것, 이번 일정에 담기 어려운 것을 초기에 구분하고 끝까지 완성할 범위를 잡겠습니다.",
   "related": [
    "bastatia-furniture",
    "motion"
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
   "intro": "검은 고양이가 마트에서 물건을 털어 오는 3인칭 익스트랙션 게임입니다. 플레이어는 거점에서 제작·의뢰·상점·창고를 이용해 다음 레이드를 준비합니다. 거점 시설과 UI를 맡아 가져온 물자가 제작과 의뢰로 이어지는 반복 플레이 흐름을 만들었습니다.",
   "cover": "assets/ft-shot-title.webp",
   "period": "2026.06 – 2026.07",
   "team": "6명 · 레벨 디자이너 1명, 개발 5명",
   "env": "Unreal Engine 5.7 · C++ · UMG(MVVM)",
   "roles": [
    "거점 터미널·상점·중고거래·의뢰 UI",
    "창고·작업대와 인벤토리 연동, 아이템 이동",
    "DataTable·구글 시트 기반 제작·의뢰 데이터",
    "아이템 아이콘 자동 생성 에디터 도구"
   ],
   "stats": [
    {
     "value": "가방 + 창고",
     "label": "두 보관함 재료를 합산해 제작",
     "href": "#feature-combined-craft"
    },
    {
     "value": "후속 의뢰 · 저장",
     "label": "의뢰 완료 뒤 해금, 다음 접속에 복구",
     "href": "#feature-quest-chain"
    },
    {
     "value": "에디터 플러그인",
     "label": "아이콘 일괄 생성 도구",
     "href": "?project=icons"
    }
   ],
   "architecture": {
    "title": "거점 구조와 담당 범위",
    "notes": [
     {
      "title": "거점 규칙은 서브시스템에",
      "problem": "작업대·창고 액터마다 재료 검사와 차감 로직이 흩어져 있었습니다.",
      "solution": "제작·창고·상점 규칙을 GameInstance 서브시스템으로 옮기고 액터는 진입점만 맡겼습니다."
     },
     {
      "title": "화면은 뷰모델의 값을 표시",
      "problem": "C++ 위젯이 데이터 조회와 버튼 처리까지 맡아 디자인 수정마다 빌드가 필요했습니다.",
      "solution": "의뢰·상점은 뷰모델로 상태를 정리하고, 위젯 배치와 바인딩은 블루프린트로 옮겼습니다."
     },
     {
      "title": "데이터는 표로 관리",
      "problem": "레시피와 의뢰 연결을 코드에 고정하면 추가할 때마다 수정 범위가 커졌습니다.",
      "solution": "레시피·의뢰를 DataTable로 두고 구글 시트에서 불러와 행 추가만으로 확장합니다."
     }
    ],
    "nodes": [
     {
      "cls": "AFTHubTerminal · Workbench · Storage",
      "title": "거점 시설",
      "desc": "터미널, 작업대, 창고, 레이드 입구",
      "owner": "me"
     },
     {
      "cls": "UFTCraftingSubsystem 외",
      "title": "거점 규칙",
      "desc": "제작, 창고 이동, 상점·중고거래",
      "owner": "me"
     },
     {
      "cls": "UFTObjectiveSubsystem",
      "title": "의뢰",
      "desc": "수락·완료, 후속 해금, 저장·복원",
      "owner": "me"
     },
     {
      "cls": "UFTHubMainWidget · ViewModel",
      "title": "거점 UI · 뷰모델",
      "desc": "터미널 탭, 의뢰·상점·창고 화면",
      "owner": "me"
     },
     {
      "cls": "ProjectFTEditor",
      "title": "에디터 도구",
      "desc": "아이콘 자동 생성, 구글 시트 로더",
      "owner": "me"
     },
     {
      "cls": "UFTInventoryComponent",
      "title": "인벤토리",
      "desc": "플레이어 가방, 아이템 수량",
      "owner": "team"
     },
     {
      "cls": "Player · AI",
      "title": "플레이어 · 적",
      "desc": "이동, 탐색, 보안요원 AI",
      "owner": "team"
     },
     {
      "cls": "Raid Level",
      "title": "마트 레벨",
      "desc": "A마트·B마트 배치와 탈출",
      "owner": "team"
     }
    ]
   },
   "features": [
    {
     "id": "combined-craft",
     "title": "가방과 창고의 재료를 합산해 제작하도록 했습니다",
     "goal": "제작할 때마다 창고에 둔 재료를 꺼내 가방에 옮겨야 하면, 거점에서 같은 일을 반복하게 됩니다. 재료가 두 보관함에 나뉘어 있어도 바로 제작할 수 있어야 했습니다.",
     "design": "레시피의 재료를 아이템별로 합친 뒤, 가방과 창고 수량을 더해 검사합니다. 소비할 때는 가방의 재료부터 쓰고 부족한 만큼만 창고에서 가져오며, 완성품을 지급하지 못하면 재료를 원래 보관함에 돌려놓습니다.",
     "result": "자이로볼은 가방에, 젓가락은 창고에 있어도 야구 방망이를 바로 만들 수 있습니다. 같은 규칙을 의뢰 제출에도 사용했습니다.",
     "image": {
      "src": "assets/ft-bat-storage.webp",
      "alt": "가방에 자이로볼 한 개, 창고에 젓가락 한 개가 나뉘어 있는 화면"
     },
     "code": {
      "file": "FTCraftingSubsystem.cpp",
      "source": "TMap<FName, int32> RequiredCounts;\nfor (const FTCraftIngredientStruct& Ingredient : Recipe.RequiredItems)\n{\n\tif (Ingredient.ItemID.IsNone() || Ingredient.Count <= 0)\n\t{\n\t\treturn false;\n\t}\n\tRequiredCounts.FindOrAdd(Ingredient.ItemID) += Ingredient.Count;\n}\n\nfor (const TPair<FName, int32>& RequiredItem : RequiredCounts)\n{\n\tif (GetCombinedItemCount(PlayerInventory, StorageInventory,\n\t\tRequiredItem.Key) < RequiredItem.Value)\n\t{\n\t\treturn false;\n\t}\n}\nreturn true;"
     }
    },
    {
     "id": "quest-chain",
     "title": "의뢰를 마치면 다음 의뢰가 열리고, 다음 접속에 이어지게 했습니다",
     "goal": "의뢰를 하나 끝내면 다음 목표를 순서대로 받아야 합니다. 요구 아이템, 보상, 다음 의뢰의 연결을 코드가 아닌 데이터로 관리하고, 게임을 껐다 켜도 진행이 남아야 했습니다.",
     "design": "의뢰 행에 요구·보상 아이템과 NextQuestIDs를 두고 DataTable로 관리했습니다. 상태를 수락 가능·진행 중·완료로 나누고, 완료하면 보상을 지급한 뒤 다음 ID를 해금합니다. 보상 지급에 실패하면 거래를 되돌리고, 진행 상태는 저장 구조체로 저장·복원합니다.",
     "result": "의뢰를 완료하면 다음 의뢰가 목록에 나타나고, 다음 접속 때 진행 중인 의뢰를 이어갑니다. 의뢰로 상점 상품도 해금됩니다.",
     "image": {
      "src": "assets/ft-bat-quest.webp",
      "alt": "거점 메일에서 젓가락과 자이로볼 구입 의뢰와 보상 200코인, 수락 버튼을 보여주는 화면"
     },
     "code": {
      "file": "FTObjectiveSubsystem.cpp",
      "source": "for (const FName& ShopItemID : Quest->UnlockedShopItemIDs)\n{\n\tShopSubsystem->UnlockShopItem(ShopItemID);\n}\n\nCompletedQuestIDs.Add(QuestID);\nAvailableQuestIDs.Remove(QuestID);\nActiveQuestIDs.Remove(QuestID);\n\nfor (const FName& NextQuestID : Quest->NextQuestIDs)\n{\n\tUnlockQuest(NextQuestID);\n}"
     }
    },
    {
     "id": "terminal",
     "title": "터미널 하나에서 의뢰·상점·중고거래를 전환하게 했습니다",
     "goal": "의뢰 게시판과 상점이 각각 위젯을 만들고 입력 모드를 따로 바꿔, 화면을 추가할수록 UI 제어가 여러 액터로 흩어졌습니다.",
     "design": "거점 터미널이 입력 모드와 메인 위젯을 맡고, 패널은 탭으로 전환하도록 모았습니다. 귀환하면 상점의 무작위 상품과 중고거래 목록을 갱신하고, 터미널을 여는 동안에는 메인 HUD를 숨깁니다.",
     "result": "플레이어는 터미널 하나에서 의뢰를 받고 물건을 사고팝니다. 개발 후반에는 위젯 배치와 바인딩을 블루프린트로 옮겨 C++ 빌드 없이 화면을 다듬었습니다.",
     "images": [
      {
       "src": "assets/ft-terminal-desktop.webp",
       "alt": "거점 컴퓨터 바탕화면에 퀘스트, 상점, 중고거래 아이콘이 놓인 터미널 화면"
      },
      {
       "src": "assets/ft-terminal-shop.webp",
       "alt": "MEOW SHOP 구매 탭에서 젓가락을 선택해 가격과 수량, 구매 버튼이 보이는 화면"
      }
     ]
    }
   ],
   "learnings": [
    "거점 UI는 입력 모드와 패널 전환의 소유권을 한 진입점에 모아야 합니다.",
    "여러 보관함을 쓰는 규칙은 조건 검사와 실제 소비 순서를 함께 설계해야 합니다.",
    "아이템 이동과 보상 지급은 한쪽이 실패하면 되돌려 수량이 어긋나지 않게 해야 합니다.",
    "반복되는 에셋 작업은 조절값을 데이터로 노출한 에디터 도구로 줄일 수 있습니다."
   ],
   "related": [
    "icons"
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
   "intro": "2~6인이 온라인으로 즐기는 캐주얼 난투 요리 대전 게임입니다. 제한 시간 동안 팀 냄비에 재료를 넣어 점수를 얻고, 후라이팬 같은 도구로 상대 팀을 방해합니다. 팀장으로 기획을 이끌고, 플레이어 조작과 로비에서 직접 그린 캐릭터 외형을 맡았습니다.",
   "cover": "assets/kc-shot-lobby.webp",
   "period": "2026.08 – 2026.09",
   "team": "6명 · 전원 개발",
   "env": "Unreal Engine 5.8 · C++ · Steam OSS",
   "roles": [
    "팀장, 공동 기획 진행",
    "플레이어 이동·조작과 회전 입력 서버 검증",
    "런타임 메시 페인팅 기반 캐릭터 페인트 커스터마이징",
    "외형 저장·동기화 최적화와 재입장·로비 이탈 버그 수정"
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
    "title": "외형 커스터마이징 구조와 담당 범위",
    "notes": [
     {
      "title": "복제는 작게, 데이터는 요청할 때",
      "problem": "그림 데이터 전체를 PlayerState에 복제하면 큰 데이터가 모든 참가자에게 계속 오갑니다.",
      "solution": "PlayerState에는 Revision과 Hash만 복제하고, 바뀐 외형만 필요한 클라이언트가 청크로 내려받습니다."
     },
     {
      "title": "같은 그림은 같은 Hash로",
      "problem": "로비에 다시 들어오면 액터 이름 번호가 바뀌어 같은 그림도 새 그림으로 처리됐습니다.",
      "solution": "저장·전송 전에 인스턴스 번호를 빼는 정규화를 넣고 테스트로 고정했습니다."
     }
    ],
    "nodes": [
     {
      "cls": "UKCPlayerCustomizationComponent",
      "title": "외형 적용",
      "desc": "런타임 페인트 타깃 생성·해제, 페인트 적용",
      "owner": "me"
     },
     {
      "cls": "UKCCustomizationSaveSubsystem",
      "title": "외형 저장",
      "desc": "SaveGame 저장·로드, 버전 호환",
      "owner": "part"
     },
     {
      "cls": "UKCCustomizationNetworkComponent",
      "title": "외형 동기화",
      "desc": "청크 업로드·다운로드, ACK, 캐시",
      "owner": "part"
     },
     {
      "cls": "AKCPlayerCharacter",
      "title": "플레이어 캐릭터",
      "desc": "이동, 마우스 방향 회전, 대시, 상호작용 판정",
      "owner": "me"
     },
     {
      "cls": "UKCGA_ActionRuntimeBase",
      "title": "어빌리티 · 전투 행동",
      "desc": "공격·대시 어빌리티, 능력치",
      "owner": "part"
     },
     {
      "cls": "MeshPaintingCore",
      "title": "메시 페인팅 플러그인",
      "desc": "브러시·색상 위젯(마켓플레이스 플러그인 수정)",
      "owner": "part"
     },
     {
      "cls": "UKCSessionSubsystem",
      "title": "로비 · 세션",
      "desc": "Steam 세션, 로비, 친구 목록",
      "owner": "team"
     },
     {
      "cls": "AKCGameMode",
      "title": "게임 규칙 · 진행",
      "desc": "경기 흐름, 레시피, 점수",
      "owner": "team"
     },
     {
      "cls": "UKCUserWidget",
      "title": "UI · HUD",
      "desc": "경기 HUD, 옵션, 결과 화면",
      "owner": "team"
     }
    ],
    "foot": "외형 저장·동기화 구조는 AI 코딩 도구(Codex)가 제안한 설계를 바탕으로 했고, 저는 최적화하며 동작을 확인하고 문제를 고쳤기 때문에 일부 구현으로 표시했습니다."
   },
   "features": [
    {
     "id": "runtime-paint",
     "title": "로비에서 캐릭터의 눈과 앞치마에 직접 그리게 했습니다",
     "goal": "참가자 여섯 명이 같은 캐릭터를 쓰는 게임에서, 각자의 캐릭터를 한눈에 알아볼 수 있어야 했습니다. 정해진 스킨 대신 로비에서 직접 그린 그림을 입히기로 했습니다.",
     "design": "MeshPaintingCore 플러그인의 런타임 페인트 타깃을 눈·앞치마·모자 메시에 연결했습니다. 기본 외형인 캐릭터와 데디케이티드 서버에서는 렌더 타깃을 만들지 않고, 커스텀 외형이 있을 때만 생성합니다.",
     "result": "플레이어는 색상 팔레트로 눈과 앞치마를 칠하고 저장합니다. 그림을 그리지 않은 캐릭터는 렌더 타깃 메모리를 쓰지 않습니다.",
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
     ]
    },
    {
     "id": "save-version",
     "title": "외형을 SaveGame에 저장하고 버전을 확인하게 했습니다",
     "goal": "그린 외형은 게임을 다시 켜도 남아야 합니다. 해상도를 512에서 256으로 바꾼 뒤에는 이전 해상도로 저장된 데이터와 새 데이터가 섞이지 않아야 했습니다.",
     "design": "UKCCustomizationSaveSubsystem이 페인트 기록을 SaveGame 슬롯에 저장합니다. 해상도를 바꾸면서 저장 버전과 대상 스키마 버전을 함께 기록하게 하고, 둘 다 이전 버전인 데이터는 쓸 수 없는 저장으로 판단해 새로 시작하게 했습니다.",
     "result": "이전 해상도 저장을 불러와 화면이 깨지는 일 없이, 현재 버전의 외형만 불러오고 전송합니다. 저장·호환 규칙은 자동화 테스트로 확인했습니다.",
     "code": {
      "file": "KCCustomizationSaveSubsystem.cpp",
      "source": "bool IsCurrentSaveData(const UKCCustomizationSaveGame* SaveData)\n{\n\treturn SaveData &&\n\t\tSaveData->SaveVersion == UKCCustomizationSaveGame::CurrentSaveVersion &&\n\t\tSaveData->TargetSchemaVersion ==\n\t\t\tUKCCustomizationSaveGame::CurrentTargetSchemaVersion;\n}\n\nbool IsObsoleteSaveData(const UKCCustomizationSaveGame* SaveData)\n{\n\treturn SaveData &&\n\t\tSaveData->SaveVersion < UKCCustomizationSaveGame::CurrentSaveVersion &&\n\t\tSaveData->TargetSchemaVersion <\n\t\t\tUKCCustomizationSaveGame::CurrentTargetSchemaVersion;\n}"
     }
    },
    {
     "id": "chunk-sync",
     "title": "청크 전송 기반 외형 동기화를 최적화하고 다듬었습니다",
     "goal": "한 플레이어가 저장한 그림이 다른 참가자의 로비와 경기장에도 보여야 했습니다. 그림 데이터는 한 번의 RPC나 프로퍼티 복제로 보내기에는 컸습니다.",
     "design": "동기화 구조(PlayerState에는 Revision과 Hash만 복제하고, 그림 데이터는 32KB 조각으로 서버가 다음 조각을 요청할 때마다 보내는 방식)는 Codex가 제안한 설계를 바탕으로 했습니다. 저는 최적화를 진행하며 순서·크기가 맞지 않는 잘못된 요청을 거절하고, 서버의 외형 적용 주기를 조정하고, 아래의 재입장·로비 이탈 문제를 찾아 고쳤습니다.",
     "result": "저장하면 다른 플레이어 화면에도 같은 외형이 나타나고, 순차 전송으로 ReliableBufferOverflow 없이 최대 6명의 외형을 주고받습니다.",
     "image": {
      "src": "assets/kc-lobby-after-save.webp",
      "alt": "파란 팀 로비에서 빨간 캐릭터의 검은 앞치마와 별 모양 눈이 보이는 화면"
     },
     "code": {
      "file": "KCCustomizationNetworkComponent.cpp",
      "source": "void UKCCustomizationNetworkComponent::ServerUploadCustomizationChunk_Implementation(\n\tconst int32 UploadId, const int32 ChunkIndex, const TArray<uint8>& ChunkBytes)\n{\n\tif (ActiveCustomizationUpload.UploadId != UploadId ||\n\t\tActiveCustomizationUpload.NextChunkIndex != ChunkIndex ||\n\t\tChunkBytes.IsEmpty() ||\n\t\tChunkBytes.Num() > KCCustomizationNetwork::ChunkSizeBytes ||\n\t\tActiveCustomizationUpload.Bytes.Num() + ChunkBytes.Num() >\n\t\t\tActiveCustomizationUpload.ExpectedBytes)\n\t{\n\t\tActiveCustomizationUpload.Reset();\n\t\tClientFinishCustomizationUpload(UploadId, false);\n\t\treturn;\n\t}\n\tActiveCustomizationUpload.Bytes.Append(ChunkBytes);\n\t++ActiveCustomizationUpload.NextChunkIndex;\n\tClientRequestCustomizationUploadChunk(   // 다음 조각 요청(ACK)\n\t\tUploadId, ActiveCustomizationUpload.NextChunkIndex);\n}"
     }
    },
    {
     "id": "facing",
     "title": "상대를 겨눈 채 피하는 조작과 회전 입력 검증을 넣었습니다",
     "goal": "재료를 나르는 상대를 견제하면서 공격도 피해야 합니다. 이동 방향과 바라보는 방향이 묶여 있으면 옆으로 피하면서 겨눌 수 없었습니다.",
     "design": "이동과 마우스 방향 회전을 나눴습니다. 서버는 받은 각도가 유효한지 확인하고 초당 최대 60회만 적용하며, 지연으로 여러 RPC가 한꺼번에 오면 중간값은 버리고 최신 각도만 적용합니다.",
     "result": "옆으로 피하면서 상대를 계속 겨눌 수 있고, 잘못된 각도나 과도한 회전 요청은 서버에서 걸러집니다. 대시 직후에도 공격 입력이 이어지도록 고쳤습니다.",
     "image": {
      "src": "assets/kc-shot-arena.webp",
      "alt": "원형 경기장 위에 재료와 캐릭터들이 있고 남은 시간과 점수가 보이는 화면"
     },
     "code": {
      "file": "KCPlayerCharacter.cpp",
      "source": "void AKCPlayerCharacter::ServerSetFacingYaw_Implementation(const float FacingYaw)\n{\n\tif (!IsValidFacingYaw(FacingYaw)) return;   // NaN·Inf·범위 밖 거부\n\n\tconst double Now = GetWorld()->GetTimeSeconds();\n\tconst double Elapsed = Now - LastServerFacingUpdateTimeSeconds;\n\tif (Elapsed >= MinimumServerFacingUpdateInterval)   // 1/60초\n\t{\n\t\tApplyAcceptedServerFacingYaw(FacingYaw, Now);\n\t\treturn;\n\t}\n\t// 같은 서버 틱에 몰린 RPC는 최신 방향 하나만 다음 슬롯에 적용\n\tPendingServerFacingYaw = FacingYaw;\n\tbHasPendingServerFacingYaw = true;\n\t...\n}"
     }
    }
   ],
   "troubleshooting": [
    {
     "id": "rt-memory",
     "title": "캐릭터마다 16 MiB를 쓰던 페인트 렌더 타깃",
     "metric": "약 16 → 4 MiB",
     "metricLabel": "캐릭터당 페인트 렌더 타깃 · 해상도 기준 계산값",
     "problem": "외형을 꾸민 플레이어가 여럿 모이면 렉이 걸리거나 게임이 튕기는 일이 있어 렌더 타깃 사용량을 점검했습니다. 캐릭터마다 512×512 RGBA16f 렌더 타깃을 만들고, 그림을 그리지 않은 캐릭터도 메모리를 쓰고 있었습니다.",
     "cause": "기본 외형이나 빈 슬롯에도 렌더 타깃을 만들고 있었고, 데디케이티드 서버에서도 생성 경로가 열려 있었습니다.",
     "fix": "커스텀 외형이 있을 때만 생성하고 기본 외형으로 바꾸면 해제했습니다. 콘솔 변수로 256 크기를 A/B 비교한 뒤 256을 정식 크기로 바꿨습니다.",
     "result": "해상도 기준으로 계산하면 캐릭터당 약 16 MiB에서 약 4 MiB로 줄어듭니다. 실제 메모리를 프로파일러로 측정하지는 않았고, 이전 해상도 저장은 버전 검사로 걸러 화면이 깨지지 않게 했습니다."
    },
    {
     "id": "reenter",
     "title": "로비에 다시 들어오면 같은 그림을 새 그림으로 인식",
     "problem": "로비 재입장 후 이미 저장한 외형의 업로드가 실패했습니다.",
     "cause": "재입장할 때마다 액터 이름 끝의 인스턴스 번호(_C_0, _C_1)가 바뀌어, 같은 그림도 Hash가 달라졌습니다.",
     "fix": "저장과 전송 전에 인스턴스 번호를 빼는 정규화를 넣고, 기존 저장에 쌓인 중복도 다음 로드 때 정리했습니다.",
     "result": "번호가 바뀌어도 같은 그림으로 인식합니다. 재발 방지를 위해 정규화 테스트를 추가했습니다."
    },
    {
     "id": "release",
     "title": "경기 시작 때 받던 외형 데이터가 사라짐",
     "problem": "로비에서 경기장으로 넘어가는 동안 받던 다른 플레이어의 외형이 경기장 캐릭터에 적용되지 않았습니다.",
     "cause": "로비에 표시하던 캐릭터가 사라질 때 진행 중인 다운로드와 캐시를 함께 취소했습니다.",
     "fix": "표시 대상만 분리하고, 수신 중인 데이터는 끝까지 받아 캐시에 남기도록 바꿨습니다.",
     "result": "경기장에서 새로 생성된 캐릭터가 로비에서 받은 외형을 그대로 재사용합니다.",
     "code": {
      "file": "KCCustomizationNetworkComponent.cpp",
      "source": "PendingCustomizationTargets.Remove(TargetPlayerState);\n\n// 수신 중인 데이터는 끝까지 받아 캐시에 남깁니다. 로비 표시 액터가\n// 먼저 사라져도 이어서 생성된 플레이어 Pawn이 같은 데이터를 재사용합니다.\nif (ActiveCustomizationRequestPlayerState.Get() == TargetPlayerState)\n{\n\treturn;\n}\n\n// 아직 시작하지 않은 요청은 적용 대상이 없으므로 다음 바인딩 때 다시 요청합니다.\nPendingCustomizationRevisions.Remove(TargetPlayerState);\nTryStartNextCustomizationDownload();"
     }
    }
   ],
   "planning": {
    "title": "팀장 · 공동 기획",
    "body": "팀장으로 참고 게임 조사와 투표를 진행했습니다. 후보마다 한 판에서 반복할 행동과 첫 버전에 필요한 기능을 적어 비교한 뒤, 재료를 옮기고 상대의 운반을 방해하는 대전 규칙을 정했습니다.",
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
    "큰 데이터는 복제하지 않고, 바뀌었다는 사실(Revision·Hash)만 복제한 뒤 필요한 쪽이 요청하게 합니다.",
    "네트워크로 보내는 데이터는 이름처럼 실행마다 바뀌는 값을 정규화해야 같은 데이터로 인식됩니다.",
    "메모리 최적화는 크기를 줄이기 전에 “누가 정말 필요로 하는가”부터 확인합니다.",
    "클라이언트가 보내는 입력은 서버에서 범위와 빈도를 검증해야 합니다."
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
