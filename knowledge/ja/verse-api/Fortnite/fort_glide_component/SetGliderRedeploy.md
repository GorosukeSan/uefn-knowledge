# fort_glide_component.SetGliderRedeploy

> 要約: グライダーの再展開を許可するかどうかを `logic` で設定する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
SetGliderRedeploy<native><public>(NewGliderRedeploy:logic)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `fort_glide_component.SetGliderRedeploy(true) → GliderRedeploy を読み返す → 戻す` → `before=f afterSet=t restored=f`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# グライダーの再展開を許可するかどうかを `logic` で設定する。
setgliderredeploy_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Entity := Character.GetEntity[]
            Comp := Entity.GetComponent[fort_glide_component]
        then:
            Comp.SetGliderRedeploy(true)
```
