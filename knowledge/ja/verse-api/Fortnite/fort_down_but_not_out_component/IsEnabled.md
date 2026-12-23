# fort_down_but_not_out_component.IsEnabled

> 要約: コンポーネントが有効なら成功し、無効なら失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
IsEnabled<native><override>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_down_but_not_out_component: IsEnabled → Disable → IsEnabled → Enable → IsEnabled` → `default=t afterDisable=f afterEnable=t`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

# コンポーネントが有効なら成功し、無効なら失敗する（`<decides>`）。
isenabled_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_down_but_not_out_component]
        then:
            if (Comp.IsEnabled[]):
                Print("IsEnabled が成功した")
            else:
                Print("IsEnabled が失敗した")
```
