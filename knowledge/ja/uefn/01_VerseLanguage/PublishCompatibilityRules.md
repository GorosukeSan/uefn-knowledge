# 公開後の互換性の規則（削除・改名・エフェクト・指定子）

> 要約: 公開した後で名前を消せない、指定子を外せない、と困らないように、Verseで後から変えられるモノと変えられないモノを紹介します。
> 対象: UEFN v44.00

## 後から緩める方向で公開します
Verseでは、一度公開した定義は削除も改名もできず、種類も変えられません。公式ドキュメントでは、削除・改名・指定子の変更は、公開時の互換性チェックでエラーになると説明されています。

戻り値とエフェクトは狭める方向、引数は広げる方向にだけ変えられます。そのため、最初はfinal・internal・エフェクト少なめと厳しく公開して、必要になったら緩めるのがオススメです。`<castable>`やclosed enum、persistableのように後から変えられないモノは、つい深く考えずに付けてしまうので注意してください。

## 何が変えられるのか

### 1. 定義
publicな定義の削除、改名、種類の変更（classからstructなど）は、公開時にエラーになります。改名は、削除して追加したのと同じ扱いです。

値は変えても大丈夫で、型もrationalからintのように狭める方向なら変えられます。現在の島の実装では、不変の値を更新すると、新しく立ち上がる島のインスタンスに反映されます。

### 2. 関数とメソッド
finalのメソッドとモジュール関数は、次の変更ができます。戻り値を狭める、引数を広げる、エフェクトを減らす、型パラメータの制約を緩める、デフォルト付きの名前付き引数を足す、の5つです。

一方で、finalではないインスタンスメソッドは、引数・戻り値・エフェクトのどれも固定です。オーバーロードの削除もできません。

エフェクトは、減らしても互換性が保たれますが、増やすと互換性がなくなります。将来、状態を読むかもしれない関数は、今は何も読んでいなくても`<reads>`を付けておきましょう。

`<computes>`のような`<reads>`の無い関数は、「同じ入力なら必ず同じ結果を返す」関数と見なされ、公開後に本体を変更できません。公開APIに安易に`<computes>`を付けないでください。

### 3. クラスの指定子
| 変更 | 可否 |
|---|---|
| final → 非final、非unique → unique、abstract → 非abstract | 可 |
| その逆 | 不可 |
| `<castable>`を付ける・外す | 不可（サブクラスにも引き継がれる） |
| `<final_super>`を外す、親を変える | 不可 |
| 継承関係の追加 | 非abstractクラスだけ可（abstract・interfaceは固定） |

enumのclosed / openは、公開後に変えられない前提で選びます。武器種や敵種のように増える可能性があるモノはopen、方角や基本状態のように増えないモノはclosedにしてあげましょう。

closedは、列挙子の追加・削除・並べ替え・改名・open化がどれもできません。openは追加と並べ替えができて、削除と改名はできません。

ただし、`@editable`のenumは、openでも途中への追加や並べ替えをせず、末尾に足してください。途中に足すと、レベルに置いた値がずれます（[02_SceneGraphDesign/EditableDesign](../02_SceneGraphDesign/EditableDesign.md)の9）。persistableの規則は[persistable型の要件とスキーマ変更の規則](PersistableTypeRules.md)にまとめています。

### 4. アクセス
アクセスは広げることはできますが、狭めることはできません。コンストラクタのアクセスも同じです。

### 5. 標準APIが消えた例と、参考にしたい運用
v42.40からv43.00で消えた標準APIは、v42.40で`@experimental`だったモノか、experimentalな機能と一緒に使うモノでした。前者は`progress_quest_objective`や`FieldOfViewDegrees`です。後者はScene Graphカメラ用の定数`GlobalModifierPosition`や、v42のProgressionのquestのメンバーで、一つ一つには`@experimental`が付いていません。ほかには、アイテムアセットの`<protected>`フィールドが1件です。

experimentalな機能のAPIは、v43.00・v44.00では予告なく削除・改名されたモノがありました。公開する島で使えないだけでなく、検証用コードでも次のバージョンで壊れる前提で使いましょう。

experimentalではないAPIは、消さずに`@deprecated {Message := "Use ... instead."}`を付けて残し、移行先を示す形になっています。`/Fortnite.com/Marketplace`の`GetPurchasedEntitlements` / `price_vbucks`や、v43の`tag_view`などがそうです。自分の公開APIを置き換えるときも、古い名前を残して、その中から新しい名前の関数を呼ぶ形がオススメです。

```verse
using { /Verse.org/Simulation }

score_rules<public> := module:
    # 新しい名前
    PointsForHits<public>(Hits:int)<reads>:int =
        Hits * 10

    # 古い名前は消さず、新しい名前の関数を呼ぶだけにする（引数・戻り値・エフェクトは変えない）
    ScoreForHits<public>(Hits:int)<reads>:int =
        PointsForHits(Hits)
```
（型チェック済み・v44.00）

`PointsForHits`が新しい名前で、`ScoreForHits`は古い名前を残して、中で`PointsForHits`を呼んでいるだけです。引数・戻り値・エフェクトは変えていないので、呼び出している側はそのまま動きます。

v43.12からv44.00でも同じ運用でした。消えたのは、どれもv43.12で`@experimental`だった機能のAPIです。

- `fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier`
- `fort_skydive_component.TerminalVelocity`など
- `fort_locomotion_component.SprintSpeed`
- `weighted_loot_pool.Options`
- `health_component.HealthPools`
- Perceptionの`GetCurrent*Data`
- `FarClippingPlaneDistance`

v44.00では、experimentalの機能は、正式に使えるようになった版で、形も変わりました。カメラ・移動・Healthは、削除や分割と同時に`@experimental`が外れています。

v44.00のリリースノートとdigestでは、公開できるモノとまだできないモノは次の通りです。

| 状態 | 機能 |
|---|---|
| 公開できる | Scene Graphカメラ・camera modifier・modifier stack、Health / Damageパイプライン、Custom Player Character（Fort Player TemplateとCosmetic API）、移動のcomponent（`fort_locomotion`など`@experimental`が外れたもの） |
| experimentalのまま（公開できない） | Scene Graph Input、Scene Graph Navigation、NPCのアウトフィット（`guard_template`）、LootPools、FOVのcamera modifier（`fort_field_of_view_camera_modifier`）、`timer` / `playable`、`classifiable_subset` |

`@experimental`が付いているかは、版ごとにdigestで確かめてください（[Verseから呼ぶAPIの挙動のハマりどころ](ApiBehaviorGotchas.md)の8）。

v44.10でも変わったモノがあります。まず、新しい`timeline`クラス（`/Verse.org/Timeline`）は`@experimental`です。公開する島では使えない前提にしましょう（[timerとplayable](TimerAndPlayable.md)の7）。

次に、永続データの読み込みに失敗すると、プレイヤーの参加も失敗するようになりました（[persistable型の要件とスキーマ変更の規則](PersistableTypeRules.md)の6）。

NPC動作のドライバーの`navigable`（digestの名前は`navigatable`）・`focus_interface`・`fort_leashable`は廃止されました。ただ、v44.10のdigestには宣言が残っています。v43.00で`@deprecated`だったので、非推奨から廃止へ順に進んだ例です。

また、`/UnrealEngine.com/Temporary/SpatialMath`はexperimentalではありません。そのため、いきなり消さずに、非推奨の告知から段階的に移す運用です（[2系統のSpatialMath](SpatialMathTypes.md)の5）。新しい名前の追加には`@available {MinUploadedAtFNVersion := ...}`を使います。その版以降にアップロードした島だけに見せる指定です（[名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md)）。

### 6. 言語バージョンでの非推奨
非推奨の書き方は、まず保存したときの警告として出て、言語バージョンを上げるとエラーになります。古いサンプルを移植するときに、つまずきやすいところです。

Version 1で非推奨になったのは、次の3つです。
- 失敗する可能性がある式を`set`の中に置くこと（明示的な処理が必要）
- 改行とカンマなどの区切りを混在させた暗黙のブロック
- `local`を普通の識別子として使うこと

### 7. 使えなくなったコードはクラスと`@editable`を残して中身だけコメントアウトする
実験的なAPIが廃止されて中身が使えなくなったとき、クラス本体やフィールドを消してはいけません。レベルに置いたcomponentが保存時に配置から外れて、参照切れで検証が落ちることもあります。

クラス・`@editable`・enumは残して、APIを呼ぶ部分だけコメントアウトします。実行時には「無効」とログで知らせてあげましょう。後でgrepして戻せるように、`[EXP-OFF]`のような印も付けておきます。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# 中身が使えなくなった component。クラスと @editable は残す（消すと配置から外れる）
old_effect_component<public> := class<final_super>(component):
    @editable
    EffectSeconds<public>:float = 2.0

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        # [EXP-OFF] 廃止された API を呼んでいた部分。戻すときはこの印で探す
        # PlayRemovedEffect(EffectSeconds)
        Print("old_effect_component は無効になっている")
```
（型チェック済み・v44.00）

このcomponentは何もしなくなりましたが、置いた場所と`EffectSeconds`の値はそのまま残ります。

実験的な識別子は、digestの`@experimental`を機械的に拾って、全`.verse`と突き合わせると洗い出せます。同じ名前の自作変数が引っかかった場合は除いてください。

クラスを消す整理は、別の作業にしましょう。レベルとプレハブの全entityに、そのcomponentが0件なのをMCPで確かめてからです。

## やりがちな失敗
公開APIをabstract・非final・publicで始めると、後から狭めたくなっても戻せません。型を値として扱うつもりが無いのに`<castable>`を付けるのも、外せなくなるので避けましょう。

## 関連
- [persistable型の要件とスキーマ変更の規則](PersistableTypeRules.md)
- [Verseから呼ぶAPIの挙動のハマりどころ](ApiBehaviorGotchas.md)
- [2系統のSpatialMath](SpatialMathTypes.md)
- [名前衝突・モジュール公開・ファイル名の一意性](NameResolutionAndModules.md)
