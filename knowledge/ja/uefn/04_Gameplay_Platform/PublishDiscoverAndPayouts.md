# 公開の流れ・Discover の評価・収益の仕組み（Creator Portal）

> 要約: 公開したのに島がDiscoverに出ない、収益がどう決まるのか分からない。そんなときの、公開の段階と評価、支払いの仕組みをまとめました。
> 対象: UEFN v44.10 ／ 確かさ: 公式ドキュメント（実機では確かめていない）

## 先に知っておくこと

公開の作業はほとんどがCreator Portalなので、コードやUEFNの設定からは見えません。審査、ジャンル、サムネイルの扱いで、Discoverへの出方が変わります。

収入はエンゲージメント報酬と島内取引の2系統で、費用にはスポンサー枠があります。それぞれ率と支払い方法が別です。

このページは仕組みの要約で、収益の保証でも税の助言でもありません。金額・率・期日は公式ドキュメントの記載で、変わる可能性があります。判断する前に、公式ページの今の記載を確かめてください。

### 1. 公開の流れ

入口は、UEFNの`Project > Publish Project`です（CreativeはIsland SettingsのPublish Island）。まず非公開版（private version）ができます。これは審査を通らず、非公開版コードでテスターが遊べます。

次に、Creator Portalの`Projects > <プロジェクト> > Publishing > Private Versions`で`Create release`を押して、検証を通します。実験的機能を含む非公開版からは、リリースを作れません。

提出するのは、次の内容です。

- Game Details（タイトル・説明・ジャンル・タグ・遊び方）
- Rating（IARCの質問票。内容と正確に合わせます）
- Promotional Media（サムネイル、ロゴ、トレーラー、スクリーンショットなど。A/Bテストもできます）
- Attribution（他の開発者の素材の出典）
- Visibility

Visibilityは3つあります。Listedはプロフィールに載って、Discoverの候補になります。Unlistedは島コードを知る人だけで、Discoverや検索には出ません。Manually publish laterは、自分で公開するか日時を予約します。審査を通っても、ListedでなければDiscoverには出ません。

審査は、メタデータとアセット、島内のゲームプレイの2段階です。メタデータの違反は、理由がポータルとメールで届くので、直して再提出できます。

提出時にジャンルの推奨が出ることがあります。自分の選択のままにしても、Epicが後で内容に合わせて変えることがあります。その場合はReleasesタブに通知が出て、次のリリースで「Set by Epic」と表示されます。ジャンルを変えると30日の待ちがあります。島ごとに1回だけ飛ばせます（[PublishingMetadataAndThumbnails](PublishingMetadataAndThumbnails.md)）。

状態はListed、Unlisted、Unpublishedです。1つの島コードで公開中にできるリリースは1つだけで、置き換えた古い版はUnpublishedになります。

Playtestsタブでは、非公開版のテスト用の島コードを作って渡せます。島内取引を使っている場合は、非公開版の`View Entitlements`で売り物の一覧が見られます。プロモーション素材は、公開まで外に出さないでください。出すと、自分の素材として認められにくくなります。

### 2. Discoverの評価と並び

新しく公開した島には、最大2週間のテスト期間があります。ジャンルの行や個人向けの面に最初から出られて、表示と反応が溜まるほど出やすくなります。採点は履歴を含むので、1日の不調では決まりません。

その後も常に再評価されます。成績が悪いと配信は減りますが、検索、島コード、ライブラリ、お気に入り、プロフィールからは見つかります。更新で質が上がれば、露出が戻る可能性があります。人の目の確認もあって、外されるとポータルに通知が来ます。

見られる指標は、次のとおりです。

- 平均プレイ時間（1セッション120分で頭打ち）
- 同時接続（CCU）
- 離脱率（行ごとの閾値より短く終わったセッションの割合。5分が多いです）
- リテンション、ソーシャルプレイ
- QPTR（プレイ時間で重み付けした通過率）
- 直近7日のユニークユーザー

人あたりの質で評価されるので、深く遊ばれる島は人数が少なくても伸びる可能性があります。

似ている島は表示が減ります。メタデータが既存の体験とよく似ていると、公開前のチェックで警告が出ます。サムネイルは最初に公開した開発者のものとされます。タイトルは「96時間で100ユニークユーザー」か「30日で150分以上の編集」をした島の開発者のものです。元の開発者でも、同じタイトルとサムネイルを制限なく使えるのは、同時に公開する島1つまでです。Verseのコードやデバイス、仕組みの再利用は、類似の判定に入りません。

島が載るジャンルの行は、1つだけです。ゲームタグは行の資格に関係しません。ジャンルは、Adventure & RPG、Battle Royale、Deathrun & Platformer、Horror、Music & Rhythm、Party & Mini Games、Roguelike、Roleplaying & Social、Shooter、Simulation & Tycoon、Sport & Racing、Strategy、Survivalの13種です。

行には、Epicの編集枠（By Epic、Epic's Picks）、90日のRecently Played、For You、Sponsored、ジャンルの行、コレクションがあります。行と並びは年齢区分、機種、地域、個人化の許可で変わり、実験も常に行われています。

サムネイルは自動で検査されます。避けるのは、無地やグラデーションの背景、手を入れていないスクリーンショットです。文脈なしに貼った武器やアイテムのアイコン、Epicのバッジを真似たものも同じです。島の中身を正しく表して、背景が実際の見た目に沿うものが良いです。文字やキャラクターで個性を出して、武器は使われている場面で見せましょう（[PublishingMetadataAndThumbnails](PublishingMetadataAndThumbnails.md)）。

検索は、キーワード一致と意味の近さの併用です。並びは、意味の近さ、一致、その時点のCCU、最近の検索回数などで決まります。

人の判断でDiscoverに載らない主な理由は、次の3つです。自分や他人の島とほぼ同じ重複、ゲームプレイが薄い、サムネイルが中身と対応しない、です。直して再公開すれば、また対象になります。

### 3. エンゲージメント報酬

エンゲージメントのプールには、Item Shopと実金額の購入の純収益のうち40%が入ります。さらに、スポンサー枠の収入の50%が入ります（機能の開始から2026年末までは100%）。このプールを、開発者とEpicの島へ配ります。

式の要素は、有効プレイ時間、島のリテンション、Item ShopでV-Bucksを使った前後1週間のプレイ時間です。加えて、新規プレイヤーと復帰プレイヤー（半年以上遊んでいない人）の獲得も見ます。獲得したプレイヤーが以後6か月にShopで使う分の75%が、島に入ります。

1人の初日の遊びが複数の島にまたがる場合、検索や直リンクで最初に来た島が全額を受け取ります。Discover経由なら、初日の時間の割合で分けます。リンク経由の帰属は、新規がPC、復帰がPCとモバイルだけで、EUでは使えません。

対象は暦月で、支払いは月末から30日後、18歳以上のみです。参加には、過去365日のEpic Paymentsでの実金額の購入が要ります。または、Fortniteで過去365日に20ドル以上を消費していれば大丈夫です。ギフトカード残高やアカウント残高での購入は数えません。ブランド島のIP取り分は、後でブランドを外しても残ります。

自作のプレイヤーキャラクターを使う島は、報酬を得られません（島内取引はできます）。2026-12-02以降に公開する島で、プレイヤーのアウトフィットを恒久的に自作に置き換えるものは対象外です。それより前に公開した島は2027-03-31まで猶予があります。ただし、自作アウトフィットの数や出番を増やすと、猶予を失います。

### 4. 島内取引

取り分は通常、V-Bucks価値の50%です。開発者プログラムのFAQでは、2026-01-09から2027-01-31までは100%です。期日は変わる可能性があるので、当てにする前に公式ページで確認してください。

V-Bucks1つの価値は月ごとに決まります。実金額のV-Bucks購入（USD換算）から機種・ストア手数料を引いて、使われたV-Bucksの総数で割ります。手数料はEpic Games Storeの12%から現行コンソールの30%までで、平均26%です。通常の50%はプレイヤー支出のおよそ37%、100%の期間はおよそ74%にあたります。返品は次の月の支払いから引かれ、月次の詳細は販売の翌月に出ます。

### 5. 支払いと税務

支払いの既定は、Developer V-Bucks（開発者ウォレット）です。エンゲージメント報酬も島内取引も同じ日程で付与され、50単位で配られて端数は次回に繰り越します。購入したり遊んで貯めたりしたV-Bucksを使い切ってから、ウォレットの分が使えます。

現金化するには、税務プロファイルとHyperwalletを設定します。すると、未使用の付与済みの分が1回だけUSDの現金に変わり、以後は現金払いになります（戻せません）。下限は12か月の窓で100 USDです。届かない場合は、Developer V-Bucksのまま繰り越して、Fortnite内に残すことも選べます。

Developer V-Bucksのままでは現金にできません。また、モデレーションやアカウントの処分で取り消される可能性があります。年1,750 USD相当を超える支払いには、税務プロファイルの確認が要ります（毎年1月1日にリセット）。

税務プロファイルが未確認のまま上限を超えると、上限に達した回の支払いは届きますが、以後は止まって積み上がります。超えてから支払い期間2回分（満期）の間に確認が通らないと、没収されて開発者全体のプールへ戻ります。止まっている間は、1月1日になっても上限はリセットされません。確認には最大5営業日かかります。

税務面談は、外部の会社（Tax Identity）が行います。米国の開発者は、2026年の支払いが現金とV-Bucksの合計で2,000 USD以上なら、1099-NECで報告されます（C・S法人は免除される場合があります）。所有を移した日のエンゲージメント報酬は、UTCの日単位の有効プレイ時間が多かった側の所有者に配られます。

### 6. ポータルのMonetizationページ

Overview、Engagement、In-Island Transactionsの3タブがあります。日次の推定は確定ではなく、直近7日は特にずれます。エンゲージメントの数字には、新規獲得分のキャンセルや返品が反映されません。所有を移した場合、自分が持っていなかった日の数字は見えません。

島内取引で見られるのは、売れたオファー数、ユニーク購入者、コンバージョン率、ARPDAU、ARPPU、購入者あたりの購入数です。ARPDAUは日の支払いをその日のユニークプレイヤーで、ARPPUはその日の購入者で割った値です。

コンバージョン率、ARPDAU、ARPPUのベンチマーク（2026-08-01以降の日付）は、ジャンルごとか全ジャンルと比べます。対象は、公開中で、Discoverの対象で、審査済みで、その日50セッション以上の島です。有効プレイ時間で並べた上位10%（最小50島・最大1,000島）が比較群です。ジャンルが50島に満たない日は、全ジャンルの値になります。目標や保証ではなく、数週間の傾向を見るための参考です。

### 7. スポンサー枠（Sponsored Row）

スポンサー枠は、入札で表示を買う仕組みです。作れるのは島の所有者だけで、初回にSponsored Content Termsなどへの同意が要ります。開始日は2日以上先、最大14日先までで、終了日は開始から90日までです。

1日の予算と、1,000表示あたりの最大入札額を決めます。提出は希望開始日の2暦日前までです。入札は開始前日の23:59 UTCまで変えられて、オークションは毎日00:00 UTCに行われます。支払いは出た表示の分だけで、成果の保証はありません。

表示先は、PlayStation、Xbox、PC、Android、iOS、iPadOSです。Nintendo Switch、クラウド配信、Fortnite.comには出ず、18歳未満にも出ません。上限やオークション、更新との関係は[SponsoredRowCampaigns](SponsoredRowCampaigns.md)にあります。

## やってしまいがちなこと

実験的機能が残ったままでは公開できません。同じタイトルやサムネイルの島を、同時に複数公開するのも避けましょう。審査を通っても、Listedを選ばないとDiscoverには出ません。

自作アウトフィットを追加したり広げたりする前には、エンゲージメント報酬への影響を調べてください。ポータルの推定額は、確定額ではありません。

## 確認したこと
- 公式ドキュメントで確認（2026-12-17）: 金額・率・期日を含むこのページの内容。実機では確かめていません。

## 関連
- [PublishingMetadataAndThumbnails](PublishingMetadataAndThumbnails.md)、[SponsoredRowCampaigns](SponsoredRowCampaigns.md)、[EntitlementsAndOffers](EntitlementsAndOffers.md)、[MonetizationGuidelineChecks](MonetizationGuidelineChecks.md)
- 公式ドキュメント（2026-12-17に確認）: [開発者プログラムFAQ](https://dev.epicgames.com/documentation/fortnite/fortnite-developer-program-faqs-in-fortnite)、[税務プロファイル](https://dev.epicgames.com/documentation/fortnite/tax-profile-setup-in-fortnite-creative)、[Creator Portalからの公開](https://dev.epicgames.com/documentation/fortnite/publishing-from-the-creator-portal-in-fortnite-creative)、[Discoverの仕組み](https://dev.epicgames.com/documentation/fortnite/how-discover-works-in-fortnite)、[エンゲージメント報酬](https://dev.epicgames.com/documentation/fortnite/engagement-payout-in-fortnite-creative)、[開発者ウォレット](https://dev.epicgames.com/documentation/fortnite/developer-wallet-in-fortnite)、[公開ページの機能](https://dev.epicgames.com/documentation/fortnite/publishing-page-features-in-fortnite-creative)、[アカウント単位の収益](https://dev.epicgames.com/documentation/fortnite/account-level-monetization-in-fortnite)、[スポンサー枠](https://dev.epicgames.com/documentation/fortnite/sponsored-campaigns-overview-in-fortnite)
