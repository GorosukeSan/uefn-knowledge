# ブランド島（ブランドのアセットで作る島）の始め方・切り替え・公開

> 要約: ブランドのアセットを使う島を作りたい、今の島のブランドを切り替えたい。そんなときの手順と、戻せなくなる期間などの注意点をまとめます。
> 対象: UEFN v44.10 ／ 確かさ: 公式ドキュメント

## 始める前に

Epicが提携したブランドのアセットを使う島の話です。ブランドを付けると、公開のルールとエンゲージメント報酬の仕組みが変わります。

切り替えにも期間の制限があります。後から外せると思って進めると、30日動かせなくなるので注意してください。

## 手順と素材

### 1. 始め方

Creativeでは、コンソールのCreate Newで、ブランドのタブから島を選びます。ブランドのアセットは、コンテンツメニューにブランドごとのカテゴリで並びます。

UEFNでは、Project BrowserのIsland TemplatesかBrand Templatesを使います。Island Templatesは、スターター島を選んでから、Brand Selectionのドロップダウンでブランドを選ぶ形です。アセットはContent Browserのブランド名のフォルダに入ります。ブランドのアセットやテンプレートには、UEFNだけのものもあります。

今あるプロジェクトに足す場合は、Project > Change Brand（またはContent Browserの右クリックのBranded Content）でAdd Branded Contentを開きます。ブランドごとに、説明・ブランドルール・開発者ルールへのリンクがあります。

確定すると、プロジェクトが閉じて開き直り、ライブ編集のセッションはすべて切れます。試しに足してみる、というのは避けましょう。開いた後は、Launch Sessionの⋮のSyncからValidate Projectを実行してください。

鍵のアイコンが付いた制限つきのブランドは、開発者プログラムに参加して、IP Partner Licensing Agreementに署名している人だけが足せます。使えないブランドは一覧に出ません。

公開にも同じ条件が必要です。Star Warsのように、ポータルで追加の利用条件に同意するブランドもあります。ブランドの島は、そのブランドのDiscoverの区画（Game Collectionsの行）に出ます。年齢区分（IARC）は、全年齢向けを前提に付けます。

### 2. ブランドの切り替え・戻し（Switch Brand）

使える条件は、開発者プログラムへの参加と、IP Partner Licensing Agreementへの署名です。加えて、UEFNで作った島で自分が所有者であること、審査でブランドルールを守っていることも必要です。

手順は次の通りです。確認されるのは保存済みの内容だけなので、最初に必ず保存してください。

1. 保存する
2. Project > Change BrandでSwitch Brandを開く
3. 切り替え先を選ぶ
4. Not allowed by [ブランド]と出たアセットを削除して保存し、Refresh
5. No conflicts foundになったら、Switch Brand
6. 開き直した後、前のブランドの残りを消してValidate Project

切り替えて公開した後の30日間は、そのブランドとしてしか公開できません。元に戻したり別のブランドへ移したりできるのは、30日が過ぎてからです。また、Epicはこの機能をいつでも止められます。

LEGOとFall Guysへ切り替える場合は、手作業が必要です。Outlinerで`IslandSettings0`を消してから、ブループリントを足して、保存して検証します。足すのは、LEGOならDevice Experience Settings Lime、Fall GuysならIslandSettingsFallGuysです。

標準の島へ戻すときは、切り替え先にFortniteを選びます。コンフリクトを消して切り替えたら、通常の`IslandSettings`のブループリントを足して検証します。

Rocket Racingは、Fortnite 42.30以降、ブランド島として非対応です。今ある島はBrand SelectionでFortniteと表示されるので、いったん別のブランドへ切り替えてからFortniteへ戻します。Rocket Racing IslandSettingsのアクターを消して、標準の`IslandSettings`を足してください。ブースト・EMPボリューム・トラック・ビークルスポナーのデバイスは、そのまま使い続けられます。

報酬は、公開した日からブランドの仕組みに変わります。切り替えた当日は、その日の大半（合計分数）を占めた側の仕組みで払われます。

切り替えた後の島は、リンクとメタデータも含めて、移した先のブランドルールで審査されます。審査や公開の保留中に申請した場合は、保留が解けるまで最後に公開した版がDiscoverに残ります。

### 3. Star Warsの島

テンプレートのうち、LearningとEnvironmentのスターター島はUEFNのみです。グリッドのスターター島はCreativeとUEFNの両方にあります。Flat GridとFlat Grid XLは、Brand TemplatesのStar Warsの区画にあります。Environmentは、Hoth・Nevarro・Space・Tatooineの4種類です。

キャラクターを出すには、Characterデバイス・NPCスポナー・ガードスポナーのDetailsで、Character Cosmeticから選びます。NPCスポナーは、キャラクター定義のCharacter Cosmetic NPC Modifierで割り当てます。素材はStar Wars Content > Charactersにあります。

ガードスポナーで使うと、状況に合ったセリフを話してくれます。市民のキャラクターは100種以上あって、Disguiseデバイスの変身にも使えます。特定のキャラクターに装備と能力つきで変身させたい場合は、Heroデバイスを使います（[ClassicDeviceBehaviorNotes](ClassicDeviceBehaviorNotes.md)の5）。

乗り物と砲台（Content > Devices > Vehicle）は、標準のビークル・デバイスの仕組みです。乗れるトーントーンは、準備済みの定義を置くだけで動きます。動きや見た目を変えるときは、UEFNでNPCキャラクター定義を作ってモディファイアを当てます。

UEFNだけの素材は、隠れる小道具のLlamataun、音楽（1曲につき1デバイス）、230以上の効果音です。音楽や効果音の使い方は、ブランドルールに従ってください。

アイテムは次のようなものがあり、Item Granter・Item Placer・チェストなどで渡します。

- マンダロリアン・ジェットパック: 空中でも武器と回復が使える
- ジェットパックの強化版: ホバーと高速飛行の2モード。燃料切れで自動で降りる
- サーマル・インプローダー: 投げて遅れて爆発し、構造物に損害とノックバック
- ディスガイズキット: 50種以上。攻撃かダメージで解除
- エアストライク

## 確認したこと
- 公式ドキュメント（2026-12-17に確認）: この記事の条件・日数・手順は、すべて公式ドキュメントの記載です。

## 関連
- [PublishDiscoverAndPayouts](PublishDiscoverAndPayouts.md)（公開と収益の仕組み）
- 公式ドキュメント（2026-12-17に確認）: [ブランドの素材を使う](https://dev.epicgames.com/documentation/fortnite/accessing-brand-content-in-fortnite)、[ブランド島への変換](https://dev.epicgames.com/documentation/fortnite/converting-your-island-into-a-brand-island-in-fortnite)、[Star Warsの島](https://dev.epicgames.com/documentation/fortnite/working-with-star-wars-islands-in-fortnite)
