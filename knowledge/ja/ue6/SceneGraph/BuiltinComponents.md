# 標準コンポーネントでできること・使えないもの（UE6）

> 要約: UE6の標準コンポーネントのうち、どれが自分で使えてどれが使えないかを知りたい人向けです。transform、メッシュ、ライト、キーフレーム移動の注意点もまとめています。`collision_component`はありません。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認

エンジンが用意しているコンポーネントは、宣言の指定を見ると、ユーザーにできることが分かります。

| 指定 | 意味 |
|---|---|
| `<final_super>` | キー型。同じエンティティに1つだけ（[Component](Component.md)） |
| `class<epic_internal>` | 型名が見えても、ユーザーは派生や直接生成ができない |
| `@experimental` | 実験的機能。公開版で使える前提にしない |

## 主なコンポーネント

| クラス | 備考 |
|---|---|
| `transform_component` | 位置・回転・拡大 |
| `mesh_component` | 型はepic_internal。実際に使うのはメッシュアセットから作られる派生クラス（[ProjectSetup](ProjectSetup.md)） |
| `light_component`の派生 | spot / rect / sphere / capsule / directional。1エンティティに1つ |
| `keyframed_movement_component` | キーフレームでの移動 |
| `sound_component`、`particle_system_component` | `Play` / `Stop`。型はepic_internal |
| `rarity_component`、`stackable_component`、`icon_component` | アイテム系 |
| `occupancy_component` | v44.00以降の条件で宣言されている |
| `text_display_component` | 非推奨。`/Verse.org/SceneGraph/UI`を使う |

ライトを別の種類に替えたい場合は、先に今のライトを外してください。`physics_component`と`capsule_mesh_component`は、実験的でepic_internalです。

## transform

`GlobalTransform`、`LocalTransform`、`Origin`を持っています。

transform_componentが無いエンティティで`GetGlobalTransform`を呼ぶと、「transformを持つ一番近い親」の値が返ってきます。一方、`SetGlobalTransform`は、transform_componentが無ければ作ってくれます。

## mesh

`Collidable` / `Queryable` / `Visible` / `CanAffectNavigation`を持っています。`EntityEnteredEvent` / `EntityExitedEvent`もありますが、`Queryable`をfalseにすると止まります。当たり判定については[Collision](Collision.md)で説明しています。

`collision_component`というコンポーネントはありません。当たり判定を担当するのは、`mesh_component`と問い合わせ用の形（`collision_volume`）です。

## keyframed_movement

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SceneGraph/KeyframedMovement }
using { /Verse.org/SpatialMath }

lift_component<public> := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mover := Entity.GetComponent[keyframed_movement_component]):
            Up := keyframed_movement_delta:
                Transform := transform{Translation := vector3{Up := 200.0}, Scale := vector3{Forward := 0.0, Left := 0.0, Up := 0.0}}
                Duration := 2.0
            Mover.SetKeyframes(array{Up}, pingpong_keyframed_movement_playback_mode{})
            Mover.Play()
```

エンティティを2 m持ち上げて、往復させる例です（未検証）。ここで注意したいのは、キーフレームの`Transform`が**差分**だという点です。`Scale`の既定は0で、0が「変化なし」になります。

`SetKeyframes`のほかに、`Play` / `Pause` / `Stop`、`FinishedEvent`などがあります。再生はoneshot / loop / pingpong、イージングはlinear / ease / ease_in / ease_out / ease_in_outから選べます。

## スケルタルメッシュを動かす

`skeletal_mesh_component`のような、独立した型はありません。メッシュとアニメシーケンスを、VerseのアセットリフレクションとScene Graphのアニメーションを有効にしたプラグインに置くと、メッシュは`mesh_component`の派生クラス、アニメシーケンスはアニメーションのクラスになります。

再生は`Entity.PlaySkeletalAnimation[...]`です。ただし、PIEのStandaloneでは動かず、専用サーバーが必要でした。動いたときのPIEの設定は[AnimNext](../Plugins/AnimNext.md)にまとめています。

## 確認したこと
- エディタで確認: スケルタルメッシュのアニメ再生と、専用サーバーが必要なこと。
- 未検証: keyframed_movementのコード例。
- ソースで確認: 上に挙げていない内容。

## 関連

- [Collision](Collision.md)
- [UEFN_Diff](UEFN_Diff.md)
