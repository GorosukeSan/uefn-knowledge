# System / Kit のフォルダ・モジュール規約

> 要約: componentをどこに置けば動くのか分からない、機能同士の依存がぐるぐる回って共有できない…という人向けの、SystemとKitでフォルダを分ける決め方です。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## なぜフォルダの決まりが要るのか

Scene Graphのcomponentは、どこに置くか（エディター配置か実行時生成か）、親子の決まり、同じentityに何が要るか、世界に1つ何が要るかで、動くかどうかが決まります。ところが、これはコードを読んでもなかなか分かりません。

さらに、機能同士の依存が循環すると、共有や同期もできなくなります。そこで「1機能＝1つの<機能名>Systemフォルダ＝1つのmodule」にして、エディターで置く派生は、役割ごとの<役割>Kitサブフォルダに分けます。

## やり方

### 1. フォルダ構成

```
<VerseRoot>/
├─ <RootModules>.verse          # <Shared><public> := module{} / <Local><public> := module{}
├─ <Shared>/                    # 複数プロジェクトで同期する共有部品
│  ├─ <SharedModules>.verse     # <Feature>System<public> := module{} を列挙
│  └─ <Feature>System/
│     ├─ <Feature>Component.verse   # 基底・共通関数・実行時生成 component
│     ├─ <Feature>Events.verse
│     ├─ <ツールチップ用>Kit/       # ToolTip とカテゴリの message
│     ├─ <条件用>Kit/               # この機能の材料で判定する条件
│     └─ <配置派生用>Kit/ ...       # エディターで置く派生
└─ <Local>/                     # このプロジェクトだけの派生・見た目・UI
   └─ <Feature>System/<見た目用>Kit/   # 同じ System 名で並べる
```

宣言するのはSystemのmoduleだけです。Kitはフォルダから自動でできるmoduleなので、`using { <Feature>System.<Role>Kit }`のように使います。

参照の向きは、固有層から共有層の一方向だけにします。共有層を変えると、エディターで上書きしていた値が既定に戻る、といった影響が同期先に出ることがあります。変えたときは、設計ルールのファイルに記録しておいてください。

### 2. 実行時に作るクラスはSystem直下に置く

「Kit内のクラスは別のSystemから生成しない」という決まりにして、spawnerのような実行時に作るcomponentは、System直下に置きましょう。

動作の本体はSystem直下の拡張関数に切り出します。エディター配置版（Kit、`@editable`あり）と実行時生成版（直下、`@editable`なし）の両方から、同じ関数を呼ぶ形です。

ただ、この決まりの技術的な理由（Kitの中のクラスを外から作れるか）は確かめていません。なお、フォルダを移すときはUEFNのMoveで動かしてください。エディターで入れた値が消えずに済みます。

### 3. 依存の向きを一覧にする

```
<Spawn>System -> <Activation>System, <Grid>System, <SceneGraphUtil>System, <Player>System
<Action>System -> <Activation>System, <Player>System, <Item>System
```

土台（Scene Graph探索 / 起動合図 / 条件 / プレイヤー / 移動）から上の機能へ、一方向に積んでいきます。新しいSystemを足すたびに書き足します。

一覧は手で書くと更新されないので、`using { XxxSystem }`を集計して作り、差分を見るのがオススメです。

逆流はこんな形でよく起きます。どれも、多くのSystemが1つの循環に入っていた例からです。

- 共通ユーティリティ（Volumeなど）が、プレイヤー管理Managerの関数（状態IDの付与）を直接呼ぶ形です。共通層にinterfaceかscene_eventを置いて、Manager側がそれを実装する向きに直します。
- プレイヤー管理Managerが、いろいろな機能の入口や案内表示を抱えて、数百行に膨らむ形です。Managerは参加・退出・状態ID・チームに絞って、表示は各機能のcomponentへ移します。
- 「全体への中断通知」のような全員が使うイベントを、最初に必要になった機能のSystemに置いてしまう形です。多くのSystemがその機能に依存して、共通層とも双方向になるので、全員が使うイベントは共通層に置いてください。

それから、他のSystemに依存しない純粋な土台が、いくつ残っているかも数えてみましょう。土台のつもりのSystemが上に依存していたら、そこが循環の入口です。

### 4. クラス頭コメントの定型

```verse
# 断片
# 役割：条件を満たしたら Target のノードへ進む
# 置き方：エディターで entity に付ける（実行時生成なら「実行時に作られる」）
# 親：node_component の entity の直下
# 子：条件を付けた entity を直下に 1 つ
# 同じ entity：なし / 世界に 1 つ必要：player_registry_component
# 前提・知らせ：condition_changed_event を SendUp で受ける
```

クラスの頭に、役割・置き方・親子・必要なもの・知らせをそろえて書いておきます。コードから読み取りにくい条件がここで分かるので、人もAIも置き間違えにくくなります。

### 5. ツールチップ用Kitで @editableの説明を集約

```verse
# 断片
# <ツールチップ用>Kit/CountdownTooltip.verse
CountdownCategory<public><localizes>:message = "カウントダウン"
SecondsToolTip<public><localizes>:message = "ノードに入ってから数える秒数。0 は…"

# 使う側
@editable_number(int):
    ToolTip := SecondsToolTip
    Categories := array{CountdownCategory}
    MinValue := option{1}
    MaxValue := option{600}
Seconds<public>:int = 5
```

ToolTipの文は、ツールチップ用のKitに集めておきます。書くのは、単位・0の意味・既定値・関係する設定と、「既定のentityのままだと何も起きない」のような落とし穴です。数値には、必ず`@editable_number`でMin/Maxを付けてください。

### 6. アセットモジュール

UEFNが生成するアセットのVerseクラスは、1ファイルで`Material / Mesh / VFX / UI`のpublic moduleに分けます。

v42まではアセットモジュールが既定でinternalだったので、必要な階層だけ`<public>`にして公開範囲を絞っていました。v43.00のリリースノートによると、v43からは、リフレクトされたアセットを持つmoduleがプロジェクト全体から見えます（公式ドキュメント）。

そのため、分類用のmoduleは「公開範囲の制御」よりも「名前の衝突を避ける置き場」という役割になります。もし衝突したら、修飾子を付けるかusingを見直してください。名前衝突の出方は、実機では確かめていません（v43以降で変わった可能性があります）。

### 7. Verseフォルダとコンテンツフォルダの名前を分ける

`/<Proj>/X/*.verse`を置くと、Xはinternalのverse moduleになります。同じXの下にprefabやマテリアルを置くと、生成される`<Proj>.assets.verse`がXの中のmoduleを参照できず、ビルドが3593（internal moduleへのアクセス）で失敗します。

なので、コード用のフォルダ（例: `Code/`以下のSystem）と、アセット用のフォルダ（例: `Assets/`以下）は、最初から分けておきましょう。後で.verseを移すとcomponentのクラスパスが変わって、置いてあるcomponentを付け直すことになります（[05_Tooling_AIWorkflow/McpEntityAndActorQuirks](../05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md)）。

**クラスパスの形と、リファクタリングの影響度**も知っておくと安心です。componentは`<コードフォルダ>-<System フォルダ>-<クラス名>`（例: `Code-SpawnSystem-spawn_point_component`）の形で、レベルのentityの.uassetに文字列で保存されます。module宣言を書かず、フォルダを暗黙のmoduleにしていても同じです。

| 変更 | 配置済みentityへの影響 |
|---|---|
| 同じフォルダ内でファイルを分割する・ファイル名を変える | **ありません**（クラスパスは変わりません）。大きいファイルの分割はここからがオススメです |
| クラス名を変える、フォルダ間で移動する、フォルダ名を変える | **参照が切れます**。新クラスを配置してから旧を消します（[05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)の1） |

影響を確かめるときは、`grep -aoh "<コードフォルダ>-[A-Za-z]*System-[a-z_]*component" <entity>.uasset`で、どのクラスがどのentityに置かれているかを先に数えましょう。

## やってしまいがちなこと

実行時に生成したいcomponentを、Kitに置かないようにしましょう。機能間の依存を記録しないままだと、共有層が固有層を参照していても気づけません。

また、`@editable`をcomponent直下から設定クラスへ移すと、配置済みの上書き値が既定に戻ります。移すときは、そのことを記録しておいてください。

## 確認したこと
- 片側だけ確認（v43.00）: このページの内容全体と、クラスパスの形・リファクタリングの影響度。
- ビルドで確認（v43.00）: Verseフォルダとコンテンツフォルダが同じ名前だと、3593でビルドが失敗すること。
- 未検証: 「Kit内のクラスは別Systemから生成しない」決まりの技術的な理由。
- 未検証: アセットモジュールの名前衝突の出方（v43以降で変わった可能性）。

## 関連
- [05_Tooling_AIWorkflow/McpEntityAndActorQuirks](../05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md)
- [05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)
- [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)
