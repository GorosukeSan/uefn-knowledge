# fort_down_but_not_out_component

> 要約: 倒されたときに、すぐ脱落せず、味方の助けを待つ「ダウン状態」を決める`component`です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使いどころ
助けるのにかかる時間や、助けたあとの体力を、人やゲームの段階ごとに変えたいときに使います。島全体で同じ設定でよければ、[down_but_not_out_device](../down_but_not_out_device/README.md)を置くだけで済みます。

## 使い方
ダウンするたびに、助けるのにかかる時間が延びていく例です。長引くほど味方の負担が増えます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# ラウンドが始まったときにspawnする。Bodyはキャラクターのentity
MakeReviveHarder<public>(Body:entity, FirstSeconds:float, AddedSeconds:float)<suspends>:void =
    if (Down := Body.GetComponent[fort_down_but_not_out_component]):
        # 助けたら、体力は半分で戻る
        Down.SetPercentageHealthAfterRevive(50.0)
        var ReviveSeconds:float = FirstSeconds
        loop:
            Down.SetTimeToRevive(ReviveSeconds)
            Down.EnterDBNOEvent.Await()
            Down.ExitDBNOEvent.Await()
            set ReviveSeconds += AddedSeconds
```

次の秒数は、ダウンしている間ではなく、抜けたあとに変えています。助けている最中に必要な時間が変わらないようにするためです。

## 動きと注意点
- `PercentageHealthAfterRevive`は0〜100の数です。半分のつもりで`0.5`を入れると、0.5%しか戻りません。デフォルトは30です（v44.00）。
- 助けられなくするだけなら`SetRevivable(false)`、ダウン状態そのものをなくすなら`Disable`です。前者は、ダウンして這うところまでは同じです。
- `ExitDBNOEvent`は状態が終わったことだけを知らせます。助かったのか、そのまま倒されたのかで処理を分けたいなら、[down_but_not_out_device](../down_but_not_out_device/README.md)のイベントを使います。
- 倒されてリスポーンした人は、新しい`entity`でデフォルトの設定に戻ります。上の関数は前の体を待ったままなので、キャンセルして新しい体で動かし直します（[再設定のしかた](../fort_locomotion_component/README.md)）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating Down But Not Out settings for a Fortnite character
fort_down_but_not_out_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Maximum movement speed while in the downed state, in cm/s.
    var<private> MaxSpeed<native><public>:float = external {}

    SetMaxSpeed<native><public>(NewMaxSpeed:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {100.000000}}
    # Percentage of maximum health restored by a successful revive.
    var<private> PercentageHealthAfterRevive<native><public>:float = external {}

    SetPercentageHealthAfterRevive<native><public>(NewPercentageHealthAfterRevive:float)<transacts>:void

    @editable {}
    # Whether the character can be revived by interaction while downed.
    var<private> Revivable<native><public>:logic = external {}

    SetRevivable<native><public>(NewRevivable:logic)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {3600.000000}}
    # Seconds a reviver must hold the revive interaction to complete it.
    var<private> TimeToRevive<native><public>:float = external {}

    SetTimeToRevive<native><public>(NewTimeToRevive:float)<transacts>:void

    EnterDBNOEvent<native><public>:listenable(entity) = external {}

    ExitDBNOEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `TimeToRevive` `@editable` | `float` | 助けるのに押し続ける秒数（デフォルト10）。 |
| `PercentageHealthAfterRevive` `@editable` | `float` | 助かったあとの体力（最大体力の%、デフォルト30）。 |
| `Revivable` `@editable` | `logic` | 助けられるか（デフォルト`true`）。 |
| `MaxSpeed` `@editable` | `float` | ダウン中に這う速さ（cm/秒、デフォルト168）。 |
| `EnterDBNOEvent` | `listenable(entity)` | ダウンしたときに届く。 |
| `ExitDBNOEvent` | `listenable(entity)` | ダウン状態が終わったときに届く。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetTimeToRevive` | 助けるのにかかる秒数を変える（0〜3600）。 |
| `SetPercentageHealthAfterRevive` | 助かったあとの体力を変える（0〜100）。 |
| `SetRevivable` | 助けられるかを変える。 |
| `SetMaxSpeed` | 這う速さを変える（0〜10000）。 |
| `Enable` / `Disable` | ダウン状態を使うようにする / 使わないようにする。 |
| `IsEnabled` | ダウン状態を使うなら成功する。 |

## 関連
- [撃破、リスポーン、終了条件](../../../uefn/04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)
- [ダウンと蘇生（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/character/fort-down-but-not-out-component/)
