# npc_behavior を使わない NPC の目・耳・足・頭脳

> 要約: 好きなメッシュを敵にしたいけれど、視線判定が自分の体に当たって何も見つけられない、という人向けに、entityだけで作るNPCの形を紹介します。
> 対象: UEFN v44.00

`npc_behavior`やスポナーを使わず、Scene Graphのentityだけで、巡回・発見・聞き耳・追跡をするNPCを作ります。好きな形のメッシュをそのまま敵にできて、検知のルールも自分で決められます。その代わり、移動・経路・当たりは全部自前です。

ハマりやすいのは視線判定です。自分の体や相手の体を「壁」と数えてしまい、何も見つけられなくなります。

## 作り方

### 1. 役割ごとにcomponentを分け、行き先は頭脳だけが決める
| component | 持つもの | 決めないこと |
|---|---|---|
| 頭脳 | 状態（enum 1つ）と行き先 | 歩き方・見え方 |
| 足 | 1歩進む・着く・回り込む・向く | どこへ行くか |
| 目 | 視界の中の相手。見つけた / 見失ったのイベント | どう動くか |
| 耳 | 気がかりの量と最後の音 | どう動くか |
| 見た目 | 状態の色、印、灯り | 状態 |

状態はenum（巡回・聞き耳・追跡・調査・帰還）にします。1つの`loop`が状態ごとの`<suspends>`関数を呼んで、戻り値を次の状態にする形です。割り込みは`race`で書きます。

目と耳には「もう条件を満たしていればすぐ返る待ち関数」を用意しておきましょう。状態が切り替わる間に起きたことを、取りこぼさなくなります。

### 2. 視線判定で気を付けること
`FindSweepHits`は、道のりの当たりを全部返します。自分と相手の体を除いてから、「遮る物が0個」かを見てください。

`FindAncestorComponents` / `FindAncestorEntities`は自分を含みません。NPC自身のメッシュを除きたい場合は、先に自分を見ます。

また、プレイヤーのキャラクターのentityは、playerの子ではありません。`agent[...]`のキャストでも見分けられないので、`GetPlayspaceForEntity[]`の全員の`GetFortCharacter[].GetEntity[]`と比べます。検知・フォーカス・歩行で同じ関数を使うと、判定がずれません。

呼ぶ側は、目の位置と相手のentityを渡して、`if (CanSee[EyePosition, TargetEntity]):`のように使います。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Verse.org/Verse }

# NPC のいちばん上の entity に付ける。体のメッシュは、この entity か子孫に置く
line_of_sight_component<public> := class<final_super>(component):
    # 自分と相手の、体と持ち物を除いて、遮る物が無ければ成功
    CanSee<public>(Eye:vector3, Target:entity)<decides><transacts>:void =
        TargetPosition := Target.GetGlobalTransform().Translation
        # 手に持ったアイテムは、キャラクターではなく
        # プレイヤー（agent）の子孫として当たる
        Owner:entity = if (Agent := Target.GetComponent[possessable_component].Agent?) then Agent else Target
        Blockers := for:
            Hit : Entity.FindSweepHits(TargetPosition - Eye, transform{Translation := Eye}, collision_point{})
            Hit.TargetVolume.Collidable?
            Other := Hit.TargetMeshHandle.GetEntity[]
            not IsPartOf[Other, Entity]
            not IsPartOf[Other, Target]
            not IsPartOf[Other, Owner]
        do:
            Hit
        Blockers.Length = 0

    # E が Root 自身か、その子孫なら成功
    IsPartOf(E:entity, Root:entity)<decides><transacts>:void =
        if (E <> Root):
            IsPartOf[E.GetParent[], Root]
```
（型チェック済み・v44.10）

当たった物のうち、自分の体と、相手の体・持ち物を外して、何も残らなければ「見えた」と判断しています。目だけの子entityに付けると、親にある自分の体が遮る物に数えられるので、体ごと含むentityに付けてください。

### 3. 見つけるまでと見失うまでに時間を持たせる
見えている秒数をためていき、届いたら発見にします。見えなくなったら減らします。見失うほうも、見えない秒数が届くまで待つので、角を曲がっただけでは切り替わりません。

調べるのは胴と目の2点です。1点だけだと、低い壁があるときに結果が極端になります。

### 4. 音は「届く距離を持った値」を耳に渡す
音は、種類・鳴った場所・調べに行く場所・届く距離・立てた人を持つstructにします。仲間を呼ぶ声の場合は、声の主の場所ではなく、相手の場所を「調べに行く場所」に入れます。

耳の側は、`距離 < 届く距離 × 耳のよさ ×（壁越しなら 0.5）`なら聞こえる、という判定です。壁を調べる前に、壁がなくても届かない音は捨てておきます。

聞くたびに「気がかり」を足して、時間で減らします。少したまれば立ち止まって音の方を見て、多くたまれば調べに行く、の2段です。減る量は、読むときに経過時間から計算すれば`loop`がいりません。

足音は、プレイヤーの水平の速さを足していき、一定の距離ごとに出します。しゃがみ中は出しません。着地は、`IsOnGround[]`が戻ったときに、浮いていた時間で判定します。

### 5. 足は壁沿いに回り込み、来た道を戻る
体の左・中央・右の3本を前へ調べて、ふさがっていれば35・70・105度と向きをずらします。回る側は覚えておいて、ふさがるまで変えないでください。毎回選び直すと、壁の前で左右に震えます。

巡回の道を離れたら一定の距離ごとに場所を覚えて、新しい方からたどって戻ります。経路探索がなくても戻れます。行き止まりに備えて、1か所へ向かう時間には上限を付けましょう。

跳ねるような高さを変える動きは、`race`の中に置かないでください。途中で止まると、宙に残ってしまいます。

### 6. 倒せるようにするなら「倒れた」を状態に足す
enumに「倒れた」を足して、頭脳の`race`に倒れるイベントを加えます。どの状態からでも入れるようにして、抜けるのはラウンド開始などの仕切り直しだけにします。

倒れたら目を閉じて（見つけた相手も忘れます）、灯りを消し、地図の印を隠します。一覧を返す関数は「全員」と「立っている人」に分けて、レーダー・スキャン・仲間への声は後者を使います。呼び戻しの命令は、倒れている間は無視します。

「見つかっていないときだけ倒せる」という判定は、相手がだれも見つけていないことと、自分がどの敵にも追われていないことの両方を見ます。背後でも気づく距離より、武器の届く距離を少し長くしておきます。

体を倒す動きは足元を軸に回るので、体の幅の半分だけ持ち上げて、床に沈まないようにします。跳ねている途中で倒されることもあるため、始めに床の高さを測り直してください。

体の子に付けた高い所の印は、体と一緒に倒れて横へ飛びます。消すか隠しておきましょう。

## やりがちな失敗
追跡中・調査中・警戒中の`logic`を並べてしまうことです。見た目のcomponentが状態を書き換えるのも避けてください。見つけた瞬間に切り替えて、見えなくなった瞬間に見失う作りも、挙動が落ち着きません。

## 関連
- [Perception API](PerceptionApi.md)
- [Scene Graph Navigationの経路探索](NavigationFindPath.md)
- [Scene Graph標準component / APIの制約と回避](SceneGraphApiConstraints.md)
- [03_UI_Presentation/LightingAndNonLumen](../03_UI_Presentation/LightingAndNonLumen.md)
