# 島のメモリ予算・プロファイラ・ストリーミング・描画呼び出し

> 要約: 島が重い、メモリ予算を超えて公開できない、というときに、どの道具で何を調べて、どう減らすかを紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 公式ドキュメント（2026-12-17 に確認。実機では確かめていない）

## まず知っておきたいこと
島のメモリには2種類の予算があって、数字が一致しません。公開できるかを決めるのは「公開メモリ予算」で、プレイ中の実メモリとは別の指標です。

また、重さの原因はメモリ・フレーム時間・Verse（サーバー）・描画呼び出しのどれかで、それぞれ見る道具が違います。

## 調べ方と減らし方

### 1. 2つのメモリ予算
| 予算 | 何を測るか | 見る場所 | 調べる道具 |
|---|---|---|---|
| 公開メモリ予算（300 MiB） | クック後のデータから計算した値です。超えると公開できません | Game PerformanceレポートとSpatial ProfilerのEditorタブの **Map Memory Budget** | Memory Calculation（アセットごとの内訳） |
| 実行時のメモリ予算（プラットフォームごと） | プレイ中のクライアントが読み込んでいる量です | Game PerformanceレポートのMemory Usage、Spatial ProfilerのLive | Memory Snapshot |

2つはだいたい相関しますが、一致はしません。なので、Memory Snapshotの値で公開メモリ予算を判定することはできません。

計算は、クックのたび（セッション開始・Push Changes・Refresh Session）にやり直されます。見ているのは島の土台の使用量が予算内かどうかで、実行中のメモリは測りません。同じ版で同じFortniteのビルドなら毎回同じ値になり、Scene Graphも数えます。表示の単位はMiBです。

島が参照するアセットは全部数えます。作っている間は超えても大丈夫ですが、公開はできません。超えた島にコンソールで入った共同作業者は、機器のメモリ上限でセッションから外れる可能性があります。

ちなみに、Live Editやスマホのツールで内容を変えても、クックのデータは更新されません。Push Changesを押すか、Refresh Sessionしてください。セッションがないときは、ProjectメニューのLaunch Memory CalculationでUpload Private Versionを使います。

### 2. Memory Calculationで重いアセットを探す
開くには、Tools > Memory Calculationを選びます。Spatial ProfilerのEditorタブでメモリの指標を選んで、Open Memory Calculationしても大丈夫です。

内訳のバーを見ると、アセット種別ごとの占有がわかります。種別を選んで一覧を絞り、アセットを選ぶと参照元が出るので、読み込んでいるアクターやデバイスを辿りましょう。

Spatial ProfilerのEditorタブには、2つの表示があります。Map Memory Budgetはサンプル点ごとの値で、クリックするとその点のMemory Calculationが開きます。Map Memory by Typeは、種別ごと・セルごとの表示です。

調べる順番は次の通りです。

1. Map Memory BudgetとMap Memory by Typeで、重い場所と種別を探します。
2. Memory Calculationで、大きいものと参照元を見ます。
3. 減らす・置き換える・消す、のどれかをします。
4. Refresh Sessionで再計算します。

MCPの`ValkyrieFortniteToolset.MemoryCalculationToolset`は、計算済みの結果を読めます。ただ、計算の開始はできません。

### 3. 予算を超えたときの手
まず、テクスチャはストリーミングできる形にします（2の冪の寸法で、ミップを生成します）。MipGenSettingsがNo Mipmapsのテクスチャは、検証に落ちます。

次に、World Partitionでストリーミングをオンにします。アクターのIs Spatially Loadedはオンのままにしてください。オフだと常に読み込まれます。地形のストリーミングプロキシは当たりのデータが大きいので、特に注意です。

中身は島全体に散らします。一か所に集めると外れず、予算を食ってしまいます。

デバイスの数を減らすのも効きます。アクターの中でも高価だからです（同じデバイスを複数置く追加のコストは低めです）。ディスク上で重い物は、Project > Project Sizeで見られます。

自作アセットはLODを下げて、同じアセットを使い回します（木を100本置くなら、5種類を複製します）。HLODは遠くから見える物だけにして、分けて表示する構成にはデータレイヤーを使います。

自作メッシュの複雑さは、メッシュエディタのNanite SettingsにあるKeep Triangle Percentで下げます。静的メッシュの頂点数の警告には従ってください（[EditorLaunchAndMigration](EditorLaunchAndMigration.md)）。

### 4. Memory Snapshot（実行中のメモリの内訳）
実行中の内訳を見るときは、Spatial ProfilerのMemory Usageを選んで、Take Snapshotします。使うには、Launch SessionのメニューのMonitor Performanceをオン（既定）にして、セッションを始める前に有効にしておいてください。

対象は、ローカル起動のPCクライアントとモバイルのクライアントです。リモートPCやコンソールのセッションでは使えません。

見えるのは、読み込み済みのアセットだけの推定メモリ・影響の割合・参照数・参照関係と、エンジン・プロセスのメモリです。

フィルターには、次のものがあります。

- 永続レベルだけ
- Scene Graphだけ（entityとcomponent。互いの関係は出ません）
- プロジェクト外を隠す、参照アクター無しを隠す、推定メモリ無しを隠す（この3つは既定でオンです）
- 1 MiB未満・影響1%未満を隠す

詳細のReference Byで参照元がわかって、Jump to AssetやJump to Actorで移れます。

アセットの変更はすぐには反映されないので、Push Changesで更新します。Verseやデバイスを試すときは、セッションを再起動してから撮ると正確です。

### 5. Spatial Profiler（場所ごとの指標）
Spatial Profilerは、位置つきの測定値を2Dのヒートマップで見る道具です。Tools > Profile > Spatial Profilerか、下のツールバーのGame Performanceから開きます。ローカルのセッションで島を歩き回ると実時間で更新されて、閾値を超えるとビューポートに警告が出ます。

見られる指標は次の通りです。時間の単位はマイクロ秒です。

- Actor Count、Scene Graph Entity、UObject Count、Unique Collision Mesh Count
- Building / Loot Container / Pickup Count
- Available Memory、Memory Usage、Texture Streaming Memory Usage
- Draw Call Count、Primitive Count、Shaders Loaded Count
- Frame Time、Game Update Time、GPU Time、Render Time、RHI Time

Actor Countは、時間の指標と合わせて読みましょう。Shaders Loaded Countが多いのは、マテリアルが多いか複雑、というサインです。

閾値はプロファイル（Desktop・Console・Mobile・Default）ごとで、セルの集計は既定で中央値です。ヒートマップの向きはクライアントのミニマップと同じで、エディタとは違います。ダブルクリックすると、その場所へ移れます。

Loading Rangeなどの表示は、World Settingsと自動では連動しません。設定を変えた場合は、手で合わせてください。

キャプチャは保存して読み込み直せるので、最適化の前後の比較に使えます。指標の画面から、Take SnapshotやStart Capture（Timing Insights）へ移ることもできます。

### 6. Timing InsightsとVerse Insights
Timing Insightsは、実行中の島を記録してフレームごとに分解してくれます。Tools > Profile > Timing Insightsから開くと記録が始まり、閉じると止まります。対象はクライアントかサーバーを選んでください。

1フレームだけ重いときは、Framesパネルの高い棒を選びます。Timing Viewで広いイベントを選んでEnterで範囲を絞り、TimersとCalleesをInclで並べ替えます。`GarbageCollection`が原因、ということもあります。

ずっと重い場合は、TimersのModeをGame Frameにして複数フレームを選び、C.AvgとI.Avgを見ます。Inclが大きくてExclが小さければ呼び先が原因です。Exclが大きければ、そのタイマー自身が原因です。Callersを見ると、誰がその時間を払わせているかがわかります。

Verseはサーバーで動くので、Verse Insightsで記録する前に、対象をServerにしてください。サーバーのVerseが重いと、フレームレートは落ちないまま「ドアが遅れて開く」ような反応の遅れになります。

Verse Insightsは、起動オプションのUse Verse VMをオンにして始めます（項目がない版では、何もしなくても使えます。[UseVerseVmOption](UseVerseVmOption.md)）。広くてスタックの下にあるイベントを選んで、TimersのIncl / Excl、Calleesの順で見ましょう。

熱い経路の終点が組み込み関数でも、普通は呼びすぎている呼び出し元の方に問題があります。1回の仕事を減らすか、毎フレームではなく1秒に数回にします。直したら、同じ条件で記録し直してください。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 重い確認を、毎フレームではなく 1 秒に数回にする
interval_scan_component<public> := class<final_super>(component):
    @editable
    ScansPerSecond:float = 4.0

    var LastCount:int = 0

    OnSimulate<override>()<suspends>:void =
        Interval := 1.0 / Max(ScansPerSecond, 0.1)
        loop:
            Count := CountDescendants(Entity)
            # 変わったときだけ後の処理をする
            if (Count <> LastCount):
                set LastCount = Count
                Print("[interval_scan] 子孫の数: {Count}")
            Sleep(Interval)

    CountDescendants(Root:entity)<transacts>:int =
        var Total:int = 0
        for (Child : Root.GetEntities()):
            set Total += 1 + CountDescendants(Child)
        Total
```

呼び出し元の回数を減らす例です。子孫を数える処理を毎フレームではなく1秒に4回にして、値が変わったときだけ次の処理へ進みます。直す前と後は、同じ条件で記録して比べてください。

### 7. ストリーミングとHLOD
地形の一番広い軸が1 kmを超えるか、原点から1 kmより遠いアクターがあると、ストリーミングを有効にするか聞かれます。Window > World SettingsのEnable Streamingで確認してください。オンなら、現在のメモリとして数えるのはプレイヤーの周りのセルだけです（例外もあります）。

HLODは、遠くのアクターの塊を1つのメッシュにまとめる仕組みです。各アセットの一番低いLODから作られるので、LODのない自作アセットは元の解像度のまま使われて、非常に重くなります。

| ストリーミング | HLOD | 遠くの見え方 | メモリ |
|---|---|---|---|
| オフ | 使わない | 常に読み込まれます | 最大 |
| オン | 生成済み | 低い詳細で見えます | 中 |
| オン | 未生成 | 消えます | 最小 |

作るときは、ストリーミングをオンにしてBuild > Build HLODsします（2回目からは、変わった領域だけです）。作ったアクターはエディタで読み込まれないので、Outlinerで検索してピンします。

室内・地下・小さいアクターは、HLODに含めないでください。大きいアクター（高層ビルや山）も同じで、Is Spatially Loadedをオフにして常に読み込みます。外すには、Include Actor in HLODs（Include Component in HLODs）をオフにします。

遠くでHLODにならないときは、アクターが親にアタッチされていないかを見てください。プレハブの階層に、遠くへ動かしたアクターがないかも確認します。

読み込み範囲（World Partition Setup > Runtime Settings > Grids）を押し戻すと、容量が減ります。

大きな島でエディタが重いときは、Editor PreferencesのWorld Partitionで「Disable Loading in Editor」を外して、プロジェクトを開き直します。あとはミニマップで範囲を読み込んだり解放したりできます。Build > Build World Partition Editor Minimapで、ミニマップを高精細にすることもできます。

データレイヤーは、アクターを層に分けて、実行中に読み込み・有効化・解放する仕組みです。SequencerのData Layerトラックからも制御できます。

大量の静的な景色をScene GraphとPCGで作るときは、packed meshでentity数を抑えましょう（[PcgAndSceneGraph](PcgAndSceneGraph.md)）。

### 8. 描画呼び出し（Draw Call）
数えるには、Spatial ProfilerのDraw Call Countを選んでRecordします。プラットフォームやNaniteで大きく変わるので、編集モードではなくプレイ中に取ってください。ゲーム内のSettings > Game UIにあるRuntime Performance Statsでも出せます。

減らす手は、次の6つです。

1. マテリアルスロットを減らします。メッシュごとに1つが理想です（10メッシュ × 5マテリアル = 50回になります）。同じメッシュ・マテリアルは自動でまとまります。
2. 外部ツールでメッシュを統合します（配置の種類ごとにメッシュが増えて、メモリを使います）。
3. Instanced Static Meshを使います（Foliageツール、Scatterツール）。
4. Scene Graphではpacked meshを使います。
5. LODとHLODを使います。高いLODでスロットを統合するには、自作のLODを取り込んでください（自動生成はマテリアル数が変わりません）。
6. Naniteを使います（マテリアルごとに1回になります）。

### 9. AI（MCP）に測らせる
AIにもSpatial Profiler・Timing Insights・Memory Snapshotを使わせて、直した後の測り直しと比較まで任せられます。プレイセッションが動いている必要があります。

流れとしては、まず症状を伝えて、AIに測らせて原因を報告してもらいます。次に修正案を説明させてから承認して、修正と測り直しのあと、プレイで確かめます。

AIの作業でエディタが固まって、測定が乱れることがあります。おかしな値は、自分で道具を開いて確かめてください。

公式ドキュメントでは、AIは公開メモリ予算（300 MiB）を確かめられないとされています。一方で、v44.00のMCPには計算済みの結果を読むツールセットがあります。計算の開始はできない、という意味の可能性がありますが、要確認です。公開メモリ予算は、人がMap Memory Budgetで確かめましょう。

### 10. モバイル実機で試す・測る
端末に公式のFortniteアプリを入れて最新にし、作業用PCと同じEpicアカウントでサインインします。

次に、Launch Sessionの隣の⋮でセッションのオプションのConnect To Platformを入れてLaunch Sessionし、端末でFortniteを起動します。Monitor Performanceがオンのまま端末で遊ぶと、Spatial Profilerが実時間で取ってくれて、Timing InsightsとMemory Snapshotも使えます。

### 11. Scene Graphの負荷（v43.00で軽くなった。v43.00のリリースノート）
まとめてスポーンするentityが安くなり、止まっているentityにサーバーが時間を使わなくなりました。動くentityの毎フレームの負荷も下がっていて、コンパイルとPush Changesの再インスタンス化も短くなっています。

また、Verseから多くのマテリアルのパラメータやVerseオブジェクトを使う島は、43.00以降で上げ直すとクライアントのメモリが減ります（クックし直しが要ることがあります）。v42以前の計測と比べるときは、この変化を差し引いてください。

## やりがちな失敗
- Memory Snapshotの値で、公開メモリ予算を判定する。
- Live Editだけで変えて、Map Memory Budgetの更新を待つ。
- ストリーミングをオンにせずに島を大きくする、全アクターのIs Spatially Loadedをオフにする。
- LODのない自作アセットでHLODを作る。
- Verseの遅れ（サーバー）を、クライアントのフレームレートで調べる。
- 1回の記録で出た、熱い経路の終点の組み込み関数を疑う（直すのは呼び出し元です）。

## 確認したこと
- このページは公式ドキュメント（2026-12-17に確認）をもとにしていて、実機では確かめていません。
- 要確認: 「AIは公開メモリ予算を確かめられない」という公式の説明と、v44.00の読み取りツールセットの関係。

## 関連
- [McpCapabilityMatrix](McpCapabilityMatrix.md)、[PcgAndSceneGraph](PcgAndSceneGraph.md)、[UseVerseVmOption](UseVerseVmOption.md)、[EditorLaunchAndMigration](EditorLaunchAndMigration.md)
- 公式ドキュメント（2026-12-17に確認）: [メモリ管理](https://dev.epicgames.com/documentation/fortnite/memory-management-in-unreal-editor-for-fortnite)、[Memory Snapshot](https://dev.epicgames.com/documentation/fortnite/memory-snapshot-in-unreal-editor-for-fortnite)、[Spatial Profiler](https://dev.epicgames.com/documentation/fortnite/spatial-profiler-in-unreal-editor-for-fortnite)、[ストリーミングとHLOD](https://dev.epicgames.com/documentation/fortnite/streaming-and-hlods-in-unreal-editor-for-fortnite)、[Verse Insights](https://dev.epicgames.com/documentation/fortnite/verse-insights-in-uefn)、[描画呼び出しを減らす](https://dev.epicgames.com/documentation/fortnite/reducing-draw-calls-in-fortnite)
