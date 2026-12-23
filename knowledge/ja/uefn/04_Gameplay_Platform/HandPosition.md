# プレイヤーの手の位置をVerseで取りたい

> 要約: アニメーションで動く手の座標は取れるのか、取れないなら何で代わりにするのかをまとめました。
> 対象: UEFN v44.00 ／ 確かさ: 確認済み（v44.00。サンプルは近似で、型チェックまで）

## サンプル
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# このentityを最初のプレイヤーの右手のあたりに置き続ける
hand_marker_component<public> := class<final_super>(component):

    # 体の中心からのずれ（cm）
    @editable
    RightDistance:float = 40.0

    @editable
    ForwardDistance:float = 8.0

    @editable
    UpDistance:float = -1.0

    OnSimulate<override>()<suspends>:void =
        loop:
            Sleep(0.0)
            MoveToHand()

    MoveToHand():void =
        if:
            Playspace := Entity.GetPlayspaceForEntity[]
            Player := Playspace.GetPlayers()[0]
            Hand := ApproxRightHand[Player]
        then:
            Current := Entity.GetGlobalTransform()
            NewTransform := transform:
                Translation := Hand
                Rotation := Current.Rotation
                Scale := Current.Scale
            Entity.SetGlobalTransform(NewTransform)

    # 体からの固定のずれ。アニメーションには付いてこない
    ApproxRightHand(Player:player)<transacts><decides>:vector3 =
        Character := Player.GetFortCharacter[]
        Character.IsActive[]
        Root := Character.GetEntity[].GetGlobalTransform()
        Offset := vector3:
            Left := -RightDistance
            Up := UpDistance
            Forward := ForwardDistance
        Root.Translation + Offset * Root.Rotation
```

最初のプレイヤーの右手のあたりに、このentityを置き続けるcomponentです。体の中心から右へ40cm、前へ8cm、下へ1cmの固定のずれで近似しています。

というのも、v44.00ではアニメーションに合わせて動く手の座標を取る方法が見つからなかったためです。腕を振っても、エモートをしても、この位置は手に付いてきません。近くに光を出すくらいの用途なら、これで足りることが多いです。

## 置き方
1. 目印にしたいentity（小さいmeshなど）をレベルに置きます。
2. hand_marker_componentを付けます。
3. ずれを直したい場合は、RightDistance・ForwardDistance・UpDistanceを変えます。

## 分かったこと
手に持たせたアイテム（`held_item_template`や`pistol_template`）のentityの位置を測りました。位置は装備した時点の手のあたりに決まり、あとはキャラクターから見て同じずれのまま動きません。

待機・落下・歩き・走り・ジャンプ・向きの変更・持ち方の変更のどれでも、ずれの変化は0.5cm未満でした。しゃがみの間だけ、高さのずれが25cm変わりました。キャラクターの根が下がるのに、アイテムの高さは変わらないためです。

`transform_component`を持たない武器（アサルトライフルやたいまつなど）は、装備してもキャラクターと同じ位置が返ります。手の位置の手がかりにはなりません。

| 試した方法 | 結果 |
|---|---|
| 持たせたアイテムの位置を測る | 固定のずれのまま |
| `fort_ability_attach_socket`の`LeftHand`・`RightHand` | パーティクルを付ける指定にだけ使えて、座標は読めません |
| 骨やソケットのAPI | 骨の位置を読む公開APIはありません |
| 子entityをたどる | キャラクターに、骨やソケットを表すentityはありません |

手に何かを見せたいだけなら、座標を取らずに[AbilityParticles](../02_SceneGraphDesign/AbilityParticles.md)の方法で部位に付けられます。

## 「こうしたい」のとき

### しゃがみにも合わせたい
UpDistanceを、しゃがんでいる間は24にします。立っている間の-1との差が、下がる分の25cmです。

### 撃つ・狙う向きに合わせたい
```verse
# 断片
if (Character := Player.GetFortCharacter[]):
    ViewPosition := Character.GetGlobalViewTransform().Translation
```
手よりも視点を基準にしたほうが、狙う向きと合う場面が多いです。

## 気をつけること
- セッションを始めて最初の装備で、アイテムの位置がキャラクターの真上100cmになったことが1回ありました。アイテムの位置を使う場合は少し待ち、付いていないような値ははじいてください。
- 瞬間移動した直後の1回目は、`GetGlobalViewTransform`が移動前の位置を返しました。
- ずれの値はv44.00の`held_item_template`で測った物です。版や持ち物が変わると違うかもしれません。

## 確認したこと
- 型チェックで確認（v44.10）: サンプルのコード。
- 確認済み（v44.00実機）: 待機と持ち方の変更でずれが一定なこと、しゃがみで高さのずれが変わること。
- 片側だけ確認（v44.00実機）: (-40, -1, 8)cmという値そのもの。
- 未検証: サンプルの動き、エモート中の値、アニメーション素材を再生している間の値。

## 関連
- [MeshPartHandle](../02_SceneGraphDesign/MeshPartHandle.md)
- [AbilityParticles](../02_SceneGraphDesign/AbilityParticles.md)
- [held_item_template](../../verse-api/Fortnite/held_item_template/README.md)
