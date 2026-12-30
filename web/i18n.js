const LANGUAGE_STORAGE_KEY = "gogma-seed-finder-language-v1";

export const SUPPORTED_LANGUAGES = ["ja", "en", "zh-Hant", "ko"];

const OFFICIAL_TERMS = {
  "大剣": ["Great Sword", "大劍"],
  "片手剣": ["Sword & Shield", "單手劍"],
  "双剣": ["Dual Blades", "雙劍"],
  "太刀": ["Long Sword", "太刀"],
  "ハンマー": ["Hammer", "大錘"],
  "狩猟笛": ["Hunting Horn", "狩獵笛"],
  "ランス": ["Lance", "長槍"],
  "ガンランス": ["Gunlance", "銃槍"],
  "スラッシュアックス": ["Switch Axe", "斬擊斧"],
  "チャージアックス": ["Charge Blade", "充能斧"],
  "操虫棍": ["Insect Glaive", "操蟲棍"],
  "弓": ["Bow", "弓"],
  "ヘビィボウガン": ["Heavy Bowgun", "重弩槍"],
  "ライトボウガン": ["Light Bowgun", "輕弩槍"],
  "無属性": ["No Element", "無屬性"],
  "火属性": ["Fire", "火屬性"],
  "水属性": ["Water", "水屬性"],
  "雷属性": ["Thunder", "雷屬性"],
  "氷属性": ["Ice", "冰屬性"],
  "龍属性": ["Dragon", "龍屬性"],
  "毒属性": ["Poison", "毒屬性"],
  "麻痺属性": ["Paralysis", "麻痺屬性"],
  "睡眠属性": ["Sleep", "睡眠屬性"],
  "爆破属性": ["Blast", "爆破屬性"],
  "基礎攻撃力強化Ⅱ": ["Attack Boost II", "基礎攻擊力強化Ⅱ"],
  "基礎攻撃力強化Ⅲ": ["Attack Boost III", "基礎攻擊力強化Ⅲ"],
  "基礎攻撃力強化ＥＸ": ["Attack Boost EX", "基礎攻擊力強化EX"],
  "会心率強化Ⅱ": ["Affinity Boost II", "會心率強化Ⅱ"],
  "会心率強化Ⅲ": ["Affinity Boost III", "會心率強化Ⅲ"],
  "会心率強化ＥＸ": ["Affinity Boost EX", "會心率強化EX"],
  "属性強化Ⅱ": ["Element Boost II", "屬性強化Ⅱ"],
  "属性強化ＥＸ": ["Element Boost EX", "屬性強化EX"],
  "斬れ味強化": ["Sharpness Boost", "銳利度強化"],
  "装填数強化": ["Ammo Capacity Boost", "裝填數強化"],
  "斬れ味強化ＥＸ": ["Sharpness Boost EX", "銳利度強化EX"],
  "装填強化": ["Ammo Boost", "裝填強化"],
  "装填強化ＥＸ": ["Ammo Boost EX", "裝填強化EX"],
  "基礎攻撃力強化": ["Attack Boost", "基礎攻擊力強化"],
  "会心率強化": ["Affinity Boost", "會心率強化"],
  "属性強化": ["Element Boost", "屬性強化"],
  "攻撃": ["Attack", "攻擊"],
  "会心": ["Affinity", "會心"],
  "属性": ["Element", "屬性"],
  "斬れ味・装填数": ["Sharpness / Ammo", "銳利度／裝填數"],
  "斬れ味": ["Sharpness", "銳利度"],
  "闢獣の力": ["Doshaguma's Might", "闢獸之力"],
  "火竜の力": ["Rathalos's Flare", "火龍之力"],
  "暗器蛸の力": ["Xu Wu's Vigor", "暗器鱆之力"],
  "鎧竜の守護": ["Gravios's Protection", "鎧龍之守護"],
  "雪獅子の闘志": ["Blangonga's Spirit", "雪獅子王之鬥志"],
  "兇爪竜の力": ["Ebony Odogaron's Power", "兇爪龍之力"],
  "雷顎竜の闘志": ["Fulgur Anjanath's Will", "雷顎龍之鬥志"],
  "波衣竜の守護": ["Uth Duna's Cover", "波衣龍之守護"],
  "煌雷竜の力": ["Rey Dau's Voltage", "煌雷龍之力"],
  "獄焔蛸の反逆": ["Nu Udra's Mutiny", "獄焰鱆之叛逆"],
  "凍峰竜の反逆": ["Jin Dahaad's Revolt", "凍峰龍之叛逆"],
  "黒蝕竜の力": ["Gore Magala's Tyranny", "黑蝕龍之力"],
  "鎖刃竜の飢餓": ["Arkveld's Hunger", "鎖刃龍之飢餓"],
  "護鎖刃竜の命脈": ["Guardian Arkveld's Vitality", "護鎖刃龍之命脈"],
  "泡狐竜の力": ["Mizutsune's Prowess", "泡狐龍之力"],
  "白熾龍の脈動": ["Zoh Shia's Pulse", "白熾龍的脈動"],
  "海竜の渦雷": ["Leviathan's Fury", "海龍的渦雷"],
  "千刃竜の闘志": ["Seregios's Tenacity", "千刃龍之鬥志"],
  "巨戟龍の黙示録": ["Gogmapocalypse", "巨戟龍的啟示錄"],
  "暗黒騎士の証": ["Soul of the Dark Knight", "暗黑騎士之證"],
  "オメガレゾナンス": ["Omega Resonance", "歐米茄共鳴"],
  "甲虫の知らせ": ["Neopteron Alert", "甲蟲的直覺"],
  "甲虫の擬態": ["Neopteron Camouflage", "甲蟲的擬態"],
  "革細工の柔性": ["Flexible Leathercraft", "皮革製品的柔韌性"],
  "革細工の滑性": ["Buttery Leathercraft", "皮革製品的滑順質感"],
  "鱗張りの技法": ["Scaling Prowess", "鋪排鱗片的技巧"],
  "鱗重ねの工夫": ["Scale Layering", "堆疊鱗片的手藝"],
  "毛皮の昂揚": ["Fortifying Pelt", "毛皮的昂揚"],
  "毛皮の誘惑": ["Alluring Pelt", "毛皮的誘惑"],
  "ヌシの誇り": ["Lord's Favor", "霸主的自尊"],
  "ヌシの憤激": ["Lord's Fury", "霸主的盛怒"],
  "護竜の脈動": ["Guardian's Pulse", "護龍的脈動"],
  "護竜の守り": ["Guardian's Protection", "護龍的守護"],
  "先達の導き": ["Imparted Wisdom", "前輩的指引"],
  "ヌシの魂": ["Lord's Soul", "霸主之魂"],
  "巨戟復元強化": ["Gogma Reinforce", "巨戟復原強化"],
  "復元ボーナス": ["Reinforcement Bonuses", "復原加成"],
  "ボーナスを同じ構成で再復元": ["Amend (Keep Bonuses)", "保留加成組合並再次復原強化"],
  "ボーナスをリセットして再復元": ["Amend (Reset Bonuses)", "重置加成並再次復原強化"],
};

const UI_TEXT = {
  "武器の属性": ["Weapon element", "武器屬性"],
  "内部位置の開始": ["Starting internal position", "內部位置開始值"],
  "内部位置の終了": ["Ending internal position", "內部位置結束值"],
  "seed開始": ["Starting seed", "seed開始值"],
  "seed終了": ["Ending seed", "seed結束值"],
  "セーブ状態": ["Save State", "存檔狀態"],
  "スキル内部位置の開始": ["Starting Skill Counter candidate", "技能內部位置開始值"],
  "スキル内部位置の終了": ["Ending Skill Counter candidate", "技能內部位置結束值"],
  "基準seedとスキルカウンターを入力してください": ["Enter the base seed and Skill Counter", "請輸入基準seed與技能計數器"],
  "巨戟アーティア武器の抽選結果を予測します。": ["Predict Gogma Artian weapon lottery results.", "預測巨戟機械武器的抽選結果。"],
  "現在のセーブ状態": ["Current Save State", "目前的存檔狀態"],
  "未特定": ["Unknown", "尚未確定"],
  "基準seed": ["Base Seed", "基準seed"],
  "復元ボーナスカウンター": ["Reinforcement Bonus Counter", "復原加成計數器"],
  "スキルカウンター": ["Skill Counter", "技能計數器"],
  "検索または手入力が必要": ["Search or enter manually", "需要搜尋或手動輸入"],
  "スキル結果から特定": ["Identify from skill results", "從技能結果中確定"],
  "メモ推奨": ["Write this down", "建議另行記錄"],
  "基準seedと2つのカウンターはこのブラウザに自動保存されます。ブラウザのデータ削除や端末変更に備え、セーブ状態コードも別途控えてください。": ["The base seed and both counters are saved automatically in this browser. Also keep a copy of the save-state code in case browser data is cleared or you change devices.", "基準seed與兩個計數器會自動儲存在此瀏覽器中。為防止瀏覽器資料遭刪除或更換裝置，也請另外保存存檔狀態代碼。"],
  "基準seed・各カウンターを手入力で設定": ["Set the base seed and counters manually", "手動設定基準seed與各計數器"],
  "すでに値が分かっている場合は、検索せずに現在のセーブ状態へ設定できます。 分からないカウンターは空欄のままにできます。": ["If you already know the values, set the current save state without searching. Leave unknown counters blank.", "若已知數值，可不經搜尋直接設定目前的存檔狀態。不知道的計數器可留白。"],
  "未特定なら空欄": ["Leave blank if unknown", "未知時請留白"],
  "現在の状態に設定": ["Set Current State", "設為目前狀態"],
  "セーブ状態コードで引き継ぐ": ["Transfer with a save-state code", "使用存檔狀態代碼轉移"],
  "状態コードは基準seedと特定済みカウンターをまとめた、このツール専用の引き継ぎコードです。": ["A save-state code bundles the base seed and identified counters for transfer within this tool.", "存檔狀態代碼會整合基準seed與已確定的計數器，供本工具轉移狀態使用。"],
  "セーブ状態コード": ["Save-State Code", "存檔狀態代碼"],
  "状態を読み込む": ["Load State", "讀取狀態"],
  "機能を選択": ["Choose a feature", "選擇功能"],
  "使い方": ["Guide", "使用方法"],
  "seed・復元カウンター検索": ["Seed & Bonus Counter Search", "seed與復原計數器搜尋"],
  "スキルカウンター特定": ["Find Skill Counter", "確定技能計數器"],
  "復元ボーナス未来予測": ["Bonus Forecast", "復原加成未來預測"],
  "スキル未来予測": ["Skill Forecast", "技能未來預測"],
  "基準seedと2つのカウンター": ["Base Seed and Two Counters", "基準seed與兩個計數器"],
  "セーブ固有seed＋2つの保存位置": ["One save-specific seed + two saved positions", "存檔專屬seed＋兩個保存位置"],
  "基準seedはセーブデータ固有の値です。復元ボーナスとスキルの抽選は同じ基準seedを使い、 それぞれの現在位置は「復元ボーナスカウンター」と「スキルカウンター」として別々に保存されます。": ["The base seed is unique to your save data. Reinforcement bonuses and skills use the same base seed, but their current positions are saved separately as the Reinforcement Bonus Counter and Skill Counter.", "基準seed是存檔資料的專屬數值。復原加成與技能抽選使用相同的基準seed，但目前位置會分別保存為「復原加成計數器」與「技能計數器」。"],
  "このセーブデータに固有・保存される共通キー": ["Shared key unique to this save data", "此存檔資料專屬且會保存的共用鍵值"],
  "基準seed 86,315,169（例）": ["Base Seed 86,315,169 (example)", "基準seed 86,315,169（範例）"],
  "武器種・属性を組み合わせて、その組み合わせ専用の抽選列を作ります（結果例：火属性スラッシュアックス）": ["Each weapon type and element combination produces its own result stream (example: Fire Switch Axe).", "武器種類與屬性的組合會產生專用的抽選序列（結果範例：火屬性斬擊斧）。"],
  "復元ボーナス抽選列": ["Reinforcement Bonus Stream", "復原加成抽選序列"],
  "シリーズ・グループスキル抽選列": ["Series / Group Skill Stream", "系列／群組技能抽選序列"],
  "セーブデータに保存": ["Saved in save data", "保存在存檔資料中"],
  "復元専用の現在位置": ["Current bonus position", "復原專用的目前位置"],
  "スキル専用の現在位置": ["Current skill position", "技能專用的目前位置"],
  "復元ボーナスを1回抽選すると、このカウンターだけが1つ進みます。": ["Each bonus roll advances only this counter by one.", "每抽選一次復原加成，只有此計數器會前進1。"],
  "スキルを1回再付与すると、このカウンターだけが1つ進みます。": ["Each skill reset advances only this counter by one.", "每重新附加一次技能，只有此計數器會前進1。"],
  "復元ボーナスカウンターが進む例": ["Example of the bonus counter advancing", "復原加成計數器前進的範例"],
  "スキルカウンターが進む例": ["Example of the skill counter advancing", "技能計數器前進的範例"],
  "抽選前": ["Before rolling", "抽選前"],
  "再付与前": ["Before reset", "重新附加前"],
  "カウンター 480": ["Counter 480", "計數器 480"],
  "カウンター 481": ["Counter 481", "計數器 481"],
  "カウンター 482": ["Counter 482", "計數器 482"],
  "カウンター 33": ["Counter 33", "計數器 33"],
  "カウンター 34": ["Counter 34", "計數器 34"],
  "カウンター 35": ["Counter 35", "計數器 35"],
  "1回抽選": ["Roll once", "抽選1次"],
  "さらに1回抽選": ["Roll once more", "再抽選1次"],
  "1回抽選した後": ["After 1 roll", "抽選1次後"],
  "2回抽選した後": ["After 2 rolls", "抽選2次後"],
  "1回再付与": ["Reset once", "重新附加1次"],
  "さらに1回再付与": ["Reset once more", "再重新附加1次"],
  "1回再付与した後": ["After 1 reset", "重新附加1次後"],
  "2回再付与した後": ["After 2 resets", "重新附加2次後"],
  "武器種・属性を変えると結果は変わりますが、カウンターは全武器で共有されます。 表示した結果は仕組みを説明する例です。「ボーナスをリセットして再復元」と「スキル再付与」は、同じ武器種・属性なら武器個体が違っても同じ結果です。「ボーナスを同じ構成で再復元」は各武器の現在5枠構成も使います。": ["Results change with weapon type and element, while counters are shared by all weapons. The displayed results are examples. Amend (Reset Bonuses) and Reset Skills produce the same result for the same weapon type and element, even on different weapons. Amend (Keep Bonuses) also uses each weapon's current five-slot composition.", "結果會隨武器種類與屬性改變，但計數器由所有武器共用。畫面結果僅為說明機制的範例。相同武器種類與屬性下，即使是不同武器，「重置加成並再次復原強化」與「重新附加技能」的結果也相同。「保留加成組合並再次復原強化」還會使用各武器目前的5格組合。"],
  "使用手順": ["Usage steps", "使用步驟"],
  "検索で基準seed・復元カウンターを特定": ["Find the Base Seed and Bonus Counter", "搜尋基準seed與復原計數器"],
  "結果からスキルカウンターを特定": ["Find the Skill Counter", "從結果確定技能計數器"],
  "未来予測から欲しい結果を採用": ["Use a Desired Forecast Result", "採用未來預測中的目標結果"],
  "「ボーナスをリセットして再復元」の直前でセーブします。": ["Save immediately before Amend (Reset Bonuses).", "在「重置加成並再次復原強化」前立即存檔。"],
  "同じ武器で「ボーナスをリセットして再復元」を連続6回行い、各回の5枠を記録します。": ["Use Amend (Reset Bonuses) six consecutive times on the same weapon and record all five slots each time.", "使用同一把武器連續進行6次「重置加成並再次復原強化」，並記錄每次的5格結果。"],
  "セーブせずにゲームを終了し、「seed・復元カウンター検索」タブへ入力します。": ["Quit without saving, then enter the results in the Seed & Bonus Counter Search tab.", "不存檔並結束遊戲，再將結果輸入「seed與復原計數器搜尋」分頁。"],
  "同じ元セーブをロードします。": ["Load the same original save.", "載入相同的原始存檔。"],
  "同じ武器で「スキル再付与」を連続2回以上行い、シリーズ・グループスキルを記録します。": ["Use Reset Skills at least twice consecutively on the same weapon and record the Series and Group Skills.", "使用同一把武器連續進行至少2次「重新附加技能」，並記錄系列與群組技能。"],
  "セーブせずにゲームを終了し、「スキルカウンター特定」タブへ入力します。": ["Quit without saving, then enter the results in the Find Skill Counter tab.", "不存檔並結束遊戲，再將結果輸入「確定技能計數器」分頁。"],
  "「復元ボーナス未来予測」または「スキル未来予測」タブで、狙う武器種・属性を登録します。": ["Register the desired weapon types and elements in the Bonus Forecast or Skill Forecast tab.", "在「復原加成未來預測」或「技能未來預測」分頁中登錄目標武器種類與屬性。"],
  "ゲーム内で再復元またはスキル再付与を行い、欲しい結果が出る「○回先」まで進めます。": ["In the game, repeat the relevant amendment or skill reset until the desired result's “rolls ahead” position.", "在遊戲中進行再次復原強化或重新附加技能，前進至出現目標結果的「○次後」。"],
  "欲しい結果を確認して採用し、セーブします。": ["Confirm and accept the desired result, then save.", "確認並採用目標結果後存檔。"],
  "その行の「ここを0にする」を押すと、セーブした位置から続きを予測できます。": ["Click “Set as 0” on that row to continue forecasting from the saved position.", "按下該列的「設為0」，即可從已存檔的位置繼續預測。"],
  "保存しました": ["Saved", "已儲存"],
  "EX厳選用に保存しました": ["Saved for EX Farming", "已儲存供EX嚴選使用"],
  "通知を閉じる": ["Close notification", "關閉通知"],
  "複数武器を比較して、効率よく厳選する": ["Compare Multiple Weapons and Farm Efficiently", "比較多把武器，高效率嚴選"],
  "スキルカウンターは全武器で共有されます。先に複数の武器種・属性を登録し、欲しい結果が出る位置をまとめて確認すると、素材と時間を節約できます。": ["The Skill Counter is shared by all weapons. Register multiple weapon type and element combinations to compare where desired results appear and save materials and time.", "技能計數器由所有武器共用。先登錄多組武器種類與屬性，一次確認目標結果的位置，即可節省素材與時間。"],
  "スキル未来予測の出力例": ["Skill Forecast example", "技能未來預測輸出範例"],
  "最初の0から": ["From initial 0", "從最初的0開始"],
  "龍太刀": ["Dragon Long Sword", "龍屬性太刀"],
  "火太刀": ["Fire Long Sword", "火屬性太刀"],
  "20回先": ["20 rolls ahead", "20次後"],
  "44回先": ["44 rolls ahead", "44次後"],
  "ここで採用・セーブ": ["Accept and save here", "在此採用並存檔"],
  "次に採用・セーブ": ["Accept and save next", "接著採用並存檔"],
  "別の結果": ["Different result", "其他結果"],
  "素材を節約する厳選手順": ["Efficient farming flow", "節省素材的嚴選流程"],
  "開始": ["Start", "開始"],
  "2武器を登録": ["Register 2 weapons", "登錄2把武器"],
  "龍太刀・火太刀を同じ0地点から比較": ["Compare Dragon and Fire Long Swords from the same origin", "從相同0點比較龍屬性與火屬性太刀"],
  "20回進める": ["Advance 20 rolls", "前進20次"],
  "龍太刀を採用": ["Accept Dragon Long Sword", "採用龍屬性太刀"],
  "黒蝕竜の力＋ヌシの魂でセーブ": ["Save with Gore Magala's Tyranny + Lord's Soul", "以黑蝕龍之力＋霸主之魂存檔"],
  "新しい0地点": ["New origin", "新的0點"],
  "「ここを0にする」": ["“Set as 0”", "「設為0」"],
  "最初の44回先は、ここから24回先": ["The original roll 44 is now 24 rolls ahead", "原本的第44次現在是24次後"],
  "24回進める": ["Advance 24 rolls", "前進24次"],
  "火太刀を採用": ["Accept Fire Long Sword", "採用火屬性太刀"],
  "雷顎竜の闘志＋ヌシの魂でセーブ": ["Save with Fulgur Anjanath's Will + Lord's Soul", "以雷顎龍之鬥志＋霸主之魂存檔"],
  "抽選するたびにカウンターは進みます。観測後にセーブすると進んだ位置が保存されるため、元の状態に戻す場合はセーブせずにゲームを終了してください。": ["The counter advances with every roll. Saving after observation stores the advanced position, so quit without saving if you need to return to the original state.", "每次抽選都會推進計數器。觀測後若存檔，推進後的位置也會被保存；若要回到原本狀態，請不存檔並結束遊戲。"],
  "基準seed＋復元ボーナスカウンター検索": ["Base Seed + Bonus Counter Search", "基準seed＋復原加成計數器搜尋"],
  "スラアク入力例": ["Switch Axe Example", "斬擊斧輸入範例"],
  "弓入力例": ["Bow Example", "弓輸入範例"],
  "ヘビィ入力例": ["Heavy Bowgun Example", "重弩槍輸入範例"],
  "セーブ地点から連続して確認した復元ボーナスを入力し、基準seedとその時点の復元ボーナスカウンターを同時に検索します。": ["Enter consecutive reinforcement bonus results observed from the save point to search for the base seed and the Bonus Counter at that point.", "輸入從存檔點連續觀測到的復原加成結果，同時搜尋基準seed與當時的復原加成計數器。"],
  "観測した武器種": ["Observed Weapon Type", "觀測的武器種類"],
  "観測した武器の属性": ["Observed Weapon Element", "觀測武器的屬性"],
  "観測した属性": ["Observed Element", "觀測的屬性"],
  "復元ボーナスカウンターはセーブごとに異なります": ["The Bonus Counter Differs for Every Save", "每個存檔的復原加成計數器都不同"],
  "実測サンプルの": ["The measured sample", "實測範例中的"],
  "は全ユーザー共通ではありません。これまでこのセーブデータで復元ボーナスを抽選した、おおよその累計回数が含まれるように探索範囲を設定してください。": ["is not shared by all users. Set a search range that includes the approximate total number of bonus rolls made on this save.", "並非所有使用者共通。請設定搜尋範圍，使其包含此存檔至今抽選復原加成的大約累計次數。"],
  "推定した現在値": ["Estimated Current Value", "推測的目前值"],
  "前後に探す幅": ["Search Radius", "前後搜尋範圍"],
  "探索範囲に反映": ["Apply to Search Range", "套用至搜尋範圍"],
  "±5（11候補）": ["±5 (11 candidates)", "±5（11個候選）"],
  "±25（51候補）": ["±25 (51 candidates)", "±25（51個候選）"],
  "±50（101候補）": ["±50 (101 candidates)", "±50（101個候選）"],
  "±250（501候補・長時間）": ["±250 (501 candidates; slower)", "±250（501個候選・耗時較長）"],
  "±500（1,001候補・非常に長時間）": ["±500 (1,001 candidates; very slow)", "±500（1,001個候選・非常耗時）"],
  "±1000（2,001候補・非常に長時間）": ["±1000 (2,001 candidates; very slow)", "±1000（2,001個候選・非常耗時）"],
  "復元ボーナスカウンターの探索範囲・実行設定": ["Bonus Counter Search Range & Execution", "復原加成計數器搜尋範圍與執行設定"],
  "開始・終了は手動でも変更できます。正確な現在値は検索結果から決まります。範囲幅を広げると探索時間もほぼ比例して増えます。": ["You can edit the start and end manually. The exact current value is determined by the search result. Search time grows roughly in proportion to the range.", "可手動修改開始與結束值。正確的目前值由搜尋結果決定。範圍越大，搜尋時間也會近乎等比例增加。"],
  "復元カウンター（開始）": ["Bonus Counter (Start)", "復原計數器（開始）"],
  "復元カウンター（終了）": ["Bonus Counter (End)", "復原計數器（結束）"],
  "基準seed候補（開始）": ["Base Seed Candidate (Start)", "基準seed候選（開始）"],
  "基準seed候補（終了）": ["Base Seed Candidate (End)", "基準seed候選（結束）"],
  "並列Worker数": ["Parallel Workers", "平行Worker數"],
  "連続した復元ボーナス結果": ["Consecutive Reinforcement Bonus Results", "連續的復原加成結果"],
  "1回につき5枠（狭い画面では上から1〜5枠）": ["5 slots per roll (slots 1–5 from top on narrow screens)", "每次5格（窄畫面中由上至下為第1～5格）"],
  "抽選結果を1回追加": ["Add One Roll", "新增1次抽選結果"],
  "最後の1回を削除": ["Remove Last Roll", "刪除最後1次"],
  "基準seedとカウンターを検索": ["Search Base Seed and Counter", "搜尋基準seed與計數器"],
  "中止": ["Cancel", "取消"],
  "検索結果": ["Search Results", "搜尋結果"],
  "待機中": ["Waiting", "等待中"],
  "進捗": ["Progress", "進度"],
  "確認seed": ["Seeds Checked", "已確認seed"],
  "経過時間": ["Elapsed", "經過時間"],
  "候補": ["Candidates", "候選"],
  "入力を確認して検索を開始してください。": ["Check your input and start the search.", "請確認輸入內容並開始搜尋。"],
  "観測結果を入力してください": ["Enter observed results", "請輸入觀測結果"],
  "現在の基準seedを使い、セーブ地点から連続して確認したシリーズ・グループスキルからスキルカウンターを特定します。復元ボーナスカウンターは変化しません。": ["Use the current base seed and consecutive Series / Group Skill results observed from the save point to identify the Skill Counter. The Bonus Counter does not change.", "使用目前的基準seed與從存檔點連續觀測到的系列／群組技能，確定技能計數器。復原加成計數器不會改變。"],
  "使用する基準seed": ["Base Seed to Use", "使用的基準seed"],
  "連続したスキル再付与結果": ["Consecutive Reset Skills Results", "連續的技能重新附加結果"],
  "左がシリーズ、右がグループです。": ["Series is on the left; Group is on the right.", "左側為系列，右側為群組。"],
  "スキル結果を1回追加": ["Add One Skill Result", "新增1次技能結果"],
  "スキルカウンターの探索範囲": ["Skill Counter Search Range", "技能計數器搜尋範圍"],
  "通常は変更不要です。候補0件の場合に範囲を広げます。": ["Normally no change is needed. Increase the range if there are no candidates.", "通常不需修改。候選為0時再擴大範圍。"],
  "カウンター候補（開始）": ["Counter Candidate (Start)", "計數器候選（開始）"],
  "カウンター候補（終了）": ["Counter Candidate (End)", "計數器候選（結束）"],
  "スキルカウンターを特定": ["Find Skill Counter", "確定技能計數器"],
  "状態と予測対象を設定してください": ["Set the state and forecast targets", "請設定狀態與預測目標"],
  "予測の基準状態": ["Forecast Origin", "預測的基準狀態"],
  "復元抽選では変化しません": ["Unaffected by bonus rolls", "復原抽選不會改變"],
  "スキル抽選では変化しません": ["Unaffected by skill rolls", "技能抽選不會改變"],
  "この状態で予測": ["Forecast from This State", "從此狀態預測"],
  "ゲーム内で行う再復元": ["Amendment Method Used In Game", "遊戲內進行的再次復原強化"],
  "まずリセットで希望の構成を探し、その構成を引き継いでEX厳選へ進めます。": ["First find the desired composition by resetting bonuses, then keep that composition while farming EX tiers.", "先重置加成以尋找目標組合，再保留該組合進行EX嚴選。"],
  "再復元の方法": ["Amendment method", "再次復原強化方式"],
  "全候補から5枠の構成を抽選": ["Roll a five-slot composition from all candidates", "從所有候選中抽選5格組合"],
  "5枠の系統を維持してII・III・EX等を抽選": ["Keep all five bonus types and reroll II / III / EX tiers", "保留5格系統並抽選II／III／EX等階級"],
  "EX未厳選武器ごとの現在構成": ["Current Composition of Each Weapon Awaiting EX Farming", "各把尚未嚴選EX武器的目前組合"],
  "登録した各武器について、ゲーム画面の左から順に5枠の系統を選びます。II・III・EXの入力は不要です。": ["For each registered weapon, select the five bonus types from left to right as shown in game. You do not need to enter II, III, or EX.", "請為每把已登錄武器依遊戲畫面由左至右選擇5格系統。不需輸入II、III或EX。"],
  "武器ごとに構成を入力": ["Enter each weapon's composition", "輸入各武器組合"],
  "同じ武器種・属性でも、別の武器プロファイルとして複数登録できます。無属性武器とボウガンには属性系、弓には斬れ味・装填系の構成を使用できません。": ["You may register multiple profiles with the same weapon type and element. Element bonuses cannot be used for non-element weapons or bowguns; Sharpness / Ammo bonuses cannot be used for bows.", "即使武器種類與屬性相同，也可登錄多個不同武器設定。無屬性武器與弩槍不可使用屬性系，弓不可使用銳利度／裝填系組合。"],
  "登録した武器種・属性を一覧比較": ["Compare Registered Weapon / Element Targets", "比較已登錄的武器種類／屬性"],
  "リセット抽選は武器種・属性が同じなら同じ結果です。「ボーナスを同じ構成で再復元」でEXを厳選する場合は、同じ武器種・属性の別武器も表示名を付けて複数登録できます。": ["Reset rolls are identical for the same weapon type and element. When farming EX with Amend (Keep Bonuses), give separate weapons with the same type and element different display names and register them individually.", "相同武器種類與屬性的重置抽選結果相同。使用「保留加成組合並再次復原強化」嚴選EX時，可為相同武器種類與屬性的不同武器設定顯示名稱並分別登錄。"],
  "表示名（任意）": ["Display Name (Optional)", "顯示名稱（選填）"],
  "例：火太刀": ["Example: Fire Long Sword", "例：火屬性太刀"],
  "武器種": ["Weapon Type", "武器種類"],
  "表示する回数": ["Number of Rolls", "顯示次數"],
  "1〜10,000": ["1–10,000", "1～10,000"],
  "前の100件": ["Previous 100", "前100筆"],
  "次の100件": ["Next 100", "後100筆"],
  "復元ボーナス結果のページ": ["Reinforcement Bonus result page", "復原加成結果頁面"],
  "詳細予測結果のページ": ["Detailed forecast result page", "詳細預測結果頁面"],
  "スキル結果のページ": ["Skill result page", "技能結果頁面"],
  "通常アーティア結果のページ": ["Base Artian result page", "一般機械武器結果頁面"],
  "作成カウンターが分からない場合": ["If you do not know the forge counter", "若不知道製作計數器"],
  "実際の作成結果から現在位置を検索できます。": ["You can find the current position from actual forge results.", "可根據實際製作結果搜尋目前位置。"],
  "カウンター特定へ": ["Find Counter", "前往確定計數器"],
  "この組み合わせを登録": ["Register This Combination", "登錄此組合"],
  "登録をすべて削除": ["Remove All", "全部刪除"],
  "最大140件まで登録できます。登録数や表示回数が多いほど、計算と表示に時間がかかります。": ["You can register up to 140 targets. More targets and rolls take longer to calculate and display.", "最多可登錄140個目標。登錄數量與顯示次數越多，計算與顯示所需時間越長。"],
  "登録済みのタグまたは結果表の見出しをドラッグすると、表示順を変更できます。": ["Drag a registered tag or a result-table header to change the display order.", "拖曳已登錄的標籤或結果表標題即可變更顯示順序。"],
  "ドラッグして並び替え": ["Drag to reorder", "拖曳以重新排序"],
  "EX数で絞り込む": ["Filter by EX Count", "依EX數量篩選"],
  "いずれかの登録武器が最低EX数を満たす行だけ表示します。": ["Show only rows where at least one registered weapon meets the minimum EX count.", "僅顯示至少一把已登錄武器達到最低EX數量的列。"],
  "最低EX数": ["Minimum EX Count", "最低EX數量"],
  "1個以上": ["1 or more", "1個以上"],
  "2個以上": ["2 or more", "2個以上"],
  "3個以上": ["3 or more", "3個以上"],
  "4個以上": ["4 or more", "4個以上"],
  "5個": ["5", "5個"],
  "条件に合う行だけ表示": ["Show Matching Rows Only", "僅顯示符合條件的列"],
  "検索結果をCSV出力": ["Export Search Results to CSV", "將搜尋結果匯出為CSV"],
  "1カウンターを1行にし、登録武器ごとに5枠分の列を追加します。EX絞り込みがONの場合は、条件に合う行をすべて出力します。": ["Exports one counter per row with five columns per registered weapon. If EX filtering is on, all matching rows are exported.", "每個計數器輸出一列，並為每把已登錄武器增加5格欄位。開啟EX篩選時，會輸出所有符合條件的列。"],
  "「この位置を新しい0にする」は、ゲーム内でその結果まで進めてセーブした場合に使用してください。リセット結果の「この構成でEX厳選へ」は、保存後カウンターと5枠構成をまとめて引き継ぎます。": ["Use “Set This Position as New 0” only after reaching and saving that result in game. “Farm EX with This Composition” carries over both the post-save counter and all five bonus types.", "只有在遊戲中推進至該結果並存檔後，才使用「將此位置設為新的0」。重置結果中的「以此組合嚴選EX」會一併繼承存檔後計數器與5格組合。"],
  "1条件を詳しく絞り込む": ["Detailed Filter for One Target", "詳細篩選單一條件"],
  "状態待ち": ["Waiting for state", "等待狀態"],
  "予測の起点": ["Forecast origin", "預測起點"],
  "現在地点": ["Current Position", "目前位置"],
  "予測する武器種": ["Weapon Type to Forecast", "預測的武器種類"],
  "予測する属性": ["Element to Forecast", "預測的屬性"],
  "希望ボーナス": ["Desired Bonuses", "目標加成"],
  "「ボーナスをリセットして再復元」で欲しい系統構成を順不同で探します。例：攻撃×4＋斬れ味×1": ["Find the desired bonus-type composition in any order for Amend (Reset Bonuses). Example: Attack ×4 + Sharpness ×1", "以順序不限的方式搜尋「重置加成並再次復原強化」的目標系統組合。例：攻擊×4＋銳利度×1"],
  "。系統構成だけを狙う場合は、ほとんどの構成で通常アーティアの方が効率的です。詳しくは": [". When targeting only a bonus-type composition, Base Artian is more efficient in most cases. See ", "。若只鎖定強化類型組合，大多數情況下一般機械武器會更有效率。詳情請見"],
  "使い方のTIPS": ["the guide tip", "使用方法的TIP"],
  "をご覧ください。": [".", "。"],
  "強化段階を区別しない（系統構成を順不同で検索）": ["Ignore Tiers (Match Bonus Types in Any Order)", "忽略強化階級（以順序不限搜尋系統組合）"],
  "一致結果だけ表示": ["Show Matches Only", "僅顯示符合結果"],
  "何回先": ["Rolls Ahead", "幾次後"],
  "保存後の状態": ["State After Saving", "存檔後狀態"],
  "1枠目": ["Slot 1", "第1格"],
  "2枠目": ["Slot 2", "第2格"],
  "3枠目": ["Slot 3", "第3格"],
  "4枠目": ["Slot 4", "第4格"],
  "5枠目": ["Slot 5", "第5格"],
  "当たり強調・条件一致だけ表示": ["Highlight Hits / Show Matches Only", "強調目標／僅顯示符合結果"],
  "シリーズの複数選択はORで判定します。同じ条件を強調表示と行の絞り込みに使用します。": ["Multiple Series Skills are combined with OR. The same condition is used for highlighting and row filtering.", "選擇多個系列技能時以OR判定。同一條件用於強調顯示與列篩選。"],
  "グループスキル": ["Group Skill", "群組技能"],
  "シリーズスキル": ["Series Skill", "系列技能"],
  "カウンター位置": ["Counter Position", "計數器位置"],
  "シリーズ群との条件": ["Combine with Series", "與系列技能的條件"],
  "AND（両方一致）": ["AND (Both Match)", "AND（兩者皆符合）"],
  "OR（どちらか一致）": ["OR (Either Matches)", "OR（任一符合）"],
  "シリーズスキル（複数選択はOR）": ["Series Skills (Multiple Selections Use OR)", "系列技能（多選時為OR）"],
  "条件に合う要素だけ強調表示": ["Highlight Matching Skills", "僅強調符合條件的技能"],
  "1カウンターを1行にし、登録武器ごとにシリーズ・グループの列を追加します。フィルターがONの場合は、条件に合う行をすべて出力します。": ["Exports one counter per row with Series and Group columns for each registered weapon. If filtering is on, all matching rows are exported.", "每個計數器輸出一列，並為每把已登錄武器增加系列與群組欄位。開啟篩選時，會輸出所有符合條件的列。"],
  "スキル結果を採用してセーブした場合は、その行を新しい0地点にできます。復元ボーナスカウンターは維持されます。": ["After accepting and saving a skill result, you can set that row as the new origin. The Bonus Counter is preserved.", "採用技能結果並存檔後，可將該列設為新的0點。復原加成計數器會維持不變。"],
  "不具合や分かりにくい点があれば、": ["If you find a bug or anything unclear, let us know through ", "若發現錯誤或難以理解之處，請透過"],
  "でお知らせください。": [".", "告知我們。"],
  "選択してください": ["Select an option", "請選擇"],
  "指定なし": ["Any", "不指定"],
  "シリーズを選択": ["Select a Series Skill", "選擇系列技能"],
  "グループを選択": ["Select a Group Skill", "選擇群組技能"],
  "系統を選択": ["Select a Bonus Type", "選擇加成系統"],
  "現在構成を入力": ["Enter current composition", "輸入目前組合"],
  "コード": ["Code", "代碼"],
  "ここを0にする": ["Set as 0", "設為0"],
  "この位置を新しい0にする": ["Set This Position as New 0", "將此位置設為新的0"],
  "この構成でEX厳選へ": ["Farm EX with This Composition", "以此組合嚴選EX"],
  "実測一致": ["Observed Match", "實測一致"],
  "探索中": ["Searching", "搜尋中"],
  "有効な開始・終了を入力してください。": ["Enter a valid start and end value.", "請輸入有效的開始與結束值。"],
  "完了": ["Complete", "完成"],
  "エラー": ["Error", "錯誤"],
  "未来を計算中": ["Calculating forecast", "正在計算未來結果"],
  "予測エラー": ["Forecast error", "預測錯誤"],
  "比較表を計算中": ["Calculating comparison", "正在計算比較表"],
  "予測対象を登録してください": ["Register a forecast target", "請登錄預測目標"],
  "スキルカウンターを探索中": ["Searching for Skill Counter", "正在搜尋技能計數器"],
  "位置未特定": ["Position unknown", "位置尚未確定"],
  "スキル未来を計算中": ["Calculating skill forecast", "正在計算技能未來結果"],
  "検索結果から設定": ["Set from search results", "由搜尋結果設定"],
  "手入力から設定": ["Set manually", "由手動輸入設定"],
  "状態コードから設定": ["Set from save-state code", "由存檔狀態代碼設定"],
  "予測結果から設定": ["Set from forecast result", "由預測結果設定"],
  "指定しない": ["Any", "不指定"],
  "保存後の復元ボーナスカウンター": ["Bonus Counter After Saving", "存檔後的復原加成計數器"],
  "保存後のスキルカウンター": ["Skill Counter After Saving", "存檔後的技能計數器"],
  "復元": ["Bonus", "復原"],
  "スキル": ["Skill", "技能"],
  "攻II": ["Atk II", "攻II"],
  "攻III": ["Atk III", "攻III"],
  "攻EX": ["Atk EX", "攻EX"],
  "会II": ["Aff II", "會II"],
  "会III": ["Aff III", "會III"],
  "会EX": ["Aff EX", "會EX"],
  "属II": ["Ele II", "屬II"],
  "属EX": ["Ele EX", "屬EX"],
  "斬I": ["Shp", "銳"],
  "斬EX": ["Shp EX", "銳EX"],
  "装I": ["Ammo", "裝"],
  "装EX": ["Ammo EX", "裝EX"],
  "予測結果を表示するとCSVへ出力できます。": ["Display forecast results to enable CSV export.", "顯示預測結果後即可匯出CSV。"],
  "近接武器は攻撃・会心・属性・斬れ味の10候補です。": ["Melee weapons use 10 Attack, Affinity, Element, and Sharpness candidates.", "近戰武器使用攻擊、會心、屬性與銳利度共10個候選。"],
  "無属性の近接武器は攻撃・会心・斬れ味の8候補です。属性強化は抽選されません。": ["Non-element melee weapons use 8 Attack, Affinity, and Sharpness candidates. Element Boost is not rolled.", "無屬性近戰武器使用攻擊、會心與銳利度共8個候選，不會抽到屬性強化。"],
  "弓は攻撃・会心・属性の8候補です。斬れ味・装填系は抽選されません。": ["Bows use 8 Attack, Affinity, and Element candidates. Sharpness / Ammo bonuses are not rolled.", "弓使用攻擊、會心與屬性共8個候選，不會抽到銳利度／裝填系。"],
  "無属性の弓は攻撃・会心の6候補です。属性強化と斬れ味・装填系は抽選されません。": ["Non-element bows use 6 Attack and Affinity candidates. Element and Sharpness / Ammo bonuses are not rolled.", "無屬性弓使用攻擊與會心共6個候選，不會抽到屬性強化與銳利度／裝填系。"],
  "ボウガンは攻撃・会心・装填の8候補です。属性強化は抽選されず、装填系は合計2枠までです。": ["Bowguns use 8 Attack, Affinity, and Ammo candidates. Element Boost is not rolled, and Ammo bonuses are limited to two slots total.", "弩槍使用攻擊、會心與裝填共8個候選，不會抽到屬性強化，且裝填系合計最多2格。"],
  "近接武器の未来は攻撃・会心・属性・斬れ味の10候補で計算します。": ["Melee forecasts use 10 Attack, Affinity, Element, and Sharpness candidates.", "近戰武器的未來結果以攻擊、會心、屬性與銳利度共10個候選計算。"],
  "無属性の近接武器は攻撃・会心・斬れ味の8候補で計算します。属性強化は出ません。": ["Non-element melee forecasts use 8 Attack, Affinity, and Sharpness candidates. Element Boost will not appear.", "無屬性近戰武器的未來結果以攻擊、會心與銳利度共8個候選計算，不會出現屬性強化。"],
  "弓の未来は攻撃・会心・属性の8候補で計算します。斬れ味・装填系は出ません。": ["Bow forecasts use 8 Attack, Affinity, and Element candidates. Sharpness / Ammo bonuses will not appear.", "弓的未來結果以攻擊、會心與屬性共8個候選計算，不會出現銳利度／裝填系。"],
  "無属性の弓は攻撃・会心の6候補で計算します。属性強化と斬れ味・装填系は出ません。": ["Non-element bow forecasts use 6 Attack and Affinity candidates. Element and Sharpness / Ammo bonuses will not appear.", "無屬性弓的未來結果以攻擊與會心共6個候選計算，不會出現屬性強化與銳利度／裝填系。"],
  "ボウガンの未来は攻撃・会心・装填の8候補で計算します。属性強化は出ません。": ["Bowgun forecasts use 8 Attack, Affinity, and Ammo candidates. Element Boost will not appear.", "弩槍的未來結果以攻擊、會心與裝填共8個候選計算，不會出現屬性強化。"],
  "「ボーナスを同じ構成で再復元」は、登録武器ごとの5枠系統を維持したままII・III・EX等だけを再抽選します。": ["Amend (Keep Bonuses) preserves each registered weapon's five bonus types and rerolls only II, III, EX, and similar tiers.", "「保留加成組合並再次復原強化」會維持各把已登錄武器的5格系統，只重新抽選II、III、EX等階級。"],
  "「ボーナスを同じ構成で再復元」の未来は武器一覧で比較します": ["Compare Amend (Keep Bonuses) forecasts in the registered weapons table.", "請在已登錄武器一覽表中比較「保留加成組合並再次復原強化」的未來結果。"],
  "Ⅱ・Ⅲ・EXまで含めて、欲しいボーナスを順不同で指定します。": ["Specify desired bonuses, including II, III, and EX tiers, in any order.", "以順序不限指定包含Ⅱ、Ⅲ與EX階級的目標加成。"],
  "5枠すべて選択してください": ["Select all five slots", "請選擇全部5格"],
  "5枠の現在構成を入力してください。": ["Enter the current five-slot composition.", "請輸入目前的5格組合。"],
  "先にEX厳選する武器を登録してください。": ["Register a weapon for EX farming first.", "請先登錄要嚴選EX的武器。"],
  "武器登録待ち": ["Waiting for weapon registration", "等待登錄武器"],
  "ボウガンには属性系を設定できません。": ["Element bonuses cannot be assigned to bowguns.", "弩槍不可設定屬性系。"],
  "弓には斬れ味・装填系を設定できません。": ["Sharpness / Ammo bonuses cannot be assigned to bows.", "弓不可設定銳利度／裝填系。"],
  "無属性武器には属性系を設定できません。": ["Element bonuses cannot be assigned to non-element weapons.", "無屬性武器不可設定屬性系。"],
  "属性系は合計4枠までです。": ["Element bonuses are limited to four slots total.", "屬性系合計最多4格。"],
  "斬れ味・装填系は合計2枠までです。": ["Sharpness / Ammo bonuses are limited to two slots total.", "銳利度／裝填系合計最多2格。"],
  "装填": ["Ammo", "裝填"],
  "装填数": ["Ammo Capacity", "裝填數"],
  "装填数強化 +1": ["Ammo Capacity Boost +1", "裝填數強化 +1"],
  "装填系": ["Ammo", "裝填系"],
  "斬れ味系": ["Sharpness", "銳利度系"],
  "候補を探索しています…": ["Searching for candidates…", "正在搜尋候選…"],
  "状態コード読込": ["State Code Loaded", "已讀取狀態代碼"],
  "現在の状態": ["Current State", "目前狀態"],
  "この状態を使用": ["Use This State", "使用此狀態"],
  "入力した値を現在のセーブ状態に設定しました。空欄のカウンターは未特定として扱います。": ["The entered values are now the current save state. Blank counters remain unknown.", "已將輸入值設為目前的存檔狀態。留白的計數器視為尚未確定。"],
  "入力した基準seedと復元ボーナスカウンターを0地点として予測しました。": ["Forecasting with the entered base seed and Bonus Counter as origin 0.", "已將輸入的基準seed與復原加成計數器設為0點進行預測。"],
  "入力した基準seedとスキルカウンターを0地点として予測しました。": ["Forecasting with the entered base seed and Skill Counter as origin 0.", "已將輸入的基準seed與技能計數器設為0點進行預測。"],
  "状態を読み込みました。基準seedと2つのカウンターを引き継いでいます。": ["State loaded. The base seed and both counters were restored.", "已讀取狀態，並繼承基準seed與兩個計數器。"],
  "状態を読み込みました。基準seedと復元ボーナスカウンターを引き継いでいます。": ["State loaded. The base seed and Bonus Counter were restored.", "已讀取狀態，並繼承基準seed與復原加成計數器。"],
  "セーブ状態コードは GSF2-B基準seed-G復元カウンター-Sスキルカウンター、またはGSF1形式で入力してください。": ["Enter a save-state code in GSF2-B<base seed>-G<bonus counter>-S<skill counter> or GSF1 format.", "請輸入GSF2-B<基準seed>-G<復原計數器>-S<技能計數器>或GSF1格式的存檔狀態代碼。"],
  "状態コード内の基準seedが範囲外です。": ["The base seed in the state code is out of range.", "狀態代碼中的基準seed超出範圍。"],
  "状態コード内の復元ボーナスカウンターが範囲外です。": ["The Bonus Counter in the state code is out of range.", "狀態代碼中的復原加成計數器超出範圍。"],
  "状態コード内のスキルカウンターが範囲外です。": ["The Skill Counter in the state code is out of range.", "狀態代碼中的技能計數器超出範圍。"],
  "保存後の内部位置が対応範囲を超えました。": ["The post-save internal position exceeds the supported range.", "存檔後的內部位置超出支援範圍。"],
  "保存後のスキルカウンターが対応範囲を超えました。": ["The post-save Skill Counter exceeds the supported range.", "存檔後的技能計數器超出支援範圍。"],
  "基準seedまたはスキルカウンターが特定されていません。": ["The base seed or Skill Counter has not been identified.", "基準seed或技能計數器尚未確定。"],
  "抽選結果を1回以上入力してください。": ["Enter at least one roll result.", "請輸入至少1次抽選結果。"],
  "スキル再付与結果を1回以上入力してください。": ["Enter at least one Reset Skills result.", "請輸入至少1次技能重新附加結果。"],
  "内部位置の開始は終了以下にしてください。": ["The starting internal position must not exceed the ending position.", "內部位置的開始值不得大於結束值。"],
  "seed開始は終了以下にしてください。": ["The starting seed must not exceed the ending seed.", "seed開始值不得大於結束值。"],
  "スキル内部位置の開始は終了以下にしてください。": ["The starting Skill Counter candidate must not exceed the ending candidate.", "技能內部位置的開始值不得大於結束值。"],
  "表示する回数は1〜10,000の整数で入力してください。": ["Enter the number of rolls as an integer from 1 to 10,000.", "顯示次數請輸入1～10,000的整數。"],
  "比較表の表示回数は1〜10,000の整数で入力してください。": ["Enter the comparison row count as an integer from 1 to 10,000.", "比較表顯示次數請輸入1～10,000的整數。"],
  "スキルの表示回数は1〜10,000の整数で入力してください。": ["Enter the number of skill rolls as an integer from 1 to 10,000.", "技能顯示次數請輸入1～10,000的整數。"],
  "先に基準seedを検索するか、未来予測タブで基準seedを入力してください。": ["Search for the base seed first, or enter it in a Forecast tab.", "請先搜尋基準seed，或在未來預測分頁中輸入基準seed。"],
  "一致するスキルカウンターがありません。武器種・属性・入力順を確認し、必要なら探索範囲を広げてください。": ["No matching Skill Counter was found. Check the weapon type, element, and input order, then increase the range if needed.", "找不到符合的技能計數器。請確認武器種類、屬性與輸入順序，必要時擴大搜尋範圍。"],
  "観測したスキル結果と特定位置の先頭が一致しません。": ["The observed skill results do not match the start of the identified position.", "觀測到的技能結果與已確定位置的開頭不一致。"],
  "観測結果と予測の先頭が一致しません。武器種・属性・候補を確認してください。": ["The observed results do not match the start of the forecast. Check the weapon type, element, and candidate.", "觀測結果與預測開頭不一致。請確認武器種類、屬性與候選。"],
  "EX厳選する武器の現在5枠構成を入力してください。": ["Enter the current five-slot composition of the weapon being farmed for EX.", "請輸入要嚴選EX武器目前的5格組合。"],
  "指定した構成は表示範囲内にありません。表示回数を増やしてください。": ["The specified composition is not in the displayed range. Increase the number of rolls.", "指定組合不在顯示範圍內，請增加顯示次數。"],
  "指定したグループ・シリーズ条件に合う結果は表示範囲内にありません。表示回数を増やすか条件を変更してください。": ["No result in the displayed range matches the selected Group / Series conditions. Increase the number of rolls or change the conditions.", "顯示範圍內沒有符合指定群組／系列條件的結果。請增加顯示次數或更改條件。"],
  "CSVへ出力できる復元ボーナス未来予測の結果がありません。": ["There are no Bonus Forecast results available for CSV export.", "沒有可匯出CSV的復原加成未來預測結果。"],
  "CSVへ出力できるスキル未来予測の結果がありません。": ["There are no Skill Forecast results available for CSV export.", "沒有可匯出CSV的技能未來預測結果。"],
  "この武器種・属性は登録済みです。EX未厳選の別武器は「ボーナスを同じ構成で再復元」を選んでから登録してください。": ["This weapon type and element are already registered. To add another weapon awaiting EX farming, select Amend (Keep Bonuses) first.", "此武器種類與屬性已登錄。若要加入另一把尚未嚴選EX的武器，請先選擇「保留加成組合並再次復原強化」。"],
  "同じ表示名が登録済みです。別の名前を入力してください。": ["That display name is already registered. Enter a different name.", "此顯示名稱已登錄，請輸入其他名稱。"],
  "同じ武器種・属性の別武器には、区別できる表示名を入力してください。": ["Give separate weapons with the same type and element distinct display names.", "相同武器種類與屬性的不同武器，請輸入可區分的顯示名稱。"],
  "通常アーティア未来予測": ["Base Artian Forecast", "一般機械武器未來預測"],
  "通常アーティアカウンター特定": ["Find Base Artian Counter", "確定一般機械武器計數器"],
  "系統構成は、通常アーティアから": ["Start category layouts with base Artian", "加成種類組合請先從一般機械武器開始"],
  "攻撃×5、攻撃×4＋斬れ味×1、属性×4＋斬れ味×1は、「ボーナスをリセットして再復元」より通常アーティアの方が効率よく狙えます。まず通常アーティア未来予測を確認してください。": ["For 5× Attack, 4× Attack + 1× Sharpness, or 4× Element + 1× Sharpness, Base Artian is more efficient than Reset Bonuses and Restore Again. Check Base Artian Forecast first.", "攻擊×5、攻擊×4＋銳利度×1、屬性×4＋銳利度×1，用一般機械武器會比「重置加成並再次復原強化」更有效率。請先查看一般機械武器未來預測。"],
  "具体的な確率差は、": ["For the exact probability difference, ", "若要查看具體機率差異，"],
  "使い方のTIPで確認できます": ["see the guide tip", "請查看使用方法中的TIP"],
  "通常アーティア向きの構成例": ["Example builds suited to base Artian", "適合一般機械武器的組合範例"],
  "通常アーティア向き": ["Best for base Artian", "一般機械武器優先"],
  "攻撃×5": ["Attack ×5", "攻擊×5"],
  "攻撃×4＋斬れ味×1": ["Attack ×4 + Sharpness ×1", "攻擊×4＋銳利度×1"],
  "属性×4＋斬れ味×1": ["Element ×4 + Sharpness ×1", "屬性×4＋銳利度×1"],
  "通常アーティア未来予測を開く": ["Open Base Artian Forecast", "開啟一般機械武器未來預測"],
  "このカウンターで未来予測へ": ["Forecast from This Counter", "使用此計數器進行未來預測"],
  "カウンターを特定する": ["Find the Counter", "確定計數器"],
  "系統構成だけを狙うなら、通常アーティアが近道": ["For bonus-type layouts alone, base Artian is the shortcut", "只鎖定加成種類組合時，一般機械武器是捷徑"],
  "EXボーナスやスキルが目的でなければ、攻撃×5、攻撃×4＋斬れ味×1、属性×4＋斬れ味×1は、まず通常アーティアで探すのがおすすめです。": ["If EX bonuses and skills are not your goal, start by searching base Artian for Attack ×5, Attack ×4 + Sharpness ×1, or Element ×4 + Sharpness ×1.", "若目標不是EX加成或技能，建議先用一般機械武器搜尋攻擊×5、攻擊×4＋銳利度×1或屬性×4＋銳利度×1。"],
  "属性・状態異常の近接武器／5枠の順序は不問": ["Elemental or status melee weapons / five slots in any order", "屬性或異常狀態近戰武器／5格順序不限"],
  "通常アーティアとゴグマの構成別確率比較": ["Build probability comparison between base Artian and Gogma", "一般機械武器與巨戟武器的組合機率比較"],
  "狙う構成": ["Target layout", "目標組合"],
  "通常アーティア": ["Base Artian", "一般機械武器"],
  "ゴグマ「ボーナスをリセットして再復元」": ["Gogma: Amend (Reset Bonuses)", "巨戟武器「重置加成並再次復原強化」"],
  "属性×4＋斬れ味×1": ["Element ×4 + Sharpness ×1", "屬性×4＋銳利度×1"],
  "約0.5208%": ["About 0.5208%", "約0.5208%"],
  "約0.01151%": ["About 0.01151%", "約0.01151%"],
  "約0.4883%": ["About 0.4883%", "約0.4883%"],
  "約0.3265%": ["About 0.3265%", "約0.3265%"],
  "約0.09766%": ["About 0.09766%", "約0.09766%"],
  "約0.02496%": ["About 0.02496%", "約0.02496%"],
  "平均 約192本に1本": ["Average: 1 in about 192 weapons", "平均約每192把出現1把"],
  "平均 約8,691回に1回": ["Average: 1 in about 8,691 rolls", "平均約每8,691次出現1次"],
  "平均 約205本に1本": ["Average: 1 in about 205 weapons", "平均約每205把出現1把"],
  "平均 約306回に1回": ["Average: 1 in about 306 rolls", "平均約每306次出現1次"],
  "平均 約1,024本に1本": ["Average: 1 in about 1,024 weapons", "平均約每1,024把出現1把"],
  "平均 約4,007回に1回": ["Average: 1 in about 4,007 rolls", "平均約每4,007次出現1次"],
  "約45倍出やすい": ["About 45× more likely", "約容易出現45倍"],
  "約1.5倍出やすい": ["About 1.5× more likely", "約容易出現1.5倍"],
  "約3.9倍出やすい": ["About 3.9× more likely", "約容易出現3.9倍"],
  "系統だけが一致する理論上の確率です。": ["These are theoretical probabilities for matching bonus types only.", "以上是僅要求加成種類一致的理論機率。"],
  "基準seedと作成カウンターを設定してください": ["Set the base seed and forge counter", "請設定基準seed與生產計數器"],
  "レア8専用": ["Rarity 8 only", "僅限稀有度8"],
  "武器種ごとに特定": ["Find for each weapon type", "依武器種類分別確定"],
  "通常アーティアの作成カウンターは武器種ごとに別管理です。同じ武器種であれば、無属性・属性・状態異常で共通のカウンターを使用します。": ["Base Artian forge counters are tracked separately for each weapon type. Non-elemental, elemental, and status weapons of the same type share one counter.", "一般機械武器的生產計數器會依武器種類分別管理。同一武器種類的無屬性、屬性與異常狀態武器共用同一個計數器。"],
  "通常アーティアの作成カウンター": ["Base Artian forge counters", "一般機械武器生產計數器"],
  "武器種ごとに別のカウンターを使用します。同じ武器種の無属性・属性・状態異常では共通です。": ["Each weapon type uses a separate counter. Non-elemental, elemental, and status weapons of the same type share that counter.", "每種武器各自使用不同的計數器；同一武器種類的無屬性、屬性與異常狀態武器共用該計數器。"],
  "通常アーティア武器の作成カウンターは、武器種ごとに別管理です。同じ武器種であれば、無属性・属性・状態異常で共通のカウンターを使用します。レア8武器を1本生産すると、その武器種のカウンターだけが1つ進みます。": ["Base Artian forge counters are tracked separately for each weapon type. Non-elemental, elemental, and status weapons of the same type share one counter. Forging one rarity 8 weapon advances only that weapon type's counter.", "一般機械武器的生產計數器會依武器種類分別管理。同一武器種類的無屬性、屬性與異常狀態武器共用同一個計數器。生產1把稀有度8武器時，只有該武器種類的計數器會前進1。"],
  "共通の基準seed": ["Shared base seed", "共用基準seed"],
  "上部の現在のセーブ状態と共通": ["Shared with Current Save State above", "與上方目前存檔狀態共用"],
  "選択中の作成カウンター": ["Selected forge counter", "目前選擇的生產計數器"],
  "武器種別の作成カウンター": ["Forge counters by weapon type", "各武器種類的生產計數器"],
  "属性・無属性で共通（レア8）": ["Shared by elemental and non-elemental weapons (Rarity 8)", "屬性與無屬性共用（稀有度8）"],
  "武器種ごとに設定（レア8）": ["Set for each weapon type (Rarity 8)", "依武器種類設定（稀有度8）"],
  "予測する通常アーティア武器": ["Base Artian weapon to forecast", "要預測的一般機械武器"],
  "観測した通常アーティア武器": ["Observed Base Artian weapon", "觀測的一般機械武器"],
  "属性の有無": ["Element", "是否有屬性"],
  "属性・状態異常": ["Element / Status", "屬性／異常狀態"],
  "対象レア度": ["Target rarity", "目標稀有度"],
  "レア8（固定）": ["Rarity 8 (Fixed)", "稀有度8（固定）"],
  "現在の作成カウンター": ["Current forge counter", "目前生產計數器"],
  "作成カウンター": ["Forge Counter", "生產計數器"],
  "表示する本数": ["Weapons to display", "顯示武器數"],
  "このカウンターで予測": ["Forecast from this counter", "從此計數器預測"],
  "作成結果からカウンターを特定": ["Find the counter from forge results", "從生產結果確定計數器"],
  "上で選んだ武器種・属性の有無をそろえてレア8武器を連続生産し、毎回の復元強化5枠を入力します。確認後に元の状態へ戻す場合は、セーブせずにゲームを終了してください。": ["Forge consecutive rarity 8 weapons using the weapon type and element setting selected above, then enter all five reinforcement slots for each result. To return to the original state, quit without saving.", "依照上方選擇的武器種類與屬性設定，連續生產稀有度8武器，並輸入每次復原強化的5格結果。若要回到原本狀態，請不要存檔並結束遊戲。"],
  "作成結果を1回追加": ["Add one forge result", "新增1次生產結果"],
  "作成カウンターを検索": ["Search forge counter", "搜尋生產計數器"],
  "復元ボーナス予測結果": ["Reinforcement Bonus Forecast", "復原加成預測結果"],
  "現在の作成カウンターを入力するか、下の作成結果から検索すると、ここに各武器の復元ボーナス5枠を表示します。": ["Enter the current forge counter or find it from the forge results below. The five reinforcement bonus slots for each weapon will appear here.", "請輸入目前生產計數器，或從下方生產結果搜尋。每把武器的5格復原加成會顯示在這裡。"],
  "希望する復元ボーナス": ["Desired reinforcement bonuses", "希望的復原加成"],
  "5枠を順不同で指定します。指定なしを残した枠は条件に含めません。": ["Choose up to five slots in any order. Slots left as Any are not included in the filter.", "可不分順序指定最多5格；保留為「不指定」的格子不列入條件。"],
  "指定した復元ボーナス構成は表示範囲内にありません。表示する本数を増やすか条件を変更してください。": ["The specified reinforcement bonus composition is not in the displayed range. Display more weapons or change the filter.", "顯示範圍內沒有指定的復原加成組合。請增加顯示武器數或變更條件。"],
  "「ここを0にする」は、ゲーム内でその本数まで生産してセーブした場合に使用してください。": ["Use “Set as 0” only after forging through that weapon and saving in game.", "只有在遊戲中生產到該把武器並存檔後，才使用「設為0」。"],
  "何本先": ["Weapons ahead", "幾把之後"],
  "作成前カウンター": ["Counter before forging", "生產前計數器"],
  "保存後の作成カウンター": ["Forge counter after saving", "存檔後的生產計數器"],
  "基準seedを先に特定してください": ["Identify the base seed first", "請先確定基準seed"],
  "作成カウンターを入力または検索してください": ["Enter or search for the forge counter", "請輸入或搜尋生產計數器"],
  "属性・状態異常近接は、攻撃・属性・斬れ味・会心から抽選されます。": ["Elemental and status melee weapons roll Attack, Element, Sharpness, and Affinity.", "屬性與異常狀態近戰武器會從攻擊、屬性、銳利度與會心中抽選。"],
  "無属性近接は、攻撃・斬れ味・会心から抽選されます。": ["Non-element melee weapons roll Attack, Sharpness, and Affinity.", "無屬性近戰武器會從攻擊、銳利度與會心中抽選。"],
  "属性・状態異常弓は、攻撃・属性・会心から抽選されます。": ["Elemental and status Bows roll Attack, Element, and Affinity.", "屬性與異常狀態弓會從攻擊、屬性與會心中抽選。"],
  "無属性弓は、攻撃・会心から抽選されます。": ["Non-element Bows roll Attack and Affinity.", "無屬性弓會從攻擊與會心中抽選。"],
  "ボウガンは、攻撃・装填数・会心から抽選されます。": ["Bowguns roll Attack, Ammo Capacity, and Affinity.", "弩槍會從攻擊、裝填數與會心中抽選。"],
  "この武器種はレア8の実機結果と一致を確認済みです。": ["This weapon type has been verified against in-game rarity 8 results.", "此武器種類已確認與稀有度8的遊戲實測結果一致。"],
  "この武器種は実機一致を確認した共通式から予測します。個別の確認は未完了です。": ["This weapon type uses the formula verified in game; this specific type has not yet been checked individually.", "此武器種類使用已在遊戲中確認一致的共通公式；尚未逐一確認此特定武器種類。"],
  "基準seedを先に特定するか、上部の現在のセーブ状態から手入力してください。": ["Identify the base seed first or enter it manually in Current Save State above.", "請先確定基準seed，或在上方目前存檔狀態中手動輸入。"],
  "現在の作成カウンターは0〜1,000,000の整数で入力してください。": ["Enter the current forge counter as an integer from 0 to 1,000,000.", "目前生產計數器請輸入0～1,000,000的整數。"],
  "表示する本数は1〜10,000の整数で入力してください。": ["Enter the number of weapons to display as an integer from 1 to 10,000.", "顯示武器數請輸入1～10,000的整數。"],
  "保存値": ["saved value", "已保存數值"],
  "作成結果を1回以上入力してください。": ["Enter at least one forge result.", "請輸入至少1次生產結果。"],
  "入力した5枠はゲーム内の上限を超えています。入力内容を確認してください。": ["The five entered slots exceed an in-game limit. Check the input.", "輸入的5格超出遊戲內上限，請確認輸入內容。"],
  "選択した武器種・属性では出ない強化が含まれています。入力内容を確認してください。": ["The input includes a bonus that cannot appear for the selected weapon type and element. Check the input.", "輸入內容包含所選武器種類與屬性不會出現的強化，請確認輸入。"],
  "カウンター候補は0〜1,000,000の範囲で、開始を終了以下にしてください。": ["Use a counter range from 0 to 1,000,000 with the start no greater than the end.", "計數器候選範圍請設為0～1,000,000，且開始值不得大於結束值。"],
  "候補を特定できませんでした。入力内容と探索範囲を確認してください。": ["No candidate was found. Check the input and search range.", "找不到候選。請確認輸入內容與搜尋範圍。"],
  "候補が100件以上あります。作成結果を追加して絞り込んでください。": ["There are at least 100 candidates. Add more forge results to narrow them down.", "候選至少有100件。請新增生產結果以縮小範圍。"],
};

const ALL_TEXT = { ...OFFICIAL_TERMS, ...UI_TEXT };

const KO_TEXT = {
  "大剣": "대검",
  "片手剣": "한손검",
  "双剣": "쌍검",
  "太刀": "태도",
  "ハンマー": "해머",
  "狩猟笛": "수렵피리",
  "ランス": "랜스",
  "ガンランス": "건랜스",
  "スラッシュアックス": "슬래시액스",
  "チャージアックス": "차지액스",
  "操虫棍": "조충곤",
  "弓": "활",
  "ヘビィボウガン": "헤비보우건",
  "ライトボウガン": "라이트보우건",
  "無属性": "무속성",
  "火属性": "불속성",
  "水属性": "물속성",
  "雷属性": "번개속성",
  "氷属性": "얼음속성",
  "龍属性": "용속성",
  "毒属性": "독속성",
  "麻痺属性": "마비속성",
  "睡眠属性": "수면속성",
  "爆破属性": "폭파속성",
  "基礎攻撃力強化": "기초 공격력 강화",
  "会心率強化": "회심률 강화",
  "属性強化": "속성 강화",
  "斬れ味強化": "예리도 강화",
  "装填数強化": "장전 수 강화",
  "攻撃": "공격력",
  "会心": "회심",
  "属性": "속성",
  "斬れ味": "예리도",
  "装填": "장전",
  "装填数": "장전 수",
  "武器の属性": "무기 속성",
  "内部位置の開始": "내부 위치 시작",
  "内部位置の終了": "내부 위치 종료",
  "seed開始": "시드 시작",
  "seed終了": "시드 종료",
  "セーブ状態": "저장 데이터 상태",
  "スキル内部位置の開始": "스킬 내부 위치 시작",
  "スキル内部位置の終了": "스킬 내부 위치 종료",
  "現在のセーブ状態": "현재 저장 데이터 상태",
  "未特定": "미확인",
  "基準seed": "기준 시드",
  "復元ボーナスカウンター": "복원 보너스 카운터",
  "スキルカウンター": "스킬 카운터",
  "検索または手入力が必要": "검색하거나 직접 입력해야 합니다",
  "スキル結果から特定": "스킬 결과로 확인",
  "メモ推奨": "별도 기록 권장",
  "基準seed・各カウンターを手入力で設定": "기준 시드 및 카운터 직접 설정",
  "未特定なら空欄": "모르면 비워 두세요",
  "現在の状態に設定": "현재 상태로 설정",
  "セーブ状態コードで引き継ぐ": "저장 상태 코드로 가져오기",
  "セーブ状態コード": "저장 상태 코드",
  "状態を読み込む": "상태 불러오기",
  "機能を選択": "기능 선택",
  "使い方": "사용 방법",
  "seed・復元カウンター検索": "시드·복원 카운터 검색",
  "スキルカウンター特定": "스킬 카운터 확인",
  "復元ボーナス未来予測": "복원 보너스 예측",
  "スキル未来予測": "스킬 예측",
  "保存しました": "저장했습니다",
  "EX厳選用に保存しました": "EX 선별용으로 저장했습니다",
  "通知を閉じる": "알림 닫기",
  "使用手順": "사용 순서",
  "開始": "시작",
  "中止": "중지",
  "検索結果": "검색 결과",
  "待機中": "대기 중",
  "進捗": "진행 상황",
  "経過時間": "경과 시간",
  "抽選結果を1回追加": "추첨 결과 1회 추가",
  "最後の1回を削除": "마지막 결과 삭제",
  "基準seedとカウンターを検索": "기준 시드와 카운터 검색",
  "スキル結果を1回追加": "스킬 결과 1회 추가",
  "この状態で予測": "이 상태로 예측",
  "予測する武器種": "예측할 무기 종류",
  "予測する属性": "예측할 속성",
  "希望ボーナス": "원하는 보너스",
  "一致結果だけ表示": "일치하는 결과만 표시",
  "何回先": "몇 회 후",
  "保存後の状態": "저장 후 상태",
  "1枠目": "첫 번째 슬롯",
  "2枠目": "두 번째 슬롯",
  "3枠目": "세 번째 슬롯",
  "4枠目": "네 번째 슬롯",
  "5枠目": "다섯 번째 슬롯",
  "グループスキル": "그룹 스킬",
  "シリーズスキル": "시리즈 스킬",
  "カウンター位置": "카운터 위치",
  "シリーズ群との条件": "시리즈·그룹 조건",
  "AND（両方一致）": "AND(둘 다 일치)",
  "OR（どちらか一致）": "OR(하나만 일치)",
  "選択してください": "선택하세요",
  "指定なし": "지정 안 함",
  "シリーズを選択": "시리즈 선택",
  "グループを選択": "그룹 선택",
  "系統を選択": "계열 선택",
  "現在構成を入力": "현재 구성 입력",
  "コード": "코드",
  "ここを0にする": "이 위치를 0으로 설정",
  "この位置を新しい0にする": "이 위치를 새로운 0으로 설정",
  "この構成でEX厳選へ": "이 구성으로 EX 선별하기",
  "実測一致": "실측 결과 일치",
  "探索中": "검색 중",
  "完了": "완료",
  "エラー": "오류",
  "未来を計算中": "예측 계산 중",
  "予測エラー": "예측 오류",
  "比較表を計算中": "비교표 계산 중",
  "予測対象を登録してください": "예측 대상을 등록하세요",
  "スキルカウンターを探索中": "스킬 카운터 검색 중",
  "位置未特定": "위치 미확인",
  "スキル未来を計算中": "스킬 예측 계산 중",
  "検索結果から設定": "검색 결과에서 설정",
  "手入力から設定": "직접 입력으로 설정",
  "状態コードから設定": "상태 코드에서 설정",
  "予測結果から設定": "예측 결과에서 설정",
  "指定しない": "지정하지 않음",
  "復元": "복원",
  "スキル": "스킬",
  "予測結果を表示するとCSVへ出力できます。": "예측 결과를 표시하면 CSV로 내보낼 수 있습니다.",
  "通常アーティア未来予測": "일반 아티아 예측",
  "通常アーティアカウンター特定": "일반 아티아 카운터 확인",
  "通常アーティア": "일반 아티아",
  "基準seedと作成カウンターを設定してください": "기준 시드와 제작 카운터를 설정하세요",
  "レア8専用": "레어도 8 전용",
  "武器種ごとに特定": "무기 종류별로 확인",
  "現在の作成カウンター": "현재 제작 카운터",
  "作成カウンター": "제작 카운터",
  "表示する本数": "표시할 무기 수",
  "このカウンターで予測": "이 카운터부터 예측",
  "作成結果からカウンターを特定": "제작 결과로 카운터 확인",
  "作成結果を1回追加": "제작 결과 1회 추가",
  "作成カウンターを検索": "제작 카운터 검색",
  "復元ボーナス予測結果": "복원 보너스 예측 결과",
  "希望する復元ボーナス": "원하는 복원 보너스",
  "何本先": "몇 자루 후",
  "作成前カウンター": "제작 전 카운터",
  "保存後の作成カウンター": "저장 후 제작 카운터",
  "保存値": "저장된 값",
  "作成結果を1回以上入力してください。": "제작 결과를 1회 이상 입력하세요.",
  "基準seedとスキルカウンターを入力してください": "기준 시드와 스킬 카운터를 입력하세요.",
  "巨戟アーティア武器の抽選結果を予測します。": "거극 아티아 무기의 추첨 결과를 예측합니다.",
  "基準seedと2つのカウンターはこのブラウザに自動保存されます。ブラウザのデータ削除や端末変更に備え、セーブ状態コードも別途控えてください。": "기준 시드와 두 카운터는 이 브라우저에 자동 저장됩니다. 브라우저 데이터 삭제나 기기 변경에 대비해 저장 상태 코드도 따로 보관하세요.",
  "すでに値が分かっている場合は、検索せずに現在のセーブ状態へ設定できます。 分からないカウンターは空欄のままにできます。": "값을 이미 알고 있다면 검색하지 않고 현재 저장 상태에 바로 설정할 수 있습니다. 모르는 카운터는 비워 두어도 됩니다.",
  "状態コードは基準seedと特定済みカウンターをまとめた、このツール専用の引き継ぎコードです。": "상태 코드는 기준 시드와 확인된 카운터를 하나로 묶은 이 도구 전용 데이터 이전 코드입니다.",
  "基準seedと2つのカウンター": "기준 시드와 두 카운터",
  "セーブ固有seed＋2つの保存位置": "저장 데이터 고유 시드 + 두 개의 저장 위치",
  "基準seedはセーブデータ固有の値です。復元ボーナスとスキルの抽選は同じ基準seedを使い、 それぞれの現在位置は「復元ボーナスカウンター」と「スキルカウンター」として別々に保存されます。": "기준 시드는 저장 데이터마다 고유한 값입니다. 복원 보너스와 스킬 추첨은 같은 기준 시드를 사용하지만, 현재 위치는 '복원 보너스 카운터'와 '스킬 카운터'로 각각 따로 저장됩니다.",
  "このセーブデータに固有・保存される共通キー": "이 저장 데이터에 고유하게 저장되는 공통 키",
  "基準seed 86,315,169（例）": "기준 시드 86,315,169(예시)",
  "武器種・属性を組み合わせて、その組み合わせ専用の抽選列を作ります（結果例：火属性スラッシュアックス）": "무기 종류와 속성을 조합해 해당 조합 전용 추첨 순서를 만듭니다(결과 예시: 불속성 슬래시액스).",
  "復元ボーナス抽選列": "복원 보너스 추첨 순서",
  "シリーズ・グループスキル抽選列": "시리즈·그룹 스킬 추첨 순서",
  "セーブデータに保存": "저장 데이터에 저장",
  "復元専用の現在位置": "복원 전용 현재 위치",
  "スキル専用の現在位置": "스킬 전용 현재 위치",
  "復元ボーナスを1回抽選すると、このカウンターだけが1つ進みます。": "복원 보너스를 한 번 추첨하면 이 카운터만 1 증가합니다.",
  "スキルを1回再付与すると、このカウンターだけが1つ進みます。": "스킬을 한 번 재부여하면 이 카운터만 1 증가합니다.",
  "復元ボーナスカウンターが進む例": "복원 보너스 카운터가 증가하는 예",
  "スキルカウンターが進む例": "스킬 카운터가 증가하는 예",
  "抽選前": "추첨 전",
  "再付与前": "재부여 전",
  "カウンター 480": "카운터 480",
  "カウンター 481": "카운터 481",
  "カウンター 482": "카운터 482",
  "カウンター 33": "카운터 33",
  "カウンター 34": "카운터 34",
  "カウンター 35": "카운터 35",
  "1回抽選": "1회 추첨",
  "さらに1回抽選": "한 번 더 추첨",
  "1回抽選した後": "1회 추첨 후",
  "2回抽選した後": "2회 추첨 후",
  "1回再付与": "1회 재부여",
  "さらに1回再付与": "한 번 더 재부여",
  "1回再付与した後": "1회 재부여 후",
  "2回再付与した後": "2회 재부여 후",
  "武器種・属性を変えると結果は変わりますが、カウンターは全武器で共有されます。 表示した結果は仕組みを説明する例です。「ボーナスをリセットして再復元」と「スキル再付与」は、同じ武器種・属性なら武器個体が違っても同じ結果です。「ボーナスを同じ構成で再復元」は各武器の現在5枠構成も使います。": "무기 종류와 속성을 바꾸면 결과는 달라지지만 카운터는 모든 무기가 공유합니다. 화면의 결과는 작동 방식을 설명하기 위한 예시입니다. '보너스를 초기화하고 다시 복원'과 '스킬 재부여'는 무기 개체가 달라도 무기 종류와 속성이 같으면 결과가 같습니다. '같은 구성으로 보너스 다시 복원'은 각 무기의 현재 5개 슬롯 구성도 사용합니다.",
  "検索で基準seed・復元カウンターを特定": "검색으로 기준 시드·복원 카운터 확인",
  "結果からスキルカウンターを特定": "결과로 스킬 카운터 확인",
  "未来予測から欲しい結果を採用": "미래 예측에서 원하는 결과 선택",
  "「ボーナスをリセットして再復元」の直前でセーブします。": "'보너스를 초기화하고 다시 복원'하기 직전에 저장합니다.",
  "同じ武器で「ボーナスをリセットして再復元」を連続6回行い、各回の5枠を記録します。": "같은 무기로 '보너스를 초기화하고 다시 복원'을 6회 연속 실행하고 매회 5개 슬롯을 기록합니다.",
  "セーブせずにゲームを終了し、「seed・復元カウンター検索」タブへ入力します。": "저장하지 않고 게임을 종료한 다음 '시드·복원 카운터 검색' 탭에 결과를 입력합니다.",
  "同じ元セーブをロードします。": "같은 원본 저장 데이터를 불러옵니다.",
  "同じ武器で「スキル再付与」を連続2回以上行い、シリーズ・グループスキルを記録します。": "같은 무기로 '스킬 재부여'를 2회 이상 연속 실행하고 시리즈·그룹 스킬을 기록합니다.",
  "セーブせずにゲームを終了し、「スキルカウンター特定」タブへ入力します。": "저장하지 않고 게임을 종료한 다음 '스킬 카운터 확인' 탭에 결과를 입력합니다.",
  "「復元ボーナス未来予測」または「スキル未来予測」タブで、狙う武器種・属性を登録します。": "'복원 보너스 예측' 또는 '스킬 예측' 탭에서 원하는 무기 종류와 속성을 등록합니다.",
  "ゲーム内で再復元またはスキル再付与を行い、欲しい結果が出る「○回先」まで進めます。": "게임에서 다시 복원하거나 스킬을 재부여해 원하는 결과가 나오는 '○회 후'까지 진행합니다.",
  "欲しい結果を確認して採用し、セーブします。": "원하는 결과를 확인하고 선택한 뒤 저장합니다.",
  "その行の「ここを0にする」を押すと、セーブした位置から続きを予測できます。": "해당 행의 '여기를 0으로 설정'을 누르면 저장한 위치부터 이어서 예측할 수 있습니다.",
  "複数武器を比較して、効率よく厳選する": "여러 무기를 비교해 효율적으로 선별하기",
  "スキルカウンターは全武器で共有されます。先に複数の武器種・属性を登録し、欲しい結果が出る位置をまとめて確認すると、素材と時間を節約できます。": "스킬 카운터는 모든 무기가 공유합니다. 여러 무기 종류와 속성을 미리 등록해 원하는 결과가 나오는 위치를 한 번에 비교하면 소재와 시간을 절약할 수 있습니다.",
  "スキル未来予測の出力例": "스킬 예측 결과 예시",
  "最初の0から": "최초 0부터",
  "龍太刀": "용속성 태도",
  "火太刀": "불속성 태도",
  "20回先": "20회 후",
  "44回先": "44회 후",
  "ここで採用・セーブ": "여기서 선택·저장",
  "次に採用・セーブ": "다음 결과 선택·저장",
  "別の結果": "다른 결과",
  "素材を節約する厳選手順": "소재를 절약하는 선별 순서",
  "2武器を登録": "무기 2개 등록",
  "龍太刀・火太刀を同じ0地点から比較": "용속성 태도와 불속성 태도를 같은 0 지점에서 비교",
  "20回進める": "20회 진행",
  "龍太刀を採用": "용속성 태도 선택",
  "黒蝕竜の力＋ヌシの魂でセーブ": "흑식룡의 힘 + 주인의 혼으로 저장",
  "新しい0地点": "새로운 0 지점",
  "「ここを0にする」": "'여기를 0으로 설정'",
  "最初の44回先は、ここから24回先": "처음의 44회 후 결과는 여기서부터 24회 후입니다.",
  "24回進める": "24회 진행",
  "火太刀を採用": "불속성 태도 선택",
  "雷顎竜の闘志＋ヌシの魂でセーブ": "뇌악룡의 투지 + 주인의 혼으로 저장",
  "抽選するたびにカウンターは進みます。観測後にセーブすると進んだ位置が保存されるため、元の状態に戻す場合はセーブせずにゲームを終了してください。": "추첨할 때마다 카운터가 증가합니다. 결과를 확인한 뒤 저장하면 증가한 위치가 저장되므로 원래 상태로 돌아가려면 저장하지 말고 게임을 종료하세요.",
  "基準seed＋復元ボーナスカウンター検索": "기준 시드 + 복원 보너스 카운터 검색",
  "スラアク入力例": "슬래시액스 입력 예시",
  "弓入力例": "활 입력 예시",
  "ヘビィ入力例": "헤비보우건 입력 예시",
  "セーブ地点から連続して確認した復元ボーナスを入力し、基準seedとその時点の復元ボーナスカウンターを同時に検索します。": "저장 지점부터 연속으로 확인한 복원 보너스를 입력하면 기준 시드와 해당 시점의 복원 보너스 카운터를 함께 검색합니다.",
  "観測した武器種": "관측한 무기 종류",
  "観測した武器の属性": "관측한 무기 속성",
  "観測した属性": "관측한 속성",
  "復元ボーナスカウンターはセーブごとに異なります": "복원 보너스 카운터는 저장 데이터마다 다릅니다.",
  "実測サンプルの": "실측 샘플의",
  "は全ユーザー共通ではありません。これまでこのセーブデータで復元ボーナスを抽選した、おおよその累計回数が含まれるように探索範囲を設定してください。": "는 모든 사용자에게 공통인 값이 아닙니다. 이 저장 데이터에서 지금까지 복원 보너스를 추첨한 대략적인 누적 횟수를 포함하도록 검색 범위를 설정하세요.",
  "推定した現在値": "추정 현재 값",
  "前後に探す幅": "앞뒤 검색 범위",
  "探索範囲に反映": "검색 범위에 적용",
  "±5（11候補）": "±5(후보 11개)",
  "±25（51候補）": "±25(후보 51개)",
  "±50（101候補）": "±50(후보 101개)",
  "±250（501候補・長時間）": "±250(후보 501개·오래 걸림)",
  "±500（1,001候補・非常に長時間）": "±500(후보 1,001개·매우 오래 걸림)",
  "±1000（2,001候補・非常に長時間）": "±1000(후보 2,001개·매우 오래 걸림)",
  "復元ボーナスカウンターの探索範囲・実行設定": "복원 보너스 카운터 검색 범위·실행 설정",
  "開始・終了は手動でも変更できます。正確な現在値は検索結果から決まります。範囲幅を広げると探索時間もほぼ比例して増えます。": "시작·종료 값은 직접 변경할 수 있습니다. 정확한 현재 값은 검색 결과로 결정됩니다. 범위를 넓히면 검색 시간도 거의 비례해 증가합니다.",
  "復元カウンター（開始）": "복원 카운터(시작)",
  "復元カウンター（終了）": "복원 카운터(종료)",
  "基準seed候補（開始）": "기준 시드 후보(시작)",
  "基準seed候補（終了）": "기준 시드 후보(종료)",
  "並列Worker数": "병렬 작업자 수",
  "連続した復元ボーナス結果": "연속 복원 보너스 결과",
  "1回につき5枠（狭い画面では上から1〜5枠）": "1회당 5개 슬롯(좁은 화면에서는 위에서부터 1~5번 슬롯)",
  "確認seed": "확인한 시드",
  "候補": "후보",
  "入力を確認して検索を開始してください。": "입력 내용을 확인한 뒤 검색을 시작하세요.",
  "観測結果を入力してください": "관측 결과를 입력하세요",
  "現在の基準seedを使い、セーブ地点から連続して確認したシリーズ・グループスキルからスキルカウンターを特定します。復元ボーナスカウンターは変化しません。": "현재 기준 시드를 사용해 저장 지점부터 연속으로 확인한 시리즈·그룹 스킬 결과로 스킬 카운터를 확인합니다. 복원 보너스 카운터는 변하지 않습니다.",
  "使用する基準seed": "사용할 기준 시드",
  "連続したスキル再付与結果": "연속 스킬 재부여 결과",
  "左がシリーズ、右がグループです。": "왼쪽은 시리즈, 오른쪽은 그룹입니다.",
  "スキルカウンターの探索範囲": "스킬 카운터 검색 범위",
  "通常は変更不要です。候補0件の場合に範囲を広げます。": "일반적으로 변경할 필요가 없습니다. 후보가 없을 때 범위를 넓히세요.",
  "カウンター候補（開始）": "카운터 후보(시작)",
  "カウンター候補（終了）": "카운터 후보(종료)",
  "スキルカウンターを特定": "스킬 카운터 확인",
  "状態と予測対象を設定してください": "상태와 예측 대상을 설정하세요",
  "予測の基準状態": "예측 기준 상태",
  "復元抽選では変化しません": "복원 추첨에서는 변하지 않습니다",
  "スキル抽選では変化しません": "스킬 추첨에서는 변하지 않습니다",
  "ゲーム内で行う再復元": "게임 내 다시 복원",
  "まずリセットで希望の構成を探し、その構成を引き継いでEX厳選へ進めます。": "먼저 초기화 추첨으로 원하는 구성을 찾고, 해당 구성을 이어받아 EX 선별을 진행합니다.",
  "再復元の方法": "다시 복원하는 방법",
  "全候補から5枠の構成を抽選": "전체 후보에서 5개 슬롯 구성 추첨",
  "5枠の系統を維持してII・III・EX等を抽選": "5개 슬롯의 계열을 유지하고 II·III·EX 등을 추첨",
  "EX未厳選武器ごとの現在構成": "EX 선별 전 무기별 현재 구성",
  "登録した各武器について、ゲーム画面の左から順に5枠の系統を選びます。II・III・EXの入力は不要です。": "등록한 각 무기에 대해 게임 화면의 왼쪽부터 순서대로 5개 슬롯의 계열을 선택하세요. II·III·EX 단계는 입력할 필요가 없습니다.",
  "武器ごとに構成を入力": "무기별 구성 입력",
  "同じ武器種・属性でも、別の武器プロファイルとして複数登録できます。無属性武器とボウガンには属性系、弓には斬れ味・装填系の構成を使用できません。": "같은 무기 종류·속성이어도 별도의 무기 프로필로 여러 개 등록할 수 있습니다. 무속성 무기와 보우건에는 속성 계열을, 활에는 예리도·장전 계열 구성을 사용할 수 없습니다.",
  "登録した武器種・属性を一覧比較": "등록한 무기 종류·속성 목록 비교",
  "リセット抽選は武器種・属性が同じなら同じ結果です。「ボーナスを同じ構成で再復元」でEXを厳選する場合は、同じ武器種・属性の別武器も表示名を付けて複数登録できます。": "초기화 추첨은 무기 종류·속성이 같으면 결과도 같습니다. '같은 구성으로 보너스 다시 복원'으로 EX를 선별할 경우 같은 무기 종류·속성의 다른 무기도 표시 이름을 지정해 여러 개 등록할 수 있습니다.",
  "表示名（任意）": "표시 이름(선택)",
  "例：火太刀": "예: 불속성 태도",
  "武器種": "무기 종류",
  "表示する回数": "표시 횟수",
  "1〜10,000": "1~10,000",
  "前の100件": "이전 100개",
  "次の100件": "다음 100개",
  "復元ボーナス結果のページ": "복원 보너스 결과 페이지",
  "詳細予測結果のページ": "상세 예측 결과 페이지",
  "スキル結果のページ": "스킬 결과 페이지",
  "通常アーティア結果のページ": "일반 아티아 결과 페이지",
  "作成カウンターが分からない場合": "제작 카운터를 모르는 경우",
  "実際の作成結果から現在位置を検索できます。": "실제 제작 결과로 현재 위치를 검색할 수 있습니다.",
  "カウンター特定へ": "카운터 확인으로 이동",
  "この組み合わせを登録": "이 조합 등록",
  "登録をすべて削除": "전체 등록 삭제",
  "最大140件まで登録できます。登録数や表示回数が多いほど、計算と表示に時間がかかります。": "최대 140개까지 등록할 수 있습니다. 등록 수와 표시 횟수가 많을수록 계산 및 표시에 시간이 더 걸립니다.",
  "登録済みのタグまたは結果表の見出しをドラッグすると、表示順を変更できます。": "등록된 태그 또는 결과표의 제목을 드래그하면 표시 순서를 변경할 수 있습니다.",
  "ドラッグして並び替え": "드래그하여 순서 변경",
  "EX数で絞り込む": "EX 개수로 필터링",
  "いずれかの登録武器が最低EX数を満たす行だけ表示します。": "등록된 무기 중 하나라도 최소 EX 개수를 충족하는 행만 표시합니다.",
  "最低EX数": "최소 EX 개수",
  "1個以上": "1개 이상",
  "2個以上": "2개 이상",
  "3個以上": "3개 이상",
  "4個以上": "4개 이상",
  "5個": "5개",
  "条件に合う行だけ表示": "조건에 맞는 행만 표시",
  "検索結果をCSV出力": "검색 결과를 CSV로 내보내기",
  "1カウンターを1行にし、登録武器ごとに5枠分の列を追加します。EX絞り込みがONの場合は、条件に合う行をすべて出力します。": "카운터 하나를 한 행으로 표시하고 등록된 무기마다 5개 슬롯 열을 추가합니다. EX 필터가 켜져 있으면 조건에 맞는 모든 행을 내보냅니다.",
  "「この位置を新しい0にする」は、ゲーム内でその結果まで進めてセーブした場合に使用してください。リセット結果の「この構成でEX厳選へ」は、保存後カウンターと5枠構成をまとめて引き継ぎます。": "'이 위치를 새로운 0으로 설정'은 게임에서 해당 결과까지 진행한 뒤 저장했을 때 사용하세요. 초기화 결과의 '이 구성으로 EX 선별하기'는 저장 후 카운터와 5개 슬롯 구성을 함께 가져옵니다.",
  "1条件を詳しく絞り込む": "조건 하나를 자세히 필터링",
  "状態待ち": "상태 대기 중",
  "予測の起点": "예측 시작점",
  "現在地点": "현재 위치",
  "「ボーナスをリセットして再復元」で欲しい系統構成を順不同で探します。例：攻撃×4＋斬れ味×1": "'보너스를 초기화하고 다시 복원'에서 원하는 계열 구성을 순서와 관계없이 검색합니다. 예: 공격력 ×4 + 예리도 ×1",
  "。系統構成だけを狙う場合は、ほとんどの構成で通常アーティアの方が効率的です。詳しくは": "계열 구성만 노리는 경우 대부분 일반 아티아가 더 효율적입니다. 자세한 내용은",
  "使い方のTIPS": "사용 팁",
  "をご覧ください。": "를 확인하세요.",
  "強化段階を区別しない（系統構成を順不同で検索）": "강화 단계 구분 없이 검색(계열 구성 순서 무관)",
  "当たり強調・条件一致だけ表示": "당첨 결과 강조·조건 일치만 표시",
  "シリーズの複数選択はORで判定します。同じ条件を強調表示と行の絞り込みに使用します。": "시리즈를 여러 개 선택하면 OR 조건으로 판정합니다. 같은 조건을 결과 강조와 행 필터링에 사용합니다.",
  "シリーズスキル（複数選択はOR）": "시리즈 스킬(복수 선택은 OR)",
  "条件に合う要素だけ強調表示": "조건에 맞는 항목만 강조 표시",
  "1カウンターを1行にし、登録武器ごとにシリーズ・グループの列を追加します。フィルターがONの場合は、条件に合う行をすべて出力します。": "카운터 하나를 한 행으로 표시하고 등록된 무기마다 시리즈·그룹 열을 추가합니다. 필터가 켜져 있으면 조건에 맞는 모든 행을 내보냅니다.",
  "スキル結果を採用してセーブした場合は、その行を新しい0地点にできます。復元ボーナスカウンターは維持されます。": "스킬 결과를 선택하고 저장했다면 해당 행을 새로운 0 지점으로 설정할 수 있습니다. 복원 보너스 카운터는 유지됩니다.",
  "不具合や分かりにくい点があれば、": "오류나 이해하기 어려운 점이 있다면",
  "でお知らせください。": "로 알려주세요.",
  "有効な開始・終了を入力してください。": "올바른 시작값과 종료값을 입력하세요.",
  "保存後の復元ボーナスカウンター": "저장 후 복원 보너스 카운터",
  "保存後のスキルカウンター": "저장 후 스킬 카운터",
  "攻II": "공격 II",
  "攻III": "공격 III",
  "攻EX": "공격 EX",
  "会II": "회심 II",
  "会III": "회심 III",
  "会EX": "회심 EX",
  "属II": "속성 II",
  "属EX": "속성 EX",
  "斬I": "예리도 I",
  "斬EX": "예리도 EX",
  "装I": "장전 I",
  "装EX": "장전 EX",
  "近接武器は攻撃・会心・属性・斬れ味の10候補です。": "근접 무기는 공격력·회심·속성·예리도 10개 후보에서 추첨합니다.",
  "無属性の近接武器は攻撃・会心・斬れ味の8候補です。属性強化は抽選されません。": "무속성 근접 무기는 공격력·회심·예리도 8개 후보에서 추첨합니다. 속성 강화는 추첨되지 않습니다.",
  "弓は攻撃・会心・属性の8候補です。斬れ味・装填系は抽選されません。": "활은 공격력·회심·속성 8개 후보에서 추첨합니다. 예리도·장전 계열은 추첨되지 않습니다.",
  "無属性の弓は攻撃・会心の6候補です。属性強化と斬れ味・装填系は抽選されません。": "무속성 활은 공격력·회심 6개 후보에서 추첨합니다. 속성 강화와 예리도·장전 계열은 추첨되지 않습니다.",
  "ボウガンは攻撃・会心・装填の8候補です。属性強化は抽選されず、装填系は合計2枠までです。": "보우건은 공격력·회심·장전 8개 후보에서 추첨합니다. 속성 강화는 추첨되지 않으며 장전 계열은 최대 2개 슬롯입니다.",
  "近接武器の未来は攻撃・会心・属性・斬れ味の10候補で計算します。": "근접 무기의 미래 결과는 공격력·회심·속성·예리도 10개 후보로 계산합니다.",
  "無属性の近接武器は攻撃・会心・斬れ味の8候補で計算します。属性強化は出ません。": "무속성 근접 무기의 미래 결과는 공격력·회심·예리도 8개 후보로 계산합니다. 속성 강화는 나오지 않습니다.",
  "弓の未来は攻撃・会心・属性の8候補で計算します。斬れ味・装填系は出ません。": "활의 미래 결과는 공격력·회심·속성 8개 후보로 계산합니다. 예리도·장전 계열은 나오지 않습니다.",
  "無属性の弓は攻撃・会心の6候補で計算します。属性強化と斬れ味・装填系は出ません。": "무속성 활의 미래 결과는 공격력·회심 6개 후보로 계산합니다. 속성 강화와 예리도·장전 계열은 나오지 않습니다.",
  "ボウガンの未来は攻撃・会心・装填の8候補で計算します。属性強化は出ません。": "보우건의 미래 결과는 공격력·회심·장전 8개 후보로 계산합니다. 속성 강화는 나오지 않습니다。",
  "「ボーナスを同じ構成で再復元」は、登録武器ごとの5枠系統を維持したままII・III・EX等だけを再抽選します。": "'같은 구성으로 보너스 다시 복원'은 등록된 무기별 5개 슬롯 계열을 유지한 채 II·III·EX 단계만 다시 추첨합니다.",
  "「ボーナスを同じ構成で再復元」の未来は武器一覧で比較します": "'같은 구성으로 보너스 다시 복원'의 미래 결과는 무기 목록에서 비교합니다.",
  "Ⅱ・Ⅲ・EXまで含めて、欲しいボーナスを順不同で指定します。": "II·III·EX 단계까지 포함해 원하는 보너스를 순서와 관계없이 지정합니다.",
  "5枠すべて選択してください": "5개 슬롯을 모두 선택하세요",
  "5枠の現在構成を入力してください。": "현재 5개 슬롯 구성을 입력하세요.",
  "先にEX厳選する武器を登録してください。": "먼저 EX 선별할 무기를 등록하세요.",
  "武器登録待ち": "무기 등록 대기 중",
  "ボウガンには属性系を設定できません。": "보우건에는 속성 계열을 설정할 수 없습니다.",
  "弓には斬れ味・装填系を設定できません。": "활에는 예리도·장전 계열을 설정할 수 없습니다.",
  "無属性武器には属性系を設定できません。": "무속성 무기에는 속성 계열을 설정할 수 없습니다.",
  "属性系は合計4枠までです。": "속성 계열은 최대 4개 슬롯까지 가능합니다.",
  "斬れ味・装填系は合計2枠までです。": "예리도·장전 계열은 합계 최대 2개 슬롯까지 가능합니다.",
  "装填数強化 +1": "장전 수 강화 +1",
  "装填系": "장전 계열",
  "斬れ味系": "예리도 계열",
  "候補を探索しています…": "후보를 검색하는 중…",
  "状態コード読込": "상태 코드 불러오기",
  "現在の状態": "현재 상태",
  "この状態を使用": "이 상태 사용",
  "入力した値を現在のセーブ状態に設定しました。空欄のカウンターは未特定として扱います。": "입력한 값을 현재 저장 상태로 설정했습니다. 비워 둔 카운터는 미확인으로 처리합니다.",
  "入力した基準seedと復元ボーナスカウンターを0地点として予測しました。": "입력한 기준 시드와 복원 보너스 카운터를 0 지점으로 설정해 예측했습니다.",
  "入力した基準seedとスキルカウンターを0地点として予測しました。": "입력한 기준 시드와 스킬 카운터를 0 지점으로 설정해 예측했습니다.",
  "状態を読み込みました。基準seedと2つのカウンターを引き継いでいます。": "상태를 불러왔습니다. 기준 시드와 두 카운터를 가져왔습니다.",
  "状態を読み込みました。基準seedと復元ボーナスカウンターを引き継いでいます。": "상태를 불러왔습니다. 기준 시드와 복원 보너스 카운터를 가져왔습니다.",
  "セーブ状態コードは GSF2-B基準seed-G復元カウンター-Sスキルカウンター、またはGSF1形式で入力してください。": "저장 상태 코드는 GSF2-B기준시드-G복원카운터-S스킬카운터 형식 또는 GSF1 형식으로 입력하세요.",
  "状態コード内の基準seedが範囲外です。": "상태 코드의 기준 시드가 허용 범위를 벗어났습니다.",
  "状態コード内の復元ボーナスカウンターが範囲外です。": "상태 코드의 복원 보너스 카운터가 허용 범위를 벗어났습니다.",
  "状態コード内のスキルカウンターが範囲外です。": "상태 코드의 스킬 카운터가 허용 범위를 벗어났습니다.",
  "保存後の内部位置が対応範囲を超えました。": "저장 후 내부 위치가 지원 범위를 초과했습니다.",
  "保存後のスキルカウンターが対応範囲を超えました。": "저장 후 스킬 카운터가 지원 범위를 초과했습니다.",
  "基準seedまたはスキルカウンターが特定されていません。": "기준 시드 또는 스킬 카운터가 확인되지 않았습니다.",
  "抽選結果を1回以上入力してください。": "추첨 결과를 1회 이상 입력하세요.",
  "スキル再付与結果を1回以上入力してください。": "스킬 재부여 결과를 1회 이상 입력하세요.",
  "内部位置の開始は終了以下にしてください。": "내부 위치 시작값은 종료값 이하여야 합니다.",
  "seed開始は終了以下にしてください。": "시드 시작값은 종료값 이하여야 합니다.",
  "スキル内部位置の開始は終了以下にしてください。": "스킬 내부 위치 시작값은 종료값 이하여야 합니다.",
  "表示する回数は1〜10,000の整数で入力してください。": "표시 횟수는 1~10,000 사이의 정수로 입력하세요.",
  "比較表の表示回数は1〜10,000の整数で入力してください。": "비교표 표시 횟수는 1~10,000 사이의 정수로 입력하세요.",
  "スキルの表示回数は1〜10,000の整数で入力してください。": "스킬 표시 횟수는 1~10,000 사이의 정수로 입력하세요.",
  "先に基準seedを検索するか、未来予測タブで基準seedを入力してください。": "먼저 기준 시드를 검색하거나 미래 예측 탭에서 기준 시드를 입력하세요.",
  "一致するスキルカウンターがありません。武器種・属性・入力順を確認し、必要なら探索範囲を広げてください。": "일치하는 스킬 카운터가 없습니다. 무기 종류·속성·입력 순서를 확인하고 필요하면 검색 범위를 넓히세요.",
  "観測したスキル結果と特定位置の先頭が一致しません。": "관측한 스킬 결과와 확인된 위치의 첫 결과가 일치하지 않습니다.",
  "観測結果と予測の先頭が一致しません。武器種・属性・候補を確認してください。": "관측 결과와 예측의 첫 결과가 일치하지 않습니다. 무기 종류·속성·후보를 확인하세요.",
  "EX厳選する武器の現在5枠構成を入力してください。": "EX 선별할 무기의 현재 5개 슬롯 구성을 입력하세요.",
  "指定した構成は表示範囲内にありません。表示回数を増やしてください。": "지정한 구성은 표시 범위 안에 없습니다. 표시 횟수를 늘리세요.",
  "指定したグループ・シリーズ条件に合う結果は表示範囲内にありません。表示回数を増やすか条件を変更してください。": "지정한 그룹·시리즈 조건에 맞는 결과가 표시 범위 안에 없습니다. 표시 횟수를 늘리거나 조건을 변경하세요.",
  "CSVへ出力できる復元ボーナス未来予測の結果がありません。": "CSV로 내보낼 복원 보너스 예측 결과가 없습니다.",
  "CSVへ出力できるスキル未来予測の結果がありません。": "CSV로 내보낼 스킬 예측 결과가 없습니다.",
  "この武器種・属性は登録済みです。EX未厳選の別武器は「ボーナスを同じ構成で再復元」を選んでから登録してください。": "이 무기 종류·속성은 이미 등록되어 있습니다. EX 선별 전 다른 무기는 '같은 구성으로 보너스 다시 복원'을 선택한 뒤 등록하세요.",
  "同じ表示名が登録済みです。別の名前を入力してください。": "같은 표시 이름이 이미 등록되어 있습니다. 다른 이름을 입력하세요.",
  "同じ武器種・属性の別武器には、区別できる表示名を入力してください。": "같은 무기 종류·속성의 다른 무기에는 구분할 수 있는 표시 이름을 입력하세요.",
  "系統構成は、通常アーティアから": "계열 구성은 일반 아티아에서",
  "攻撃×5、攻撃×4＋斬れ味×1、属性×4＋斬れ味×1は、「ボーナスをリセットして再復元」より通常アーティアの方が効率よく狙えます。まず通常アーティア未来予測を確認してください。": "공격력 ×5, 공격력 ×4 + 예리도 ×1, 속성 ×4 + 예리도 ×1 구성은 '보너스를 초기화하고 다시 복원'보다 일반 아티아에서 더 효율적으로 노릴 수 있습니다. 먼저 일반 아티아 예측을 확인하세요.",
  "具体的な確率差は、": "구체적인 확률 차이는",
  "使い方のTIPで確認できます": "사용 팁에서 확인할 수 있습니다",
  "通常アーティア向きの構成例": "일반 아티아에 적합한 구성 예시",
  "通常アーティア向き": "일반 아티아 추천",
  "攻撃×5": "공격력 ×5",
  "攻撃×4＋斬れ味×1": "공격력 ×4 + 예리도 ×1",
  "属性×4＋斬れ味×1": "속성 ×4 + 예리도 ×1",
  "通常アーティア未来予測を開く": "일반 아티아 예측 열기",
  "このカウンターで未来予測へ": "이 카운터로 미래 예측하기",
  "カウンターを特定する": "카운터 확인하기",
  "系統構成だけを狙うなら、通常アーティアが近道": "계열 구성만 노린다면 일반 아티아가 더 빠릅니다.",
  "EXボーナスやスキルが目的でなければ、攻撃×5、攻撃×4＋斬れ味×1、属性×4＋斬れ味×1は、まず通常アーティアで探すのがおすすめです。": "EX 보너스나 스킬이 목적이 아니라면 공격력 ×5, 공격력 ×4 + 예리도 ×1, 속성 ×4 + 예리도 ×1 구성은 먼저 일반 아티아에서 찾아보는 것을 권장합니다.",
  "属性・状態異常の近接武器／5枠の順序は不問": "속성·상태 이상 근접 무기 / 슬롯 순서 무관",
  "通常アーティアとゴグマの構成別確率比較": "일반 아티아와 고그마의 구성별 확률 비교",
  "狙う構成": "목표 구성",
  "ゴグマ「ボーナスをリセットして再復元」": "고그마 '보너스를 초기화하고 다시 복원'",
  "約0.5208%": "약 0.5208%",
  "約0.01151%": "약 0.01151%",
  "約0.4883%": "약 0.4883%",
  "約0.3265%": "약 0.3265%",
  "約0.09766%": "약 0.09766%",
  "約0.02496%": "약 0.02496%",
  "平均 約192本に1本": "평균 약 192자루당 1개",
  "平均 約8,691回に1回": "평균 약 8,691회당 1회",
  "平均 約205本に1本": "평균 약 205자루당 1개",
  "平均 約306回に1回": "평균 약 306회당 1회",
  "平均 約1,024本に1本": "평균 약 1,024자루당 1개",
  "平均 約4,007回に1回": "평균 약 4,007회당 1회",
  "約45倍出やすい": "약 45배 더 잘 나옴",
  "約1.5倍出やすい": "약 1.5배 더 잘 나옴",
  "約3.9倍出やすい": "약 3.9배 더 잘 나옴",
  "系統だけが一致する理論上の確率です。": "계열만 일치하는 이론상 확률입니다.",
  "通常アーティアの作成カウンターは武器種ごとに別管理です。同じ武器種であれば、無属性・属性・状態異常で共通のカウンターを使用します。": "일반 아티아 제작 카운터는 무기 종류별로 따로 관리됩니다. 같은 무기 종류라면 무속성·속성·상태 이상이 공통 카운터를 사용합니다.",
  "通常アーティアの作成カウンター": "일반 아티아 제작 카운터",
  "武器種ごとに別のカウンターを使用します。同じ武器種の無属性・属性・状態異常では共通です。": "무기 종류마다 별도의 카운터를 사용합니다. 같은 무기 종류의 무속성·속성·상태 이상은 카운터를 공유합니다.",
  "通常アーティア武器の作成カウンターは、武器種ごとに別管理です。同じ武器種であれば、無属性・属性・状態異常で共通のカウンターを使用します。レア8武器を1本生産すると、その武器種のカウンターだけが1つ進みます。": "일반 아티아 무기의 제작 카운터는 무기 종류별로 따로 관리됩니다. 같은 무기 종류라면 무속성·속성·상태 이상이 공통 카운터를 사용합니다. 레어도 8 무기를 한 자루 제작하면 해당 무기 종류의 카운터만 1 증가합니다.",
  "共通の基準seed": "공통 기준 시드",
  "上部の現在のセーブ状態と共通": "상단의 현재 저장 상태와 공통",
  "選択中の作成カウンター": "선택한 제작 카운터",
  "武器種別の作成カウンター": "무기 종류별 제작 카운터",
  "属性・無属性で共通（レア8）": "속성·무속성 공통(레어도 8)",
  "武器種ごとに設定（レア8）": "무기 종류별 설정(레어도 8)",
  "予測する通常アーティア武器": "예측할 일반 아티아 무기",
  "観測した通常アーティア武器": "관측한 일반 아티아 무기",
  "属性の有無": "속성 유무",
  "属性・状態異常": "속성·상태 이상",
  "対象レア度": "대상 레어도",
  "レア8（固定）": "레어도 8(고정)",
  "上で選んだ武器種・属性の有無をそろえてレア8武器を連続生産し、毎回の復元強化5枠を入力します。確認後に元の状態へ戻す場合は、セーブせずにゲームを終了してください。": "위에서 선택한 무기 종류와 속성 유무를 맞춰 레어도 8 무기를 연속 제작하고 매번 복원 강화 5개 슬롯을 입력하세요. 확인 후 원래 상태로 돌아가려면 저장하지 말고 게임을 종료하세요.",
  "現在の作成カウンターを入力するか、下の作成結果から検索すると、ここに各武器の復元ボーナス5枠を表示します。": "현재 제작 카운터를 입력하거나 아래 제작 결과로 검색하면 여기에 각 무기의 복원 보너스 5개 슬롯이 표시됩니다.",
  "5枠を順不同で指定します。指定なしを残した枠は条件に含めません。": "5개 슬롯은 순서와 관계없이 지정할 수 있습니다. '지정 안 함'으로 둔 슬롯은 조건에 포함하지 않습니다.",
  "指定した復元ボーナス構成は表示範囲内にありません。表示する本数を増やすか条件を変更してください。": "지정한 복원 보너스 구성은 표시 범위 안에 없습니다. 표시할 무기 수를 늘리거나 조건을 변경하세요.",
  "「ここを0にする」は、ゲーム内でその本数まで生産してセーブした場合に使用してください。": "'여기를 0으로 설정'은 게임에서 해당 자루 수까지 제작하고 저장한 경우에 사용하세요.",
  "基準seedを先に特定してください": "먼저 기준 시드를 확인하세요.",
  "作成カウンターを入力または検索してください": "제작 카운터를 입력하거나 검색하세요.",
  "属性・状態異常近接は、攻撃・属性・斬れ味・会心から抽選されます。": "속성·상태 이상 근접 무기는 공격력·속성·예리도·회심에서 추첨됩니다.",
  "無属性近接は、攻撃・斬れ味・会心から抽選されます。": "무속성 근접 무기는 공격력·예리도·회심에서 추첨됩니다.",
  "属性・状態異常弓は、攻撃・属性・会心から抽選されます。": "속성·상태 이상 활은 공격력·속성·회심에서 추첨됩니다.",
  "無属性弓は、攻撃・会心から抽選されます。": "무속성 활은 공격력·회심에서 추첨됩니다.",
  "ボウガンは、攻撃・装填数・会心から抽選されます。": "보우건은 공격력·장전 수·회심에서 추첨됩니다.",
  "この武器種はレア8の実機結果と一致を確認済みです。": "이 무기 종류는 레어도 8의 실제 게임 결과와 일치하는 것을 확인했습니다.",
  "この武器種は実機一致を確認した共通式から予測します。個別の確認は未完了です。": "이 무기 종류는 실제 게임과 일치함을 확인한 공통 공식으로 예측합니다. 개별 검증은 아직 완료되지 않았습니다.",
  "基準seedを先に特定するか、上部の現在のセーブ状態から手入力してください。": "먼저 기준 시드를 확인하거나 상단의 현재 저장 상태에서 직접 입력하세요.",
  "現在の作成カウンターは0〜1,000,000の整数で入力してください。": "현재 제작 카운터는 0~1,000,000 사이의 정수로 입력하세요.",
  "表示する本数は1〜10,000の整数で入力してください。": "표시할 무기 수는 1~10,000 사이의 정수로 입력하세요.",
  "入力した5枠はゲーム内の上限を超えています。入力内容を確認してください。": "입력한 5개 슬롯이 게임 내 제한을 초과합니다. 입력 내용을 확인하세요.",
  "選択した武器種・属性では出ない強化が含まれています。入力内容を確認してください。": "선택한 무기 종류·속성에서 나오지 않는 강화가 포함되어 있습니다. 입력 내용을 확인하세요.",
  "カウンター候補は0〜1,000,000の範囲で、開始を終了以下にしてください。": "카운터 후보는 0~1,000,000 범위여야 하며 시작값은 종료값 이하여야 합니다.",
  "候補を特定できませんでした。入力内容と探索範囲を確認してください。": "후보를 확인하지 못했습니다. 입력 내용과 검색 범위를 확인하세요.",
  "候補が100件以上あります。作成結果を追加して絞り込んでください。": "후보가 100개 이상입니다. 제작 결과를 추가해 범위를 좁히세요.",
  "基礎攻撃力強化Ⅱ": "기초 공격력 강화 II",
  "基礎攻撃力強化Ⅲ": "기초 공격력 강화 III",
  "基礎攻撃力強化ＥＸ": "기초 공격력 강화 EX",
  "会心率強化Ⅱ": "회심률 강화 II",
  "会心率強化Ⅲ": "회심률 강화 III",
  "会心率強化ＥＸ": "회심률 강화 EX",
  "属性強化Ⅱ": "속성 강화 II",
  "属性強化ＥＸ": "속성 강화 EX",
  "斬れ味強化ＥＸ": "예리도 강화 EX",
  "斬れ味・装填数": "예리도·장전 수",
  "闢獣の力": "도샤구마의 힘",
  "火竜の力": "화룡의 힘",
  "暗器蛸の力": "누 우드라의 힘",
  "鎧竜の守護": "갑룡의 수호",
  "雪獅子の闘志": "설사자의 투지",
  "兇爪竜の力": "흉조룡의 힘",
  "雷顎竜の闘志": "뇌악룡의 투지",
  "波衣竜の守護": "파의룡의 수호",
  "煌雷竜の力": "황뢰룡의 힘",
  "獄焔蛸の反逆": "옥염장의 반역",
  "凍峰竜の反逆": "동봉룡의 반역",
  "黒蝕竜の力": "흑식룡의 힘",
  "鎖刃竜の飢餓": "쇄인룡의 기아",
  "護鎖刃竜の命脈": "호쇄인룡의 명맥",
  "泡狐竜の力": "포호룡의 힘",
  "白熾龍の脈動": "백치룡의 맥동",
  "海竜の渦雷": "해룡의 와뢰",
  "千刃竜の闘志": "천인룡의 투지",
  "巨戟龍の黙示録": "거극룡의 묵시록",
  "暗黒騎士の証": "암흑기사의 증표",
  "オメガレゾナンス": "오메가 공명",
  "甲虫の知らせ": "갑충의 전조",
  "甲虫の擬態": "갑충의 의태",
  "革細工の柔性": "가죽 세공의 유연성",
  "革細工の滑性": "가죽 세공의 활주성",
  "鱗張りの技法": "비늘 덧댐 기법",
  "鱗重ねの工夫": "비늘 겹침의 지혜",
  "毛皮の昂揚": "모피의 고양",
  "毛皮の誘惑": "모피의 유혹",
  "ヌシの誇り": "주인의 긍지",
  "ヌシの憤激": "주인의 분노",
  "護竜の脈動": "호룡의 맥동",
  "護竜の守り": "호룡의 수호",
  "先達の導き": "선구자의 인도",
  "ヌシの魂": "주인의 혼",
  "推定した現在値は0〜4,294,967,295の整数で入力してください。": "추정 현재 값은 0~4,294,967,295 사이의 정수로 입력하세요.",
  "非常に長時間かかります。端末やブラウザによっては完了が難しい場合があります。": "매우 오래 걸리며 기기나 브라우저에 따라 완료하지 못할 수도 있습니다.",
  "非常に長時間かかります。可能なら推定値を見直して範囲を分割してください。": "매우 오래 걸립니다. 가능하면 추정값을 다시 확인하고 범위를 나누세요.",
  "候補数が多いため長時間かかります。": "후보가 많아 오래 걸립니다.",
  "端末によっては数分かかります。": "기기에 따라 몇 분 정도 걸릴 수 있습니다.",
  "狭い探索範囲です。推定値に自信がある場合に使用してください。": "검색 범위가 좁습니다. 추정값에 확신이 있을 때 사용하세요.",
  "3値を特定済み": "3개 값 확인 완료",
  "手入力": "직접 입력",
  "状態コード": "상태 코드",
  "装填強化ＥＸ": "장전 강화 EX",
  "装": "장전",
  "斬": "예리도",
  "指定範囲": "지정 범위",
  "0.0秒": "0.0초",
  "予測結果": "예측 결과",
  "武器": "무기",
  "条件": "조건",
  "EX厳選・": "EX 선별·",
};

const localeIndex = (locale) => (locale === "en" || locale === "ko" ? 0 : 1);

export function getLocale() {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (SUPPORTED_LANGUAGES.includes(stored)) return stored;
  } catch {
    // Keep the site usable when storage is unavailable.
  }
  return "ja";
}

export function t(source) {
  const locale = getLocale();
  if (locale === "ja" || typeof source !== "string") return source;
  const normalized = source.trim().replace(/\s+/g, " ");
  if (locale === "ko") return KO_TEXT[normalized] ?? translateTemplate(normalized, locale, source);
  return ALL_TEXT[normalized]?.[localeIndex(locale)] ?? translateTemplate(normalized, locale, source);
}

export function formatNumber(value) {
  const locale = getLocale();
  const numberLocale = locale === "zh-Hant" ? "zh-TW" : locale === "en" ? "en-US" : locale === "ko" ? "ko-KR" : "ja-JP";
  return Number(value).toLocaleString(numberLocale);
}

export function localizedTargetName(weaponName, attributeName) {
  const locale = getLocale();
  if (locale === "ja") {
    const attribute = attributeName === "無属性" ? attributeName : attributeName.replace("属性", "");
    return `${attribute}${weaponName}`;
  }
  if (locale === "en" || locale === "ko") return `${t(attributeName)} ${t(weaponName)}`;
  return `${t(attributeName)}${t(weaponName)}`;
}

function translateTemplate(source, locale, fallback = source) {
  const en = locale === "en";
  let match;
  if (locale === "ko") {
    if ((match = source.match(/^(\d+)枠目$/))) return match[1] + "번째 슬롯";
    if ((match = source.match(/^抽選 (\d+)$/))) return "추첨 " + match[1];
    if ((match = source.match(/^再付与 (\d+)$/))) return "재부여 " + match[1];
    if ((match = source.match(/^作成 (\d+)$/))) return "제작 " + match[1];
    if ((match = source.match(/^希望 (\d+)$/))) return "희망 " + match[1];
    if ((match = source.match(/^(\d+)回先$/))) return match[1] + "회 후";
    if ((match = source.match(/^(\d+)本先$/))) return match[1] + "자루 후";
    if ((match = source.match(/^([\d,]+)候補$/))) return "후보 " + match[1] + "개";
    if ((match = source.match(/^候補 ([\d,]+)$/))) return "후보 " + match[1];
    if ((match = source.match(/^抽選(\d+)の(\d+)枠目$/))) return match[1] + "회 추첨의 " + match[2] + "번째 슬롯";
    if ((match = source.match(/^作成(\d+)の(\d+)枠目$/))) return match[1] + "번째 제작의 " + match[2] + "번째 슬롯";
    if ((match = source.match(/^(シリーズ|グループ) ([\d,]+)$/))) return (match[1] === "シリーズ" ? "시리즈 " : "그룹 ") + match[2];
    if ((match = source.match(/^再付与(\d+)のシリーズスキル$/))) return match[1] + "회차 재부여 시리즈 스킬";
    if ((match = source.match(/^再付与(\d+)のグループスキル$/))) return match[1] + "회차 재부여 그룹 스킬";
    if ((match = source.match(/^カウンター ([\d,]+)を使用$/))) return "카운터 " + match[1] + " 사용";
    if ((match = source.match(/^作成カウンター([\d,]+)〜([\d,]+)を検索中…$/))) return "제작 카운터 " + match[1] + "~" + match[2] + " 검색 중…";
    if ((match = source.match(/^作成カウンター ([\d,]+)から予測$/))) return "제작 카운터 " + match[1] + "부터 예측";
    if ((match = source.match(/^作成カウンター([\d,]+)を新しい0地点にしました。$/))) return "제작 카운터 " + match[1] + "을 새로운 0 지점으로 설정했습니다.";
    if ((match = source.match(/^作成カウンター([\d,]+)を現在位置に設定しました。$/))) return "제작 카운터 " + match[1] + "을 현재 위치로 설정했습니다.";
    if ((match = source.match(/^作成カウンター ([\d,]+) を保存しました。$/))) return "제작 카운터 " + match[1] + "을 저장했습니다.";
    if ((match = source.match(/^復元ボーナスカウンター ([\d,]+) を保存しました。$/))) return "복원 보너스 카운터 " + match[1] + "을 저장했습니다.";
    if ((match = source.match(/^スキルカウンター ([\d,]+) を保存しました。$/))) return "스킬 카운터 " + match[1] + "을 저장했습니다.";
    if ((match = source.match(/^スキルカウンター ([\d,]+) を特定$/))) return "스킬 카운터 " + match[1] + " 확인";
    if ((match = source.match(/^現在のスキルカウンター ([\d,]+)$/))) return "현재 스킬 카운터: " + match[1];
    if ((match = source.match(/^候補が([\d,]+)件あります。続きの再付与結果を追加してください。$/))) return "후보가 " + match[1] + "개 있습니다. 이어지는 재부여 결과를 추가하세요.";
    if ((match = source.match(/^([\d,]+)件の候補が見つかりました。使用するカウンターを選んでください。$/))) return "후보 " + match[1] + "개를 찾았습니다. 사용할 카운터를 선택하세요.";
    if ((match = source.match(/^([\d,]+)\/([\d,]+)件$/))) return match[1] + " / " + match[2] + "개 대상";
    if ((match = source.match(/^([\d,]+)条件$/))) return "조건 " + match[1] + "개";
    if ((match = source.match(/^([\d,]+)行・([\d,]+)列をCSVへ出力しました。$/))) return "CSV로 " + match[1] + "행 " + match[2] + "열을 내보냈습니다.";
    if ((match = source.match(/^([\d.]+)秒$/))) return match[1] + "초";
    if ((match = source.match(/^復元([\d,]+)$/))) return "복원 " + match[1];
    if ((match = source.match(/^スキル([\d,]+)$/))) return "스킬 " + match[1];
    if ((match = source.match(/^([\d,]+)〜([\d,]+) \/ ([\d,]+)件$/))) return match[1] + "~" + match[2] + " / 총 " + match[3] + "개";
    if ((match = source.match(/^([\d,]+)件 × ([\d,]+)回・条件一致([\d,]+)セル(?:・条件一致([\d,]+)行)?$/))) return match[1] + "개 대상 × " + match[2] + "회 · 조건 일치 " + match[3] + "개 셀" + (match[4] ? " · 일치 " + match[4] + "행" : "");
    if ((match = source.match(/^EXが(\d+)個以上の結果は表示範囲内にありません。表示回数を増やすか最低EX数を下げてください。$/))) return "EX가 " + match[1] + "개 이상인 결과가 표시 범위에 없습니다. 표시 횟수를 늘리거나 최소 EX 개수를 낮추세요.";
    if ((match = source.match(/^抽選(\d+)の(\d+)枠目を選択してください。$/))) return match[1] + "회 추첨의 " + match[2] + "번째 슬롯을 선택하세요.";
    if ((match = source.match(/^作成(\d+)の(\d+)枠目を選択してください。$/))) return match[1] + "번째 제작의 " + match[2] + "번째 슬롯을 선택하세요.";
    if ((match = source.match(/^抽選(\d+)の「(.+)」が(\d+)枠あります。同一ボーナスは最大2枠です。入力内容を確認してください。$/))) return match[1] + "회 추첨에서 " + t(match[2]) + " 슬롯이 " + match[3] + "개입니다. 같은 보너스는 최대 2개 슬롯까지입니다. 입력을 확인하세요.";
    if ((match = source.match(/^抽選(\d+)の(装填系|斬れ味系)ボーナスが(\d+)枠あります。\2は合計2枠までです。入力内容を確認してください。$/))) return match[1] + "회 추첨에서 " + t(match[2]) + " 보너스가 " + match[3] + "개입니다. 해당 계열은 합계 2개 슬롯까지입니다. 입력을 확인하세요.";
    if ((match = source.match(/^未対応の復元ボーナスIDです: (\d+)$/))) return "지원하지 않는 복원 보너스 ID입니다: " + match[1];
    if ((match = source.match(/^探索を開始できませんでした: (.+)$/))) return "검색을 시작할 수 없습니다: " + t(match[1]);
    if ((match = source.match(/^(.+)は([\d,]+)〜([\d,]+)の整数で入力してください。$/))) return t(match[1]) + "은(는) " + match[2] + "~" + match[3] + " 사이의 정수로 입력하세요.";
    if ((match = source.match(/^抽選(\d+)の(\d+)枠目「(.+)」は、選択した武器種・属性では抽選されません。武器種・属性と入力内容を確認してください。$/))) return match[1] + "회 추첨의 " + match[2] + "번째 슬롯 '" + t(match[3]) + "'은(는) 선택한 무기 종류·속성에서 추첨되지 않습니다. 선택과 입력 내용을 확인하세요.";
    if ((match = source.match(/^作成(\d+)の(\d+)枠目「(.+)」は、選択した武器種・属性では抽選されません。武器種・속性と入力内容を確認してください。$/))) return match[1] + "번째 제작의 " + match[2] + "번째 슬롯 '" + t(match[3]) + "'은(는) 선택한 무기 종류·속성에서 추첨되지 않습니다. 선택과 입력 내용을 확인하세요.";
    if ((match = source.match(/^セーブ状態コードをコピー: (.+)$/))) return "저장 상태 코드 복사: " + match[1];
    if ((match = source.match(/^セーブ状態コードを(入力欄|クリップボード)へコピーしました: (.+)$/))) return "저장 상태 코드를 " + (match[1] === "入力欄" ? "입력란" : "클립보드") + "에 복사했습니다: " + match[2];
    if ((match = source.match(/^(.+)を比較対象から削除$/))) return match[1] + "을(를) 비교 대상에서 삭제";
    if ((match = source.match(/^([\d,]+)件・基準seedと復元カウンター待ち$/))) return match[1] + "개 대상 · 기준 시드와 복원 카운터 대기 중";
    if ((match = source.match(/^([\d,]+)件の武器に未選択の枠があります。各武器の5枠をすべて選択してください。$/))) return match[1] + "개 무기에 선택하지 않은 슬롯이 있습니다. 각 무기의 5개 슬롯을 모두 선택하세요.";
    if ((match = source.match(/^([\d,]+)\/([\d,]+) 構成入力済み$/))) return match[1] + " / " + match[2] + "개 구성 입력 완료";
    if ((match = source.match(/^([\d,]+)\/([\d,]+) 武器の構成入力済み$/))) return match[1] + " / " + match[2] + "개 무기 구성 입력 완료";
    if ((match = source.match(/^([\d,]+)行をCSVへ出力します。$/))) return match[1] + "행을 CSV로 내보냅니다.";
    if ((match = source.match(/^現在の探索範囲: ([\d,]+)〜([\d,]+)（([\d,]+)候補）。(.+)$/))) return "현재 검색 범위: " + match[1] + "~" + match[2] + "(" + match[3] + "개 후보). " + match[4];
    if ((match = source.match(/^(\d+)回を表示$/))) return match[1] + "회 표시";
    if ((match = source.match(/^(\d+)回中 (\d+)回一致$/))) return match[1] + "회 중 " + match[2] + "회 일치";
    if ((match = source.match(/^(\d+)\/(\d+) 特定済み$/))) return match[1] + " / " + match[2] + " 확인 완료";
    if (source === "3値を特定済み") return "3개 값 확인 완료";
    if ((match = source.match(/^(.+)から設定$/))) return t(match[1]) + "에서 설정";
    if ((match = source.match(/^(\d+)\/3 特定済み$/))) return match[1] + "/3 확인 완료";
    if ((match = source.match(/^(.+)は(\d+)〜([\d,]+)の整数で入力してください。$/))) return t(match[1]) + "은(는) " + match[2] + "~" + match[3] + " 사이의 정수로 입력하세요.";
    if ((match = source.match(/^(.+)は0〜([\d,]+)の整数で入力してください。$/))) return t(match[1]) + "은(는) 0~" + match[2] + " 사이의 정수로 입력하세요.";
    if ((match = source.match(/^(.+) ([\d,]+) を保存しました。$/))) return t(match[1]) + " " + match[2] + "을 저장했습니다.";
    if ((match = source.match(/^候補を特定できませんでした。入力内容が正しい場合、現在の復元ボーナスカウンターが探索範囲（(.+)）の外にある可能性があります。これまでこのセーブデータで復元ボーナスを抽選した、おおよその累計回数が含まれるように範囲を変更して、もう一度お試しください。$/))) return "후보를 찾지 못했습니다. 입력이 올바르다면 현재 복원 보너스 카운터가 검색 범위(" + match[1] + ") 밖에 있을 수 있습니다. 이 저장 데이터에서 지금까지 복원 보너스를 추첨한 대략적인 누적 횟수가 포함되도록 범위를 변경한 뒤 다시 시도하세요.";
    if ((match = source.match(/^EX厳選へ引き継ぐには、登録武器を(\d+)件未満にしてください。$/))) return "EX 선별로 가져오려면 등록 무기를 " + match[1] + "개 미만으로 줄이세요.";
    if ((match = source.match(/^(\d+)回先のリセット結果$/))) return match[1] + "회 후 초기화 결과";
    if ((match = source.match(/^EX条件に合う([\d,]+)行をCSVへ出力します。$/))) return "EX 조건에 맞는 " + match[1] + "개 행을 CSV로 내보냅니다.";
    if ((match = source.match(/^検索範囲内の([\d,]+)行をCSVへ出力します。$/))) return "검색 범위 내 " + match[1] + "개 행을 CSV로 내보냅니다.";
    if ((match = source.match(/^・EX(\d+)個以上 ([\d,]+)行$/))) return "· EX " + match[1] + "개 이상 " + match[2] + "행";
    if ((match = source.match(/^([\d,]+)〜([\d,]+) \/ ([\d,]+)件$/))) return match[1] + "~" + match[2] + " / 총 " + match[3] + "개";
    if ((match = source.match(/^([\d,]+)回を表示$/))) return match[1] + "회 표시";
    if ((match = source.match(/^([\d,]+)回中 ([\d,]+)回一致$/))) return match[1] + "회 중 " + match[2] + "회 일치";
    if ((match = source.match(/^([-\d,]+)件$/))) return match[1] + "개";
    if ((match = source.match(/^([-\d,]+)条件$/))) return "조건 " + match[1] + "개";
    if ((match = source.match(/^・条件一致([\d,]+)行$/))) return "· 조건 일치 " + match[1] + "행";
    if ((match = source.match(/^([\d,]+)行・([\d,]+)列をCSVへ出力しました。$/))) return match[1] + "행 " + match[2] + "열을 CSV로 내보냈습니다.";
    if ((match = source.match(/^([\d,]+)候補$/))) return "후보 " + match[1] + "개";
    if ((match = source.match(/^作成カウンター([\d,]+)〜([\d,]+)を検索中…$/))) return "제작 카운터 " + match[1] + "~" + match[2] + " 검색 중…";
    if ((match = source.match(/^([\d,]+)件の候補が見つかりました。使用するカウンターを選んでください。$/))) return "후보 " + match[1] + "개를 찾았습니다. 사용할 카운터를 선택하세요.";
    if ((match = source.match(/^作成カウンター([\d,]+)を現在位置に設定しました。$/))) return "제작 카운터 " + match[1] + "을 현재 위치로 설정했습니다.";
    if ((match = source.match(/^(.+)の作成カウンター ([\d,]+) を保存しました。$/))) return t(match[1]) + "의 제작 카운터 " + match[2] + "을 저장했습니다.";
    if ((match = source.match(/^([\d,]+)候補$/))) return "후보 " + match[1] + "개";
    if ((match = source.match(/^再付与(\d+)のシリーズとグループを選択してください。$/))) return match[1] + "회차 재부여의 시리즈와 그룹 스킬을 선택하세요.";
    if ((match = source.match(/^抽選(\d+)の5枠がゲーム内の復元ボーナス上限に合いません。入力内容を確認してください。$/))) return match[1] + "회 추첨의 5개 슬롯이 게임 내 복원 보너스 제한에 맞지 않습니다. 입력 내용을 확인하세요.";
    if ((match = source.match(/^(.+)の武器構成「(.+)」をEX厳選用に保存しました。$/))) return t(match[1]) + "의 무기 구성 '" + match[2].replace(/・/g, ", ") + "'을 EX 선별용으로 저장했습니다.";
    if ((match = source.match(/^(EX厳選・)?([\d,]+)(条件|武器) × ([\d,]+)回(?:・EX(\d+)個以上 ([\d,]+)行)?$/))) {
      const prefix = match[1] ? "EX 선별 · " : "";
      const unit = match[3] === "武器" ? "개 무기" : "개 대상";
      const filter = match[5] === undefined ? "" : " · EX 보너스 " + match[5] + "개 이상인 " + match[6] + "행";
      return prefix + match[2] + unit + " × " + match[4] + "회" + filter;
    }
    if ((match = source.match(/^([\d,]+)件 × ([\d,]+)回・条件一致([\d,]+)セル(?:・条件一致([\d,]+)行)?$/))) return match[1] + "개 × " + match[2] + "회 · 조건 일치 " + match[3] + "개 셀" + (match[4] ? " · 조건 일치 " + match[4] + "행" : "");
    if ((match = source.match(/^([\d,]+)件の候補が見つかりました。使用するカウンターを選んでください。$/))) return "후보 " + match[1] + "개를 찾았습니다. 사용할 카운터를 선택하세요.";
    if ((match = source.match(/^([-\d,]+)件$/))) return match[1] + "개";
    return fallback;
  }
  if ((match = source.match(/^(\d+)枠目$/))) return en ? `Slot ${match[1]}` : `第${match[1]}格`;
  if ((match = source.match(/^抽選 (\d+)$/))) return en ? `Roll ${match[1]}` : `抽選 ${match[1]}`;
  if ((match = source.match(/^再付与 (\d+)$/))) return en ? `Reset ${match[1]}` : `重新附加 ${match[1]}`;
  if ((match = source.match(/^作成 (\d+)$/))) return en ? `Forge ${match[1]}` : `生產 ${match[1]}`;
  if ((match = source.match(/^再付与(\d+)のシリーズスキル$/))) return en ? `Reset ${match[1]} Series Skill` : `第${match[1]}次重新附加的系列技能`;
  if ((match = source.match(/^再付与(\d+)のグループスキル$/))) return en ? `Reset ${match[1]} Group Skill` : `第${match[1]}次重新附加的群組技能`;
  if ((match = source.match(/^希望 (\d+)$/))) return en ? `Desired ${match[1]}` : `目標 ${match[1]}`;
  if ((match = source.match(/^(\d+)回先$/))) return en ? `${match[1]} rolls ahead` : `${match[1]}次後`;
  if ((match = source.match(/^(\d+)本先$/))) return en ? `${match[1]} weapons ahead` : `${match[1]}把之後`;
  if ((match = source.match(/^([\d,]+)〜([\d,]+) \/ ([\d,]+)件$/))) return en ? `${match[1]}–${match[2]} of ${match[3]}` : `${match[1]}～${match[2]} / 共${match[3]}筆`;
  if ((match = source.match(/^([\d,]+)候補$/))) return en ? `${match[1]} candidates` : `${match[1]}個候選`;
  if ((match = source.match(/^候補 ([\d,]+)$/))) return en ? `Candidate ${match[1]}` : `候選 ${match[1]}`;
  if ((match = source.match(/^抽選(\d+)の(\d+)枠目$/))) return en ? `Roll ${match[1]}, slot ${match[2]}` : `抽選${match[1]}的第${match[2]}格`;
  if ((match = source.match(/^作成(\d+)の(\d+)枠目$/))) return en ? `Forge ${match[1]}, slot ${match[2]}` : `生產${match[1]}的第${match[2]}格`;
  if ((match = source.match(/^作成カウンター ([\d,]+)から予測$/))) return en ? `Forecasting from Forge Counter ${match[1]}` : `從生產計數器 ${match[1]}開始預測`;
  if ((match = source.match(/^(\d+)回を表示$/))) return en ? `Showing ${match[1]} rolls` : `顯示${match[1]}次`;
  if ((match = source.match(/^(\d+)回中 (\d+)回一致$/))) return en ? `${match[2]} of ${match[1]} rolls match` : `${match[1]}次中有${match[2]}次符合`;
  if ((match = source.match(/^([\d,]+)行・([\d,]+)列をCSVへ出力しました。$/))) return en ? `Exported ${match[1]} rows and ${match[2]} columns to CSV.` : `已將${match[1]}列、${match[2]}欄匯出為CSV。`;
  if ((match = source.match(/^([\d.]+)秒$/))) return en ? `${match[1]} sec` : `${match[1]}秒`;
  if ((match = source.match(/^復元([\d,]+)$/))) return en ? `Bonus ${match[1]}` : `復原 ${match[1]}`;
  if ((match = source.match(/^スキル([\d,]+)$/))) return en ? `Skill ${match[1]}` : `技能 ${match[1]}`;
  if ((match = source.match(/^検索範囲内の([\d,]+)行をCSVへ出力します。$/))) return en ? `Export all ${match[1]} rows in the search range to CSV.` : `將搜尋範圍內的${match[1]}列全部匯出為CSV。`;
  if ((match = source.match(/^EX条件に合う([\d,]+)行をCSVへ出力します。$/))) return en ? `Export all ${match[1]} EX-matching rows to CSV.` : `將符合EX條件的${match[1]}列全部匯出為CSV。`;
  if ((match = source.match(/^条件に合う([\d,]+)行をCSVへ出力します。$/))) return en ? `Export all ${match[1]} matching rows to CSV.` : `將符合條件的${match[1]}列全部匯出為CSV。`;
  if ((match = source.match(/^(EX厳選・)?([\d,]+)(条件|武器) × ([\d,]+)回(?:・EX(\d+)個以上 ([\d,]+)行)?$/))) {
    const prefix = match[1] ? en ? "EX farming · " : "EX嚴選・" : "";
    const unit = match[3] === "武器" ? en ? "weapons" : "把武器" : en ? "targets" : "個條件";
    const filter = match[5] === undefined
      ? ""
      : en ? ` · ${match[6]} rows with at least ${match[5]} EX bonuses` : `・${match[6]}列達到至少${match[5]}個EX`;
    return en
      ? `${prefix}${match[2]} ${unit} × ${match[4]} rolls${filter}`
      : `${prefix}${match[2]}${unit} × ${match[4]}次${filter}`;
  }
  if ((match = source.match(/^EXが(\d+)個以上の結果は表示範囲内にありません。表示回数を増やすか最低EX数を下げてください。$/))) return en ? `No results in the displayed range have at least ${match[1]} EX bonuses. Increase the number of rolls or lower the minimum EX count.` : `顯示範圍內沒有至少${match[1]}個EX的結果。請增加顯示次數或降低最低EX數量。`;
  if ((match = source.match(/^([\d,]+)\/([\d,]+)件$/))) return en ? `${match[1]}/${match[2]} targets` : `${match[1]}/${match[2]}個目標`;
  if ((match = source.match(/^([\d,]+)件・基準seedと復元カウンター待ち$/))) return en ? `${match[1]} targets · waiting for base seed and Bonus Counter` : `${match[1]}個目標・等待基準seed與復原計數器`;
  if ((match = source.match(/^(\d+)\/(\d+) 武器の構成入力済み$/))) return en ? `${match[1]}/${match[2]} weapon compositions entered` : `已輸入 ${match[1]}/${match[2]} 把武器的組合`;
  if ((match = source.match(/^([\d,]+)条件$/))) return en ? `${match[1]} targets` : `${match[1]}個條件`;
  if ((match = source.match(/^([\d,]+)件 × ([\d,]+)回・条件一致([\d,]+)セル(?:・条件一致([\d,]+)行)?$/))) {
    const filteredRows = match[4] === undefined
      ? ""
      : en ? ` · ${match[4]} matching rows` : `・${match[4]}列符合條件`;
    return en
      ? `${match[1]} targets × ${match[2]} rolls · ${match[3]} matching cells${filteredRows}`
      : `${match[1]}個目標 × ${match[2]}次・${match[3]}格符合條件${filteredRows}`;
  }
  if ((match = source.match(/^候補を特定できませんでした。入力内容が正しい場合、現在の復元ボーナスカウンターが探索範囲（([\d,]+〜[\d,]+|指定範囲)）の外にある可能性があります。これまでこのセーブデータで復元ボーナスを抽選した、おおよその累計回数が含まれるように範囲を変更して、もう一度お試しください。$/))) {
    const range = match[1] === "指定範囲"
      ? en ? "specified range" : "指定範圍"
      : match[1].replace("〜", en ? "–" : "～");
    return en
      ? `No candidates were found. If your input is correct, the current Bonus Counter may be outside the search range (${range}). Adjust the range to include the approximate total number of Reinforcement Bonus rolls made on this save, then try again.`
      : `找不到候選。若輸入內容正確，目前的復原加成計數器可能在搜尋範圍（${range}）之外。請調整範圍，涵蓋此存檔至今抽選復原加成的大約累計次數，然後再試一次。`;
  }
  if ((match = source.match(/^抽選(\d+)の(\d+)枠目を選択してください。$/))) return en ? `Select slot ${match[2]} for roll ${match[1]}.` : `請選擇抽選${match[1]}的第${match[2]}格。`;
  if ((match = source.match(/^作成(\d+)の(\d+)枠目を選択してください。$/))) return en ? `Select slot ${match[2]} for forge ${match[1]}.` : `請選擇生產${match[1]}的第${match[2]}格。`;
  if ((match = source.match(/^抽選(\d+)の(\d+)枠目「(.+)」は、選択した武器種・属性では抽選されません。武器種・属性と入力内容を確認してください。$/))) return en ? `Slot ${match[2]} of roll ${match[1]} (${t(match[3])}) cannot occur for the selected weapon type and element. Check the weapon type, element, and input.` : `抽選${match[1]}的第${match[2]}格「${t(match[3])}」不會在所選武器種類與屬性中出現。請確認武器種類、屬性與輸入內容。`;
  if ((match = source.match(/^抽選(\d+)の「(.+)」が(\d+)枠あります。同一ボーナスは最大2枠です。入力内容を確認してください。$/))) return en ? `Roll ${match[1]} has ${match[3]} slots of ${t(match[2])}. The same bonus is limited to two slots. Check your input.` : `抽選${match[1]}有${match[3]}格「${t(match[2])}」。相同加成最多2格，請確認輸入內容。`;
  if ((match = source.match(/^抽選(\d+)の(装填系|斬れ味系)ボーナスが(\d+)枠あります。\2は合計2枠までです。入力内容を確認してください。$/))) return en ? `Roll ${match[1]} has ${match[3]} ${t(match[2])} bonus slots. This category is limited to two slots total. Check your input.` : `抽選${match[1]}有${match[3]}格${t(match[2])}加成。此系統合計最多2格，請確認輸入內容。`;
  if ((match = source.match(/^抽選(\d+)の5枠がゲーム内の復元ボーナス上限に合いません。入力内容を確認してください。$/))) return en ? `The five slots of roll ${match[1]} violate the game's Reinforcement Bonus limits. Check your input.` : `抽選${match[1]}的5格不符合遊戲內的復原加成上限，請確認輸入內容。`;
  if ((match = source.match(/^探索を開始できませんでした: (.+)$/))) return en ? `Could not start the search: ${t(match[1])}` : `無法開始搜尋：${t(match[1])}`;
  if ((match = source.match(/^未対応の復元ボーナスIDです: (\d+)$/))) return en ? `Unsupported Reinforcement Bonus ID: ${match[1]}` : `不支援的復原加成ID：${match[1]}`;
  if ((match = source.match(/^再付与(\d+)のシリーズとグループを選択してください。$/))) return en ? `Select the Series and Group Skills for reset ${match[1]}.` : `請選擇第${match[1]}次重新附加的系列與群組技能。`;
  if ((match = source.match(/^(.+)は([\d,]+)〜([\d,]+)の整数で入力してください。$/))) return en ? `Enter ${t(match[1])} as an integer from ${match[2]} to ${match[3]}.` : `${t(match[1])}請輸入${match[2]}～${match[3]}的整數。`;
  if ((match = source.match(/^(\d+)件の武器に未選択の枠があります。各武器の5枠をすべて選択してください。$/))) return en ? `${match[1]} weapon(s) have unselected slots. Select all five slots for every weapon.` : `有${match[1]}把武器尚有未選擇的格位。請為每把武器選擇全部5格。`;
  if ((match = source.match(/^(\d+)\/(\d+) 構成入力済み$/))) return en ? `${match[1]}/${match[2]} compositions entered` : `已輸入 ${match[1]}/${match[2]} 組合`;
  if ((match = source.match(/^スキルカウンター ([\d,]+) を特定$/))) return en ? `Skill Counter ${match[1]} identified` : `已確定技能計數器 ${match[1]}`;
  if ((match = source.match(/^現在のスキルカウンター ([\d,]+)$/))) return en ? `Current Skill Counter: ${match[1]}` : `目前的技能計數器：${match[1]}`;
  if ((match = source.match(/^候補が([\d,]+)件あります。続きの再付与結果を追加してください。$/))) return en ? `${match[1]} candidates remain. Add subsequent Reset Skills results.` : `還有${match[1]}個候選，請新增後續的技能重新附加結果。`;
  if ((match = source.match(/^セーブ状態コードを(入力欄|クリップボード)へコピーしました: (.+)$/))) {
    const destination = match[1] === "入力欄" ? en ? "input field" : "輸入欄" : en ? "clipboard" : "剪貼簿";
    return en ? `Copied save-state code to the ${destination}: ${match[2]}` : `已將存檔狀態代碼複製至${destination}：${match[2]}`;
  }
  if ((match = source.match(/^(復元ボーナスカウンター|スキルカウンター)([\d,]+)を新しい0地点にしました。$/))) return en ? `Set ${t(match[1])} ${match[2]} as the new origin (0).` : `已將${t(match[1])} ${match[2]}設為新的0點。`;
  if ((match = source.match(/^復元ボーナスカウンター ([\d,]+) を保存しました。$/))) return en ? `Saved Bonus Counter ${match[1]}.` : `已儲存復原加成計數器 ${match[1]}。`;
  if ((match = source.match(/^スキルカウンター ([\d,]+) を保存しました。$/))) return en ? `Saved Skill Counter ${match[1]}.` : `已儲存技能計數器 ${match[1]}。`;
  if ((match = source.match(/^(.+)の作成カウンター ([\d,]+) を保存しました。$/))) return en ? `Saved the ${t(match[1])} Forge Counter ${match[2]}.` : `已儲存${t(match[1])}的生產計數器 ${match[2]}。`;
  if ((match = source.match(/^(.+)の武器構成「(.+)」をEX厳選用に保存しました。$/))) {
    const separator = en ? ", " : "、";
    const composition = match[2].split("・").map((category) => t(category)).join(separator);
    return en ? `Saved the ${match[1]} weapon composition for EX farming: ${composition}.` : `已儲存${match[1]}的武器組合供EX嚴選使用：${composition}。`;
  }
  if ((match = source.match(/^作成カウンター([\d,]+)を新しい0地点にしました。$/))) return en ? `Set Forge Counter ${match[1]} as the new origin (0).` : `已將生產計數器${match[1]}設為新的0點。`;
  if ((match = source.match(/^作成カウンター([\d,]+)〜([\d,]+)を検索中…$/))) return en ? `Searching Forge Counters ${match[1]}–${match[2]}…` : `正在搜尋生產計數器${match[1]}～${match[2]}…`;
  if ((match = source.match(/^([\d,]+)件の候補が見つかりました。使用するカウンターを選んでください。$/))) return en ? `${match[1]} candidates found. Select the counter to use.` : `找到${match[1]}個候選，請選擇要使用的計數器。`;
  if ((match = source.match(/^カウンター ([\d,]+)を使用$/))) return en ? `Use Counter ${match[1]}` : `使用計數器 ${match[1]}`;
  if ((match = source.match(/^作成カウンター([\d,]+)を現在位置に設定しました。$/))) return en ? `Set Forge Counter ${match[1]} as the current position.` : `已將生產計數器${match[1]}設為目前位置。`;
  if ((match = source.match(/^(\d+)回先のリセット結果(?:から設定)?$/))) return en ? `Set from the Reset Bonuses result ${match[1]} rolls ahead` : `由${match[1]}次後的重置加成結果設定`;
  if ((match = source.match(/^EX厳選へ引き継ぐには、登録武器を(\d+)件未満にしてください。$/))) return en ? `To transfer to EX farming, keep fewer than ${match[1]} registered weapons.` : `若要轉移至EX嚴選，已登錄武器必須少於${match[1]}把。`;
  if ((match = source.match(/^予測対象は最大(\d+)件です。不要な武器を削除してください。$/))) return en ? `You can register up to ${match[1]} targets. Remove unneeded weapons.` : `最多可登錄${match[1]}個預測目標，請刪除不需要的武器。`;
  if ((match = source.match(/^(シリーズ|グループ) ([\d,]+)$/))) return en ? `${match[1] === "シリーズ" ? "Series" : "Group"} ${match[2]}` : `${match[1] === "シリーズ" ? "系列" : "群組"} ${match[2]}`;
  if ((match = source.match(/^セーブ状態コードをコピー: (.+)$/))) return en ? `Copy save-state code: ${match[1]}` : `複製存檔狀態代碼：${match[1]}`;
  if ((match = source.match(/^(.+)を比較対象から削除$/))) return en ? `Remove ${match[1]} from comparison` : `從比較目標中移除${match[1]}`;
  if ((match = source.match(/^現在の探索範囲: ([\d,]+)〜([\d,]+)（([\d,]+)候補）。(.+)$/))) {
    const suffixMap = {
      "狭い探索範囲です。推定値に自信がある場合に使用してください。": en ? "This is a narrow range; use it when your estimate is reliable." : "搜尋範圍較窄，請在推測值可靠時使用。",
      "端末によっては数分かかります。": en ? "This may take several minutes on some devices." : "視裝置而定，可能需要數分鐘。",
      "候補数が多いため長時間かかります。": en ? "The large candidate count may take a long time." : "候選數量較多，可能需要較長時間。",
      "非常に長時間かかります。可能なら推定値を見直して範囲を分割してください。": en ? "This will take a very long time. If possible, revise the estimate and split the range." : "這會耗費非常長的時間。若可行，請重新估算並分割範圍。",
      "非常に長時間かかります。端末やブラウザによっては完了が難しい場合があります。": en ? "This will take a very long time and may not finish on some devices or browsers." : "這會耗費非常長的時間，部分裝置或瀏覽器可能無法完成。",
    };
    const suffix = suffixMap[match[4]] ?? match[4];
    return en
      ? `Current range: ${match[1]}–${match[2]} (${match[3]} candidates). ${suffix}`
      : `目前搜尋範圍：${match[1]}～${match[2]}（${match[3]}個候選）。${suffix}`;
  }
  if ((match = source.match(/^(\d+)\/3 特定済み$/))) return en ? `${match[1]}/3 identified` : `已確定 ${match[1]}/3`;
  if (source === "3値を特定済み") return en ? "All 3 values identified" : "3個數值皆已確定";
  return fallback;
}

function translatedNodeValue(rawValue) {
  const trimmed = rawValue.trim();
  if (!trimmed) return rawValue;
  const translated = t(trimmed);
  if (translated === trimmed) return rawValue;
  const start = rawValue.indexOf(trimmed);
  return `${rawValue.slice(0, start)}${translated}${rawValue.slice(start + trimmed.length)}`;
}

function translateNode(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    const parent = node.parentElement;
    if (!parent || parent.closest("script, style")) return;
    node.nodeValue = translatedNodeValue(node.nodeValue);
    return;
  }
  if (!(node instanceof Element)) return;
  for (const attribute of ["placeholder", "aria-label", "title"]) {
    if (node.hasAttribute(attribute)) node.setAttribute(attribute, t(node.getAttribute(attribute)));
  }
  for (const child of node.childNodes) translateNode(child);
}

function initializeLanguageSelector() {
  const selector = document.querySelector("#language-select");
  if (!selector) return;
  selector.value = getLocale();
  selector.addEventListener("change", () => {
    if (!SUPPORTED_LANGUAGES.includes(selector.value)) return;
    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, selector.value);
    } catch {
      // Reload still applies Japanese when storage is unavailable.
    }
    window.location.reload();
  });
}

function initializeI18n() {
  const locale = getLocale();
  document.documentElement.lang = locale;
  initializeLanguageSelector();
  if (locale === "ja") return;
  translateNode(document.body);
  const observer = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) translateNode(node);
    }
  });
  observer.observe(document.body, { childList: true, subtree: true });
}

initializeI18n();
