# fort_weapon_component

> 要約: 銃の種類によらず共通の部分です。構えているか、しまっているかを調べるときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Armory`

## 使いどころ
構えた瞬間に光らせる、しまっている間は重ねた効果を止める、といった処理に使います。武器のentityに付けた自作componentから取り出します。次の例は、武器の子に置いたライトを、構えている間だけ点けます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Armory }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

holster_light_component := class<final_super>(component):

    OnSimulate<override>()<suspends>:void =
        if (Weapon := Entity.GetComponent[fort_weapon_component]):
            loop:
                # 今の状態に合わせてから、次の変化を待つ
                for (Light : Entity.FindDescendantComponents(sphere_light_component)):
                    if (Weapon.IsHolstered?):
                        Light.Disable()
                    else:
                        Light.Enable()
                Weapon.HolsterChangedEvent.Await()
```

ダメージや連射の速さを変えたいときは、派生の[fort_trace_weapon_component](../fort_trace_weapon_component/README.md)を取り出します。

## 動きと注意点
イベントは状態を渡してこないので、受け取った後に`IsHolstered`を読みます。持ち主のいない`pistol_template`をシーンに置いただけでは、`IsHolstered`は`false`のままでした（v44.00）。「誰も持っていない」の判定には使えません。

この型は継承できず、自分で付けることもできません。`GetComponent[fort_weapon_component]`が失敗したら、その武器には撃つためのcomponentがありません。

## 宣言
```verse
# Base component for weapon related properties
fort_weapon_component<native><public> := class<abstract><final_super><internal>(component):
    OnAddedToScene<native><override>():void

    # Indicates whether the weapon is currently holstered
    var<private> IsHolstered<native><public>:logic = external {}

    # Event that is signalled when the weapon holster state changes
    HolsterChangedEvent<native><final><public>:listenable(tuple()) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `IsHolstered` | `logic` | しまっている間は`true`。 |
| `HolsterChangedEvent` | `listenable(tuple())` | しまう・構えるが切り替わったときに届きます。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `OnAddedToScene` | エンジンが呼びます。 |
