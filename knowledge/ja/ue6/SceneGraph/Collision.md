# Scene Graph の当たり判定: 重なりイベント・オーバーラップと掃引・形の落とし穴（UE6）

> 要約: UE6のScene Graphでトリガーや地面の判定を作る人向けです。「Exitedが来ない」「箱の横幅が効かない」「カプセルの長さが思ったのと違う」といった落とし穴をまとめています。
> 対象: UE6 開発版（main、2026-11） ／ 確かさ: ソースで確認（エディタで確認した行はその場に記載）

当たり判定の主体は`mesh_component`です。専用のcollisionコンポーネントは無く、当たりの形はメッシュアセットのコリジョンから作られます。

Verseから変えられるのは`Collidable` / `Queryable` / `CanAffectNavigation`です。速度・力・質量などの物理操作はepic_internalで使えません。レイキャスト専用の関数もありません。

## CollidableとQueryable

| Collidable | Queryable | 意味 |
|---|---|---|
| true | true | 物理で衝突し、問い合わせにも当たる |
| true | false | 衝突するが、問い合わせと重なりイベントに出ない |
| false | true | すり抜けるが、問い合わせと重なりイベントに出る（トリガー向き） |
| false | false | 何も起きない |

`mesh_component`を`Disable`すると、当たり判定ごと消えます。

## 重なりイベントでトリガーを作る

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

trigger_watch_component<public> := class<final_super>(component):
    var InsideCount<private>:int = 0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Mesh.Collidable = false
            set Mesh.Queryable = true
            Mesh.EntityEnteredEvent.Subscribe(OnEntered)
            Mesh.EntityExitedEvent.Subscribe(OnExited)

    OnEntered(Other:entity):void =
        set InsideCount += 1

    OnExited(Other:entity):void =
        set InsideCount -= 1
```

中にいる相手の数を数えるトリガーです。コンパイルも実行も、まだ確認していません。すり抜けさせたいので、`Collidable`をfalse、`Queryable`をtrueにしています。

ただし、相手が破棄されると`OnExited`が来ないので、この数え方は減らないまま残ることがあります。どんなときにイベントが来るのかは、下の表を見てください。

## 重なりイベントの出方

このイベントは物理の接触ではなく、問い合わせ結果と前回との差分で出ています。単位はエンティティで、相手1つにつき1回です。1回の更新ではExitedが全部出てからEnteredが出ますが、同じ種類の中の順番は決まっていません。

更新されるのは購読者がいる間だけです。普通に`OnBeginSimulation`で購読した場合は、サーバー（とStandalone）で動きます。

| 状況 | 結果（エディタで確認） |
|---|---|
| 購読した時点で既に重なっている | Enteredは来ない |
| `Queryable`をfalseにする | Exitedは来ない。trueに戻すと、その間の出入りは失われる |
| 重なったまま自分のメッシュを`Disable` | Exitedは来ない |
| その後`Enable` | 同じ相手にEnteredがもう一度来る |
| 相手を`RemoveFromParent` | Exitedが来る |

相手が**破棄**されたときは、Exitedが来ません。

## 問い合わせ

| 関数 | 使う形 |
|---|---|
| `Entity.FindOverlapHits()` / `(Transform)` | 自分のmesh_componentの形 |
| `Entity.FindOverlapHits(Transform, Volume)` | 指定した形 |
| `Entity.FindSweepHits(Displacement)` / `(Displacement, Start)` | 自分の形を動かす |
| `Entity.FindSweepHits(Displacement, Start, Volume)` | 指定した形を動かす |

形は次の4つで、単位はcmです。

- `collision_sphere`: `Radius`は既定50。
- `collision_capsule`: `Radius`は50、`Length`は100。
- `collision_box`: `Extents`は半分の大きさで、指定が必須。
- `collision_point`: 半径0。

結果は`overlap_hit` / `sweep_hit`で、読むことだけできます。主な項目は`TargetComponent`と`TargetMeshHandle`（4300以降）です。掃引の場合は`SourceHitDistance`、`ContactPosition`、`ContactNormal`、`ContactFaceNormal`もあります。

どの関数も`<transacts>`で、失敗する式ではありません。当たりが無ければ空が返ります。シーンに入っていないエンティティでは、常に0件です。

## 真下の地面を探す

```verse
# 断片
FindGroundBelow(E:entity, MaxDistance:float)<transacts>:?vector3 =
    for (Hit : E.FindSweepHits(vector3{Up := -MaxDistance}, E.GetGlobalTransform(), collision_point{})):
        if (Hit.TargetComponent.Entity <> E):
            return option{Hit.ContactPosition}
    return false
```

レイキャストの代わりに`collision_point`を下向きに掃引して、最初に当たった位置を返します。自分自身に当たった分は`if`で飛ばしています。掃引の挙動は確認していますが、このコード全体は未検証です。

## 自分の形と指定した形の違い

| | 自分の形 | 指定した形（Volume） |
|---|---|---|
| チャンネル | メッシュアセットの衝突プロファイル | 常にVisibility、全チャンネルOverlap |
| 自分自身 | 除かれる（エディタで確認） | 除かれない。自分のメッシュに重なれば入る（エディタで確認） |
| 掃引 | 形ごとに最初のBlockで止まる | 止まらず全部返す、距離順（エディタで確認） |
| スケール | — | transformのScaleは形の大きさに効かない（エディタで確認） |

自分の形で問い合わせる場合は、エンティティ自身に`mesh_component`と`transform_component`が必要です。子のメッシュは使われません。凸でない（complexだけの）コリジョンは、使われないと考えられます（未検証）。

当たりがBlockかOverlapかは、結果からは分かりません。同じフレームで先に動かした位置は、問い合わせに反映されます。また、結果は呼んだ時点で確定するので、後から相手を動かしても変わりません。

## 落とし穴

1. **`collision_profile`は判定に使われていません。** 設定はコンパイルできますが、応答は変わりません。指定した形の問い合わせでは、`Volume`の`Collidable` / `Queryable`も無視されます。
2. `collision_channel{}`と`MakeCollisionProfile`は、ユーザーコードから使えません。
3. **`collision_capsule.Length`は半球を含む全長です。** 既定値（半径50、長さ100）は、半径50の球と同じになります。円柱部分をLにしたい場合は`Length := L + 2 * Radius`です。
4. **`collision_box.Extents`のLeftは効きません。** Leftに厚みが必要なときは、回転で軸を入れ替えてあげます。回転はちゃんと反映されます。
5. `ContactNormal`は、球の掃引では「当たった点から球の中心へ」の向きです。相手の面の法線がほしい場合は`ContactFaceNormal`を使います。
6. `collision_box{}`は`Extents`が必須なので、コンパイルできません。
7. 失敗したトランザクションの中で`set Mesh.Queryable = false`しても、**値も物理もfalseのまま戻りません**。
8. `overlap_hit{}` / `sweep_hit{}`は作れません。
9. `TargetMeshHandle.GetComponent[]`は、相手がメッシュを持たないと失敗します。コンソール変数`SceneGraph.GenerateMeshHits`を無効にすると、常に失敗します。
10. `CanAffectNavigation`は複製されません。
11. `SetGlobalTransform`は、重なりがあってもそのまま移動します。止めたいときは、先に掃引で確かめます。

調べるときは、コンソール変数の`Verse.DebugDraw.ShowSceneTraces`と`Verse.DebugDraw.ShowSceneOverlaps`が使えます。

## 確認したこと
- エディタで確認: 重なりイベントの表、指定した形と自分の形の違い、掃引の挙動、呼んだ時点で結果が確定すること。
- エディタで確認: 落とし穴の3〜5、7、9、11。
- 単体実行で確認: 落とし穴の2、6、8。
- 未検証: コード例2つと、凸でないコリジョンの扱い。
- ソースで確認: 破棄でExitedが来ないことと、上に挙げていない内容。

## 関連

- [BuiltinComponents](BuiltinComponents.md)
- [Entity](Entity.md)
- [uefn: VolumeZoneDesign](../../uefn/02_SceneGraphDesign/VolumeZoneDesign.md)
