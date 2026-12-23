# 自作の見た目をプレイヤーに着せる（カスタムアウトフィット）

> 要約: 自作のメッシュをプレイヤーの見た目にしたいのに何も変わらない、という場合の、prefab・Verseのクラス・componentの3つの用意の仕方です。
> 対象: UEFN v44.00 ／ 確かさ: 公式ドキュメント（digest の宣言と公式ドキュメント。実機は未確認。サンプルは型チェックまで）

## 3つそろわないと変わらない

自作のメッシュをアウトフィットにするには、まず体型テンプレートからprefabを作ります。次にVerseで`fort_outfit_cosmetic`を継承したクラスを定義して、ロードアウトのcomponentに`SetCosmetic`します（v44.00で入った仕組みです）。どれか1つでも抜けると、見た目が変わりません。

プレイヤー向けは正式版です。一方、NPCへの適用（guard_template）は`@experimental`で、使うと公開できません（[NpcSpawnerDevices](../04_Gameplay_Platform/NpcSpawnerDevices.md)）。

## やり方

### 1. 体型テンプレートからprefabを作り、仮のメッシュを入れ替える

テンプレートは、masculine_medium_outfit_template / feminine_medium_outfit_template / masculine_large_outfit_template / feminine_large_outfit_templateの4つです。どれをもとにするかで体型が決まります。prefabの作成画面で「outfit」を検索して選んでください。

テンプレートには、仮の立方体のメッシュが入っています。**先に仮のメッシュcomponentを取り除いてから**、自分のメッシュのcomponentを足してください。というのも、1つのentityには同じ種類のcomponentを1つしか持てないためです。

名前・説明・アイコンは、prefabのdescription_componentとicon_componentから読まれます。

### 2. Verseでクラスを定義して着せる

（型チェック済み・v44.00）
```verse
using { /Fortnite.com/Characters }
using { /UnrealEngine.com/Characters/Cosmetics }
using { /UnrealEngine.com/Characters/Cosmetics/Outfits }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# エディタで体型テンプレートから作る prefab の代わり（自分の島ではその prefab のクラスを使う）
hero_prefab := class(masculine_medium_outfit_template){}

# アウトフィットのクラス。読まれるスタイルは DefaultCosmeticStyle だけ
hero_outfit := class<concrete>(fort_outfit_cosmetic):
    Styles<override>:[cosmetic_style]castable_concrete_subtype(cosmetic_prefab) = map{DefaultCosmeticStyle => hero_prefab}

# 置き場所: fort_cosmetic_loadout_component を持つキャラクターの entity（またはその親）に付ける
wear_outfit_component<public> := class<final_super>(component):
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        for (Loadout : Entity.FindDescendantComponents(fort_cosmetic_loadout_component)):
            Loadout.SetCosmetic(OutfitCosmeticCategory, hero_outfit)
```

`fort_outfit_cosmetic`を継承して、StylesのDefaultCosmeticStyleにprefabを割り当てています。渡すのはprefabのクラス名で、`my_prefab{}`ではありません。cosmetic_styleは自分で作れないので、用意されたDefaultCosmeticStyleを使ってください。これが無いと何も出ず、着せられません。

`castable_concrete_subtype`で受け渡すので、クラスには`<concrete>`を付けます。

最初から着せたい場合は、`fort_player_character`をもとにしたプレイヤーキャラクターのprefabで、`fort_cosmetic_loadout_component`のCosmeticLoadoutにアウトフィットのクラスを入れます。そしてプロジェクト設定で、そのキャラクターのprefabを選んでください。

途中で着替える場合は、`SetCosmetic(OutfitCosmeticCategory, <クラス>)`を呼びます。同じ区分に入っていたものは置き換わります。こちらは実機ではまだ確認していません。

うまくいかないときは、用意済みのcreative_mannequin_outfitを渡してみましょう。これで変われば、原因は自分のprefabかクラスの側にあります。

### 3. Canvasで作ったアウトフィット

自作のキャラクターをAIで作るなら、Canvasを使います。公式ドキュメント（v44.10時点）は、Canvasを「島で動くカスタムのプレイヤーキャラクターを作る唯一の方法」としています。作ると、Skeletal Mesh・テクスチャ・Material Instance・Entity Prefabが出力先に入ります。Entity Prefabはプロジェクト設定で選べて、NPCスポナーデバイスにも使えます。

ただし制限があります。自分のメッシュは入れられず、書き出し前に自分の材質も当てられません。顔のアニメーションはなく、テクスチャは最大2Kです。

### 4. 動きと制限

`fort_cosmetic_loadout_component`は、自分でキャラクターに付けられません。もともと持っているもの（プレイヤーや、guard_template由来のNPC）を使ってください。適用はサーバーだけで、クライアントには複製されたキャラクターの見た目として届きます。

アウトフィット以外のカテゴリやアウトフィットでないもの、prefabやskeletal meshが無くて着せられないものは無視され、警告ログが出ます。すでに着ているのと同じアウトフィットを`SetCosmetic`しても、キャラクターは作り直されません。

プレイヤーのアウトフィットは、リスポーンで外れます（ロッカーは変わりません）。保ちたい場合は毎回入れ直してください。SetCosmeticで解除はできないので、既定の見た目に戻したいときは、代わりのアウトフィットを入れます。

それから、次の点にも気をつけてください。

- メッシュは`mesh_component`1つだけで、複数メッシュのアウトフィットは使えません。
- 姿勢は骨の名前で写されます。v44.00時点ではFortniteの骨と名前が一致する骨だけが追従し、ほかは基準ポーズのままです。顔のアニメーションもありません。
- 変更を知らせるイベントはありません（v44.00時点）。
- 野生動物のようなAI pawnのNPCは着られません（警告ログが出ます）。プレイヤーpawnとして出るスポーンデータにしてください。
- prefabはエディタでしか作れません（Verseでは宣言できません）。作るたびに「エディタ、Verseのクラス、Verseのビルド」が要ります。
- SetCosmeticには失敗コンテキストがありません。ifの条件の中では呼ばないでください。

### 5. 自作メッシュ・適用の範囲・公開の条件

自作のスケルタルメッシュから作る場合は、体型テンプレートのprefabのメッシュcomponentに、そのメッシュを入れます。骨の名前がFortniteの骨と合うものが体型の比率を受け取るので、同じ体型で作りましょう。新しいプロジェクトは**Use Skeletal Meshes as Mesh Components**が最初からオンです。すでにあるプロジェクトは、先にオンにしてください。二足歩行向きです。

アウトフィットを変えても、プレイヤーのロッカーには影響しません。ロッカーの中身や持っているアウトフィットは、Verseから読めません。Epic製のアウトフィットはVerse APIからは出せませんが（使えるのはcreative_mannequin_outfitだけです）、NPCデバイスでは設定できます。今の設定はcomponentのCosmeticLoadoutで読みます。

キャラクターのテンプレートをオフにする島（LEGO・Fall Guys・Rocket Racing）では使えません。変わるのは見た目の層だけで、背負い物・ツルハシ・エモート・ラップは含まれません。ちなみに、DisguiseデバイスはEpic製のアウトフィットへ切り替え、Changing Boothはプレイヤー自身のロッカーを開き、Prop-O-Maticは小道具に変えます。

公開する場合の条件も確認しておきましょう。

- Item Shopのコスメの再現はできません。
- 島内取引で売ることもできません。
- 実在の人物や、他人のキャラクターを元にしないでください。
- プレイヤーのアウトフィットを自作に置き換える島は、公開時にCreator PortalのGame Detailsで宣言します（一部のプレイヤーだけでも必要です）。
- 置き換える島は、そのリリースが公開されている間、エンゲージメント報酬の対象外です。2026-12-02より前に公開した島は、2027-03-31まで猶予があります（[PublishDiscoverAndPayouts](../04_Gameplay_Platform/PublishDiscoverAndPayouts.md)）。
- Hide Back BlingやStart with Pickaxeのような、ほかのコスメを隠す島設定は対象外です。

合わせるのは体の骨だけなので、モーションキャプチャの顔アニメーションは、自作のアウトフィットには効きません（[MetaHumanAnimatorCapture](MetaHumanAnimatorCapture.md)）。

## やってしまいがちなこと

テンプレートの仮のメッシュを残したまま、メッシュのcomponentを足そうとしないでください。アウトフィットのクラスには、`<concrete>`を忘れずに付けます。

また、NPCのguard_templateに着せる機能は、v44.00時点では`@experimental`なので、公開する島では使えません。

## 確認したこと
- このページは、digestの宣言と公式ドキュメントによる内容です。サンプルは型チェックまでで、実機は確認していません。
- 未検証: prefabの作成画面で「outfit」を検索する手順（公開情報）。
- 片側だけ確認: 「最初から着せる」方法（公開情報の動作報告）。
- 未検証: `SetCosmetic`で途中で着替える動き。

## 関連
- [NpcSpawnerDevices](../04_Gameplay_Platform/NpcSpawnerDevices.md)
- [PublishDiscoverAndPayouts](../04_Gameplay_Platform/PublishDiscoverAndPayouts.md)
- [MetaHumanAnimatorCapture](MetaHumanAnimatorCapture.md)
- 公式: [custom-fortnite-outfits](https://dev.epicgames.com/documentation/fortnite/custom-fortnite-outfits-in-fortnite)、[cosmetic-loadout-components](https://dev.epicgames.com/documentation/fortnite/cosmetic-loadout-components-in-fortnite)
