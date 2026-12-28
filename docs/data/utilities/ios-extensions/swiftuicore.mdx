---
title: SwiftUICore
---

## Topics

### Extended Protocols

<details>

<summary>``extension ShapeStyle``</summary>

#### Instance Methods

<details>

<summary>``func shadow(Shadow.Level) -> some ShapeStyle``</summary>


디자인 시스템 그림자(앰비언트 + 키)를 **analytic drop 그림자**로 적용한 `ShapeStyle`을 반환합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `level` | 적용할 그림자 레벨 |

- **Return Value**

  그림자가 적용된 `ShapeStyle`
- **Discussion**

  `Shape`의 `fill`에 사용하면 그림자가 Shape 지오메트리로부터 직접 그려져 **오프스크린 렌더링 패스가 발생하지 않습니다.** 그림자를 그릴 표면의 모양을 알 수 있는 경우(카드·버튼·둥근 컨테이너 등)에는 임의 콘텐츠에 적용하는 `View.shadow(_:)` 대신 이쪽을 사용해 GPU 합성 비용을 줄이세요.

  ```swift
  RoundedRectangle(cornerRadius: 12)
      .fill(SwiftUI.Color.semantic(.surfaceElevatedPrimary).shadow(.medium))
  ```

</details>

</details>
<details>

<summary>``extension View``</summary>

#### Instance Methods

<details>

<summary>``func actionArea(scrollReachedEnd: Bool?, () -> ActionArea) -> some View``</summary>


현재 뷰에 하단 ActionArea를 적용합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `scrollReachedEnd` | 콘텐츠 스크롤이 바닥에 닿았는지 여부. [ScrollView](/documentation/montage/scrollview.md)를 쓰면 자동으로 전달되므로 생략하고, `SwiftUI.ScrollView`·`List`를 쓸 때만 직접 넘깁니다. |
  | `actionArea` | 하단에 배치할 [ActionArea](/documentation/montage/actionarea.md)를 만드는 클로저 |

- **Return Value**

  ActionArea가 적용된 뷰
- **Discussion**

  구성은 [ActionArea](/documentation/montage/actionarea.md)의 모디파이어 체인으로 하고, 완성된 인스턴스를 이 슬롯에 넘깁니다.

  ```swift
  contentView
      .actionArea {
          ActionArea(variant: .strong(
              main: .init(text: "확인", action: { confirmAction() }),
              sub: .init(text: "취소", action: { cancelAction() })
          ))
          .caption("변경 사항을 저장하시겠습니까?")
      }
  ```

  > **Note**
  >
  > 슬롯 클로저에 `@ViewBuilder`를 붙이지 않았습니다. 붙이면 `if`문이 `_ConditionalContent`를 만들어 [ActionArea](/documentation/montage/actionarea.md) 타입 제약이 깨집니다. 공개 모디파이어가 모두 `Self`를 돌려주므로 체인과 삼항 연산자는 그대로 쓸 수 있습니다.

</details>
<details>

<summary>``func adjustLineHeight(variant: Typography.Variant) -> some View``</summary>


타이포그래피 변형에 따른 줄 높이를 적용합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `variant` | 텍스트 변형 |

- **Return Value**

  줄 높이가 적용된 View
</details>
<details>

<summary>``func asUIImage() -> UIImage``</summary>


View를 UIImage로 변환합니다.
- **Return Value**

  변환된 UIImage
</details>
<details>

<summary>``func bottomSheet<V>(isPresented: Binding<Bool>, isFullScreenCover: Bool, needHandle: Bool, dismissOnTapOutside: Bool, resize: BottomSheet.Resize, contentVerticalPadding: ModalContentPadding.Vertical, contentHorizontalPadding: ModalContentPadding.Horizontal, navigation: (() -> ModalNavigation)?, actionArea: (() -> ActionArea)?, onDismiss: (() -> Void)?, () -> V) -> some View``</summary>


바텀 시트 모달을 표시합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `isPresented` | 모달 표시 여부를 제어하는 바인딩 |
  | `isFullScreenCover` | 전체 화면 모달로 표시할지 여부, 생략하면 기본값으로 `false` 적용 |
  | `needHandle` | 상단 핸들 표시 여부, 생략하면 기본값으로 `true` 적용. 핸들이 없으면 쓸어내려 닫을 수 없습니다 |
  | `dismissOnTapOutside` | 핸들이 없을 때 바깥(dim) 탭으로 닫을지 여부, 생략하면 기본값으로 `true` 적용. 핸들이 있으면 따르지 않습니다 |
  | `resize` | 모달 크기 조절 방식, 생략하면 기본값으로 `.hug` 적용 |
  | `contentVerticalPadding` | 콘텐츠 상하 여백의 적용 범위, 생략하면 기본값으로 `.none` 적용 |
  | `contentHorizontalPadding` | 콘텐츠 좌우 여백의 적용 여부, 생략하면 기본값으로 `.default` 적용 |
  | `navigation` | 모달 상단에 표시할 네비게이션 클로저, 생략하면 기본값으로 `nil` 적용 |
  | `actionArea` | 모달 하단에 배치할 ActionArea를 만드는 클로저, 생략하면 기본값으로 `nil` 적용 |
  | `onDismiss` | 모달이 닫힐때 호출될 클로저 |
  | `content` | 모달에 표시할 콘텐츠 클로저 |

- **Return Value**

  바텀 시트 모달이 적용된 뷰
- **Discussion**

  화면 하단에서 올라오는 바텀 시트 형태의 모달을 표시합니다.
</details>
<details>

<summary>~~``func bottomSheet<V>(isPresented: Binding<Bool>, isFullScreenCover: Bool, needHandle: Bool, resize: BottomSheet.Resize, ignoresEdgeInsets: Bool, navigation: (() -> ModalNavigation)?, actionArea: (() -> ActionArea)?, onDismiss: (() -> Void)?, () -> V) -> some View``~~</summary>


바텀 시트 모달을 표시합니다.
> **Deprecated**
>
> contentHorizontalPadding을 쓰세요. ignoresEdgeInsets: true는 contentHorizontalPadding: .none과 같습니다.


- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `isPresented` | 모달 표시 여부를 제어하는 바인딩 |
  | `isFullScreenCover` | 전체 화면 모달로 표시할지 여부, 생략하면 기본값으로 `false` 적용 |
  | `needHandle` | 상단 핸들 표시 여부, 생략하면 기본값으로 `true` 적용 |
  | `resize` | 모달 크기 조절 방식, 생략하면 기본값으로 `.hug` 적용 |
  | `ignoresEdgeInsets` | 모달 내용이 Edge 인셋을 무시할지 여부 |
  | `navigation` | 모달 상단에 표시할 네비게이션 클로저, 생략하면 기본값으로 `nil` 적용 |
  | `actionArea` | 모달 하단에 배치할 ActionArea를 만드는 클로저, 생략하면 기본값으로 `nil` 적용 |
  | `onDismiss` | 모달이 닫힐때 호출될 클로저 |
  | `content` | 모달에 표시할 콘텐츠 클로저 |

- **Return Value**

  바텀 시트 모달이 적용된 뷰
</details>
<details>

<summary>``func carveLog(String, font: Font?, alignment: Alignment, drawOnPreviewOnly: Bool) -> some View``</summary>


프리뷰에서 뷰 위에 로그를 출력합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `message` | 출력할 메시지 |
  | `font` | 폰트, 생략하면 기본값으로 `nil` 적용 (시스템 폰트 크기 12) |
  | `alignment` | 정렬, 생략하면 기본값으로 `.center` 적용 |
  | `drawOnPreviewOnly` | 프리뷰에서만 그릴지 여부, 생략하면 기본값으로 `true` 적용 |

- **Return Value**

  로그가 출력된 View
</details>
<details>

<summary>``func dimensioning(axis: Axis?, drawOnPreviewOnly: Bool) -> some View``</summary>


프리뷰에서 뷰의 주어진 축의 크기를 측정하여 뷰 위에 출력합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `axis` | 측정할 축, 생략하면 기본값으로 `nil` 적용 (가로 및 세로 모두 측정) |
  | `drawOnPreviewOnly` | 프리뷰에서만 그릴지 여부, 생략하면 기본값으로 `true` 적용 |

- **Return Value**

  뷰 크기가 그려진 View
</details>
<details>

<summary>``func disableSwipeBack(Bool) -> some View``</summary>


뷰에서 스와이프 백 제스처를 비활성화하는 modifier를 적용합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `disabled` | 스와이프 백 제스처 비활성화 여부 |

- **Return Value**

  스와이프 백 제스처가 제어된 뷰
- **Discussion**

  네비게이션 컨트롤러의 스와이프 뒤로가기 제스처 인식기를 제어합니다.
</details>
<details>

<summary>``func framedStyle(status: FramedStyle.Status, selected: Bool, borderRadius: CGFloat, shadowLevel: Shadow.Level) -> some View``</summary>


현재 뷰에 프레임 스타일을 적용합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `status` | 프레임 상태, 생략하면 기본값으로 `.normal` 적용 |
  | `selected` | 선택 여부, 생략하면 기본값으로 `false` 적용 |
  | `borderRadius` | 테두리 반경, 생략하면 기본값으로 `0` 적용 |
  | `shadowLevel` | 그림자 레벨, 생략하면 기본값으로 `.none` 적용 |

- **Return Value**

  프레임 스타일이 적용된 뷰
- **Discussion**

  선택되면 테두리 바깥에 4pt 링이 표시됩니다. 링 색은 `status`를 따르므로 `.negative`와 함께 쓰면 오류 상태의 선택으로 표시됩니다. 프레임에는 배경이 없어 뒤의 콘텐츠가 그대로 보입니다. 그림자는 기본으로 적용되지 않으며, `shadowLevel`을 지정하면 흰 배경과 함께 표시됩니다.
  > **Note**
  >
  > 비활성화는 SwiftUI 표준 `disabled(_:)`를 사용합니다. 상위 컨테이너에 한 번 걸면 하위 컴포넌트까지 함께 비활성 스타일로 표시됩니다.


  ```swift
  // 기본 사용법
  Text("입력 필드")
      .framedStyle()
  
  // 부정적 상태의 프레임 (오류 표시)
  Text("오류 메시지")
      .framedStyle(status: .negative)
  
  // 선택된 프레임
  Text("선택된 항목")
      .framedStyle(selected: true, borderRadius: 16)
  
  // 오류 상태에서 선택된 프레임
  Text("선택된 항목")
      .framedStyle(status: .negative, selected: true, borderRadius: 16)
  
  // 프레임에 그림자 적용
  Text("카드")
      .framedStyle(selected: isSelected, shadowLevel: .xsmall)
  
  // 비활성화된 프레임
  Text("비활성화된 항목")
      .framedStyle(selected: true)
      .disabled(true)
  ```

</details>
<details>

<summary>``func `if`(Bool) -> some View``</summary>


조건이 true일 때만 View를 표시합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `condition` | 표시 조건 |

- **Return Value**

  조건에 따라 표시되는 View
</details>
<details>

<summary>``func `if`(Bool, (Self) -> any View, else: ((Self) -> any View)?) -> some View``</summary>


조건에 따라 View를 변환합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `condition` | 변환 조건 |
  | `transform` | 조건이 true일 때 적용할 변환 |
  | `alternative` | 조건이 false일 때 적용할 변환 (선택적) |

- **Return Value**

  변환된 View
</details>
<details>

<summary>``func ifEmptyView((Bool) -> Void) -> some View``</summary>


View의 크기가 .zero로 변경되거나 .zero가 아닌 값으로 변경될 때 액션을 수행합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `action` | 크기가 .zero로 변경되거나 .zero가 아닌 값으로 변경될 때 실행할 액션 클로져. 파라메터로는 View 크기가 .zero인지 여부가 전달됩니다. |

- **Return Value**

  수정된 View
- **Discussion**
  > **Note**
  >
  > opacity(0), hidden() 등 시각적으로 비어 보이지만 사이즈를 가지는 케이스는 감지되지 않습니다.

</details>
<details>

<summary>``func loading(Binding<Bool>, type: Loading.Kind, dimmedColor: SwiftUI.Color) -> some View``</summary>


현재 뷰에 로딩 인디케이터와 함께 로딩 오버레이를 적용합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `isLoading` | 로딩 상태를 제어하는 바인딩 불리언 값 |
  | `type` | 로딩 애니메이션 종류 (.wanted 또는 .circular) |
  | `dimmedColor` | 오버레이 배경색, 생략하면 기본값으로 `.clear` 적용 |

- **Return Value**

  로딩 기능이 적용된 뷰
- **Discussion**

  로딩 상태일 때 뷰 위에 반투명 배경과 로딩 애니메이션을 표시합니다. 로딩 중에는 사용자 상호작용이 비활성화됩니다.

  ```swift
  @State private var isLoading = false
  
  contentView
      .loading($isLoading, type: .wanted)
      .onAppear {
          // 로딩 상태 시작
          isLoading = true
      }
  ```

</details>
<details>

<summary>``func modifying((Self) -> any View) -> some View``</summary>


View를 변환합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `transform` | 적용할 변환 |

- **Return Value**

  변환된 View
</details>
<details>

<summary>``func modifying((Self) -> Self) -> Self``</summary>


View를 변환합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `transform` | 적용할 변환 |

- **Return Value**

  변환된 View
</details>
<details>

<summary>``func onGeometryChange<T>(for: T.Type, of: (GeometryProxy) -> T, for: ContinuousClock.Instant.Duration, action: (_ newValue: T) -> Void) -> some View``</summary>


View의 지오메트리 변경정보를 디바운스시켜서 받습니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `type` | 변환 타입 |
  | `transform` | 지오메트리 변환 |
  | `dueTime` | 디바운스 시간 |
  | `action` | 변경 시 실행할 액션 |

- **Return Value**

  디바운스된 View
</details>
<details>

<summary>``func onWindowSafeAreaChange(perform: (WindowSafeAreaMetrics) -> Void) -> some View``</summary>


이 뷰가 놓인 window의 safe area를 처음 한 번, 그리고 바뀔 때마다 알려 줍니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `action` | 바뀐 safe area를 받는 클로저 |

- **Discussion**

  인셋만 필요하면 [WindowSafeArea](/documentation/montage/windowsafearea.md)와 [readsWindowSafeArea(_:)](/documentation/montage/swiftuicore/view/readswindowsafearea(_:).md)를 씁니다. 이 modifier는 safe area 크기까지 필요할 때 씁니다. window에 붙기 전에는 호출되지 않으므로 받기 전에 쓸 값을 정해 둡니다.
</details>
<details>

<summary>``func popoverCustom<V>(isPresented: Binding<Bool>, content: () -> V) -> some View``</summary>


사용자 정의 팝오버 모디파이어를 초기화합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `isPresented` | 팝오버 표시 여부에 대한 바인딩 |
  | `content` | 팝오버 콘텐츠를 반환하는 클로저 |

- **Return Value**

  사용자 정의 팝오버 모디파이어
</details>
<details>

<summary>``func popoverNormal(isPresented: Binding<Bool>, heading: String, text: String, closeButton: Bool, action: (title: String, action: () -> Void)?, subAction: (title: String, action: () -> Void)?) -> some View``</summary>


일반적인 팝오버 모디파이어를 초기화합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `isPresented` | 팝오버 표시 여부에 대한 바인딩 |
  | `heading` | 팝오버 제목 |
  | `text` | 팝오버 텍스트 |
  | `closeButton` | 팝오버 닫기 버튼 표시 여부 |
  | `action` | 팝오버 행동 버튼 표시 여부 |
  | `subAction` | 팝오버 보조 행동 버튼 표시 여부 |

- **Return Value**

  일반적인 팝오버 모디파이어
</details>
<details>

<summary>``func popup<V>(isPresented: Binding<Bool>, resize: Popup.Resize, contentVerticalPadding: ModalContentPadding.Vertical, contentHorizontalPadding: ModalContentPadding.Horizontal, navigation: (() -> ModalNavigation)?, actionArea: (() -> ActionArea)?, () -> V) -> some View``</summary>


팝업 모달을 표시합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `isPresented` | 모달 표시 여부를 제어하는 바인딩 |
  | `resize` | 모달 크기 조절 방식, 생략하면 기본값으로 `.hug` 적용 |
  | `contentVerticalPadding` | 콘텐츠 상하 여백의 적용 범위, 생략하면 기본값으로 `.none` 적용 |
  | `contentHorizontalPadding` | 콘텐츠 좌우 여백의 적용 여부, 생략하면 기본값으로 `.default` 적용 |
  | `navigation` | 모달 상단에 표시할 네비게이션 클로저, 생략하면 기본값으로 `nil` 적용 |
  | `actionArea` | 모달 하단에 배치할 ActionArea를 만드는 클로저, 생략하면 기본값으로 `nil` 적용 |
  | `content` | 모달에 표시할 콘텐츠 클로저 |

- **Return Value**

  팝업 모달이 적용된 뷰
- **Discussion**

  화면 중앙에 표시되는 팝업 형태의 모달을 표시합니다.
</details>
<details>

<summary>~~``func popup<V>(isPresented: Binding<Bool>, resize: Popup.Resize, ignoresEdgeInsets: Bool, navigation: (() -> ModalNavigation)?, actionArea: (() -> ActionArea)?, () -> V) -> some View``~~</summary>


팝업 모달을 표시합니다.
> **Deprecated**
>
> contentHorizontalPadding을 쓰세요. ignoresEdgeInsets: true는 contentHorizontalPadding: .none과 같습니다.


- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `isPresented` | 모달 표시 여부를 제어하는 바인딩 |
  | `resize` | 모달 크기 조절 방식, 생략하면 기본값으로 `.hug` 적용 |
  | `ignoresEdgeInsets` | 모달 내용이 Edge 인셋을 무시할지 여부 |
  | `navigation` | 모달 상단에 표시할 네비게이션 클로저, 생략하면 기본값으로 `nil` 적용 |
  | `actionArea` | 모달 하단에 배치할 ActionArea를 만드는 클로저, 생략하면 기본값으로 `nil` 적용 |
  | `content` | 모달에 표시할 콘텐츠 클로저 |

- **Return Value**

  팝업 모달이 적용된 뷰
</details>
<details>

<summary>``func printSize(String) -> some View``</summary>


프리뷰에서 크기가 변경될 때마다 콘솔에 출력합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `label` | 출력할 레이블, 생략하면 기본값으로 `"Unknown"` 적용 |

- **Return Value**

  크기가 출력된 View
</details>
<details>

<summary>``func printValue<V>(V, String) -> some View``</summary>


프리뷰에서 값이 변경될 때마다 콘솔에 출력합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `value` | 출력할 값 |
  | `label` | 출력할 레이블, 생략하면 기본값으로 `"Unknown"` 적용 |

- **Return Value**

  값이 출력된 View
</details>
<details>

<summary>``func pullToRefresh(refresh: () async -> Void) -> some View``</summary>


스크롤 뷰에 당겨서 새로고침(Pull-to-Refresh)을 추가합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `refresh` | 갱신할 때 실행할 비동기 작업 |

- **Return Value**

  당겨서 새로고침이 추가된 뷰
- **Discussion**

  당기면 로고가 그려지고, 놓으면 `refresh`가 끝날 때까지 로고가 돕니다. [PullToRefreshControl](/documentation/montage/pulltorefreshcontrol.md)을 쓰므로 UIKit 화면과 동작이 같습니다.

  [ScrollView](/documentation/montage/scrollview.md)는 [onRefresh(_:)](/documentation/montage/scrollview/onrefresh(_:).md)가 이 수정자를 대신 붙여 주므로, 직접 붙이는 건 `SwiftUI.ScrollView`를 쓰는 경우입니다. 스크롤 뷰에 바로 붙입니다.

  ```swift
  SwiftUI.ScrollView {
      content
  }
  .pullToRefresh {
      await loadData()
  }
  ```

</details>
<details>

<summary>~~``func pullToRefresh(scrollYOffset: Binding<CGFloat>, refresh: () async -> Void) -> some View``~~</summary>


스크롤 뷰에 당겨서 새로고침(Pull-to-Refresh)을 추가합니다.
> **Deprecated**
>
> scrollYOffset을 쓰지 않습니다. pullToRefresh(refresh:)를 쓰세요.


- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `scrollYOffset` | 쓰지 않습니다. 컨트롤이 스크롤 위치를 직접 읽습니다 |
  | `refresh` | 갱신할 때 실행할 비동기 작업 |

- **Return Value**

  당겨서 새로고침이 추가된 뷰
</details>
<details>

<summary>``func pushBadge(variant: PushBadge.Variant, size: PushBadge.Size, fontColor: SwiftUI.Color, backgroundColor: SwiftUI.Color, outlineBorder: Bool, outlineBorderColor: SwiftUI.Color, position: PushBadge.Position, inset: CGSize) -> some View``</summary>


현재 뷰에 푸시 알림 뱃지를 표시합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `variant` | 뱃지의 표시 형태, 생략하면 기본값으로 `.dot` 적용 |
  | `size` | 뱃지 크기, 생략하면 기본값으로 `.xsmall` 적용 |
  | `fontColor` | 텍스트 색상, 생략하면 기본값으로 `.semantic(.staticWhite)` 적용 |
  | `backgroundColor` | 배경 색상, 생략하면 기본값으로 `.semantic(.surfaceBrandPrimary)` 적용 |
  | `outlineBorder` | 배경과 분리하는 아웃라인 보더 표시 여부, 생략하면 기본값으로 `false` 적용 |
  | `outlineBorderColor` | 아웃라인 보더 색상, 생략하면 기본값으로 `.semantic(.backgroundNeutralPrimary)` 적용 |
  | `position` | 뱃지 위치, 생략하면 기본값으로 `.top(.trailing)` 적용 |
  | `inset` | 부착 위치를 대상 안쪽으로 들이는 여백, 생략하면 기본값으로 `.zero` 적용 |

- **Return Value**

  뱃지가 적용된 뷰
- **Discussion**

  뷰의 특정 위치에 알림 또는 메시지 표시용 뱃지를 추가합니다.

  ```swift
  Button("메시지") { }
      .pushBadge(variant: .maxCount(3), position: .top(.leading))
  
  Image.icon(.bell)
      .pushBadge()  // 기본값: 우측 상단에 빨간 점
  ```

</details>
<details>

<summary>``func readsWindowSafeArea(Binding<EdgeInsets>) -> some View``</summary>


이 뷰가 놓인 window의 safe area 인셋을 [WindowSafeArea](/documentation/montage/windowsafearea.md) 상태에 넣습니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `insets` | [WindowSafeArea](/documentation/montage/windowsafearea.md)의 projected value(`$`) |

</details>
<details>

<summary>``func recognizeView(SwiftUI.Color, fill: Bool, drawOnPreviewOnly: Bool) -> some View``</summary>


화면에 View의 frame을 표시합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `color` | 표시 색상, 생략하면 기본값으로 `blue` 적용 |
  | `fill` | 배경 채우기 여부, 생략하면 기본값으로 `false` 적용 |
  | `drawOnPreviewOnly` | 프리뷰에서만 그릴지 여부, 생략하면 기본값으로 `true` 적용 |

- **Return Value**

  인식된 View
</details>
<details>

<summary>``func reportsScrollOffset(Bool) -> some View``</summary>


세로 스크롤 오프셋을 스스로 재서 상위 [ScreenScaffold](/documentation/montage/screenscaffold.md)에 전달합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `isEnabled` | 신호를 올릴지 여부, 생략하면 기본값으로 `true` 적용 |

- **Return Value**

  스크롤 오프셋을 올리는 뷰
- **Discussion**

  [ScreenScaffold](/documentation/montage/screenscaffold.md)의 [TopNavigation](/documentation/montage/topnavigation.md)은 이 값으로 배경 농도를 정합니다. 스크롤을 스캐폴드가 쥐는 `.builtIn`에서는 자동으로 전달되므로, 소비자가 스크롤을 직접 쥐는 `.custom`에서만 붙입니다.

  ```swift
  ScreenScaffold(scrollContainer: .custom) {
      List {
          ForEach(items) { row($0) }
      }
      .reportsScrollOffset()
      .reportsScrollReachedEnd()
  }
  ```

  > **Important**
  >
  > 스크롤 기하를 읽는 `onScrollGeometryChange`가 iOS 18부터라 이 수정자도 iOS 18 이상에서만 쓸 수 있습니다. 그 아래 버전에서는 [TopNavigation](/documentation/montage/topnavigation.md)이 배경 농도를 바꿀 근거를 얻지 못해 불투명 배경으로 고정됩니다.

</details>
<details>

<summary>``func reportsScrollReachedEnd(Bool) -> some View``</summary>


스크롤이 바닥에 닿았는지를 스스로 재서 하위 [ActionArea](/documentation/montage/actionarea.md)에 전달합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `isEnabled` | 신호를 올릴지 여부, 생략하면 기본값으로 `true` 적용 |

- **Return Value**

  하단 도달 신호를 올리는 뷰
- **Discussion**

  [ScrollView](/documentation/montage/scrollview.md)는 이 신호를 자동으로 올리므로 이 수정자가 필요 없습니다. 신호를 올려주지 않는 `SwiftUI.ScrollView`·`List`에만 붙입니다.

  ```swift
  List {
      ForEach(items) { item in
          row(item)
              .scrollContentBottomMarker(isLast: item.id == items.last?.id)
      }
  }
  .reportsScrollReachedEnd()
  .actionArea {
      ActionArea(variant: .neutral(main: .init(text: "저장", action: save)))
  }
  ```

  > **Important**
  >
  > 배포 타깃이 iOS 18 미만이면 `SwiftUI/View/scrollContentBottomMarker(isLast:)`를 마지막 요소에 함께 붙여야 합니다. 스크롤 기하를 한 번에 읽는 `onScrollGeometryChange`가 iOS 18부터라, 그 아래에서는 마지막 요소의 위치로 바닥을 가늠하기 때문입니다. 마커가 없으면 콘텐츠가 남아 있다고 보아 [ActionArea](/documentation/montage/actionarea.md)가 그라데이션을 계속 그립니다.

</details>
<details>

<summary>~~``func scrollContentBottomMarker(isLast: Bool) -> some View``~~</summary>


스크롤 콘텐츠의 마지막 요소에 붙여 콘텐츠 바닥 위치를 컨테이너로 올립니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `isLast` | 이 요소가 마지막인지 여부, 생략하면 기본값으로 `true` 적용. `false`면 아무 일도 하지 않습니다 |

- **Return Value**

  콘텐츠 바닥 위치를 올리는 뷰
- **Discussion**

  `SwiftUI/View/reportsScrollReachedEnd(_:)`가 iOS 18 미만에서 바닥 도달을 재는 근거입니다. `List`는 화면 밖 행을 만들지 않아 콘텐츠 전체 높이를 알 수 없으므로, 마지막 요소가 어디까지 내려왔는지를 직접 알려 줘야 합니다.
  > **Important**
  >
  > 배포 타깃이 iOS 18 미만일 때만 쓸 수 있습니다. iOS 18부터는 `SwiftUI/View/reportsScrollReachedEnd(_:)`가 스크롤 기하를 직접 읽어 마커가 필요 없고, 붙여 둬도 행마다 `GeometryReader`를 다는 비용만 남습니다. 타깃을 18로 올리면 컴파일러가 이 호출을 잡아 주므로 그때 지우세요.

</details>
<details>

<summary>``func shadow(Shadow.Level) -> some View``</summary>


현재 뷰에 그림자를 적용합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `level` | 적용할 그림자 레벨 |

- **Return Value**

  그림자가 적용된 뷰
- **Discussion**

  지정된 레벨의 그림자를 뷰에 적용하여 깊이감을 줍니다. 키 그림자와 앰비언트 그림자가 조합되어 자연스러운 그림자 효과를 만듭니다.
  > **Important**
  >
  > 이 API는 **임의의 콘텐츠**에 그림자를 적용하므로, 시스템이 콘텐츠의 실루엣을 알기 위해 **오프스크린 렌더링 패스**를 발생시킵니다(특히 `clipShape`/머티리얼과 함께 쓰일 때). 그림자를 그릴 표면의 모양을 알 수 있다면 `Shape`의 `fill`에 적용하는 `ShapeStyle.shadow(_:)` 를 사용해 오프스크린을 피하세요.


  ```swift
  // 권장: Shape fill에 analytic 그림자 (오프스크린 없음)
  RoundedRectangle(cornerRadius: 12)
      .fill(SwiftUI.Color.semantic(.surfaceElevatedPrimary).shadow(.medium))
  
  // 모양을 알 수 없는 임의 콘텐츠에만 사용 (오프스크린 비용 주의)
  someContent
      .shadow(.small)
  ```

</details>
<details>

<summary>``func skeleton(isPresented: Bool, kind: Skeleton.Kind, color: SwiftUI.Color?, opacity: CGFloat?, size: CGSize?) -> some View``</summary>


현재 뷰에 미리 정의된 스켈레톤 로딩 UI를 적용합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `isPresented` | 스켈레톤 표시 여부를 제어하는 불리언 값 |
  | `kind` | 스켈레톤 종류 (텍스트, 사각형, 원형 등) |
  | `color` | 스켈레톤 색상, 생략하면 기본값으로 `nil` 적용 (.semantic(.surfaceNeutralSecondary) 사용) |
  | `opacity` | 스켈레톤 투명도, 생략하면 기본값으로 `nil` 적용 |
  | `size` | 스켈레톤 크기 (지정하지 않으면 원본 뷰 크기를 사용), 생략하면 기본값으로 `nil` 적용 |

- **Return Value**

  스켈레톤 기능이 적용된 뷰
</details>
<details>

<summary>``func skeleton<V>(isPresented: Bool, skeletonView: () -> V) -> some View``</summary>


현재 뷰에 커스텀 스켈레톤 로딩 UI를 적용합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `isPresented` | 스켈레톤 표시 여부를 제어하는 불리언 값 |
  | `skeletonView` | 커스텀 스켈레톤 뷰를 생성하는 클로저 |

- **Return Value**

  스켈레톤 기능이 적용된 뷰
</details>
<details>

<summary>``func snackBar(Binding<SnackBar.Model?>, location: SnackBar.Location, closeButtonEnabled: Bool, handler: () -> Void) -> some View``</summary>


현재 뷰에 SnackBar를 표시하는 modifier를 적용합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `model` | SnackBar 모델을 바인딩합니다. nil이 아닌 값이 설정되면 SnackBar가 표시됩니다. |
  | `location` | SnackBar가 표시될 위치, 생략하면 기본값으로 `.bottom(offset: .zero)` 적용 |
  | `closeButtonEnabled` | 닫기 버튼 노출 여부 |
  | `handler` | SnackBar의 액션 버튼이 클릭되었을 때 실행될 클로저 |

- **Return Value**

  SnackBar가 적용된 뷰
- **Discussion**

  ```swift
  @State private var snackBarModel: SnackBar.Model?
  
  var body: some View {
      VStack {
          Button("Show SnackBar") {
              snackBarModel = SnackBar.Model(
                  description: "작업이 완료되었습니다",
                  action: "확인"
              )
          }
      }
      .snackBar($snackBarModel, closeButtonEnabled: true) {
          // 액션 버튼 클릭 시 실행될 코드
      }
  }
  ```

</details>
<details>

<summary>``func toast(Binding<Toast.Model?>, location: Toast.Location, duration: Toast.Duration) -> some View``</summary>


현재 뷰에 Toast 메시지를 표시하는 modifier를 적용합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `model` | Toast 모델을 바인딩합니다. nil이 아닌 값이 설정되면 Toast가 표시됩니다. |
  | `location` | Toast가 표시될 위치, 생략하면 기본값으로 `.bottom(offset: 0)` 적용 |
  | `duration` | Toast가 표시될 시간, 생략하면 기본값으로 `.short` 적용 |

- **Return Value**

  Toast가 적용된 뷰
- **Discussion**

  ```swift
  @State private var toastModel: Toast.Model?
  
  var body: some View {
      VStack {
          Button("Show Toast") {
              toastModel = Toast.Model(message: "작업이 완료되었습니다")
          }
      }
      .toast($toastModel)
  }
  ```

</details>
<details>

<summary>``func tooltip(isPresented: Binding<Bool>, mode: Tooltip.ActionMode, position: Tooltip.Position, size: Tooltip.Size, message: String) -> some View``</summary>


현재 뷰에 툴팁을 표시하는 modifier를 적용합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `isPresented` | 툴팁의 표시 여부를 제어하는 바인딩 |
  | `mode` | 툴팁의 표시 모드 |
  | `position` | 툴팁이 표시될 위치 및 화살표 위치 |
  | `size` | 툴팁의 크기, 생략하면 기본값으로 `.medium` 적용 |
  | `message` | 툴팁에 표시될 메시지 |

- **Return Value**

  툴팁이 적용된 뷰
</details>
<details>

<summary>``func userInteractionDisabled(Bool) -> some View``</summary>


사용자 상호작용을 비활성화하는 modifier를 적용합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `disabled` | 상호작용 비활성화 여부 |

- **Return Value**

  사용자 상호작용이 비활성화된 뷰
- **Discussion**

  뷰의 터치 이벤트와 스와이프 백 제스처를 비활성화합니다.
</details>

</details>

### Extended Structures

<details>

<summary>``extension SwiftUI.Color``</summary>

#### Instance Properties

<details>

<summary>``var uiColor: UIColor``</summary>


SwiftUI.Color를 UIColor로 변환합니다.
- **Return Value**

  변환된 UIColor 인스턴스
</details>

#### Type Methods

<details>

<summary>``static func atomic(Color.Atomic) -> SwiftUI.Color``</summary>


Atomic 색상 타입에 해당하는 SwiftUI.Color를 생성합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `type` | 생성할 Atomic 색상 타입 |

- **Return Value**

  동적으로 생성된 SwiftUI.Color 인스턴스
</details>
<details>

<summary>``static func semantic(Color.Semantic) -> SwiftUI.Color``</summary>


Semantic 색상 타입에 해당하는 SwiftUI.Color를 생성합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `type` | 생성할 Semantic 색상 타입 |

- **Return Value**

  동적으로 생성된 SwiftUI.Color 인스턴스
</details>

</details>
<details>

<summary>``extension Font``</summary>

#### Type Methods

<details>

<summary>``static func font(size: CGFloat, weight: Typography.Weight) -> Font``</summary>


Montage 디자인 시스템의 폰트를 생성합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `size` | 폰트 크기 |
  | `weight` | 폰트 두께 |

- **Return Value**

  생성된 Font 인스턴스
</details>
<details>

<summary>``static func font(variant: Typography.Variant, weight: Typography.Weight) -> Font?``</summary>


Montage 디자인 시스템의 폰트를 생성합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `variant` | 텍스트 변형 |
  | `weight` | 폰트 두께 |

- **Return Value**

  생성된 Font 인스턴스
</details>

</details>
<details>

<summary>``extension Image``</summary>

#### Type Methods

<details>

<summary>``static func icon(Icon, renderingMode: TemplateRenderingMode, color: SwiftUI.Color?) -> Image``</summary>


Montage 디자인 시스템의 아이콘을 생성합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `type` | 생성할 아이콘 타입 |
  | `renderingMode` | `color`가 없을 때의 렌더링 모드 (기본 `.template`) |
  | `color` | 틴트 색. 지정하면 `renderingMode`와 무관하게 색이 적용됩니다. |

- **Return Value**

  생성된 Image 인스턴스
- **Discussion**
  - `color`가 없으면: `renderingMode`에 따라 `.template`(`foregroundColor`로 틴트) 또는 `.original`(원본 색)로 동작합니다.
  - `color`가 있으면: 해당 색으로 틴트한 한 장의 Image를 만듭니다. 일반 아이콘은 전체가 `color`로 칠해지고, `Opaque` 아이콘(흰색·검은색·투명 혼합)은 검은 영역만 `color`로 치환하고 흰색·투명 영역은 유지합니다.

</details>

</details>
<details>

<summary>``extension Text``</summary>

#### Instance Methods

<details>

<summary>``func paragraph(variant: Typography.Variant, weight: Typography.Weight, color: SwiftUI.Color) -> some View``</summary>


타이포그래피 변형에 따른 단락 스타일을 적용합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `variant` | 텍스트 변형 |
  | `weight` | 폰트 두께 |
  | `color` | 색상 |

- **Return Value**

  단락 스타일이 적용된 View
</details>
<details>

<summary>``func paragraph(variant: Typography.Variant, weight: Typography.Weight, semantic: Color.Semantic) -> some View``</summary>


타이포그래피 변형에 따른 단락 스타일을 적용합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `variant` | 텍스트 변형 |
  | `weight` | 폰트 두께 |
  | `semantic` | 시맨틱 색상 |

- **Return Value**

  단락 스타일이 적용된 View
</details>
<details>

<summary>``func typography(variant: Typography.Variant, weight: Typography.Weight, color: SwiftUI.Color) -> Text``</summary>


타이포그래피 변형에 따른 스타일을 적용합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `variant` | 텍스트 변형 |
  | `weight` | 폰트 두께 |
  | `color` | 색상 |

- **Return Value**

  스타일이 적용된 Text 인스턴스
</details>
<details>

<summary>``func typography(variant: Typography.Variant, weight: Typography.Weight, semantic: Color.Semantic) -> Text``</summary>


타이포그래피 변형에 따른 스타일을 적용합니다.

- **Parameters**

  | Parameter | Description |
  | --- | --- |
  | `variant` | 텍스트 변형 |
  | `weight` | 폰트 두께 |
  | `semantic` | 시맨틱 색상 |

- **Return Value**

  스타일이 적용된 Text 인스턴스
</details>

</details>

