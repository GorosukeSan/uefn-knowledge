# telekineticon_component.Drop

> 要約: 掴んでいるオブジェクトがあれば手放す。何も掴んでいなければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Items`

## 宣言
```verse
# If the item has a grabbed object, drop it. Fails if no object is being grabbed.
(/Fortnite.com/Items/telekineticon_component:)Drop<native><public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `何もつかんでいない telekineticon_component: GetHeldProp[]・Drop[]・CurrentHoldDistance と既定値` → `held=0 drop=0 holdDistance=false grabRange=750.000000 stiffness=1250.000000 break=500.000000`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Items }
using { /Verse.org/SceneGraph }
using { /UnrealEngine.com/Temporary/Diagnostics }

drop_example := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if (Telekinesis := Entity.GetComponent[telekineticon_component]):
            if (Telekinesis.Drop[]):
                Print("掴んでいたものを手放した")
            else:
                Print("何も掴んでいない")
```
