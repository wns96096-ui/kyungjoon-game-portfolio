/* 영상은 media의 src / poster, 이미지 자료는 media의 image에 연결합니다. */
window.PORTFOLIO = {
  projects: [
    {id:'pado',name:'PATHFINDER',gameTitle:'PATHFINDER: Dead Sector',category:'game',kind:'TPS 멀티플레이 익스트랙션 슈팅',tag:'최종 빌드',
     overview:'1~4명이 지하 정거장에서 다른 차원으로 출격해 도시의 생존에 필요한 물자를 회수하는 협동 슈팅 게임입니다.',
     homeRole:'팀장·PM · 전체 기획(개발 중반까지) · 게임 UI 전반과 전투 HUD 개발',
     highlights:[{value:'11개 화면',label:'UI 개편 전후 비교',href:'#ui-evolution'},{value:'71.2~76.2%',label:'HUD 갱신 CPU 시간 감소(중앙값)',href:'#performance'},{value:'1.7~3.5초 → 0',label:'처치 순간 멈춤 제거',href:'#performance'},{value:'첫 실행 → 엔딩',label:'튜토리얼·메인 메뉴·엔딩 마감',href:'#finishing'}],
     facts:[['플랫폼','Windows'],['개발 기간','2026.10.01–12.10'],['팀 구성','5명 · 개발자 캠프(전원 개발)'],['플레이 인원','1~4인 협동'],['개발 환경','Unreal Engine 5.8 · C++ · UMG'],['내 커밋','841 / 1,744 (팀 최다)']],
     mediaTitle:'시연 트레일러와 UI 시연',
     openingSections:[{id:'role-change',title:'기획·PM에서 UI 담당으로',body:['전원이 개발자인 5인 팀에서 처음에는 기획과 PM을 맡았습니다. 개발 중반 UI 담당 팀원이 입원하면서 UI 작업을 이어받았고, 한동안은 UI 개발과 기획을 함께 진행했습니다.','게임의 큰 방향이 잡힌 뒤에는 각 파트의 세부 기획을 담당 팀원이 직접 정하거나 저와 논의해 결정하도록 나눴습니다. 지금은 UI 개발에 집중하면서 팀 전체의 방향을 맞추는 역할을 하고 있습니다.']}],
     uiEvolution:{
       title:'화면별 UI 개편 전후',
       body:'개발 중반에 게임 UI를 인계받았을 때는 화면 배치도 C++에서 정하고 있었습니다. 배치를 언리얼 에디터에서 직접 고칠 수 있게 옮기면서, 정거장에서는 장비 정비와 출격 준비를 한곳에 모으고 전투 중에는 현재 무기와 남은 탄약을 먼저 볼 수 있게 했습니다.',
       cases:[
         {id:'station',label:'정거장 홈',title:'정비와 출격을 정거장 홈 한 곳에',
          body:'초기에는 장비를 손보려면 대장장이에게 걸어가고, 출격하려면 다시 출격문까지 이동했습니다. 혼자서도 팀으로도 같은 메뉴에서 장비를 정리하고 목적지를 고를 수 있게 바꿨습니다.',
          before:[
            {option:'직접 걸어 다니던 정거장',title:'제작하려면 대장장이에게 이동',date:'10월 29일 · 초기 정거장',image:'assets/pado-station-walkable.webp',alt:'정거장 안에 인물 세 명이 서 있고 오른쪽 인물 위에 대장장이 이름표가 보인다.',body:'플레이어가 오른쪽의 대장장이에게 다가가 말을 걸면 제작 화면이 열렸습니다.'},
            {option:'첫 메뉴 시안',title:'처음 메뉴로 옮긴 정거장',date:'11월 6일 · 첫 메뉴 구현',image:'assets/pado-station-home-first.webp',alt:'배관 앞 캐릭터를 중심으로 상단에는 홈·상인 탭이, 오른쪽 아래에는 원정대와 출격 준비 버튼이 보인다.',body:'ARC Raiders를 참고한 첫 홈입니다. 직접 구현해 보니 참고작의 인상이 강해, 원형 게이트를 중심에 두고 출격 전에 확인할 정보를 다시 배치했습니다.'}
          ],
          after:{title:'홈에서 정비하고 목적지를 선택',date:'11월 24일 · 정거장 홈',image:'assets/pado-station-after.webp',alt:'원형 게이트 왼쪽에는 의뢰, 오른쪽에는 팀원의 준비 상태와 갈 수 있는 지역, 준비 버튼이 보인다.',body:'상단 메뉴에서 상인을 만나고 왼쪽에서 의뢰를 확인합니다. 오른쪽에서는 목적지를 고르고 어느 팀원이 출격 준비를 마쳤는지 봅니다.'}},
         {id:'destination',label:'출격 지역 선택',title:'별도 지도에서 고르던 목적지를 홈에서 선택',
          body:'출격 준비 도중 열어야 했던 지역 선택 화면을 정거장 홈으로 옮겼습니다. 이제 팀원 준비 상태를 보면서 갈 수 있는 지역을 고릅니다.',
          before:[{title:'지역을 고르고 확인해야 했던 지도',date:'11월 6일 · 실행 빌드',image:'assets/pado-destination-before.webp',alt:'왼쪽에 출격 지역 목록이, 오른쪽에 선택 지역의 정보와 확인 버튼이 표시된다.',body:'별도 화면을 열어 지역 목록에서 목적지를 선택하고 확인했습니다.'}],
          after:{title:'준비 버튼 바로 위에서 목적지 선택',date:'11월 24일 · 정거장 홈',image:'assets/pado-station-after.webp',alt:'원정대 아래에 선택된 지역과 잠긴 지역이 나란히 표시되고 아래에 준비 버튼이 있다.',body:'원정대 아래에서 선택한 지역과 잠긴 지역을 구분하고, 준비 버튼으로 장비 점검을 이어갑니다.'}},
         {id:'shop',label:'상점 구매',title:'상품을 고를 때 상인과 구매 정보가 함께 보이도록',
          body:'거래창에서 상품 목록이 넓게 펼쳐지면 상인의 모습과 구매 정보가 양옆으로 밀렸습니다. 같은 상인에게 같은 탄약을 고른 화면으로 배치를 비교했습니다.',
          before:[{title:'작은 상품을 넓게 펼친 목록',date:'11월 13일 · 개편 전 실행 화면',image:'assets/pado-shop-before.webp',alt:'상점 가운데에 작은 상품 여섯 열이 있고 오른쪽의 좁은 패널에 탄약 정보와 구매 버튼이 있다.',body:'상품이 한 줄에 여섯 개씩 놓이고, 가격과 수량은 오른쪽의 좁은 칸에서 읽어야 했습니다.'}],
          after:{title:'세 열의 상품과 넓어진 구매 정보',date:'11월 13일 · 개편 후 실행 화면',image:'assets/pado-shop-after.webp',alt:'같은 탄약을 선택한 화면에서 상인 앞 공간이 넓어지고 가운데 세 열의 상품과 오른쪽 구매 정보가 보인다.',body:'상품 목록을 세 열로 모으고 카드를 넓혔습니다. 왼쪽에는 상인이, 오른쪽에는 총액과 수량 조절이 함께 보입니다.'}},
         {id:'inventory',label:'인벤토리 판매',title:'창고를 정리하던 자리에서 바로 판매하기',
          body:'레이드에서 가져온 물건을 정리하다 팔기로 마음먹으면 상인과 거래를 열어야 했습니다. 정거장 인벤토리에 판매를 연결해 정리하던 자리에서 수량과 받을 금액을 확인하도록 했습니다.',
          before:[{title:'상인 거래창에서 판매',date:'10월 30일 · 거래 테스트',image:'assets/pado-inventory-before.webp',alt:'상인 거래창 왼쪽에서 창고의 붕대를 선택했고 오른쪽에 판매 수량과 총액이 표시된다.',body:'상인과 거래를 시작한 뒤에야 왼쪽 창고에서 팔 물건을 고를 수 있었습니다.'}],
          after:{title:'정거장 인벤토리에서 바로 판매',date:'11월 11일 · 실행 화면',image:'assets/pado-inventory-direct-sale.webp',alt:'창고와 장비 칸 위에 선택한 물건의 판매 수량과 금액을 보여주는 확인창이 열려 있다.',body:'이제 창고에서 물건을 고르면 같은 화면 위에 확인창이 열립니다. 수량과 금액을 확인하고 판매하면 바로 창고 정리를 이어갈 수 있습니다.'}},
         {id:'item-info',label:'아이템 정보',title:'붕대를 가리키면 지금 할 수 있는 조작까지',
          body:'같은 붕대라도 가방에 있으면 사용하고, 현장에서 찾았으면 가져옵니다. 아이템 설명에 보관 위치와 그 자리에서 가능한 조작을 함께 표시했습니다.',
          before:[{title:'효과와 공통 메뉴 안내',date:'11월 3일 · 인벤토리 위젯 검증',image:'assets/pado-bandage-before.webp',thumbnail:'assets/pado-bandage-before-detail.webp',alt:'가방의 붕대 설명 아래에 공통 문구인 우클릭 아이템 메뉴가 표시된다.',body:'붕대의 회복량과 사용 시간은 알 수 있지만, 어떤 조작이 가능한지는 메뉴를 열어야 했습니다.'}],
          after:{title:'보관 위치에 맞춘 조작 안내',date:'11월 30일 · 같은 붕대 위젯 검증',image:'assets/pado-tooltip-bag.webp',alt:'가방의 붕대 설명에서 사용, 나누기, 퀵슬롯 번호 변경을 안내한다.',body:'가방에 있는 붕대의 설명 아래에 사용·나누기 등 가능한 동작을 바로 적었습니다.'},
          inPlay:{src:'assets/pado-bandage-after.webp',thumbnail:'assets/pado-bandage-after-detail.webp',title:'현장에서 같은 붕대를 발견하면',caption:'11월 24일 플레이 영상의 한 장면입니다. 쓰러진 적에게서 발견한 붕대에는 ‘가져오기’가 표시됩니다.',alt:'쓰러진 적의 소지품에 있는 붕대에 포인터를 올리자 가져오기 안내가 보인다.'}},
         {id:'quest',label:'의뢰',title:'방금 받은 의뢰의 목표를 같은 목록에서 확인',
          format:'68:55',body:'예전에는 의뢰를 수락하자마자 다른 탭으로 옮겨 가서 목표를 다시 찾아야 했습니다. 새로 받을 의뢰와 이미 맡은 의뢰를 한 목록에 모았습니다. 두 화면은 같은 의뢰를 받기 직전입니다.',
          before:[{title:'수락 전과 진행 중을 다른 탭에 표시',date:'11월 19일 · 위젯 검증',image:'assets/pado-quest-before.webp',alt:'왼쪽에 수락 가능, 진행 중, 완료 탭이 있고 오른쪽에는 선택한 의뢰의 목표와 보상이 있다.',body:'의뢰를 받으면 ‘수락 가능’에서 ‘진행 중’ 탭으로 가야 했습니다.'}],
          after:{title:'현재 의뢰와 완료 기록으로 구분',date:'11월 30일 · 위젯 검증',image:'assets/pado-quest-after.webp',alt:'같은 의뢰 화면 왼쪽의 탭이 현재와 완료 두 개로 정리돼 있다.',body:'‘현재’에 받을 의뢰와 진행 중인 의뢰가 함께 남습니다. 끝낸 의뢰만 ‘완료’에서 확인합니다.'}},
         {
         id:'craft',label:'제작',title:'물건을 고르면 필요한 재료가 먼저 보이도록',format:'4:3',
         body:'같은 경량 조끼를 선택한 두 화면입니다. 레시피 목록과 상세의 명암을 나누고, 재료를 확인한 뒤 누를 제작 버튼에 강조색을 줬습니다.',
         before:[{title:'목록과 상세가 같은 명암',date:'11월 7일 · 위젯 검증',image:'assets/pado-craft-before.webp',alt:'경량 조끼 레시피가 선택된 어두운 목록과 상세 패널, 파란 제작 버튼.',body:'목록과 재료 수량이 어두운 패널 위에 놓여 있습니다.'}],
         after:{title:'상세 패널과 제작 버튼을 구분',date:'11월 27일 · 위젯 검증',image:'assets/pado-craft-after.webp',alt:'같은 경량 조끼 레시피와 재료 수량이 밝은 패널에 있고, 아래에 주황색 제작 버튼이 있다.',body:'수량은 밝은 상세 패널에서 비교하고 아래의 주황색 버튼으로 제작합니다.'}
         },
         {id:'research',label:'연구·강화',title:'올릴 능력과 현재 단계를 카드에서 바로 확인',
          format:'68:55',body:'캐릭터 능력을 강화할 때 무엇을 얼마나 올렸는지 비교할 수 있도록 연구 목록을 다시 배치했습니다. 두 장 모두 최대 체력을 한 단계 올린 상태입니다.',
          before:[{title:'원을 따라 배치한 강화 항목',date:'11월 23일 · 위젯 검증',image:'assets/pado-research-before.webp',alt:'강화 항목 여덟 개가 원을 따라 배치되고 오른쪽에 최대 체력의 단계와 효과가 보인다.',body:'원 안에서 단계를 읽고 그 아래에서 능력 이름을 확인했습니다.'}],
          after:{title:'이름과 단계를 한 카드에',date:'11월 30일 · 위젯 검증',image:'assets/pado-research-after.webp',alt:'두 열의 카드마다 능력 이름과 현재 단계가 표시되고 오른쪽에는 최대 체력의 다음 효과가 보인다.',body:'목록에서 이름과 단계를 함께 읽고, 원하는 능력을 고르면 오른쪽에서 다음 효과와 필요한 재료를 확인합니다.'}},
         {id:'hud',label:'레이드 HUD',title:'전투 중에는 선택한 무기와 잔탄이 먼저 보이도록',format:'2:1',
          body:'초기 전투 화면은 무기를 들지 않았을 때도 빈 장비 칸이 눈에 띄었습니다. 빈 칸의 배경을 줄이고 선택한 무기 옆에 장전된 탄약과 예비 탄약을 모았습니다.',
          before:[{title:'빈 칸도 진한 패널로 표시',date:'초기 빌드 · 우측 하단 확대',image:'assets/pado-ui-early.webp',thumbnail:'assets/pado-hud-slots-before.webp',alt:'레이드 HUD 오른쪽 아래 여러 칸에 진한 배경이 깔리고 빈 장착 칸에도 글씨가 표시된다.',body:'무기를 들지 않은 상태에서도 장비 칸이 진한 바탕으로 남고, 두 칸에 ‘빈 장착칸’이 표시됐습니다.'}],
          after:{title:'빈 칸은 윤곽으로, 잔탄은 무기 옆에',date:'11월 24일 · 우측 하단 확대',image:'assets/pado-ui-current.webp',thumbnail:'assets/pado-hud-slots-after.webp',alt:'오른쪽 아래 빈 칸은 반투명하며 선택한 무기 옆에 잔탄 12와 예비탄 66이 표시된다.',body:'빈 칸 너머로 바닥이 보이고, 선택한 권총 왼쪽에 장전된 12발과 예비탄 66발이 함께 표시됩니다.'}},
         {id:'map',label:'현장 지도',title:'지도를 열면 내 위치 주변부터 보이도록',
          body:'플레이 중 길을 찾으려고 지도를 열면 전체 지역과 여러 정보가 한꺼번에 보였습니다. 열자마자 주변 골목을 볼 수 있게 하고, 의뢰와 기호 설명은 필요할 때 펼치도록 했습니다.',
          before:[{title:'넓은 지도 위를 덮는 정보 패널',date:'11월 13일 · 지도 위젯 검증',image:'assets/pado-raid-map-before.webp',alt:'도시 전체 지도 좌우를 펼쳐진 의뢰 목록과 지도 기호 설명이 덮고 있다.',body:'왼쪽 의뢰 목록과 오른쪽 범례가 지도 일부를 가렸습니다.'}],
          after:{title:'주변부터 보고 전체 지도로 전환',date:'11월 27일 · 지도 위젯 검증',image:'assets/pado-raid-map-after.webp',alt:'가까운 골목과 건물 배치가 보이고 위쪽에는 접힌 의뢰와 범례, 아래에는 내 위치와 전체 지도 버튼이 있다.',body:'내 주변을 먼저 보고, 더 넓은 길을 찾을 때 ‘전체 지도’를 누릅니다.'}},
         {id:'settings',label:'화면 설정',title:'설명 패널이 차지하던 자리를 비워 목록을 중앙에',
          body:'설정을 바꿀 때마다 오른쪽 절반을 설명에 쓰던 구성을 정리했습니다. 두 장은 같은 화면 모드 항목을 가리킨 모습입니다.',
          before:[{title:'오른쪽에 항상 열려 있는 설명',date:'11월 17일 · 설정 위젯 검증',image:'assets/pado-settings-before.webp',alt:'왼쪽의 화면 모드 행이 선택되어 있고 오른쪽 큰 패널에는 해당 옵션의 설명이 적혀 있다.',body:'한 항목의 짧은 설명을 읽기 위해 화면 오른쪽에 고정된 패널을 사용했습니다.'}],
          after:{title:'설정 목록에 집중하는 배치',date:'11월 27일 · 설정 위젯 검증',image:'assets/pado-settings-after.webp',alt:'가운데 설정 목록에서 화면 모드 행이 강조되고 양옆은 비어 있다.',body:'목록을 가운데 놓고 가리킨 행을 강조했습니다. 자세한 설명은 항목별 도움말로 옮겼습니다.'}}
       ]
     },
     headline:'출격 전 준비부터, 돌아온 뒤의 정리까지.',
     summary:'개발 중반까지 전체 기획을 맡았고, 이후 출격 준비부터 전투와 귀환까지 이어지는 게임 UI를 개발했습니다.',
     role:'팀장·PM · 전체 기획(개발 중반까지) · 게임 UI 전반과 전투 HUD 개발',
     poster:'assets/pado-ui-overview.webp',
     media:[
       {label:'시연 트레일러 · 1:10',src:'assets/pathfinder-trailer.mp4',poster:'assets/pathfinder-trailer.webp',scope:'최종 빌드',caption:'직접 플레이하며 촬영한 장면과 레벨 전경으로 구성한 70초 트레일러입니다. 장면 순서와 스나이퍼 조준에서 컷신으로 넘어가는 연출을 정했고, 전경 렌더링(Movie Render Queue)과 편집은 Claude, 음악은 Suno를 활용했습니다. 촬영할 때는 직접 만든 F10 단축키로 UI를 모두 숨겼습니다.',links:[{label:'YouTube에서 보기',url:'https://youtu.be/KSTFS63dP8k'}]},
       {label:'정거장에서 출격하고 돌아오기',src:'assets/pado-ui-overview/index.m3u8',poster:'assets/pado-ui-feature.webp',scope:'2026.11.24 플레이 빌드',caption:'정거장에서 출격을 준비한 뒤 0:35에 레이드 HUD로 넘어갑니다. 1:33에는 탈출 후 정거장으로 돌아옵니다.'}
     ],
     sections:[
       {id:'server-sync',title:'팀원과 서버의 상태를 화면에 맞추기',items:[
         {title:'출격 전에는 모두 같은 목적지를 보도록',body:'방 생성·참가에서 정거장 준비 화면으로 이어지게 했습니다. 방장이 목적지를 고르면 모두에게 같은 지역을 표시하고, 누군가 준비를 마친 뒤 목적지를 바꾸면 준비가 풀린다고 미리 알렸습니다.'},
         {title:'탈출이 확정됐을 때 귀환하도록',body:'탈출구의 남은 시간은 HUD에 표시하고, 게이트를 통과한 플레이어는 서버가 탈출을 확정한 뒤 정거장으로 돌아가도록 연결했습니다. 결과 화면은 위젯 블루프린트로 분리해 C++ 재빌드 없이 수정할 수 있습니다.'}
       ]},
       {id:'performance',title:'UI 구조 개선과 성능 검증',items:[
         {title:'처치 순간 1.7~3.5초 멈춤 없애기',body:'의뢰의 처치 판정이 적을 처치할 때마다 대상 블루프린트를 LoadSynchronous()로 동기 로드해, 처치 순간 게임이 1.7~3.5초 멈췄습니다. 메모리에 없는 클래스는 살아 있는 적일 수 없으므로, 이미 로드된 클래스만 확인하는 Get()으로 바꿔 판정 결과는 그대로 두고 멈춤을 없앴습니다.'},
         {title:'아이템 이동과 화면 표시 분리',body:'가방에서 창고로 물건을 옮길 때는 인벤토리 화면이 이동 요청과 수량 표시를 모두 맡고 있었습니다. 이동 요청과 보관 상태는 별도 코드인 뷰모델에서 관리하고, 화면은 전달받은 값을 그리도록 나눴습니다(MVVM).'},
         {title:'주울 물건의 안내 표시',body:'바닥의 물건에 안내를 띄우려면 물건의 위치와 다른 물체에 가려졌는지를 확인해야 합니다. 이 검사의 빈도를 줄이고, 검사 사이에는 마지막으로 확인한 위치를 사용했습니다. 문구나 위치가 달라질 때만 안내 표시를 갱신합니다.'}
       ],troubleshooting:{
           title:'레이드 HUD에서 반복 갱신 줄이기',
           intro:'탄약이나 탈출 상태가 바뀌면 HUD에 바로 보여야 합니다. 이전에는 값이 그대로여도 매 프레임 위젯을 찾고 표시값을 다시 만들었습니다.',
           steps:[
             {title:'갱신 비용 측정',body:'갱신 경로를 위젯 검색, 표시값 생성, 화면 적용으로 나눠 비용을 확인했습니다.'},
             {title:'값이 바뀔 때만 갱신',body:'위젯 참조를 재사용하고 값이 달라질 때만 화면을 갱신하도록 고쳤습니다(AI 코딩 도구 활용). HUD가 다시 만들어지면 저장해 둔 참조와 표시값을 초기화합니다.'},
             {title:'동작과 비용 검증',body:'같은 조건에서 무기 전환, 탄종 선택, 탈출 표시를 비교했습니다. 최종 빌드와 자동화 검사 13개가 통과했고, 그중 4개 검사에는 경고가 남았습니다.'}
           ],
           metric:'71.2~76.2%',metricLabel:'무기·탄약·탈출 표시 갱신 CPU 시간 중앙값 감소',
           chart:{src:'assets/pado-hud-performance.png',label:'세 가지 상황의 HUD 갱신 CPU 비용 전후 비교'},
           images:[{src:'assets/pado-hud-weapon-swap.png',label:'무기 슬롯 전환과 복귀 검사'},{src:'assets/pado-hud-checks.png',label:'탄종 선택과 탈출 진행률 검사'}],
           conditions:'2026.11.19 · 로컬 1인 레이드 PIE · L_RaidJGE · Win64 DebugGame. 준비 180프레임 후 상황별 300프레임을 기록했습니다. 전후 탄종 2개·탈출구 3개와 게이지 활성 프레임 수를 맞췄습니다.',
           rows:[['무기 장착 대기','498.85 → 118.55','741.00 → 160.00'],['탄종 목록 탐색','478.65 → 116.65','734.20 → 163.30'],['탈출·무기 전환','439.05 → 126.45','558.40 → 173.90']],
           scope:'수치는 대상 HUD 구간의 게임 스레드 CPU 시간입니다. HUD 전체 갱신 중앙값은 36.3~40.4% 줄었으며, 전체 프레임 시간은 상황에 따라 증가하거나 감소했습니다.',
           remaining:'첫 출격에서 탈출 목록이 비어 있어 측정에는 맵의 기존 탈출구 3개를 시험용으로 연결했습니다. 게이지는 실제 서버 상태를 사용했습니다. 일반 출격의 목록 연결 흐름은 추가 확인이 필요합니다.'
       }},
       {id:'finishing',title:'첫 실행부터 엔딩까지 마감하기',items:[
         {title:'튜토리얼',body:'처음 실행하면 튜토리얼로 들어가도록 연결하고, 오퍼레이터 무전 12줄과 자막, 키 안내, 목표 마커로 조작을 익히게 했습니다. 튜토리얼 전용 드론·센트리와 즉시 재시작, 건너뛰기도 넣었습니다.'},
         {title:'메인 메뉴와 엔딩',body:'메인 메뉴 배경을 정거장 3D 장면으로 바꾸고 메뉴 단계마다 차원문 연출을 넣었습니다. 최종 보스를 처치하면 엔딩 영상에서 크레딧까지 이어집니다.'},
         {title:'전투 중 정보 보강',body:'레이드 HUD에 카메라 기준 피격 방향, 무기별 동적 조준점, 기절한 아군의 방향과 거리, 시야 안 적과 공격자 표식, 끌 수 있는 피해 숫자를 더했습니다. 지도는 내 위치를 중심으로 최대 10배까지 확대됩니다.'},
         {title:'패키징 빌드 점검',body:'패키징한 빌드에서 쿠킹 목록이 무시되어 튜토리얼과 메인 메뉴 맵을 찾지 못하던 문제를 고쳐, 첫 실행부터 엔딩까지 빌드에서 이어지도록 했습니다.'},
         {title:'공용 스타일 정리',body:'화면마다 달랐던 색을 블루그레이 공용 팔레트로 통합하고, 진행 막대와 키 안내를 공용 위젯으로 만들어 여러 화면에서 같은 모양으로 쓰도록 했습니다.'}
       ]},
       {id:'game-design',title:'게임 기획',items:[
       {title:'기획의 출발점',body:'팀원들과 평소 좋아하는 장르를 하나씩 이야기하며 익스트랙션으로 방향을 정했습니다. 그다음에는 이 장르에 어떤 이야기를 담을지 고민했습니다. 저는 여러 환경을 탐험하고 그곳에서 저마다 다른 무기를 발견하는 재미를 담고 싶었습니다. 그렇게 정거장을 거점으로 여러 차원을 오가며 물자를 회수하는 PATHFINDER의 기본 설정을 잡았습니다.'},
       {title:'지금 돌아갈까, 한 곳만 더 둘러볼까',body:'필요한 부품을 찾은 순간에도 선택이 남게 하고 싶었습니다. 바로 탈출하면 회수한 재료로 장비를 만들 수 있고, 더 깊이 들어가면 가방 속 물자까지 잃을 수 있습니다. 위험을 감수할 만한 보상을 정하려고 일반 탐색과 보스전에서 각각 예상한 수확과 탄약·치료비를 비교했습니다.'},
       {title:'다음 지역에서 달라지는 탐색',body:'첫 지역은 무장한 경비대의 시야를 피해 물자를 모으는 도시로 기획했습니다. 장비를 갖추고 지역 보스를 쓰러뜨리면 다음 지역인 폐허로 넘어가는 구조입니다. 폐허에서는 총성이 좀비를 끌어들여, 싸움을 시작하기 전에 돌아갈 길부터 살피도록 설계했습니다.'},
       {title:'팀이 함께 쓸 진행 기준',body:'보스를 함께 잡았다면 마지막 한 발을 누가 쐈든 그 지역에 남아 있는 파티원에게 처치를 인정하도록 정했습니다. 전리품은 직접 챙겨 탈출한 사람에게 남습니다. 이 규칙을 공통 기획서에 적고, 담당별 문서에는 처치 확인부터 의뢰 완료와 개인 기록 저장까지 각 파트가 주고받을 정보를 정리했습니다.'}
     ]},
       {id:'planning-retrospective',title:'기획 범위를 돌아보며',body:[
         'PATHFINDER는 두 지역으로 마무리했습니다. 돌이켜보면 새 지역에 무엇을 담을지는 구체적으로 그렸지만, 지역 하나를 완성하는 데 필요한 시간과 비용은 막연하게 잡았습니다. 특히 구매한 에셋도 게임에 어울리게 손보는 데 시간이 들었고, 팀에서 직접 수정할 수 있는 범위와 구매 예산에는 한계가 있었습니다.',
         '다음에 기획을 맡으면 팀이 직접 만들 수 있는 것, 외부 에셋을 활용하면 가능한 것, 이번 일정에는 담기 어려운 것을 초기에 팀원들과 구분하겠습니다. 그 기준으로 꼭 보여주고 싶은 플레이부터 정하고, 끝까지 완성할 수 있는 범위를 잡겠습니다.'
       ]},
       {id:'project-section-3',title:'그 밖에 참여한 작업 · 가구와 모션',body:'첫 지역에 놓을 가구를 언리얼로 옮기자 천 이불이 코팅한 것처럼 반짝였습니다. 기존 투척 동작도 다른 캐릭터에 적용한 뒤 팔의 높이와 몸통 자세를 다시 확인해야 했습니다.',related:['bastatia-furniture','motion']}
     ]
    },
    {
      id: 'bastatia-furniture', name: 'PATHFINDER 바스타티아 가구', category: 'asset', kind: '환경 에셋', tag: 'Blender MCP',
      parent: 'pado',
      headline: '바스타티아의 오래된 집에 놓일 가구는 침대 한 종에서 시작했습니다. 언리얼로 옮기자 천 이불이 반짝여, 같은 침대를 두 화면에 놓고 재질을 다시 맞췄습니다.',
      summary: '침대의 목재와 천을 기준으로 가구 36종을 만들고, 언리얼에서 재질과 충돌을 검수했습니다.',
      role: '외형·규격 결정 · AI 제작 진행 · Unreal 검수',
      poster: 'assets/bastatia-bed.webp',
      mediaTitle: '바스타티아 가구의 재질과 규격',
      media: [
        {
          label: '재질 수정 전후', image: 'assets/bastatia-bed-material.webp', scope: 'Unreal 검수 화면',
          caption: '왼쪽에서는 천 이불이 코팅한 것처럼 반짝입니다. 표면 굴곡을 표현하는 노멀맵이 거칠기 입력에 연결된 것을 찾아 원래의 거칠기 텍스처로 바꿨습니다. 오른쪽은 수정한 이불을 같은 각도에서 본 모습입니다.'
        },
        {
          label: '기준이 된 침대', image: 'assets/bastatia-bed.webp', scope: 'Blender 렌더',
          caption: '침대 프레임의 닳은 모서리와 눌린 이불 주름이 보이는 제작 원본입니다.'
        },
        {
          label: '가구 세트 36종', image: 'assets/bastatia-furniture-set.webp', scope: '가구 목록과 모델 사양',
          caption: '침대, 책장, 주방·공방 가구 36종의 렌더와 크기, 삼각형 수, 텍스처 해상도를 모았습니다.'
        }
      ],
      sections: [
        {title:'손이 자주 닿는 곳에 남긴 흔적',body:'침대와 나란히 놓으니 새로 만든 가구는 도장이 너무 깨끗했습니다. 손잡이 둘레와 모서리에는 벗겨진 자국을, 싱크대 배수구 주변에는 물때를 더했습니다.'},
        {title:'게임 안에서 쓸 수 있는 가구로',body:'침대 원본은 삼각형 188,690개였고, 게임용 모델은 30,446개로 줄였습니다. 언리얼 검수 레벨에서는 가구 36종의 충돌을 점검하고 문을 연 자리와 다리 사이 등 빈 공간 10곳이 막히지 않는지 확인했습니다.'}
      ]
    },
    {id:'icons',number:'02',name:'아이템 아이콘 생성기',category:'tool',kind:'Unreal Editor 플러그인',
     parent:'ft',
     headline:'아이템마다 카메라와 조명을 맞추고 이미지를 저장하던 반복 작업을 줄이기 위해 만들었습니다.',
     summary:'여러 아이템을 같은 설정으로 촬영하고 구도가 맞지 않는 것만 보정하는 Unreal Editor 도구입니다.',role:'도구 기획 · 촬영 기준 결정 · 에디터 플러그인 구현(AI 코딩 도구 활용)',
     poster:'assets/icon-tool.webp',coverVideo:'assets/icon-tool.mp4',
     visualStory:{title:'여섯 모델에 같은 설정을 쓰고, 부채만 다시 맞추기',frames:[
       {src:'assets/icon-batch-list.webp',title:'여섯 모델을 한 목록에',caption:'출력 크기와 투명 배경을 한 번 정하면 목록에 담은 여섯 모델에 함께 적용됩니다.',alt:'모델 여섯 개가 체크된 목록과 선택한 빨간 모델의 투명 배경 미리보기'},
       {src:'assets/icon-fan-framing.webp',title:'부채 하나의 각도 보정',caption:'미리보기에서 부채만 돌려 손잡이와 부챗살이 함께 보이는 구도를 잡았습니다.',alt:'손잡이가 왼쪽을 향하고 둥근 부채 면이 온전히 보이는 아이콘 미리보기'}
     ]},
     mediaTitle:'아이템 아이콘 일괄 촬영 시연',
     media:[
       {label:'여러 모델 불러오기',src:'assets/icon-tool.mp4',poster:'assets/icon-tool.webp',caption:'에디터에서 모델 여섯 개를 함께 불러옵니다. 목록에서 항목을 고르면 오른쪽에 투명 배경의 아이콘이 뜹니다.'},
       {label:'부채 구도 보정',src:'assets/icon-result.mp4',poster:'assets/icon-result.webp',caption:'부채 하나를 돌려 보며 손잡이와 부챗살이 함께 보이는 각도를 고릅니다.'}
     ],
     sections:[
       {title:'한 장씩 촬영하던 아이콘을 한꺼번에 저장하기',body:'여러 아이템에 공통 조명과 출력 크기를 한 번에 적용합니다. 구도가 어색한 아이템만 미리보기에서 각도나 위치를 고친 뒤 ‘전체 생성’을 누르면 아이콘이 차례로 저장됩니다.',links:[{url:'https://think95592.tistory.com/106',label:'촬영·저장 방식 개발 기록'}],
        code:{file:'ItemIconBatchJob.cpp',url:'https://github.com/wns96096-ui/UE-Item-Icon-Generator/blob/main/Source/ItemIconGeneratorEditor/Private/ItemIconBatchJob.cpp',note:'아이콘 한 장을 만들 때마다 에셋 컴파일을 기다리면 수가 늘수록 느려집니다. 일괄 작업은 시작할 때 한 번만 컴파일을 끝내고, 에디터 티커에서 한 틱에 아이템 하나씩 처리해 생성 중에도 에디터가 멈추지 않고 취소할 수 있게 했습니다.',source:`void UItemIconBatchJob::PrepareBatch()
{
	for (int32 ItemIndex = 0; ItemIndex < BatchRequest.Items.Num(); ++ItemIndex)
	{
		LoadedMeshes[ItemIndex] = BatchRequest.Items[ItemIndex].StaticMesh.LoadSynchronous();
	}

	// A batch pays the asset/material compilation cost once instead of once per icon.
	FAssetCompilingManager::Get().FinishAllCompilation();
	Progress.State = EItemIconBatchState::Running;
	BroadcastProgress();
}

bool UItemIconBatchJob::Tick(float DeltaTime)
{
	if (bCancellationRequested)
	{
		MarkRemainingCancelled();
		FinishBatch(true, false);
		return false;
	}
	if (Progress.State == EItemIconBatchState::Preparing) { PrepareBatch(); return IsRunning(); }
	if (Progress.State == EItemIconBatchState::Running)   { ProcessNextItem(); return IsRunning(); }
	return false;
}`}},
       {title:'다른 게임에서도 같은 도구 쓰기',body:'처음에는 Mya cat의 아이템 데이터에 맞춰 만든 기능이었습니다. 다른 게임에서도 쓸 수 있도록 3D 모델을 아이콘으로 만드는 부분을 플러그인으로 분리했습니다. 생성한 이미지를 어느 아이템에 연결할지는 각 게임에서 정합니다. 언리얼 5.7에서 빌드했고, 5.8에서는 플러그인만 따로 패키징했습니다.',links:[{url:'https://github.com/wns96096-ui/UE-Item-Icon-Generator',label:'GitHub에서 플러그인 보기'}],
        code:{file:'ItemIconPreviewRenderer.cpp',url:'https://github.com/wns96096-ui/UE-Item-Icon-Generator/blob/main/Source/ItemIconGeneratorEditor/Private/ItemIconPreviewRenderer.cpp',note:'다른 프로젝트의 모델은 피벗이 모델 중심에 있다는 보장이 없습니다. 카메라가 에셋의 피벗 대신 실제로 그려지는 범위(Bounds)의 중심을 보도록 해, 피벗이 치우친 모델도 돌렸을 때 화면 가운데에 남게 했습니다.',source:`const FBoxSphereBounds Bounds = MeshComponent->Bounds;
// Frame the rendered geometry rather than the imported asset pivot. This keeps
// off-center meshes visually anchored while they are rotated in the preview.
const FVector TargetLocation = Bounds.Origin + Settings.CameraTargetOffset;
const float Radius = FMath::Max(Bounds.SphereRadius, 10.0f);
const float CameraDistance = Radius * FMath::Max(Settings.CameraDistanceMultiplier, 0.01f);
const FRotator CameraOrbitRotation(
	FMath::Clamp(Settings.CameraPitch, -89.0f, 89.0f), Settings.CameraYaw, 0.0f);
const FVector CameraLocation = TargetLocation - CameraOrbitRotation.Vector() * CameraDistance;`}}
     ]
    },
    {id:'ft',name:'ProjectFT',gameTitle:'Mya cat',
     highlights:[{value:'가방 + 창고',label:'두 보관함의 재료를 합산해 제작',href:'#project-section-2'},{value:'후속 의뢰·저장',label:'귀환 뒤 의뢰를 잇고 다음 접속에 복구',href:'#project-section-3'},{value:'에디터 플러그인',label:'아이콘 일괄 생성 도구 제작·공개',href:'?project=icons'}],
     gameShots:{title:'게임 한눈에 보기',frames:[
       {src:'assets/ft-shot-title.webp',title:'시작 화면',caption:'고양이가 마트에서 물건을 털어 오는 익스트랙션 게임입니다.',alt:'마트 진열대 앞에 검은 고양이가 서 있고 오른쪽에 Mya Cat 로고와 새로 시작·이어하기 메뉴가 보인다.'},
       {src:'assets/ft-shot-shelf.webp',title:'마트에서 물건 털기',caption:'적을 피해 선반을 뒤지고, 의뢰 목표를 채운 뒤 마트에서 탈출합니다.',alt:'고양이가 선반 앞에서 탐색 진행도 25% 창을 띄우고, 왼쪽에는 의뢰 목표, 오른쪽 멀리에는 적이 보인다.'}
     ]},category:'game',kind:'3인칭 익스트랙션 · 마트 파밍·제작',tag:'팀 프로젝트',
     overview:'고양이가 마트에서 물자를 모아 거점으로 돌아옵니다. 가져온 물자로 물건을 만들거나 거래하고, 의뢰를 해결하며 독립을 준비합니다.',
     facts:[['플랫폼','Windows'],['개발 기간','1개월'],['팀 구성','6명'],['개발 환경','Unreal Engine 5.7.4 · C++']],
     homeRole:'거점 UI · 제작·거래 · 퀘스트 시스템',
     cardStory:'창고에 넣은 재료도 꺼내지 않고 제작과 의뢰에 쓸 수 있도록 거점의 규칙을 연결했습니다.',
     openingSections:[{id:'project-section-1',title:'마트로 나가기 전에',body:'거점 컴퓨터에서 장보기 의뢰를 받고 작업대에서 필요한 재료를 확인합니다. 무엇을 구할지 정하면 출구에서 탐색할 지역을 고릅니다.'}],
     gamePoster:'assets/ft-card.webp',
     visualStory:{title:'의뢰에서 본 물건이 제작 재료가 되기까지',frames:[
       {src:'assets/ft-bat-quest.webp',title:'메일로 받은 장보기 의뢰',caption:'거점 컴퓨터에 야구 방망이를 만들 젓가락과 자이로볼을 하나씩 사 달라는 의뢰가 옵니다.',alt:'거점 메일에서 젓가락 한 개와 자이로볼 한 개 구입을 목표로 제시하고, 보상 200코인과 수락 버튼을 보여준다.'},
       {src:'assets/ft-bat-recipe.webp',title:'작업대에서 확인한 야구 방망이',caption:'야구 방망이를 고르면 방금 의뢰에서 본 두 물건이 제작 재료로 나옵니다.',alt:'야구 방망이의 레시피 상세에 젓가락 한 개와 자이로볼 한 개, 제작하기 버튼이 표시된다.'},
       {src:'assets/ft-bat-storage.webp',title:'가방과 창고에 나뉜 재료',caption:'자이로볼은 왼쪽 가방에, 젓가락은 오른쪽 창고에 있습니다. 이렇게 나뉘어 있어도 제작할 때는 두 곳의 수량을 합산하도록 했습니다.',alt:'내 아이템 목록 아래에 자이로볼 한 개가, 창고의 두 번째 줄에 젓가락 한 개가 보인다.'}
     ]},
     headline:'다음 플레이를 준비하는 허브.',summary:'창고·제작·상점·퀘스트가 하나의 플레이 흐름으로 이어지게 했습니다.',role:'거점 규칙 설계 · 데이터 연결 · 구현(AI 코딩 도구 활용)',
     poster:'assets/ft-hub.webp',coverVideo:'assets/ft-hub.mp4',
     mediaTitle:'장보기 의뢰를 받고 마트에 다녀오기',
     media:[
       {label:'의뢰 확인과 제작 준비 · 57초',src:'assets/ft-hub.mp4',poster:'assets/ft-hub.webp',scope:'내 담당 작업',caption:'거점 컴퓨터에서 의뢰를 확인한 뒤, 제작 화면에서 야구 방망이에 필요한 재료를 보고 가방과 창고 사이에서 물건을 옮깁니다.'},
       {label:'마트 탐색과 귀환 · 6:57',src:'assets/ft-play/index.m3u8',poster:'assets/ft-play.webp',scope:'팀 전체 플레이',caption:'거점에서 장비를 챙겨 마트로 나갑니다. 탐색을 마친 고양이가 돌아와 상점과 창고를 다시 이용하는 흐름을 볼 수 있습니다.'}
     ],
     sections:[
       {id:'project-section-2',title:'창고에 넣은 물자도 바로 쓰도록',body:'제작할 때마다 창고에 둔 재료를 꺼내야 하면 거점에서 같은 일을 반복하게 됩니다. 가방과 창고의 재료를 함께 쓰는 규칙을 정하고, AI 코딩 도구를 활용해 구현했습니다. 가방의 재료부터 쓰고 부족한 만큼만 창고에서 가져오며, 완성품을 지급하지 못하면 재료를 원래 보관함에 돌려놓습니다.'},
       {id:'project-section-3',title:'귀환 뒤에도 이어지는 의뢰',body:'귀환하면 상점의 무작위 상품과 중고거래 목록을 갱신합니다. 모은 아이템으로 의뢰를 마치면 후속 의뢰를 열고, 진행 중인 의뢰는 저장해 다음 접속 때 이어갈 수 있게 했습니다.',links:[{url:'https://think95592.tistory.com/83',label:'거점 시스템과 저장·복구 개발 기록'}]},
       {id:'project-section-4',title:'아이템 이미지 제작에 쓴 도구',related:['icons']}
     ]
    },
    {id:'kc',name:'ProjectKC',gameTitle:'후라이팬 갈기고 튀어',
     highlights:[{value:'직접 그린 외형',label:'6인 로비와 경기장에 같은 그림 동기화',href:'#visual-story-title'},{value:'팀장 · 공동 기획',label:'후보 비교와 투표로 대전 규칙 결정',href:'#project-section-4'},{value:'조작과 서버 판정',label:'겨누며 피하는 이동, 공격 적중은 서버에서',href:'#project-section-3'}],
     gameShots:{title:'게임 한눈에 보기',frames:[
       {src:'assets/kc-shot-arena.webp',title:'요리 재료 쟁탈전',caption:'두 팀이 경기장에서 재료를 모아 주문받은 요리를 완성합니다. 도구로 상대를 방해하거나 우리 팀을 돕고, 직접 공격할 수도 있습니다.',alt:'원형 경기장 위에 토마토·당근·소 같은 재료와 캐릭터들이 있고, 위에 남은 시간과 0 대 0 점수가 보인다.'},
       {src:'assets/kc-shot-lobby.webp',title:'꾸민 캐릭터로 모인 로비',caption:'참가자 여섯 명이 저마다 꾸민 모습으로 준비를 마칩니다.',alt:'빨간 팀과 파란 팀 캐릭터 여섯이 READY 표시와 함께 서 있다.'},
       {src:'assets/kc-shot-submit.webp',title:'완성한 재료 제출',caption:'재료를 냄비로 가져가 제출하면 왼쪽 주문 목록의 요리가 채워집니다.',alt:'캐릭터가 오이를 들고 주황색 냄비 앞에 서 있고, 냄비 위에 E Submit 안내가 떠 있다.'}
     ]},category:'game',kind:'탑다운 멀티플레이 요리 파티 게임',tag:'팀 프로젝트',
     overview:'로비에서 캐릭터의 눈과 앞치마를 직접 꾸미고 경기장에 들어갑니다. 경기장에서는 팀원과 재료를 모아 요리를 완성하고, 도구로 상대 팀을 방해하거나 우리 팀을 돕고 직접 공격할 수도 있습니다.',
     facts:[['플랫폼','Windows'],['개발 기간','2026.08.18–09.16'],['팀 구성','6명'],['개발 환경','Unreal Engine 5.8 · C++']],
     homeRole:'팀장 · 공동 기획 · 플레이어 조작과 전투 · 캐릭터 외형 공유',
     cardStory:'로비에서 직접 그린 눈과 앞치마가 다른 참가자의 화면과 경기장에도 보이도록 연결했습니다.',
     openingSections:[{id:'project-section-4',title:'팀의 기획안 좁히기',body:'팀장으로 참고 게임 조사와 투표를 진행했습니다. 후보마다 플레이어가 한 판에서 반복할 행동과 첫 버전에 필요한 기능을 적어 비교한 뒤, 팀원들과 재료를 옮기고 상대의 운반을 방해하는 대전 규칙을 정했습니다.',layout:'planning',images:[{src:'assets/kc-planning-board.webp',label:'팀에서 비교한 기획안과 최소 구현 범위'},{src:'assets/kc-research-vote.webp',label:'참고 게임 투표와 기획 회의 기록'}],links:[{url:'https://think95592.tistory.com/93',label:'공동 기획 회의 기록'}]}],
     gamePoster:'assets/kc-card.webp',
     visualStory:{title:'내가 그린 앞치마가 다른 플레이어에게 보이기까지',frames:[
       {src:'assets/kc-paint-stars.webp',title:'빨간 팀 플레이어의 편집 화면',caption:'앞치마를 검게 칠하고 눈에 흰 별을 그립니다. 그림을 마치면 아래의 저장 버튼을 누릅니다.',alt:'색상 팔레트 옆에 검은 앞치마를 두른 빨간 캐릭터가 보이고, 두 눈에 흰 별이 그려져 있다.'},
       {src:'assets/kc-lobby-before-save.webp',title:'저장 전, 파란 팀에서 본 모습',caption:'같은 순간 상대 플레이어의 로비에서는 빨간 캐릭터가 아직 흰 앞치마를 입고 있습니다.',alt:'파란 팀 로비에서 257번 빨간 캐릭터와 258번 파란 캐릭터가 모두 흰 앞치마를 입고 서 있다.'},
       {src:'assets/kc-lobby-after-save.webp',title:'저장 후, 같은 로비',caption:'그림을 저장하자 파란 팀 화면에도 빨간 캐릭터의 검은 앞치마와 별 모양 눈이 나타납니다.',alt:'같은 파란 팀 로비에서 257번 캐릭터의 앞치마는 검게 바뀌고 눈에는 흰 별이 보인다. 옆의 파란 캐릭터는 흰 앞치마를 입고 있다.'}
     ]},
     headline:'함께 기획한 게임에서, 내가 그린 모습으로.',summary:'팀장으로 공동 기획을 이끌고, 직접 그린 외형을 게임에 연결했습니다.',role:'팀장 · 공동 기획 진행 · 커스터마이징 구현(AI 코딩 도구 활용)',
     poster:'assets/kc-custom.webp',coverVideo:'assets/kc-custom.mp4',
     mediaTitle:'로비에서 꾸민 캐릭터로 팀 대전까지',
     media:[
       {label:'두 플레이어의 로비 · 18초',src:'assets/kc-custom.mp4',poster:'assets/kc-custom.webp',scope:'내 담당 작업',caption:'왼쪽 플레이어가 눈과 앞치마를 꾸며 저장합니다. 저장 후에는 오른쪽 로비에서도 같은 빨간 캐릭터의 앞치마가 검게 바뀝니다.'},
       {label:'팀 대전 · 3:06',src:'assets/kc-play/index.m3u8',poster:'assets/kc-play.webp',scope:'팀 전체 플레이',caption:'여섯 캐릭터가 로비에서 준비를 마치고 경기장에 들어갑니다. 재료를 옮기며 상대를 방해하는 플레이부터 승패 화면까지 이어집니다.'}
     ],
     sections:[
       {title:'직접 그린 캐릭터로 경기까지',body:'플레이어가 그림을 저장하면 완성된 외형을 압축해 다른 참가자에게 보냅니다. 캐릭터에 그리는 기능은 MeshPaintingCore 플러그인을 사용했고, 로비와 경기장에서 같은 그림을 불러오도록 AI 코딩 도구를 활용해 구현했습니다.'},
       {title:'로비에 다시 들어와도 그림을 알아보도록',body:'로비에 다시 들어오면 게임이 캐릭터 이름 끝에 새 번호를 붙여, 이미 저장한 그림도 처음 보는 그림으로 처리했습니다. 저장하거나 전송할 때는 이름에서 이 번호를 빼고, 번호가 바뀌어도 같은 그림으로 인식하는지 검사하도록 했습니다.',links:[{url:'https://think95592.tistory.com/111',label:'외형 저장과 동기화 개발 기록'}]},
       {title:'상대를 향한 채 움직이는 조작',body:'경기장에서는 재료를 나르는 상대를 견제하면서 공격도 피해야 합니다. 이동과 마우스 방향 회전을 나눠 옆으로 피하면서 상대를 계속 겨눌 수 있게 했습니다. 대시 직후에도 공격 입력이 이어지도록 고치고, 기본 공격의 적중은 서버에서 판정하게 했습니다.'}
     ]
    },
    {
      id: 'motion', name: '캐릭터 모션 제작 실험', category: 'experiment', kind: 'PATHFINDER 애니메이션',
      parent: 'pado',
      headline: '캐릭터가 제자리에서 왼팔에 붕대를 감도록 했는데, 처음 생성한 동작에서는 손이 팔을 비껴갔습니다. 오른손의 경로를 다시 잡고 실제 플레이어의 대기 자세로 이어지는지 시험했습니다.',
      summary: '손이 팔을 비껴가는 붕대 동작을 보정하고, 수류탄 투척은 생성 시안과 기존 모션캡처로 각각 시험했습니다.',
      role: '애니메이션 생성 · 자세 보정 · 다른 캐릭터 뼈대로 동작 옮기기',
      poster: 'assets/motion-generation.webp', coverVideo: 'assets/motion-generation.mp4',
      visualStory: {title:'붕대를 감고 대기 자세로 돌아오기까지',frames:[
        {src:'assets/motion-bandage-lift.webp',title:'왼팔을 들어 올리기',caption:'두 팔을 몸 앞으로 모아 오른손이 왼팔에 닿을 위치를 잡습니다.',alt:'왼팔을 굽혀 올리고 오른손을 그쪽으로 뻗는 캐릭터'},
        {src:'assets/motion-bandage-wrap.webp',title:'왼팔을 감싸는 중간 자세',caption:'처음에 오른손이 왼팔을 비껴갔던 구간입니다. 보정한 동작에서는 오른손이 팔 아래쪽을 돌아 나옵니다.',alt:'왼팔을 가슴 앞에 두고 오른손으로 팔 아래쪽을 감싸는 캐릭터'},
        {src:'assets/motion-bandage-lower.webp',title:'다시 대기 자세로',caption:'붕대를 감은 뒤 양손을 내려 원래의 대기 자세로 이어지는지 확인했습니다.',alt:'양손을 몸 옆으로 내린 동작 끝의 캐릭터'}
      ]},
      mediaTitle: '붕대와 투척 모션을 에디터에서 비교하기',
      media: [
        {
          label: '보정한 붕대 동작', src: 'assets/motion-generation.mp4', poster: 'assets/motion-generation.webp',
          scope: 'Unreal Engine 5.9 · Kimodo v1.2',
          caption: '같은 5초 동작을 두 거리에서 촬영했습니다. 왼쪽에서는 발이 제자리에 남는지, 오른쪽에서는 오른손이 왼팔을 감싸는지 볼 수 있습니다.',
          links: [
            {label: '환경 설정과 모델 접근', url: 'https://think95592.tistory.com/126'},
            {label: 'Kimodo v1.2 사용 후기', url: 'https://think95592.tistory.com/127'}
          ],
          rejected: [
            {label: '수류탄 투척 생성 시안 1', src: 'assets/motion-rejected-1.mp4', poster: 'assets/motion-rejected-1.webp'},
            {label: '수류탄 투척 생성 시안 2', src: 'assets/motion-rejected-2.mp4', poster: 'assets/motion-rejected-2.webp'}
          ]
        },
        {
          label: '기존 투척 모션 비교', src: 'assets/motion-capture-comparison.mp4', poster: 'assets/motion-capture-comparison.jpg',
          caption: '왼쪽은 원래 캐릭터(메타휴먼)의 투척 동작, 가운데는 다른 캐릭터(SOMA)의 뼈대로 옮긴 동작, 오른쪽은 원래 뼈대로 되돌린 동작입니다. 같은 순간에 팔을 올린 높이와 몸통 자세를 비교할 수 있습니다.'
        }
      ],
      sections: [
        {title:'손이 팔을 감싸도록',body:'첫 시도에는 시작과 끝의 대기 자세만 지정했습니다. 두 번째에는 중간 동작을 포함해 일곱 자세를 직접 잡아 다시 생성하고, 오른손이 왼팔을 도는 경로와 손가락의 쥐는 모양, 발의 위치를 보정했습니다.'},
        {title:'투척 동작을 확보하는 두 가지 방법',body:'수류탄을 던지는 동작도 두 가지 시안으로 생성해 에디터에서 살펴봤고, 둘 다 게임 적용을 보류했습니다. 별도로 기존 모션캡처를 재사용할 때 자세가 어디서 달라지는지 보려고 다른 캐릭터 뼈대로 옮겼다가 원래 뼈대로 되돌려 비교했습니다.'}
      ]
    },
    {
      id: 'antique-counter', name: '해륜 실물 감정소', personal: true, kind: 'Unity · 1인칭 감정 시뮬레이션', tag: '개발 종료',
      summary: '돋보기로 은화의 위조 흔적을 찾는 게임을 만들며, 단서를 한 번 익힌 뒤에도 다음 동전을 살펴보고 싶을지 시험했습니다.',
      overview: '멀쩡해 보이던 물건을 돌려 보다가 작은 흠을 발견하는 순간이 재미있었습니다. 손님이 바뀌고 다음 물건을 받아도 그 호기심이 이어지는지 확인하고 싶었습니다.',
      poster: 'assets/antique-counter.webp',
      visualStory:{title:'같은 문양의 은화 두 개, 무엇이 다를까',frames:[
        {src:'assets/antique-silver-struck.webp',title:'첫 은화에는 고른 결',caption:'돋보기를 대면 눌러 찍힌 결이 한 방향으로 이어집니다. 도감의 진품 예시와 같아 이 은화는 매입합니다.',alt:'확대한 은화의 금빛 무늬 왼쪽에 돋보기가 놓여 있고 렌즈 안에 평행한 빗금이 보인다.'},
        {src:'assets/antique-silver-bubbles.webp',title:'두 번째 은화에는 둥근 기포',caption:'같은 문양 옆에 작은 구멍이 모여 있습니다. 금속을 틀에 부을 때 남은 흔적을 근거로 모조품이라고 판단합니다.',alt:'두 번째 은화에서는 금빛 무늬 사이에 작은 둥근 자국이 여러 개 모여 있다.'}
      ]},
      media: [{
        label: '두 동전의 제작 흔적으로 진위 판정', src: 'assets/antique-counter.mp4?v=play', poster: 'assets/antique-counter.webp',
        caption: '0:04에 도감을 펼쳐 진품의 표면을 확인하고, 두 손님의 은화를 차례로 살펴 감정서에 판정을 남깁니다.'
      }],
      sections:[
        {title:'검사 도구를 늘렸다가 돋보기로 돌아온 이유',body:'어느 부위를 보면 답이 나오는지 금세 익숙해졌습니다. 전문 장비와 측정 절차를 더하자 이번에는 도구 사용법부터 익혀야 했습니다. 다시 돋보기로 은화를 살피는 데 집중하고, 기포나 겹쳐 찍힌 자국의 위치와 모양을 바꿔 보았습니다.'},
        {title:'개발을 마친 이유',body:'흔적의 모양이 달라져도 이미 아는 결함 하나를 찾으면 결론은 같았습니다. 첫 발견의 즐거움이 다음 물건도 보고 싶다는 마음으로 이어지지 않아 개발을 마쳤습니다.'}
      ]
    },
    {
      id: 'soldier-factory', name: '종이병사 공방', personal: true, kind: 'Unity · 공방 자동화', tag: '개발판',
      summary: '송풍기와 벨트로 종이병사를 파쇄기로 모는 공방을 만들고, 다음 무리가 오기 전에 장치 배치를 바꿔 볼 시간을 뒀습니다.',
      overview: '도망치는 종이병사들을 파쇄기로 몰아넣는 게임입니다. 동료를 구하러 온 병사의 바구니를 가로채거나, 길목에 장치를 놓아 무리 전체의 방향을 바꿀 수 있습니다.',
      poster: 'assets/soldier-factory.webp?v=play',
      visualStory:{title:'집게로 가로채고 장치로 몰아넣기',frames:[
        {src:'assets/soldier-rescue-cart.webp',title:'병사들이 미는 바구니',caption:'동료를 구하러 온 병사들이 바구니를 밀고 갑니다. 이때 손잡이를 집으면 안에 탄 병사까지 한꺼번에 가로챌 수 있습니다.',alt:'파쇄기 앞에서 종이병사 두 명이 다른 병사들을 태운 흰 바구니 옆에 붙어 있다.'},
        {src:'assets/soldier-factory-preparation.webp',title:'다음 무리가 올 방향 확인',caption:'정비 화면 위에는 다음 무리가 아래쪽에서 온다고 적혀 있습니다. 가동하기 전에 벨트 방향을 파쇄기 입구에 맞춥니다.',alt:'정비 화면에서 이송 벨트의 초록 화살표가 파쇄기 쪽을 향하고, 벨트 끝에는 고정 송풍기가 놓여 있다.'},
        {src:'assets/soldier-fan-line.webp',title:'바람과 벨트로 자동 파쇄',caption:'왼쪽 송풍기가 병사들을 벨트로 밀어 넣으면, 벨트가 두 무리를 차례로 파쇄기 입구까지 운반합니다.',alt:'왼쪽의 송풍기에서 오른쪽 파쇄기까지 벨트가 이어지고, 두 무리의 흰 종이병사가 벨트 위에 모여 있다.'}
      ]},
      media: [{
        label: '바구니 가로채기와 자동 파쇄', src: 'assets/soldier-factory.mp4?v=play', poster: 'assets/soldier-factory.webp?v=play',
        caption: '처음에는 집게로 바구니를 들어 올립니다. 후반에는 벨트에 몰린 병사들이 파쇄기에 닿을 때마다 처리 인원이 늘어납니다.'
      }],
      sections:[
        {title:'배치를 고칠 시간을 따로 주기',body:'병사가 계속 들어오니 송풍기를 잘못 놓아도 방향을 바꿔 시험할 틈이 없었습니다. 한 무리가 지나가면 장치를 옮기거나 돌리고, 준비됐을 때 다음 무리를 들이도록 바꿨습니다.'},
        {title:'다시 시도하고 싶었던 조합',body:'송풍기로 민 병사가 벨트에 붙잡히는 조합은 내 배치가 무리의 움직임을 어떻게 바꿨는지 바로 보였습니다. 이후 도구 수와 처리량을 늘렸지만 강화 전후의 차이는 작게 느껴졌고, 오래 반복할 이유도 충분히 만들지 못했습니다.'}
      ]
    },
    {
      id: 'chicken-company', name: '치킨좋아', personal: true, kind: 'Unity · 가게 운영 시뮬레이션', tag: '개발판',
      summary: '치킨 한 마리를 직접 만들어 본 뒤, 손이 많이 간 일부터 기계에 맡길 수 있도록 조리와 운반을 따로 설계했습니다.',
      overview: '혼자서 주문을 받다 보면 생닭을 손질하느라 손이 묶이기도 하고, 재료를 나르느라 바쁘기도 합니다. 어디서 시간이 걸렸는지 보고 손질대에 기계를 붙일지, 작업대 사이에 레일을 놓을지 정합니다.',
      poster: 'assets/chicken-company.webp?v=play',
      visualStory:{title:'첫 주문을 손으로 만든 뒤 주방을 바꾸는 과정',frames:[
        {src:'assets/chicken-hand-prep.webp',title:'첫 주문은 손질부터',caption:'손질대 앞에서 키를 눌러 생닭을 손질합니다. 이때는 튀김옷을 입힐 작업대까지 재료도 직접 옮겨야 합니다.',alt:'닭이 놓인 손질대 앞에 사장이 서 있고, 아래에 손질 키를 계속 누르라는 안내가 보인다.'},
        {src:'assets/chicken-build-rails.webp',title:'재료를 나르던 자리에 레일 설치',caption:'손질대와 튀김옷 작업대를 먼저 잇습니다. 화면 오른쪽의 포장대까지는 아직 레일이 닿지 않았습니다.',alt:'왼쪽 작업대 두 개 사이에 오른쪽 화살표가 그려진 레일이 생겼고, 포장대 앞에는 빈 바닥이 남아 있다.'},
        {src:'assets/chicken-working-line.webp',title:'튀겨진 치킨이 포장대로',caption:'기계가 튀긴 치킨이 오른쪽 레일을 타고 포장대로 갑니다. 사장이 그 자리를 비워도 다음 공정으로 넘어갑니다.',alt:'튀김기와 포장대 사이 레일에 치킨 조각이 놓여 있고, 사장과 손님은 수령 선반 곁에 있다.'}
      ]},
      media: [{
        label: '직접 조리에서 레일과 자동화로', src: 'assets/chicken-company.mp4?v=play', poster: 'assets/chicken-company.webp?v=play',
        caption: '첫 주문은 생닭을 직접 손질해 만듭니다. 작업대 사이에 레일을 놓고 기계에 조리를 맡기면, 0:31에는 자동으로 포장된 치킨 두 마리가 수령 선반에 도착해 있습니다.'
      }],
      sections:[
        {title:'조리와 운반을 따로 자동화한 이유',body:'레일로 재료를 보내도 다음 작업대가 수동이면 사장이 그곳에서 다시 일해야 합니다. 반대로 손질만 기계에 맡기면 재료는 직접 날라야 합니다. 한 번에 어디까지 맡길지 정할 수 있게 작업대 한 곳이나 운반 구간 하나만 바꿔도 가게가 돌아가도록 만들었습니다.'}
      ]
    }
  ]
};
