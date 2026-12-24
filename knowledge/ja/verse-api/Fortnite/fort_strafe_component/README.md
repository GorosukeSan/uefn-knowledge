# fort_strafe_component

> 要約: 体をカメラの向きか、決めた相手のほうへ向けたまま動かす`component`です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 使いどころ
ボス戦や決闘で相手に体を向け続けさせたいとき（ターゲットロック）と、逆に、進む方向へ体を向けるゲームにしたいときに使います。

| したいこと | やり方 |
| --- | --- |
| カメラの向きを向く（デフォルト） | そのまま |
| 決めた相手を向き続ける | `SetTargetLock(option{Target})` |
| 進む方向を向く | `Disable()` |

## 使い方
ボス戦の間だけ、体をボスへ向ける例です。倒したあとまで向き続けないように、`defer`で必ず外します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Bodyはプレイヤーのキャラクターのentity。FightEndedはボス戦が終わったらSignalするイベント
LockOnBoss<public>(Body:entity, Boss:entity, FightEnded:event())<suspends>:void =
    if (Strafe := Body.GetComponent[fort_strafe_component]):
        Strafe.SetTargetLock(option{Boss})
        defer:
            Strafe.SetTargetLock(false)
        FightEnded.Await()
```

## 動きと注意点
- 渡すのは`agent`ではなく`entity`です。相手がプレイヤーなら、`GetFortCharacter[].GetEntity[]`で取った物を渡します。digestによると、`transform_component`を持つ`entity`が相手になります。
- 向くのは体です。カメラまで相手へ向けたいときは、[Scene Graphのカメラ](../../../uefn/03_UI_Presentation/SceneGraphCamera.md)と組み合わせます。
- v44.00で追加された`component`です。滑空中や、遠すぎる相手を向くときの不具合は、v44.10で直っています。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Without this component, characters rotate toward their movement direction. When enabled, a possessed character faces its owner's camera direction, or a valid TargetLock when one is set.
fort_strafe_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable
    # When set to an entity with a transform_component, faces that entity while strafing. Otherwise, uses the owner's camera direction if possessed.
    var<private> TargetLock<native><public>:?entity = external {}

    SetTargetLock<native><public>(NewTargetLock:?entity)<transacts>:void

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `TargetLock` `@editable` | `?entity` | 向き続ける相手。`false`ならカメラの向き。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetTargetLock` | 向き続ける相手を決める。`false`を渡すと外す。 |
| `Enable` | カメラか相手のほうを向くようにする。 |
| `Disable` | 進む方向を向くようにする。 |
| `IsEnabled` | 有効なら成功する。 |

## 関連
- [fort_strafeable](../fort_strafeable/README.md)（名前は似ていますが、横と後ろへ動くときの速さの倍率です）
- [体の向きの固定（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/character/fort-strafe-component/)
