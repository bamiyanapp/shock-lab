# [1.60.0](https://github.com/bamiyanapp/shock-lab/compare/v1.59.0...v1.60.0) (2027-01-01)


### Features

* **canvas:** 扁平率を、ホイールとゴムの厚みの比率で、タイヤの絵に表す ([#865](https://github.com/bamiyanapp/shock-lab/issues/865)) ([43f9aaa](https://github.com/bamiyanapp/shock-lab/commit/43f9aaa0a2cd66d8ff11a4859797a052ef39323c)), closes [#827](https://github.com/bamiyanapp/shock-lab/issues/827)

# [1.59.0](https://github.com/bamiyanapp/shock-lab/compare/v1.58.0...v1.59.0) (2027-01-01)


### Features

* **ui:** 最高速度の数値をkm/hに統一し、m/sの表示・入力をやめる ([#863](https://github.com/bamiyanapp/shock-lab/issues/863)) ([2156537](https://github.com/bamiyanapp/shock-lab/commit/21565370026c93bda25da614baeb107a7b631d77)), closes [#828](https://github.com/bamiyanapp/shock-lab/issues/828)

# [1.58.0](https://github.com/bamiyanapp/shock-lab/compare/v1.57.3...v1.58.0) (2027-01-01)


### Features

* **params:** ダンパー減衰の範囲を、減衰比ζが1〜3になる値へ自動で合わせる ([#861](https://github.com/bamiyanapp/shock-lab/issues/861)) ([aeff25d](https://github.com/bamiyanapp/shock-lab/commit/aeff25d5db7a8e36c8286f908dfbc874b6bd4369)), closes [#829](https://github.com/bamiyanapp/shock-lab/issues/829)

## [1.57.3](https://github.com/bamiyanapp/shock-lab/compare/v1.57.2...v1.57.3) (2027-01-01)


### Bug Fixes

* **audio:** 走行を繰り返すとエンジン音が聞こえなくなる不具合を修正 ([#857](https://github.com/bamiyanapp/shock-lab/issues/857)) ([593012e](https://github.com/bamiyanapp/shock-lab/commit/593012e545d1803a799ef17b0a2d3377e4ea5391)), closes [#830](https://github.com/bamiyanapp/shock-lab/issues/830) [#514](https://github.com/bamiyanapp/shock-lab/issues/514)

## [1.57.2](https://github.com/bamiyanapp/shock-lab/compare/v1.57.1...v1.57.2) (2027-01-01)


### Bug Fixes

* **physics:** ばね定数に対して車重が重すぎると車体が地面の下へめり込む不具合を修正 ([#855](https://github.com/bamiyanapp/shock-lab/issues/855)) ([14b8ea7](https://github.com/bamiyanapp/shock-lab/commit/14b8ea709cc7a8403c13c04f114fabefcaea2e25)), closes [#826](https://github.com/bamiyanapp/shock-lab/issues/826)

## [1.57.1](https://github.com/bamiyanapp/shock-lab/compare/v1.57.0...v1.57.1) (2026-12-31)


### Bug Fixes

* **deps:** update dependency @fontsource/m-plus-rounded-1c to v6 ([fa36dd7](https://github.com/bamiyanapp/shock-lab/commit/fa36dd701d8f58e6f81711ca0a121443fc0eab1a))

# [1.57.0](https://github.com/bamiyanapp/shock-lab/compare/v1.56.2...v1.57.0) (2026-12-25)


### Features

* **records:** 最速記録が消えないよう永続化を強める ([#795](https://github.com/bamiyanapp/shock-lab/issues/795)) ([6ed162f](https://github.com/bamiyanapp/shock-lab/commit/6ed162f08c113288792f1e4ac1f99deeaae51d8d)), closes [#794](https://github.com/bamiyanapp/shock-lab/issues/794)

## [1.56.2](https://github.com/bamiyanapp/shock-lab/compare/v1.56.1...v1.56.2) (2026-12-24)


### Bug Fixes

* 上下加速度に有限でない値が混ざっても最大衝撃と結果表示がNaNにならないようにする ([#776](https://github.com/bamiyanapp/shock-lab/issues/776)) ([13bf211](https://github.com/bamiyanapp/shock-lab/commit/13bf211115ddbe6f44128de417c6db5550fb29e2)), closes [#775](https://github.com/bamiyanapp/shock-lab/issues/775)

## [1.56.1](https://github.com/bamiyanapp/shock-lab/compare/v1.56.0...v1.56.1) (2026-12-24)


### Bug Fixes

* 設定タブの見えていないパネルへキーボードフォーカスと読み上げが入らないようにする（[#770](https://github.com/bamiyanapp/shock-lab/issues/770)） ([#771](https://github.com/bamiyanapp/shock-lab/issues/771)) ([c46a4d9](https://github.com/bamiyanapp/shock-lab/commit/c46a4d9b2936b25e7ddb58f4696af12090b8f63a))

# [1.56.0](https://github.com/bamiyanapp/shock-lab/compare/v1.55.3...v1.56.0) (2026-12-23)


### Features

* **records:** 路面ごとの最速記録を端末へ保存し、その設定を呼び出して再現できるようにする ([#765](https://github.com/bamiyanapp/shock-lab/issues/765)) ([8532648](https://github.com/bamiyanapp/shock-lab/commit/85326487abbcbc859c35351606883645b97e2dee)), closes [#764](https://github.com/bamiyanapp/shock-lab/issues/764)

## [1.55.3](https://github.com/bamiyanapp/shock-lab/compare/v1.55.2...v1.55.3) (2026-12-21)


### Bug Fixes

* ミュート中でも鳴っていた音声アンロック再生を無音化する（[#53](https://github.com/bamiyanapp/shock-lab/issues/53)） ([#744](https://github.com/bamiyanapp/shock-lab/issues/744)) ([e425255](https://github.com/bamiyanapp/shock-lab/commit/e4252552fb29ef674673c35e978ef459a4423ea2))

## [1.55.2](https://github.com/bamiyanapp/shock-lab/compare/v1.55.1...v1.55.2) (2026-12-20)


### Bug Fixes

* リザルトのモーダルをEscキーでも閉じられるようにする（[#750](https://github.com/bamiyanapp/shock-lab/issues/750)） ([#751](https://github.com/bamiyanapp/shock-lab/issues/751)) ([ab0e06a](https://github.com/bamiyanapp/shock-lab/commit/ab0e06a85f655448921b284c5d8a03ede705cdbd))

## [1.55.1](https://github.com/bamiyanapp/shock-lab/compare/v1.55.0...v1.55.1) (2026-12-20)


### Bug Fixes

* 新ビルド検知でエントリでないスクリプトと比較して更新バナーが出続けないようにする（[#643](https://github.com/bamiyanapp/shock-lab/issues/643)） ([#748](https://github.com/bamiyanapp/shock-lab/issues/748)) ([9155c63](https://github.com/bamiyanapp/shock-lab/commit/9155c63681a37b919ab97b9c5e49848311090cc0))

# [1.55.0](https://github.com/bamiyanapp/shock-lab/compare/v1.54.0...v1.55.0) (2026-12-18)


### Features

* 進められる変更をまとめる ([#718](https://github.com/bamiyanapp/shock-lab/issues/718)) ([2c9391c](https://github.com/bamiyanapp/shock-lab/commit/2c9391cfdfaad1025ad9b34bf899fdb3fdf1d88b)), closes [#699](https://github.com/bamiyanapp/shock-lab/issues/699)

# [1.54.0](https://github.com/bamiyanapp/shock-lab/compare/v1.53.0...v1.54.0) (2026-12-18)


### Features

* 進められる変更をまとめる ([#714](https://github.com/bamiyanapp/shock-lab/issues/714)) ([0c8486e](https://github.com/bamiyanapp/shock-lab/commit/0c8486e5bcd04e15844eb20a1da2fb1b1bd3bbad)), closes [#699](https://github.com/bamiyanapp/shock-lab/issues/699)

# [1.53.0](https://github.com/bamiyanapp/shock-lab/compare/v1.52.0...v1.53.0) (2026-12-17)


### Features

* 進められる変更をまとめる ([#708](https://github.com/bamiyanapp/shock-lab/issues/708)) ([880eeb5](https://github.com/bamiyanapp/shock-lab/commit/880eeb56d3314430d67fa543352103d82f928833)), closes [#699](https://github.com/bamiyanapp/shock-lab/issues/699)

# [1.52.0](https://github.com/bamiyanapp/shock-lab/compare/v1.51.0...v1.52.0) (2026-12-17)


### Features

* 競合解消済みの変更をまとめる ([#706](https://github.com/bamiyanapp/shock-lab/issues/706)) ([a9bbe42](https://github.com/bamiyanapp/shock-lab/commit/a9bbe42a815f4edb6576b36239557ea7f3c80e69)), closes [#699](https://github.com/bamiyanapp/shock-lab/issues/699)

# [1.51.0](https://github.com/bamiyanapp/shock-lab/compare/v1.50.0...v1.51.0) (2026-12-17)


### Features

* 棚卸しで進められる変更をまとめる ([#702](https://github.com/bamiyanapp/shock-lab/issues/702)) ([436e617](https://github.com/bamiyanapp/shock-lab/commit/436e6172d7d05440db03c102282f0a7c18ce05d3)), closes [#699](https://github.com/bamiyanapp/shock-lab/issues/699) [#51](https://github.com/bamiyanapp/shock-lab/issues/51)

# [1.50.0](https://github.com/bamiyanapp/shock-lab/compare/v1.49.2...v1.50.0) (2026-12-17)


### Features

* スロー再生0.25倍とSliderRowテストをまとめる ([#698](https://github.com/bamiyanapp/shock-lab/issues/698)) ([11e4789](https://github.com/bamiyanapp/shock-lab/commit/11e4789712de9a0cd2e6065035bd047d84c74e5e)), closes [#60](https://github.com/bamiyanapp/shock-lab/issues/60) [#44](https://github.com/bamiyanapp/shock-lab/issues/44)

## [1.49.2](https://github.com/bamiyanapp/shock-lab/compare/v1.49.1...v1.49.2) (2026-12-17)


### Performance Improvements

* **frontend:** フォントを[@fontsource](https://github.com/fontsource)で同梱する ([#695](https://github.com/bamiyanapp/shock-lab/issues/695)) ([8330e00](https://github.com/bamiyanapp/shock-lab/commit/8330e00980ca00b3040da58c77bd95a8d4a06322)), closes [#505](https://github.com/bamiyanapp/shock-lab/issues/505)

## [1.49.1](https://github.com/bamiyanapp/shock-lab/compare/v1.49.0...v1.49.1) (2026-12-11)


### Bug Fixes

* **ci:** sonarjsの更新で、未使用のeslint-disableが警告になりCIが失敗する問題を修正 ([#675](https://github.com/bamiyanapp/shock-lab/issues/675)) ([ebd410d](https://github.com/bamiyanapp/shock-lab/commit/ebd410da63ef8f1dbfa28ae83364d6471034ac4c)), closes [#674](https://github.com/bamiyanapp/shock-lab/issues/674)

# [1.49.0](https://github.com/bamiyanapp/shock-lab/compare/v1.48.0...v1.49.0) (2026-12-08)


### Features

* **ui:** 縦画面ならそのまま再生し、横画面ならフルスクリーンにする ([#668](https://github.com/bamiyanapp/shock-lab/issues/668)) ([1f274c0](https://github.com/bamiyanapp/shock-lab/commit/1f274c0fe7b139e9c38bd78e0a45e0f1b9ddf12f)), closes [#667](https://github.com/bamiyanapp/shock-lab/issues/667)

# [1.48.0](https://github.com/bamiyanapp/shock-lab/compare/v1.47.4...v1.48.0) (2026-12-07)


### Features

* **params:** ダンパー減衰の最大を200kN・s/m、車重の最大を10トンへ下げる ([#665](https://github.com/bamiyanapp/shock-lab/issues/665)) ([6c55810](https://github.com/bamiyanapp/shock-lab/commit/6c558106b21a6eb19c6d9af5f9922779d24ef113)), closes [#663](https://github.com/bamiyanapp/shock-lab/issues/663) [#664](https://github.com/bamiyanapp/shock-lab/issues/664)

## [1.47.4](https://github.com/bamiyanapp/shock-lab/compare/v1.47.3...v1.47.4) (2026-12-07)


### Bug Fixes

* **physics:** 着地後の戻りが速く、跳ね返る不具合を修正 ([#661](https://github.com/bamiyanapp/shock-lab/issues/661)) ([942d0e4](https://github.com/bamiyanapp/shock-lab/commit/942d0e47bd17324076eb2a1537f47f267d2b0ca4)), closes [#660](https://github.com/bamiyanapp/shock-lab/issues/660)

## [1.47.3](https://github.com/bamiyanapp/shock-lab/compare/v1.47.2...v1.47.3) (2026-12-06)


### Bug Fixes

* **physics:** ばね最弱・減衰最大でも車が跳ねる不具合を修正 ([#658](https://github.com/bamiyanapp/shock-lab/issues/658)) ([8946c83](https://github.com/bamiyanapp/shock-lab/commit/8946c83d9796134c61cf6ebed3787f4bd738bc62)), closes [#657](https://github.com/bamiyanapp/shock-lab/issues/657)

## [1.47.2](https://github.com/bamiyanapp/shock-lab/compare/v1.47.1...v1.47.2) (2026-12-06)


### Bug Fixes

* **physics:** 減衰が大きいと、バンプで車が跳ね上がり飛んで消える不具合を修正 ([#655](https://github.com/bamiyanapp/shock-lab/issues/655)) ([8897746](https://github.com/bamiyanapp/shock-lab/commit/8897746a64d3bf3898a24bb3fcfe27fe42520aee)), closes [#654](https://github.com/bamiyanapp/shock-lab/issues/654)

## [1.47.1](https://github.com/bamiyanapp/shock-lab/compare/v1.47.0...v1.47.1) (2026-12-06)


### Bug Fixes

* **physics:** 減衰が大きくても、路面へ綺麗に追従してしまう不具合を修正 ([#652](https://github.com/bamiyanapp/shock-lab/issues/652)) ([8932ae4](https://github.com/bamiyanapp/shock-lab/commit/8932ae41ac458ab12e83aa17715982fd3f1046f2)), closes [#651](https://github.com/bamiyanapp/shock-lab/issues/651)

# [1.47.0](https://github.com/bamiyanapp/shock-lab/compare/v1.46.0...v1.47.0) (2026-12-06)


### Features

* **vehicle:** タイヤの扁平率と衝撃吸収、ばね定数の最大100kN/m ([#649](https://github.com/bamiyanapp/shock-lab/issues/649)) ([49d08f7](https://github.com/bamiyanapp/shock-lab/commit/49d08f780c43d8dd3958970b2bf04e66a9b538f5)), closes [#636](https://github.com/bamiyanapp/shock-lab/issues/636) [#648](https://github.com/bamiyanapp/shock-lab/issues/648)

# [1.46.0](https://github.com/bamiyanapp/shock-lab/compare/v1.45.1...v1.46.0) (2026-12-06)


### Features

* **vehicle:** 馬力の追加と、速度設定の最高速度化 ([#646](https://github.com/bamiyanapp/shock-lab/issues/646)) ([e19adfe](https://github.com/bamiyanapp/shock-lab/commit/e19adfefda933a84dba2691b0f180e232366d8a7)), closes [#634](https://github.com/bamiyanapp/shock-lab/issues/634) [#635](https://github.com/bamiyanapp/shock-lab/issues/635)

## [1.45.1](https://github.com/bamiyanapp/shock-lab/compare/v1.45.0...v1.45.1) (2026-12-06)


### Bug Fixes

* タイヤのめり込みと、PWAの更新検知 ([#644](https://github.com/bamiyanapp/shock-lab/issues/644)) ([cb3c46b](https://github.com/bamiyanapp/shock-lab/commit/cb3c46b046695f7e53199ed76e0f6b5163915c3d)), closes [#632](https://github.com/bamiyanapp/shock-lab/issues/632) [#633](https://github.com/bamiyanapp/shock-lab/issues/633) [#643](https://github.com/bamiyanapp/shock-lab/issues/643)

# [1.45.0](https://github.com/bamiyanapp/shock-lab/compare/v1.44.2...v1.45.0) (2026-12-06)


### Features

* **hud:** プレイ画面に走行タイムを表示 ([#641](https://github.com/bamiyanapp/shock-lab/issues/641)) ([d893868](https://github.com/bamiyanapp/shock-lab/commit/d89386898789d07067c9372dabf30501290de68d)), closes [#632](https://github.com/bamiyanapp/shock-lab/issues/632)

## [1.44.2](https://github.com/bamiyanapp/shock-lab/compare/v1.44.1...v1.44.2) (2026-12-06)


### Bug Fixes

* 再スタート後の2倍速と、縦画面復帰時の設定タブずれを修正 ([#637](https://github.com/bamiyanapp/shock-lab/issues/637)) ([95e7a02](https://github.com/bamiyanapp/shock-lab/commit/95e7a02a26c60c412c43bccc3c7c7104d7348180)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541) [#516](https://github.com/bamiyanapp/shock-lab/issues/516) [#553](https://github.com/bamiyanapp/shock-lab/issues/553) [#557](https://github.com/bamiyanapp/shock-lab/issues/557) [#552](https://github.com/bamiyanapp/shock-lab/issues/552) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#550](https://github.com/bamiyanapp/shock-lab/issues/550) [#566](https://github.com/bamiyanapp/shock-lab/issues/566) [#569](https://github.com/bamiyanapp/shock-lab/issues/569) [#570](https://github.com/bamiyanapp/shock-lab/issues/570) [#572](https://github.com/bamiyanapp/shock-lab/issues/572) [#576](https://github.com/bamiyanapp/shock-lab/issues/576) [#579](https://github.com/bamiyanapp/shock-lab/issues/579) [#583](https://github.com/bamiyanapp/shock-lab/issues/583) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#507](https://github.com/bamiyanapp/shock-lab/issues/507) [#590](https://github.com/bamiyanapp/shock-lab/issues/590) [#589](https://github.com/bamiyanapp/shock-lab/issues/589) [#595](https://github.com/bamiyanapp/shock-lab/issues/595) [#511](https://github.com/bamiyanapp/shock-lab/issues/511) [#600](https://github.com/bamiyanapp/shock-lab/issues/600) [#616](https://github.com/bamiyanapp/shock-lab/issues/616) [#638](https://github.com/bamiyanapp/shock-lab/issues/638) [#639](https://github.com/bamiyanapp/shock-lab/issues/639)

## [1.44.1](https://github.com/bamiyanapp/shock-lab/compare/v1.44.0...v1.44.1) (2026-11-27)


### Bug Fixes

* **renovate:** 今は取り込めないTypeScript 7とsemantic-release 26を止める ([#600](https://github.com/bamiyanapp/shock-lab/issues/600)) ([#601](https://github.com/bamiyanapp/shock-lab/issues/601)) ([ba47bdd](https://github.com/bamiyanapp/shock-lab/commit/ba47bdd1db25880bd9b31d68bc5c8392eb00b01e)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541) [#516](https://github.com/bamiyanapp/shock-lab/issues/516) [#553](https://github.com/bamiyanapp/shock-lab/issues/553) [#557](https://github.com/bamiyanapp/shock-lab/issues/557) [#552](https://github.com/bamiyanapp/shock-lab/issues/552) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#550](https://github.com/bamiyanapp/shock-lab/issues/550) [#566](https://github.com/bamiyanapp/shock-lab/issues/566) [#569](https://github.com/bamiyanapp/shock-lab/issues/569) [#570](https://github.com/bamiyanapp/shock-lab/issues/570) [#572](https://github.com/bamiyanapp/shock-lab/issues/572) [#576](https://github.com/bamiyanapp/shock-lab/issues/576) [#579](https://github.com/bamiyanapp/shock-lab/issues/579) [#583](https://github.com/bamiyanapp/shock-lab/issues/583) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#507](https://github.com/bamiyanapp/shock-lab/issues/507) [#590](https://github.com/bamiyanapp/shock-lab/issues/590) [#589](https://github.com/bamiyanapp/shock-lab/issues/589) [#595](https://github.com/bamiyanapp/shock-lab/issues/595) [#511](https://github.com/bamiyanapp/shock-lab/issues/511)

# [1.44.0](https://github.com/bamiyanapp/shock-lab/compare/v1.43.0...v1.44.0) (2026-11-27)


### Features

* **audio:** エンジン音を、回転数・ギア・車種で変わる合成音にする ([#511](https://github.com/bamiyanapp/shock-lab/issues/511)) ([#598](https://github.com/bamiyanapp/shock-lab/issues/598)) ([a616d3e](https://github.com/bamiyanapp/shock-lab/commit/a616d3e8e46b47274aa3f2ec6231f1f04e50b7a3)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541) [#516](https://github.com/bamiyanapp/shock-lab/issues/516) [#553](https://github.com/bamiyanapp/shock-lab/issues/553) [#557](https://github.com/bamiyanapp/shock-lab/issues/557) [#552](https://github.com/bamiyanapp/shock-lab/issues/552) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#550](https://github.com/bamiyanapp/shock-lab/issues/550) [#566](https://github.com/bamiyanapp/shock-lab/issues/566) [#569](https://github.com/bamiyanapp/shock-lab/issues/569) [#570](https://github.com/bamiyanapp/shock-lab/issues/570) [#572](https://github.com/bamiyanapp/shock-lab/issues/572) [#576](https://github.com/bamiyanapp/shock-lab/issues/576) [#579](https://github.com/bamiyanapp/shock-lab/issues/579) [#583](https://github.com/bamiyanapp/shock-lab/issues/583) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#507](https://github.com/bamiyanapp/shock-lab/issues/507) [#590](https://github.com/bamiyanapp/shock-lab/issues/590) [#589](https://github.com/bamiyanapp/shock-lab/issues/589) [#595](https://github.com/bamiyanapp/shock-lab/issues/595)

# [1.43.0](https://github.com/bamiyanapp/shock-lab/compare/v1.42.0...v1.43.0) (2026-11-24)


### Features

* **ui:** ダンパー減衰の最大値を、10倍（200 kN·s/m）にする ([#595](https://github.com/bamiyanapp/shock-lab/issues/595)) ([#596](https://github.com/bamiyanapp/shock-lab/issues/596)) ([90304d4](https://github.com/bamiyanapp/shock-lab/commit/90304d41314c16502f502042e9b3cbe2d71e6e66)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541) [#516](https://github.com/bamiyanapp/shock-lab/issues/516) [#553](https://github.com/bamiyanapp/shock-lab/issues/553) [#557](https://github.com/bamiyanapp/shock-lab/issues/557) [#552](https://github.com/bamiyanapp/shock-lab/issues/552) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#550](https://github.com/bamiyanapp/shock-lab/issues/550) [#566](https://github.com/bamiyanapp/shock-lab/issues/566) [#569](https://github.com/bamiyanapp/shock-lab/issues/569) [#570](https://github.com/bamiyanapp/shock-lab/issues/570) [#572](https://github.com/bamiyanapp/shock-lab/issues/572) [#576](https://github.com/bamiyanapp/shock-lab/issues/576) [#579](https://github.com/bamiyanapp/shock-lab/issues/579) [#583](https://github.com/bamiyanapp/shock-lab/issues/583) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#507](https://github.com/bamiyanapp/shock-lab/issues/507) [#590](https://github.com/bamiyanapp/shock-lab/issues/590) [#589](https://github.com/bamiyanapp/shock-lab/issues/589)

# [1.42.0](https://github.com/bamiyanapp/shock-lab/compare/v1.41.0...v1.42.0) (2026-11-24)


### Features

* **physics:** 巨大スピードバンプの最終の高さを、半分にする ([#589](https://github.com/bamiyanapp/shock-lab/issues/589)) ([#593](https://github.com/bamiyanapp/shock-lab/issues/593)) ([6769710](https://github.com/bamiyanapp/shock-lab/commit/6769710bf3be30691dd9638d4af485bb0f297db7)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541) [#516](https://github.com/bamiyanapp/shock-lab/issues/516) [#553](https://github.com/bamiyanapp/shock-lab/issues/553) [#557](https://github.com/bamiyanapp/shock-lab/issues/557) [#552](https://github.com/bamiyanapp/shock-lab/issues/552) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#550](https://github.com/bamiyanapp/shock-lab/issues/550) [#566](https://github.com/bamiyanapp/shock-lab/issues/566) [#569](https://github.com/bamiyanapp/shock-lab/issues/569) [#570](https://github.com/bamiyanapp/shock-lab/issues/570) [#572](https://github.com/bamiyanapp/shock-lab/issues/572) [#576](https://github.com/bamiyanapp/shock-lab/issues/576) [#579](https://github.com/bamiyanapp/shock-lab/issues/579) [#583](https://github.com/bamiyanapp/shock-lab/issues/583) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#507](https://github.com/bamiyanapp/shock-lab/issues/507) [#590](https://github.com/bamiyanapp/shock-lab/issues/590)

# [1.41.0](https://github.com/bamiyanapp/shock-lab/compare/v1.40.1...v1.41.0) (2026-11-24)


### Features

* **physics:** 巨大スピードバンプを、台形でなく、丸い山形にする ([#590](https://github.com/bamiyanapp/shock-lab/issues/590)) ([#591](https://github.com/bamiyanapp/shock-lab/issues/591)) ([5aaeb6b](https://github.com/bamiyanapp/shock-lab/commit/5aaeb6b1acc32a8ee72722992eb933162859da32)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541) [#516](https://github.com/bamiyanapp/shock-lab/issues/516) [#553](https://github.com/bamiyanapp/shock-lab/issues/553) [#557](https://github.com/bamiyanapp/shock-lab/issues/557) [#552](https://github.com/bamiyanapp/shock-lab/issues/552) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#550](https://github.com/bamiyanapp/shock-lab/issues/550) [#566](https://github.com/bamiyanapp/shock-lab/issues/566) [#569](https://github.com/bamiyanapp/shock-lab/issues/569) [#570](https://github.com/bamiyanapp/shock-lab/issues/570) [#572](https://github.com/bamiyanapp/shock-lab/issues/572) [#576](https://github.com/bamiyanapp/shock-lab/issues/576) [#579](https://github.com/bamiyanapp/shock-lab/issues/579) [#583](https://github.com/bamiyanapp/shock-lab/issues/583) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#507](https://github.com/bamiyanapp/shock-lab/issues/507)

## [1.40.1](https://github.com/bamiyanapp/shock-lab/compare/v1.40.0...v1.40.1) (2026-11-24)


### Bug Fixes

* **canvas:** 底付き時にバネを赤くし、dev-standardsをv2.180.1へそろえる ([#520](https://github.com/bamiyanapp/shock-lab/issues/520), [#507](https://github.com/bamiyanapp/shock-lab/issues/507)) ([#587](https://github.com/bamiyanapp/shock-lab/issues/587)) ([d467213](https://github.com/bamiyanapp/shock-lab/commit/d46721336f493bbcf462dc0982da757274424a3b)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541) [#516](https://github.com/bamiyanapp/shock-lab/issues/516) [#553](https://github.com/bamiyanapp/shock-lab/issues/553) [#557](https://github.com/bamiyanapp/shock-lab/issues/557) [#552](https://github.com/bamiyanapp/shock-lab/issues/552) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#550](https://github.com/bamiyanapp/shock-lab/issues/550) [#566](https://github.com/bamiyanapp/shock-lab/issues/566) [#569](https://github.com/bamiyanapp/shock-lab/issues/569) [#570](https://github.com/bamiyanapp/shock-lab/issues/570) [#572](https://github.com/bamiyanapp/shock-lab/issues/572) [#576](https://github.com/bamiyanapp/shock-lab/issues/576) [#579](https://github.com/bamiyanapp/shock-lab/issues/579) [#583](https://github.com/bamiyanapp/shock-lab/issues/583)

# [1.40.0](https://github.com/bamiyanapp/shock-lab/compare/v1.39.0...v1.40.0) (2026-11-23)


### Features

* **ui:** 操作ボタンを固定範囲の外の上部に置き、パネル内の見出しを削除する ([#583](https://github.com/bamiyanapp/shock-lab/issues/583)) ([#584](https://github.com/bamiyanapp/shock-lab/issues/584)) ([88088f8](https://github.com/bamiyanapp/shock-lab/commit/88088f8e66888d196e045afc30a1a1849cdab775)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541) [#516](https://github.com/bamiyanapp/shock-lab/issues/516) [#553](https://github.com/bamiyanapp/shock-lab/issues/553) [#557](https://github.com/bamiyanapp/shock-lab/issues/557) [#552](https://github.com/bamiyanapp/shock-lab/issues/552) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#550](https://github.com/bamiyanapp/shock-lab/issues/550) [#566](https://github.com/bamiyanapp/shock-lab/issues/566) [#569](https://github.com/bamiyanapp/shock-lab/issues/569) [#570](https://github.com/bamiyanapp/shock-lab/issues/570) [#572](https://github.com/bamiyanapp/shock-lab/issues/572) [#576](https://github.com/bamiyanapp/shock-lab/issues/576) [#579](https://github.com/bamiyanapp/shock-lab/issues/579)

# [1.39.0](https://github.com/bamiyanapp/shock-lab/compare/v1.38.0...v1.39.0) (2026-11-23)


### Features

* **physics:** 段差・ジャンプ台の上側の角を丸める ([#579](https://github.com/bamiyanapp/shock-lab/issues/579)) ([#581](https://github.com/bamiyanapp/shock-lab/issues/581)) ([39df6dd](https://github.com/bamiyanapp/shock-lab/commit/39df6ddb8c713f6844a4aa56f295e462c64d0396)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541) [#516](https://github.com/bamiyanapp/shock-lab/issues/516) [#553](https://github.com/bamiyanapp/shock-lab/issues/553) [#557](https://github.com/bamiyanapp/shock-lab/issues/557) [#552](https://github.com/bamiyanapp/shock-lab/issues/552) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#550](https://github.com/bamiyanapp/shock-lab/issues/550) [#566](https://github.com/bamiyanapp/shock-lab/issues/566) [#569](https://github.com/bamiyanapp/shock-lab/issues/569) [#570](https://github.com/bamiyanapp/shock-lab/issues/570) [#572](https://github.com/bamiyanapp/shock-lab/issues/572) [#576](https://github.com/bamiyanapp/shock-lab/issues/576)

# [1.38.0](https://github.com/bamiyanapp/shock-lab/compare/v1.37.0...v1.38.0) (2026-11-23)


### Features

* **ui:** リザルトをボタンで開くビューにまとめ、設定のタブを1行にする ([#576](https://github.com/bamiyanapp/shock-lab/issues/576)) ([#577](https://github.com/bamiyanapp/shock-lab/issues/577)) ([fd993ea](https://github.com/bamiyanapp/shock-lab/commit/fd993eaa6c47fd496558f19781a11d6baff21c75)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541) [#516](https://github.com/bamiyanapp/shock-lab/issues/516) [#553](https://github.com/bamiyanapp/shock-lab/issues/553) [#557](https://github.com/bamiyanapp/shock-lab/issues/557) [#552](https://github.com/bamiyanapp/shock-lab/issues/552) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#550](https://github.com/bamiyanapp/shock-lab/issues/550) [#566](https://github.com/bamiyanapp/shock-lab/issues/566) [#569](https://github.com/bamiyanapp/shock-lab/issues/569) [#570](https://github.com/bamiyanapp/shock-lab/issues/570) [#572](https://github.com/bamiyanapp/shock-lab/issues/572)

# [1.37.0](https://github.com/bamiyanapp/shock-lab/compare/v1.36.2...v1.37.0) (2026-11-23)


### Features

* **ui:** 設定を「試験条件」「車両パラメータ」「サスペンション設定」の3タブにする ([#572](https://github.com/bamiyanapp/shock-lab/issues/572)) ([#574](https://github.com/bamiyanapp/shock-lab/issues/574)) ([3c2e723](https://github.com/bamiyanapp/shock-lab/commit/3c2e7232ba3a27aa70c4f5c155fe93793333a5dd)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541) [#516](https://github.com/bamiyanapp/shock-lab/issues/516) [#553](https://github.com/bamiyanapp/shock-lab/issues/553) [#557](https://github.com/bamiyanapp/shock-lab/issues/557) [#552](https://github.com/bamiyanapp/shock-lab/issues/552) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#550](https://github.com/bamiyanapp/shock-lab/issues/550) [#566](https://github.com/bamiyanapp/shock-lab/issues/566) [#569](https://github.com/bamiyanapp/shock-lab/issues/569) [#570](https://github.com/bamiyanapp/shock-lab/issues/570)

## [1.36.2](https://github.com/bamiyanapp/shock-lab/compare/v1.36.1...v1.36.2) (2026-11-23)


### Bug Fixes

* **physics:** ストローク量をバネの自由長に反映し、設定の切り替えをボタンのみにする ([#569](https://github.com/bamiyanapp/shock-lab/issues/569), [#570](https://github.com/bamiyanapp/shock-lab/issues/570)) ([#571](https://github.com/bamiyanapp/shock-lab/issues/571)) ([fcf06e3](https://github.com/bamiyanapp/shock-lab/commit/fcf06e3793a282ff60cc4241271c83ebf3923a63)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541) [#516](https://github.com/bamiyanapp/shock-lab/issues/516) [#553](https://github.com/bamiyanapp/shock-lab/issues/553) [#557](https://github.com/bamiyanapp/shock-lab/issues/557) [#552](https://github.com/bamiyanapp/shock-lab/issues/552) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#550](https://github.com/bamiyanapp/shock-lab/issues/550) [#566](https://github.com/bamiyanapp/shock-lab/issues/566)

## [1.36.1](https://github.com/bamiyanapp/shock-lab/compare/v1.36.0...v1.36.1) (2026-11-23)


### Bug Fixes

* **renovate:** self_ref追従のパターンを正規表現形式にする ([#566](https://github.com/bamiyanapp/shock-lab/issues/566)) ([#567](https://github.com/bamiyanapp/shock-lab/issues/567)) ([0c8dccb](https://github.com/bamiyanapp/shock-lab/commit/0c8dccb18a54a346e91e2f90af5815a3bceae581)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541) [#516](https://github.com/bamiyanapp/shock-lab/issues/516) [#553](https://github.com/bamiyanapp/shock-lab/issues/553) [#557](https://github.com/bamiyanapp/shock-lab/issues/557) [#552](https://github.com/bamiyanapp/shock-lab/issues/552) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#550](https://github.com/bamiyanapp/shock-lab/issues/550)

# [1.36.0](https://github.com/bamiyanapp/shock-lab/compare/v1.35.0...v1.36.0) (2026-11-23)


### Features

* **ui:** プレビューを上部に固定し、設定を横スワイプで切り替える ([#550](https://github.com/bamiyanapp/shock-lab/issues/550)) ([#564](https://github.com/bamiyanapp/shock-lab/issues/564)) ([8f7bc40](https://github.com/bamiyanapp/shock-lab/commit/8f7bc40baf4d69b2c80238ad664d91fbbc294967)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541) [#516](https://github.com/bamiyanapp/shock-lab/issues/516) [#553](https://github.com/bamiyanapp/shock-lab/issues/553) [#557](https://github.com/bamiyanapp/shock-lab/issues/557) [#552](https://github.com/bamiyanapp/shock-lab/issues/552) [#551](https://github.com/bamiyanapp/shock-lab/issues/551) [#551](https://github.com/bamiyanapp/shock-lab/issues/551)

# [1.35.0](https://github.com/bamiyanapp/shock-lab/compare/v1.34.0...v1.35.0) (2026-11-23)


### Features

* **canvas:** 路面を変えると、待機中のプレビューにバンプのサンプルを表示する ([#551](https://github.com/bamiyanapp/shock-lab/issues/551)) ([#562](https://github.com/bamiyanapp/shock-lab/issues/562)) ([39ab6ab](https://github.com/bamiyanapp/shock-lab/commit/39ab6ab70f968a6889828a38a74248fefc558dc8)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541) [#516](https://github.com/bamiyanapp/shock-lab/issues/516) [#553](https://github.com/bamiyanapp/shock-lab/issues/553) [#557](https://github.com/bamiyanapp/shock-lab/issues/557) [#552](https://github.com/bamiyanapp/shock-lab/issues/552)

# [1.34.0](https://github.com/bamiyanapp/shock-lab/compare/v1.33.0...v1.34.0) (2026-11-23)


### Features

* **ui:** 駆動方式を、タイヤの色で表したイラストつきのラジオボタンにする ([#552](https://github.com/bamiyanapp/shock-lab/issues/552)) ([#560](https://github.com/bamiyanapp/shock-lab/issues/560)) ([d5c778f](https://github.com/bamiyanapp/shock-lab/commit/d5c778f81094cfa06ff6fececb83a9a597cb2b24)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541) [#516](https://github.com/bamiyanapp/shock-lab/issues/516) [#553](https://github.com/bamiyanapp/shock-lab/issues/553) [#557](https://github.com/bamiyanapp/shock-lab/issues/557)

# [1.33.0](https://github.com/bamiyanapp/shock-lab/compare/v1.32.0...v1.33.0) (2026-11-23)


### Features

* **physics:** 車高をバネ取り付け位置へ改め、車高をバネ定数・ストローク・車重から決める ([#557](https://github.com/bamiyanapp/shock-lab/issues/557)) ([#558](https://github.com/bamiyanapp/shock-lab/issues/558)) ([694dec7](https://github.com/bamiyanapp/shock-lab/commit/694dec78e375119bb3c676ce749fc46d292e6da4)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541) [#516](https://github.com/bamiyanapp/shock-lab/issues/516) [#553](https://github.com/bamiyanapp/shock-lab/issues/553)

# [1.32.0](https://github.com/bamiyanapp/shock-lab/compare/v1.31.0...v1.32.0) (2026-11-23)


### Features

* **ui:** メトリクスを走行後に表示し、走行前は非表示にする ([#553](https://github.com/bamiyanapp/shock-lab/issues/553)) ([#555](https://github.com/bamiyanapp/shock-lab/issues/555)) ([f4fb4ea](https://github.com/bamiyanapp/shock-lab/commit/f4fb4eac2f816c5d50b8a2c0a28f5a090f9bb57a)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541) [#516](https://github.com/bamiyanapp/shock-lab/issues/516)

# [1.31.0](https://github.com/bamiyanapp/shock-lab/compare/v1.30.0...v1.31.0) (2026-11-23)


### Features

* **physics:** 停止状態から加速し、段差・斜面で減速するようにする ([#516](https://github.com/bamiyanapp/shock-lab/issues/516)) ([#549](https://github.com/bamiyanapp/shock-lab/issues/549)) ([9055a6a](https://github.com/bamiyanapp/shock-lab/commit/9055a6a4870b94d3aa332caf9de9f0b2065d90e2)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539) [#541](https://github.com/bamiyanapp/shock-lab/issues/541)

# [1.30.0](https://github.com/bamiyanapp/shock-lab/compare/v1.29.0...v1.30.0) (2026-11-23)


### Features

* **ui:** ホイールベースを画面のスライダーで調整できるようにする ([#541](https://github.com/bamiyanapp/shock-lab/issues/541)) ([#547](https://github.com/bamiyanapp/shock-lab/issues/547)) ([5437fa0](https://github.com/bamiyanapp/shock-lab/commit/5437fa09765ea2dcc9924cad8e531b3cce2c2759)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#539](https://github.com/bamiyanapp/shock-lab/issues/539)

# [1.29.0](https://github.com/bamiyanapp/shock-lab/compare/v1.28.0...v1.29.0) (2026-11-23)


### Features

* **ui:** 路面の選択を、アイコンつきのラジオボタンにする ([#539](https://github.com/bamiyanapp/shock-lab/issues/539)) ([#544](https://github.com/bamiyanapp/shock-lab/issues/544)) ([e969c3f](https://github.com/bamiyanapp/shock-lab/commit/e969c3f8a8d7d85609769c3e7a18be0676101bf3)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#535](https://github.com/bamiyanapp/shock-lab/issues/535) [#519](https://github.com/bamiyanapp/shock-lab/issues/519)

# [1.28.0](https://github.com/bamiyanapp/shock-lab/compare/v1.27.0...v1.28.0) (2026-11-23)


### Features

* **physics:** choose the drive type (AWD / FF / FR) ([#535](https://github.com/bamiyanapp/shock-lab/issues/535)) ([#540](https://github.com/bamiyanapp/shock-lab/issues/540)) ([a4823df](https://github.com/bamiyanapp/shock-lab/commit/a4823dfc53f1bf1bbc608e8fb3fa4c1b0552ab8c)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533) [#536](https://github.com/bamiyanapp/shock-lab/issues/536) [#519](https://github.com/bamiyanapp/shock-lab/issues/519)

# [1.27.0](https://github.com/bamiyanapp/shock-lab/compare/v1.26.1...v1.27.0) (2026-11-23)


### Features

* **ui:** change tuning values by slider only, show numbers read-only ([#536](https://github.com/bamiyanapp/shock-lab/issues/536)) ([#537](https://github.com/bamiyanapp/shock-lab/issues/537)) ([326a12b](https://github.com/bamiyanapp/shock-lab/commit/326a12b0384840a68a6d814faa6dd6921e91119a)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513) [#533](https://github.com/bamiyanapp/shock-lab/issues/533)

## [1.26.1](https://github.com/bamiyanapp/shock-lab/compare/v1.26.0...v1.26.1) (2026-11-23)


### Bug Fixes

* **ci:** add workflow_dispatch to CD so a failed deploy can be redone ([#533](https://github.com/bamiyanapp/shock-lab/issues/533)) ([ce66ecc](https://github.com/bamiyanapp/shock-lab/commit/ce66ecc433afa5b8a28eddc0a5f3682c43a242f8)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519) [#509](https://github.com/bamiyanapp/shock-lab/issues/509) [#513](https://github.com/bamiyanapp/shock-lab/issues/513)

# [1.26.0](https://github.com/bamiyanapp/shock-lab/compare/v1.25.2...v1.26.0) (2026-11-23)


### Features

* **canvas:** draw the car from physics so ride height and spring mount show ([#509](https://github.com/bamiyanapp/shock-lab/issues/509), [#513](https://github.com/bamiyanapp/shock-lab/issues/513)) ([#531](https://github.com/bamiyanapp/shock-lab/issues/531)) ([d2826fb](https://github.com/bamiyanapp/shock-lab/commit/d2826fbff1201bdc35b919ff9019cfa61ee68b8a)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520) [#519](https://github.com/bamiyanapp/shock-lab/issues/519)

## [1.25.2](https://github.com/bamiyanapp/shock-lab/compare/v1.25.1...v1.25.2) (2026-11-23)


### Bug Fixes

* **physics:** judge overturn by the normalized orientation ([#519](https://github.com/bamiyanapp/shock-lab/issues/519)) ([#529](https://github.com/bamiyanapp/shock-lab/issues/529)) ([0c73cfe](https://github.com/bamiyanapp/shock-lab/commit/0c73cfe3f86920a467b254e83ef09130999d7764)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#520](https://github.com/bamiyanapp/shock-lab/issues/520)

## [1.25.1](https://github.com/bamiyanapp/shock-lab/compare/v1.25.0...v1.25.1) (2026-11-23)


### Bug Fixes

* **physics:** add hysteresis to bottom-out detection ([#520](https://github.com/bamiyanapp/shock-lab/issues/520)) ([#527](https://github.com/bamiyanapp/shock-lab/issues/527)) ([c9238c2](https://github.com/bamiyanapp/shock-lab/commit/c9238c2ccaa390dddeb772a67d4aaeeb319b2a70)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514) [#510](https://github.com/bamiyanapp/shock-lab/issues/510) [#518](https://github.com/bamiyanapp/shock-lab/issues/518) [#518](https://github.com/bamiyanapp/shock-lab/issues/518)

# [1.25.0](https://github.com/bamiyanapp/shock-lab/compare/v1.24.3...v1.25.0) (2026-11-23)


### Features

* **ui:** show units beside slider values; kN/m, kN·s/m and cm display ([#510](https://github.com/bamiyanapp/shock-lab/issues/510), [#518](https://github.com/bamiyanapp/shock-lab/issues/518)) ([#525](https://github.com/bamiyanapp/shock-lab/issues/525)) ([a04e15b](https://github.com/bamiyanapp/shock-lab/commit/a04e15b651b4f103bfa6667de6a5f2cf245c9b2c)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515) [#514](https://github.com/bamiyanapp/shock-lab/issues/514)

## [1.24.3](https://github.com/bamiyanapp/shock-lab/compare/v1.24.2...v1.24.3) (2026-11-23)


### Bug Fixes

* **audio:** resume the engine sound from iOS "interrupted" and other stopped states ([#514](https://github.com/bamiyanapp/shock-lab/issues/514)) ([#523](https://github.com/bamiyanapp/shock-lab/issues/523)) ([5475765](https://github.com/bamiyanapp/shock-lab/commit/5475765668882c6593ebe0cb8648121ba2ac594f)), closes [#515](https://github.com/bamiyanapp/shock-lab/issues/515)

## [1.24.2](https://github.com/bamiyanapp/shock-lab/compare/v1.24.1...v1.24.2) (2026-11-23)


### Bug Fixes

* **canvas:** draw terrain from physics vertices after the background ([#515](https://github.com/bamiyanapp/shock-lab/issues/515)) ([#521](https://github.com/bamiyanapp/shock-lab/issues/521)) ([610acbc](https://github.com/bamiyanapp/shock-lab/commit/610acbc4fee156ae18a85922ef779e4d71a77142))

## [1.24.1](https://github.com/bamiyanapp/shock-lab/compare/v1.24.0...v1.24.1) (2026-11-18)


### Bug Fixes

* **ci:** self_refをusesのタグ(v2.143.0)へ再び揃える ([#490](https://github.com/bamiyanapp/shock-lab/issues/490)) ([a4e6a45](https://github.com/bamiyanapp/shock-lab/commit/a4e6a4584e15e65864c0487c8a51e65347cc9d74)), closes [#470](https://github.com/bamiyanapp/shock-lab/issues/470) [#451](https://github.com/bamiyanapp/shock-lab/issues/451)

# [1.24.0](https://github.com/bamiyanapp/shock-lab/compare/v1.23.0...v1.24.0) (2026-11-18)


### Features

* **graph:** 履歴を10Hzで全区間残し、グラフを2つに分けて走行距離で読めるようにする ([#484](https://github.com/bamiyanapp/shock-lab/issues/484)) ([abaf1b2](https://github.com/bamiyanapp/shock-lab/commit/abaf1b249d677e12e3850752605670db44cf0d0c)), closes [#447](https://github.com/bamiyanapp/shock-lab/issues/447)

# [1.23.0](https://github.com/bamiyanapp/shock-lab/compare/v1.22.0...v1.23.0) (2026-11-18)


### Features

* **terrain:** 路面種類と試験速度を選べるようにし、6種の地形を実装する ([#482](https://github.com/bamiyanapp/shock-lab/issues/482)) ([587432f](https://github.com/bamiyanapp/shock-lab/commit/587432f95db02c7d6e2c26e7d9dadc0edb6f6464)), closes [#445](https://github.com/bamiyanapp/shock-lab/issues/445)

# [1.22.0](https://github.com/bamiyanapp/shock-lab/compare/v1.21.0...v1.22.0) (2026-11-18)


### Features

* **run:** 走行状態を1つのphaseへ整理し、リタイア判定・HUD・バックグラウンド停止を追加する ([#480](https://github.com/bamiyanapp/shock-lab/issues/480)) ([8a6a358](https://github.com/bamiyanapp/shock-lab/commit/8a6a3581440003412009f4a3a44725214d26786a)), closes [#443](https://github.com/bamiyanapp/shock-lab/issues/443)

# [1.21.0](https://github.com/bamiyanapp/shock-lab/compare/v1.20.6...v1.21.0) (2026-11-18)


### Features

* **physics:** サスペンションを明示的なバネ・ダンパー力にして物理モデルを再設計する ([#478](https://github.com/bamiyanapp/shock-lab/issues/478)) ([6fed42d](https://github.com/bamiyanapp/shock-lab/commit/6fed42d39dc6c02a8c2b75f9d97b66378d4430e5)), closes [#442](https://github.com/bamiyanapp/shock-lab/issues/442)

## [1.20.6](https://github.com/bamiyanapp/shock-lab/compare/v1.20.5...v1.20.6) (2026-11-18)


### Bug Fixes

* **input:** 入力値と共有URLを検証し、不正値でシミュレーションが壊れないようにする ([#476](https://github.com/bamiyanapp/shock-lab/issues/476)) ([617ef5f](https://github.com/bamiyanapp/shock-lab/commit/617ef5fa77b08b9f199544df84a73d7d47e01270)), closes [#446](https://github.com/bamiyanapp/shock-lab/issues/446)

## [1.20.5](https://github.com/bamiyanapp/shock-lab/compare/v1.20.4...v1.20.5) (2026-11-18)


### Bug Fixes

* **a11y:** lang・description・ζの補足文・Esc・aria-pressed・ErrorBoundaryを追加する ([#472](https://github.com/bamiyanapp/shock-lab/issues/472)) ([b9251b8](https://github.com/bamiyanapp/shock-lab/commit/b9251b8a05a82e71eba63e540032d7486409507a)), closes [#449](https://github.com/bamiyanapp/shock-lab/issues/449)

## [1.20.4](https://github.com/bamiyanapp/shock-lab/compare/v1.20.3...v1.20.4) (2026-11-18)


### Bug Fixes

* **pwa:** BootstrapをCDNではなくバンドルしてオフラインでもスタイルを効かせる ([#468](https://github.com/bamiyanapp/shock-lab/issues/468)) ([3cb385e](https://github.com/bamiyanapp/shock-lab/commit/3cb385e0bcb3f4d51c021f2a968efec496d831a2)), closes [#448](https://github.com/bamiyanapp/shock-lab/issues/448)

## [1.20.3](https://github.com/bamiyanapp/shock-lab/compare/v1.20.2...v1.20.3) (2026-11-18)


### Bug Fixes

* **ui:** スマホ縦持ちで待機時の横スクロールを解消し走行画面を回転表示する ([#466](https://github.com/bamiyanapp/shock-lab/issues/466)) ([1c3c36e](https://github.com/bamiyanapp/shock-lab/commit/1c3c36e7f5ae01323087b4a50ceef169d7191f58)), closes [#444](https://github.com/bamiyanapp/shock-lab/issues/444)

## [1.20.2](https://github.com/bamiyanapp/shock-lab/compare/v1.20.1...v1.20.2) (2026-11-18)


### Bug Fixes

* **ci:** self_refをusesのタグへ揃え、Renovateで同じPRへグループ化する ([#464](https://github.com/bamiyanapp/shock-lab/issues/464)) ([4d9b7df](https://github.com/bamiyanapp/shock-lab/commit/4d9b7df3f947dd9f96b3a089f7956b24e972bd0b))

## [1.20.1](https://github.com/bamiyanapp/shock-lab/compare/v1.20.0...v1.20.1) (2026-11-13)


### Bug Fixes

* self_refをuses:と同じv2.123.0に合わせる ([#424](https://github.com/bamiyanapp/shock-lab/issues/424)) ([850bf6a](https://github.com/bamiyanapp/shock-lab/commit/850bf6a5b34886fc0a6406885f05d6b3491bc47f))

# [1.20.0](https://github.com/bamiyanapp/shock-lab/compare/v1.19.5...v1.20.0) (2026-11-10)


### Features

* **ci:** 依存更新PRへRisk Summaryを投稿するenable_dependency_risk_summaryを有効化する ([#413](https://github.com/bamiyanapp/shock-lab/issues/413)) ([507768b](https://github.com/bamiyanapp/shock-lab/commit/507768baf5794f93c51ba472f7511b583aa078ab))

## [1.19.5](https://github.com/bamiyanapp/shock-lab/compare/v1.19.4...v1.19.5) (2026-11-10)


### Bug Fixes

* **lint:** oxlintからESLint＋sonarjsへ移行する ([#409](https://github.com/bamiyanapp/shock-lab/issues/409)) ([120cec0](https://github.com/bamiyanapp/shock-lab/commit/120cec009bf0f86e823d5e6843a20a06d094eba0))

## [1.19.4](https://github.com/bamiyanapp/shock-lab/compare/v1.19.3...v1.19.4) (2026-11-10)


### Bug Fixes

* **ci:** CodeQLワークフローのpermissions不足によるstartup_failureを修正 ([#406](https://github.com/bamiyanapp/shock-lab/issues/406)) ([e64c160](https://github.com/bamiyanapp/shock-lab/commit/e64c160dc59aba31e9d43cced583aa7458de09d3))

## [1.19.3](https://github.com/bamiyanapp/shock-lab/compare/v1.19.2...v1.19.3) (2026-11-09)


### Bug Fixes

* **ci:** CIでself_ref未指定によりカバレッジ閾値チェックが無効化されていたのを修正 ([#392](https://github.com/bamiyanapp/shock-lab/issues/392)) ([6d7445c](https://github.com/bamiyanapp/shock-lab/commit/6d7445c8cd053c52e8f0fe93ba74e7040efaad96))

## [1.19.2](https://github.com/bamiyanapp/shock-lab/compare/v1.19.1...v1.19.2) (2026-10-27)


### Bug Fixes

* **ci:** dev-standardsのsymlink/copyドリフトを自動修復する ([31dd1a3](https://github.com/bamiyanapp/shock-lab/commit/31dd1a3ddc18bdfeee5205014c36694e09334aa8))

## [1.19.1](https://github.com/bamiyanapp/shock-lab/compare/v1.19.0...v1.19.1) (2026-10-02)


### Bug Fixes

* **cd:** deploy jobのcheckoutをrelease_commit_shaへ固定する ([#337](https://github.com/bamiyanapp/shock-lab/issues/337)) ([0d981d2](https://github.com/bamiyanapp/shock-lab/commit/0d981d2631a2fc3e37126a4fdd1655121a0f36d0)), closes [bamiyanapp/dev-standards#635](https://github.com/bamiyanapp/dev-standards/issues/635)

# [1.19.0](https://github.com/bamiyanapp/shock-lab/compare/v1.18.0...v1.19.0) (2026-09-10)


### Features

* **ui:** 試験開始時にシミュレーション画面をフルスクリーン表示する ([#287](https://github.com/bamiyanapp/shock-lab/issues/287)) ([962bfe7](https://github.com/bamiyanapp/shock-lab/commit/962bfe746768ae1315c4cc29d092da7b8969b3a4))

# [1.18.0](https://github.com/bamiyanapp/shock-lab/compare/v1.17.0...v1.18.0) (2026-09-10)


### Features

* **audio:** エンジン音とミュートトグルを追加する ([#280](https://github.com/bamiyanapp/shock-lab/issues/280)) ([dea4ac2](https://github.com/bamiyanapp/shock-lab/commit/dea4ac211e5a495f89e0d503cff303f720b54858))

# [1.17.0](https://github.com/bamiyanapp/shock-lab/compare/v1.16.0...v1.17.0) (2026-09-09)


### Features

* **e2e:** PlaywrightによるE2Eテストとスクリーンショット報告を導入する ([#274](https://github.com/bamiyanapp/shock-lab/issues/274)) ([e1f7e68](https://github.com/bamiyanapp/shock-lab/commit/e1f7e68f52fc9240e330f1bfb97d07f7865f33cf))

# [1.16.0](https://github.com/bamiyanapp/shock-lab/compare/v1.15.0...v1.16.0) (2026-09-03)


### Features

* **ui:** Bootstrap 5.3を導入し独自CSS設計を廃する ([#253](https://github.com/bamiyanapp/shock-lab/issues/253)) ([207ef7a](https://github.com/bamiyanapp/shock-lab/commit/207ef7a1ede7a1d5157e852880e06687c3bad8c8))

# [1.15.0](https://github.com/bamiyanapp/shock-lab/compare/v1.14.1...v1.15.0) (2026-08-29)


### Features

* **home:** トップページへバージョン・更新日時を表示する ([#237](https://github.com/bamiyanapp/shock-lab/issues/237)) ([26efd9f](https://github.com/bamiyanapp/shock-lab/commit/26efd9f98d3b250ff67d02b0b6efeea07a061a19)), closes [#236](https://github.com/bamiyanapp/shock-lab/issues/236)

## [1.14.1](https://github.com/bamiyanapp/shock-lab/compare/v1.14.0...v1.14.1) (2026-08-29)


### Bug Fixes

* **cd:** deployジョブでdev-standards submoduleを取得せずビルドが失敗する不具合を修正 ([#229](https://github.com/bamiyanapp/shock-lab/issues/229)) ([e501f6a](https://github.com/bamiyanapp/shock-lab/commit/e501f6a14302350566e08da7daede9310cdf57c9)), closes [#150](https://github.com/bamiyanapp/shock-lab/issues/150) [#228](https://github.com/bamiyanapp/shock-lab/issues/228)

# [1.14.0](https://github.com/bamiyanapp/shock-lab/compare/v1.13.1...v1.14.0) (2026-08-28)


### Features

* **pwa:** ファビコンに車両画像を設定する ([#226](https://github.com/bamiyanapp/shock-lab/issues/226)) ([3dbfebc](https://github.com/bamiyanapp/shock-lab/commit/3dbfebc2b173add9484df247ab4f5bb08ac45773)), closes [#225](https://github.com/bamiyanapp/shock-lab/issues/225)

## [1.13.1](https://github.com/bamiyanapp/shock-lab/compare/v1.13.0...v1.13.1) (2026-08-28)


### Bug Fixes

* **pwa:** 更新通知バナーが実際のクラス名と不一致で表示されない不具合を修正 ([#221](https://github.com/bamiyanapp/shock-lab/issues/221)) ([cb688e3](https://github.com/bamiyanapp/shock-lab/commit/cb688e336a140ee3991c83444c0c9fb613860245)), closes [#220](https://github.com/bamiyanapp/shock-lab/issues/220)

# [1.13.0](https://github.com/bamiyanapp/shock-lab/compare/v1.12.0...v1.13.0) (2026-08-28)


### Features

* **audio:** 共有効果音（click・shock・success）を適用する ([#218](https://github.com/bamiyanapp/shock-lab/issues/218)) ([7a8e541](https://github.com/bamiyanapp/shock-lab/commit/7a8e541d1bd72d5dbf4acd8e528cdbbf91112651)), closes [#217](https://github.com/bamiyanapp/shock-lab/issues/217)

# [1.12.0](https://github.com/bamiyanapp/shock-lab/compare/v1.11.0...v1.12.0) (2026-08-28)


### Features

* **canvas:** サスペンションのコイルバネをCanvas描画する ([#213](https://github.com/bamiyanapp/shock-lab/issues/213)) ([7768b3e](https://github.com/bamiyanapp/shock-lab/commit/7768b3e57e07638b66478b3b0ae4758cf5e4f54f))

# [1.11.0](https://github.com/bamiyanapp/shock-lab/compare/v1.10.0...v1.11.0) (2026-08-21)


### Features

* **pwa:** アプリアイコンに車両画像を設定する ([#190](https://github.com/bamiyanapp/shock-lab/issues/190)) ([8fc6e59](https://github.com/bamiyanapp/shock-lab/commit/8fc6e596efcff611c27198a86f1e1143e0a57901)), closes [#189](https://github.com/bamiyanapp/shock-lab/issues/189)

# [1.10.0](https://github.com/bamiyanapp/shock-lab/compare/v1.9.1...v1.10.0) (2026-08-21)


### Features

* **result:** ゴール到達時のリザルト画面を追加 ([#186](https://github.com/bamiyanapp/shock-lab/issues/186)) ([e141463](https://github.com/bamiyanapp/shock-lab/commit/e14146343e4b9fc13a1e33e985e639120c273e59))

## [1.9.1](https://github.com/bamiyanapp/shock-lab/compare/v1.9.0...v1.9.1) (2026-08-15)


### Bug Fixes

* **standards:** 新規Skill（planning-and-task-breakdown）のsymlink追加 ([#165](https://github.com/bamiyanapp/shock-lab/issues/165)) ([0c13edb](https://github.com/bamiyanapp/shock-lab/commit/0c13edbdfedaa822d4b16d9185e7602875071850))

# [1.9.0](https://github.com/bamiyanapp/shock-lab/compare/v1.8.0...v1.9.0) (2026-08-13)


### Features

* **ci:** push時の冗長なCI検証をスキップ（skip_verification_on_push） ([#153](https://github.com/bamiyanapp/shock-lab/issues/153)) ([66abf09](https://github.com/bamiyanapp/shock-lab/commit/66abf09ee1d63db835b1dee5d676a4ed2ab65f54))

# [1.8.0](https://github.com/bamiyanapp/shock-lab/compare/v1.7.1...v1.8.0) (2026-08-12)


### Features

* **pwa,share:** PWA対応・QRコード共有ボタンの導入 ([#150](https://github.com/bamiyanapp/shock-lab/issues/150)) ([4d8a4d6](https://github.com/bamiyanapp/shock-lab/commit/4d8a4d6ca7b59baf4634805911b82ba101d66def))

## [1.7.1](https://github.com/bamiyanapp/shock-lab/compare/v1.7.0...v1.7.1) (2026-08-12)


### Bug Fixes

* **ci:** frontendのCI実行Node.jsをv22へ引き上げ ([#144](https://github.com/bamiyanapp/shock-lab/issues/144)) ([36f3e3a](https://github.com/bamiyanapp/shock-lab/commit/36f3e3a8bd463387ef4a3b3943c982cdd9f0e264))

# [1.7.0](https://github.com/bamiyanapp/shock-lab/compare/v1.6.0...v1.7.0) (2026-08-12)


### Features

* **ux:** UI/UX改善（数値入力・バンプ漸増・再開/最初から・ゴールライン）＋グラフレイアウト修正 ([#141](https://github.com/bamiyanapp/shock-lab/issues/141)) ([079e23d](https://github.com/bamiyanapp/shock-lab/commit/079e23ddde788c9d272cdb2abd3e1cfac5cc34fc))

# [1.6.0](https://github.com/bamiyanapp/shock-lab/compare/v1.5.0...v1.6.0) (2026-08-12)


### Features

* **graph,effects,share:** グラフパネル改善・衝撃エフェクト・URL共有 ([#138](https://github.com/bamiyanapp/shock-lab/issues/138)) ([894caf5](https://github.com/bamiyanapp/shock-lab/commit/894caf5735c74511e8b357c755ddae25c8763346))

# [1.5.0](https://github.com/bamiyanapp/shock-lab/compare/v1.4.1...v1.5.0) (2026-08-12)


### Features

* **physics,vehicle,scenery:** 底付き検出・理論値表示・プリセット・パララックス背景 ([#136](https://github.com/bamiyanapp/shock-lab/issues/136)) ([942d59e](https://github.com/bamiyanapp/shock-lab/commit/942d59e9a2187fac2edb157d95de6099c2520493))

## [1.4.1](https://github.com/bamiyanapp/shock-lab/compare/v1.4.0...v1.4.1) (2026-08-12)


### Bug Fixes

* **ci:** 共通CI機能の有効化（standards-check・CodeQL・重複検知・カバレッジ閾値） ([#134](https://github.com/bamiyanapp/shock-lab/issues/134)) ([1308285](https://github.com/bamiyanapp/shock-lab/commit/1308285aa796d81237b3d4636bb16997fe925fce))

# [1.4.0](https://github.com/bamiyanapp/shock-lab/compare/v1.3.0...v1.4.0) (2026-07-14)


### Features

* **frontend:** 重量配分・重心高さ・タイヤ剛性・空気抵抗を物理挙動に反映する ([#31](https://github.com/bamiyanapp/shock-lab/issues/31)) ([5ee6ecf](https://github.com/bamiyanapp/shock-lab/commit/5ee6ecf3959af2c57d844059d50ca7e419224836))

# [1.3.0](https://github.com/bamiyanapp/shock-lab/compare/v1.2.2...v1.3.0) (2026-07-14)


### Features

* **frontend:** タイヤ接地判定を導入し、非接地時・転倒時は駆動しないようにする ([#29](https://github.com/bamiyanapp/shock-lab/issues/29)) ([d790c13](https://github.com/bamiyanapp/shock-lab/commit/d790c13636ee16ae6067f7471d969d6926e92144))

## [1.2.2](https://github.com/bamiyanapp/shock-lab/compare/v1.2.1...v1.2.2) (2026-07-13)


### Bug Fixes

* **frontend:** 車体スプライトを左右反転し、タイヤ回転アニメーションを追加 ([#24](https://github.com/bamiyanapp/shock-lab/issues/24)) ([36dd4f5](https://github.com/bamiyanapp/shock-lab/commit/36dd4f50b73091fb9504497e82e64ae67df93efa))

## [1.2.1](https://github.com/bamiyanapp/shock-lab/compare/v1.2.0...v1.2.1) (2026-07-13)


### Bug Fixes

* **frontend:** 車体を画像スプライト化し、バンプの視認性向上・駆動方式を修正 ([#21](https://github.com/bamiyanapp/shock-lab/issues/21)) ([a80f088](https://github.com/bamiyanapp/shock-lab/commit/a80f088a85362bc091c81f787f1dfa841d31022f))

# [1.2.0](https://github.com/bamiyanapp/shock-lab/compare/v1.1.0...v1.2.0) (2026-07-12)


### Features

* **frontend:** カメラ追従で流れる背景（木・家）と繰り返しバンプを追加 ([#15](https://github.com/bamiyanapp/shock-lab/issues/15)) ([4a8bd2a](https://github.com/bamiyanapp/shock-lab/commit/4a8bd2a70aaf8a9421e5c941644358d2c7be2a46))

# [1.1.0](https://github.com/bamiyanapp/shock-lab/compare/v1.0.2...v1.1.0) (2026-07-12)


### Features

* **frontend:** シミュレーション開始ボタンを追加し、開始前は静止・開始後に前進するようにする ([#13](https://github.com/bamiyanapp/shock-lab/issues/13)) ([dcf0389](https://github.com/bamiyanapp/shock-lab/commit/dcf0389bb508b354ab09b697ca4d7e3eae7c60b0))

## [1.0.2](https://github.com/bamiyanapp/shock-lab/compare/v1.0.1...v1.0.2) (2026-07-12)


### Bug Fixes

* **frontend:** GitHub Pagesで白画面になる不具合を修正（Viteのbase未設定） ([#11](https://github.com/bamiyanapp/shock-lab/issues/11)) ([260225b](https://github.com/bamiyanapp/shock-lab/commit/260225b320036fe08655bb32094cfdef76833553))

## [1.0.1](https://github.com/bamiyanapp/shock-lab/compare/v1.0.0...v1.0.1) (2026-07-12)


### Bug Fixes

* **frontend:** シミュレーションメトリクスがGraphPanelに反映されない不具合を修正 ([#9](https://github.com/bamiyanapp/shock-lab/issues/9)) ([22f9497](https://github.com/bamiyanapp/shock-lab/commit/22f9497f5e25a5d072d1157cd89fb9178054cbc4))

# 1.0.0 (2026-07-12)


### Features

* ShockLab初期セットアップ（dev-standards連携・frontendスキャフォールド・CI/CD） ([#1](https://github.com/bamiyanapp/shock-lab/issues/1)) ([2133dc4](https://github.com/bamiyanapp/shock-lab/commit/2133dc4972b1cbe1f11bbdf920add3bb035f89d8))
