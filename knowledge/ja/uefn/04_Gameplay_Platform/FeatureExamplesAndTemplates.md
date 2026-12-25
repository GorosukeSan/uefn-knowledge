# テンプレート島・Feature Examples の使い分けと、点滅の規則

> 要約: 「この仕組み、手本はどこにあるんだろう」と迷ったときの、テンプレート島とFeature Examples・Game Examplesの索引です。演出で光を点滅させるときの規則も紹介します。
> 対象: UEFN v44.10

## 見本を知らないと遠回りになる

どのテンプレートが何の手本になるかを知らないと、ゼロから作り直すことになってしまいます。ただ、テンプレートは仕組みの見本で、そのまま公開する前提のモノではありません。似た島はDiscoverで表示が減ります（[公開の流れ・Discoverの評価・収益の仕組み](PublishDiscoverAndPayouts.md)）。

## 見本の探し方

### 1. 入口

Creativeの場合は、黄金のリフトのUse Console → Game Creationの+ Create New → Select Typeにある**Template Islands**タブから選びます。ゾーン戦・ボックスファイト・脱出島などの種類があり、一部はチュートリアル付きです。

UEFNの場合は、Project Browserの**Feature Examples**が機能の見本、Game Examplesがゲームの見本です。ブランドの素材つきのスターターは[ブランド島（ブランドのアセットで作る島）の始め方・切り替え・公開](BrandIslands.md)にあります。

### 2. Feature Examples（機能の見本）

機能ごとの見本は、次のモノがあります。

- Intro to UEFN（アセットの展示）
- Animation（Animated Meshデバイス・Control Rig・Sequencer）
- Creative Playset、Day Sequence、Lighting、Scene Graph
- Shadows of the Abbey（高精細でメモリ効率の良い環境）
- Talisman MetaHuman（MetaHumanの取り込みとMarvelous Designerの服）
- User Interfaces、Verse Device（Verse Commander）、VFX（Lava Cave）
- Modeling、Materials、Landscape、Greyboxing 101、Character, Cameras and NPCs

### 3. Game Examples（ゲームの見本）

| 見本 | 学べること |
|---|---|
| Deserted Domination | Capture AreaデバイスとVerseの拠点制圧 |
| Detonation / Elimination | 爆弾の設置と解除 / 撃破戦。Verse |
| Gunfight | 2V2のFPS。小さなレベルを1つの島に多数置く構成、アウトライナーの整理、参加・途中参加・再参加のVerse |
| My First Island | 島づくり・プレイテスト・Verseの基本 |
| Parkour / Prop Hunt | パルクール / Prop-O-Maticによるかくれんぼ（止まりすぎると心音で位置が知られます） |
| Speedway Race with Verse Persistence | Verseの永続化（走行前に出す順位表と、スタートの並び順に使う） |
| Stand Up | Character・Chair・Input Triggerのデバイスで作る観客の前のNPC |
| Stronghold | AIのNPCが敷地を守る仕組み |
| Talisman: Environment | 高精細な環境の作り方 |
| Triad Infiltration | 3チームで目標物を奪い合う非対称の対戦 |
| Village Starter | 独自のゲームモードの作り方 |
| Verse - Procedural Building | Verseだけの建築システム（[Verseだけで作る建築システム](ProceduralBuildingVoxelTemplate.md)） |

### 4. 光過敏性への配慮

公式のGame Examplesのページには、点滅の規則があります。どの要素も**1秒に3回を超えて点滅させないでください**。明暗の切り替えでいうと、1秒に6回までです。

点滅する領域も小さくします。目安は、視野10度の四角の4分の1以下の合計面積です。この四角は、1024×768の15〜17インチを22〜26インチ離れて見たときの341×256ピクセルにあたります。

点滅・ストロボ・脈動する部分があるなら、オンラインの測定ツールで確かめましょう。

## やってしまいがちなこと

見本を丸ごと複製して、タイトルやサムネイルもそのまま公開すると、類似の警告が出ます。演出（Niagara・ライト・UI）の点滅は、速さを測ってから入れるようにしましょう。

## 関連
- 公式ドキュメント（2026-12-17時点）: [テンプレート島](https://dev.epicgames.com/documentation/fortnite/template-islands-in-fortnite-creative)、[Feature Examples](https://dev.epicgames.com/documentation/fortnite/unreal-editor-for-fortnite-feature-examples)、[ゲームの見本](https://dev.epicgames.com/documentation/fortnite/build-a-game-in-unreal-editor-for-fortnite)
