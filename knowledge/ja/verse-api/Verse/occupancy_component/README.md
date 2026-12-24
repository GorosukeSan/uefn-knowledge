# occupancy_component

> 要約: 1つの物を、同時に1人だけが使えるようにする`component`です。だれが使っているかを覚えていて、使用中なら断ります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
操作パネルや受付のように、「使用中」の状態がある物に向いています。

`Occupy[]`が成功しても、人の位置や姿勢は変わりません（v44.10）。座らせたいなら[chair_device](../../Fortnite/chair_device/README.md)を使います。

## 使い方
ボタンを押した人が10秒だけ使える操作パネルの例です。渡すのは`agent`ではなく、キャラクターの`entity`です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# interactable_component と occupancy_component の付いた entity に付ける
control_panel_component<public> := class<final_super>(component):
    OnSimulate<override>()<suspends>:void =
        if:
            Button := Entity.GetComponent[interactable_component]
            Occupancy := Entity.GetComponent[occupancy_component]
        then:
            loop:
                Agent := Button.SucceededEvent.Await()
                if (Body := Agent.GetFortCharacter[].GetEntity[]):
                    spawn{Use(Occupancy, Body)}

    Use(Occupancy:occupancy_component, Body:entity)<suspends>:void =
        if (Occupancy.Occupy[Body]):
            Print("操作中")
            Sleep(10.0)
            Occupancy.Vacate()
        else:
            # 使っている本人がもう一度押したときも、ここに来る
            Print("使用中です")
```

先に空いているかを調べず、`Occupy[]`が成功するかどうかだけで決めています。調べるための`CanOccupy[]`は、v44.00では使用中でも無効でも成功したので、判断には使えません。

使い終わったら`Vacate()`を呼びます。だれも使っていないときに呼んでも何も起きないので、後片付けの処理からそのまま呼べます。

## 動きと注意点
- `Occupy[]`は、使用中か、`Disable()`されていると失敗します。
- `Disable()`しても、使用中の人はそのままです。追い出すなら`Vacate()`も呼びます。
- 作った直後は有効です（v44.00）。
- `OccupiedEvent`と`VacatedEvent`は、`Occupy[]`と`Vacate()`のたびに1回ずつ届きます。ランプの色を変えるような見た目の処理は、これをサブスクライブする別の`component`に分けられます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# A component that lets its entity be occupied by one other entity, and possessed by that occupant's agent.
occupancy_component<native><public> := class<final_super>(possessable_component, enableable):
    # Enable this, allowing it to be occupied.
    Enable<native><override>():void

    # Disable this. A disabled occupancy_component cannot be occupied; an existing occupant is left alone.
    Disable<native><override>():void

    # Succeeds if this is enabled, fails if it's disabled.
    IsEnabled<native><override>()<transacts><decides>:void

    # The entity currently occupying this component.
    var<private> Occupant<native><final><public>:?entity = external {}

    # Clear the occupant. No-op when unoccupied.
    Vacate<final><public>()<transacts>:void = external {}

    # Occupies this with NewOccupant. Fails if this this component is disabled, already occupied.
    Occupy<final><public>(NewOccupant:entity)<transacts><decides>:void = external {}

    # Reports whether this component can be occupied, i.e. not disabled or already occupied.
    CanOccupy<public>(NewOccupant:entity)<decides><reads>:void = external {}

    # Fires when an occupant takes this. Payload is (this component, the occupant entity).
    OccupiedEvent<native><final><public>:listenable(tuple(occupancy_component, entity)) = external {}

    # Fires when an occupant leaves. Payload is (this component, the former occupant entity).
    VacatedEvent<native><final><public>:listenable(tuple(occupancy_component, entity)) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Occupant` | `?entity` | 使用中の`entity`。だれも使っていなければ`false` |
| `OccupiedEvent` | `listenable(tuple(occupancy_component, entity))` | 使われ始めたときに届く |
| `VacatedEvent` | `listenable(tuple(occupancy_component, entity))` | 空いたときに届く。使っていた`entity`を渡す |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Occupy` | 使用中にする。すでに使用中か無効なら失敗する |
| `Vacate` | 空きに戻す。もともと空いていれば何もしない |
| `CanOccupy` | 使えるかを調べる関数だが、v44.00では使用中でも成功した |
| `Enable` | 使えるようにする |
| `Disable` | 新しく使えないようにする |
| `IsEnabled` | 有効なら成功する |

## 関連
- [possessable_component](../possessable_component/README.md)
